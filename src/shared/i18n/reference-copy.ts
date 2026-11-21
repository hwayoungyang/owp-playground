import {
  actionEnding,
  actionObjectEnding,
  nounEnding,
  identifierEnding,
  endingPatterns,
  protectedText,
} from './reference-copy-patterns.ts';
import { koreanApiDescriptions } from './api-descriptions.ko.ts';

const protectedAppText = new RegExp(
  `${protectedText.source}|\\{\\{[^{}]*\\}\\}`,
  protectedText.flags,
);

/** 코드·인용과 문장 종결을 유지하며 화면 설명의 기술 용어를 통일합니다. */
export function normalizeAppTerminology(text: string): string {
  const isKorean = /[가-힣]/.test(text);
  const normalize = (prose: string) =>
    (isKorean ? prose.replace(/\bpublic API\b/g, '공개 API') : prose)
      .replaceAll('소비앱', '앱')
      .replaceAll('소비 앱', '앱')
      .replace(/(?<![가-힣A-Za-z0-9_])공개(?=\s)(?!\s+API\b)/g, 'public')
      .replaceAll('훅', 'Hook')
      .replaceAll('프로바이더', 'Provider')
      .replaceAll('재수출', 're-export')
      .replaceAll('콜백', 'callback')
      .replaceAll('래퍼', 'wrapper')
      .replaceAll('캐시', 'cache')
      .replaceAll('툴팁', 'Tooltip')
      .replaceAll('시리즈', 'series')
      .replaceAll('접두사', 'prefix')
      .replaceAll('접미사', 'suffix');
  let result = '';
  let offset = 0;
  for (const match of text.matchAll(protectedAppText)) {
    result += normalize(text.slice(offset, match.index)) + match[0];
    offset = match.index + match[0].length;
  }
  return result + normalize(text.slice(offset));
}

function rewriteProse(text: string): string {
  if (!/[가-힣]/.test(text)) return text;
  let result = text
    .replace(/\bpublic API\b/g, '공개 API')
    .replaceAll('소비앱', '앱')
    .replaceAll('소비 앱', '앱')
    .replaceAll('기본 입력은 id/value를 가져야 합니다.', '기본 입력에 id/value 필요.')
    .replaceAll('기본 tooltip에 표시할 번역된 항목 이름입니다.', '기본 tooltip의 번역된 항목 이름.')
    .replaceAll('wrapper의 번역된 기본 tooltip입니다.', 'wrapper가 제공하는 번역된 기본 tooltip.')
    .replaceAll('빈 정상 데이터의 domain은', '유효한 데이터가 없을 때 domain은')
    .replaceAll(
      '불가능한 대비는 가장 대비가 높은 같은 계열 색상을',
      '대비를 충족할 수 없으면 같은 계열에서 대비가 가장 높은 색상을',
    )
    .replaceAll('renderer는 cell 안에서 clip됩니다.', 'renderer는 cell 안에서 clip 처리.')
    .replaceAll(
      'renderer 출력은 사각형 안에서 clip됩니다.',
      'renderer 출력은 사각형 안에서 clip 처리.',
    )
    .replace(/보여 줍니다(?=[.!?](?:\s|$)|$)/g, '보여 줌')
    .replace(/시도를 합니다(?=[.!?](?:\s|$)|$)/g, '시도')
    .replace(/남습니다(?=[.!?](?:\s|$)|$)/g, '남음')
    .replace(/켭니다(?=[.!?](?:\s|$)|$)/g, '켬')
    .replace(/횟수입니다(?=[.!?](?:\s|$)|$)/g, '횟수')
    .replace(
      /(?<![가-힣A-Za-z_])(검증|성공|복구|종료)(?:합니다|한다|하세요)(?=[.!?](?:\s|$)|$)/g,
      '$1',
    )
    .replace(/(?<![가-힣])정합니다(?=[.!?](?:\s|$)|$)/g, '지정');
  for (const [pattern, replacement] of endingPatterns)
    result = result.replace(pattern, replacement);
  return result
    .replace(actionEnding, '$1')
    .replace(nounEnding, '$1')
    .replace(identifierEnding, '$1')
    .replace(actionObjectEnding, '$1 $2');
}

/** API 설명의 의미와 인용 원문을 보존하며 짧은 참조 문체로 변환함. */
export function toReferenceStyle(text: string): string {
  let result = '';
  let offset = 0;
  for (const match of text.matchAll(protectedText)) {
    result += rewriteProse(text.slice(offset, match.index)) + match[0];
    offset = match.index + match[0].length;
    if (match[0].startsWith('`') && /^이다(?=[.!?](?:\s|$)|$)/.test(text.slice(offset)))
      offset += '이다'.length;
  }
  result += rewriteProse(text.slice(offset));
  if (!/[가-힣]/.test(result) || /[.!?:;,]\s*$/.test(result)) return result;
  const lastProtected = [...result.matchAll(protectedText)].at(-1);
  if (lastProtected && lastProtected.index + lastProtected[0].length === result.trimEnd().length)
    return result;
  return result.replace(/(\S)(\s*)$/, '$1.$2');
}

/** API 설명의 문장·조건·인용을 유지하며 화면에 표시할 기술 용어를 통일합니다. */
export function formatApiDescription(text: string): string {
  return normalizeAppTerminology(text);
}

const apiDescriptionWording = new Map([
  ...koreanApiDescriptions,
  [
    '외부 manager의 stack 순서. 공통 local stack 순서와 큰 값을 사용한다.',
    '외부 manager의 stack 순서와 공통 local stack 순서 중 더 큰 값을 사용합니다.',
  ],
  [
    '기본값: content. 앱 toolbar·footer의 위치 정책은 호출부에서 처리한다.',
    '기본 스크롤 영역은 content입니다. 앱 toolbar와 footer의 위치는 호출부에서 결정합니다.',
  ],
  [
    '기본값: false. 조회 버튼을 취소 버튼으로 표시한다.',
    '기본값은 false입니다. true이면 조회 버튼이 취소 버튼으로 바뀝니다.',
  ],
  [
    '기본값: false. 취소 버튼을 비활성화한다.',
    '기본값은 false입니다. true이면 취소 버튼을 비활성화합니다.',
  ],
  [
    '기본값: false. form과 버튼 없이 children만 표시한다.',
    '기본값은 false입니다. true이면 form과 버튼을 숨기고 children만 표시합니다.',
  ],
  [
    '지정하면 범례는 변경 요청만 보낸다. dataset.hidden은 별도 표시 gate다.',
    '이 옵션을 지정하면 호출부가 표시 상태를 제어합니다. 범례는 변경 요청만 보내며, dataset.hidden은 별도의 표시 조건으로 적용됩니다.',
  ],
  [
    '기본 축 layout을 안정화한다. false는 native 자동 layout을 사용한다.',
    '기본값에서는 축 layout을 안정화합니다. false이면 Chart.js의 자동 layout을 사용합니다.',
  ],
]);

const referenceDescriptionWording = new Map(
  Array.from(apiDescriptionWording, ([original, revised]) => [toReferenceStyle(original), revised]),
);

export function polishApiDescription(text: string): string {
  return apiDescriptionWording.get(text) ?? referenceDescriptionWording.get(text) ?? text;
}

export function displayApiDescription(text: string): string {
  return formatApiDescription(polishApiDescription(text));
}
