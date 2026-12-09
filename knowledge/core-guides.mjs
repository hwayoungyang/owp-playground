import { coreFoundationGuides } from './core-foundations.mjs';
import { coreFeatureCoverage } from '../src/playgrounds/core/model/featureCoverage.ts';
import {
  coreOwnershipIntroduction,
  coreOwnershipNotes,
  coreOwnershipUsageNote,
} from '../src/playgrounds/core/guides/package-ownership.ts';

export const coreGuides = [
  {
    id: '@owp/core:guide.public-exports',
    packageId: 'core',
    title: 'Query·다국어 API와 re-export',
    description: 'Core 11.3.0의 다국어 초기화 Provider와 Query·i18n import 경로.',
    api: [
      'useQuery',
      'QueryClient',
      'query/QueryKey',
      'i18next',
      'useTranslation',
      'OwpI18nProvider',
      'OwpI18nProviderProps',
      'initOwpI18n',
      'OwpI18nOptions',
      'OwpI18nResourceOptions',
    ],
    examples: [],
    body: `@owp/core/query는 설치된 @tanstack/react-query의 공개 API를 re-export하는 경로. QueryClient·queryOptions·useQuery·useMutation과 관련 타입을 이 경로에서 import. OWP 응답 정책을 적용하는 createOwpApiHooks와 TanStack 원본 hook의 사용법은 구분.

@owp/core/i18n의 OwpI18nProvider로 별도 i18next 인스턴스를 초기화하고 언어를 동기화한다. app scope는 앱 전체에 하나만 두며 Core 언어 선택·storage·API 언어 코드를 동기화한다. local scope는 하위 컴포넌트에 다국어 처리를 제공하며 앱 전역 언어는 변경하지 않는다. initOptions에 리소스·namespace·지원 언어를 지정하고 languageMap.kr에 ko를 지정해 언어 코드를 연결한다. 수동 초기화용 initOwpI18n과 OwpI18nOptions·OwpI18nResourceOptions도 유지한다. I18nextProvider는 외부에서 초기화한 인스턴스를 전달하는 upstream API다. 하위 컴포넌트의 다국어 처리에는 @owp/components/hooks의 useOwpTranslation을 사용한다.

re-export 항목에서는 OWP의 import 경로와 원본 module·symbol을 확인. 함수·class·타입의 상세 선언은 원본 API 문서를 참고하며, 원본 선언이 제공되는 항목은 관련 API로 연결. 값으로 export하는 API는 함수·class를 포함해 Constants로 표시.

@owp/core/hooks의 QueryKey는 OWP 요청의 method·path·init을 표현하는 generic 타입. @owp/core/query의 QueryKey는 TanStack 원본 타입이며 API ID @owp/core:query/QueryKey로 조회. 이름이 같아도 import 경로와 타입 정의가 다르므로 구분해서 사용.`,
  },
  {
    id: '@owp/core:guide.features',
    packageId: 'core',
    title: 'Core 기능별 API 안내',
    description: 'Core가 직접 구현한 공개 hooks·utils·진단 기능의 역할과 사용 경로.',
    api: coreFeatureCoverage.flatMap((group) => [...group.api]),
    examples: [
      'core-features',
      'api-inspector',
      'request-parameters',
      'file-transfer',
      'zip-download',
      'discard-guard',
      'auth-input',
    ],
    sourcePath: 'src/playgrounds/core/model/featureCoverage.ts',
    body: coreFeatureCoverage
      .map(
        (group) =>
          `${group.title}: ${group.body} 공개 API: ${group.api.join('·')}. 연결 예제: ${group.samples.join('·')}.`,
      )
      .join('\n\n'),
  },
  {
    id: '@owp/core:guide.setup',
    packageId: 'core',
    title: 'Core 연결과 실행 조건',
    description: 'Core 11.3.0의 앱 초기화·인증·라우팅·테마·설정 저장과 Provider 연결 조건.',
    api: [
      'OwpCoreProvider',
      'OwpI18nProvider',
      '@owp/components:OwpDialogsProvider',
      'OwpStyleProvider',
      'OwpUiProvider',
      'createOwpApiHooks',
      'getOwpApiSuccessMessage',
      'showOwpApiSuccessMessage',
      'useApplyAuthenticatedUser',
      'usePagePermission',
      'useInitApp',
      'useChangeOwpTheme',
      'useGetCurrentSettings',
      'useGetDefaultSettings',
      'useSetSettings',
      'useResetSettings',
      'useStorage',
    ],
    examples: [
      'getting-started',
      'app-settings',
      'api-query',
      'user-permissions',
      'language-switcher',
    ],
    body: `Core는 앱 초기화·인증·라우팅·설정·API와 공통 UI를 연결하는 앱 정책을 소유한다. 공통 UI의 시각 구현은 Components, 테마 기본값과 해석은 Theme, 날짜 처리는 Date Picker의 공개 API를 사용한다. 설치본은 @owp/core 11.3.0, @owp/components 5.1.1, @owp/theme 4.0.3, @owp/date-picker 3.2.1이다. React·MUI·Emotion, react-router-dom, react-hook-form, notistack, @owp/excel의 peer 범위는 설치본 package.json을 따른다.

OwpCoreProvider는 app config, 독립 Jotai store, QueryClient와 MUI StyledEngineProvider를 조합한다. configs에 routesConfig·navigationConfig·settingsConfig를 지정한다. QueryClient 설정과 storePreloadedState는 선택 사항. OwpStyleProvider는 Core settings의 테마 또는 명시한 MUI theme을 적용한다. Core·Style·UI의 providers에서 false로 지정한 내부 Provider는 생성하지 않는다. 필요한 context를 상위에서 제공할 때 해당 항목을 제외한다. OwpUiProvider의 features는 인증·공통코드·query 취소·dialog route 동기화·화면 잠금·자동 로그아웃 runtime을 각각 제어한다. useInitApp은 앱 진입 시 로고·title·navigation·page loading을 초기화한다. Provider 구성 가이드의 연결 예제와 Playground의 예제별 실행 환경을 구분한다.

createOwpApiHooks로 API base URL·성공 resultCode·오류 표시 정책을 설정하고 useApiQuery·useApiMutation을 사용한다. API 요청 예제는 responseMode에 따라 owp envelope와 raw JSON body의 응답 유형을 나누어 요청한다. allowMissingResultCode는 query·suspense query·queryOptions·mutation의 요청별 옵션이며, raw는 false·0·빈 문자열·null을 포함한 전체 JSON body를 반환한다. QueryClient는 기본·코드 누락 허용·raw 응답 정책별로 캐시를 분리한다. useApplyAuthenticatedUser는 인증 성공 응답의 사용자·token·navigation을 Core 상태에 적용한다. 사용자와 페이지 권한 예제에서 샘플 사용자를 선택하면 인증 정보와 메뉴가 즉시 바뀜. 페이지별 생성·조회·수정·삭제 권한은 O/X 표에서 확인. 페이지 링크로 현재 경로의 권한을 확인하며 실제 서버 인증은 수행하지 않는다. usePagePermission은 저장된 메뉴 목록과 현재 MemoryRouter 경로를 맞춰 생성·조회·수정·삭제 권한을 계산한다. Super admin·Admin·PM은 이 예제의 샘플 사용자 프리셋이며 Core가 정한 역할 체계가 아니다.

@owp/core/utils의 getOwpApiSuccessMessage(response, successResultCode)는 성공 코드가 일치하고 resultMessage가 공백뿐이 아닐 때 서버 메시지 원문을 반환한다. 기본 성공 코드는 STATUS_1이며, 누락·실패 코드·빈 메시지에서는 undefined를 반환한다. showOwpApiSuccessMessage는 같은 조건의 메시지를 success snackbar로 표시하며 중복 알림 방지. 수동으로 표시할 때는 mutation의 isServerMessageEnabled를 false로 지정해 자동 성공 알림과의 중복 표시를 피함.

공통 alert/confirm hook은 OwpDialogsProvider 아래에서 사용한다. OwpUiProvider는 Data Router 안에서 dialog manager·snackbar·페이지 이탈 보호·query 취소·전역 loading lock을 연결한다. 기본 예제는 기존 MemoryRouter 환경을 사용하며, api-query·page-carded·loading·error-boundary의 정책 예제만 독립 Data Router와 OwpUiProvider를 사용한다. 이 runtime은 apiBaseUrl을 비워 공통코드 자동 요청을 막고 실제 인증·backend 초기화를 수행하지 않는다. 내부 경로를 전환할 때 Playground의 예제 URL은 유지한다.

Core 11.3.0에서는 하위 컴포넌트가 첫 Effect에서 보낸 알림도 해당 SnackbarProvider에 표시됩니다. 다이얼로그 상태 관리 예제에서 Provider별 표시 위치, 첫 알림과 로컬 fallback을 비교할 수 있습니다.

useSetSettings는 현재 settings를 기본 설정과 병합하고, Core 11.2.0의 useChangeOwpTheme는 main·navbar·toolbar·footer theme set을 기본·현재 설정에 반영하며, 그 시점의 layout·customScrollbars 등 현재 비테마 설정도 기본값에 반영한다. useResetSettings는 현재 설정을 기본 설정으로 되돌린다. 이 동작은 settings의 영속 저장을 보장하지 않는다. useStorage의 getEnv·setEnv는 앱 환경 저장 API이며 설정 저장 API가 아니다. resetStorage는 보존 대상 key를 제외한 storage를 초기화하므로 예제에서 호출하지 않는다. 앱에서 설정을 저장하려면 저장 위치·복원 시점·사용자별 범위를 별도로 지정한다.

@owp/core/owp-app.css의 utility class는 html 10px rem 기준. MUI의 typography.htmlFontSize를 10으로 맞춰 pxToRem 계산을 일치시킨다. 앱의 기존 root 레이아웃과 충돌 여부를 확인한다. 정적 아이콘·폰트는 @owp/core/vite/owpCoreAssetsPlugin의 owpCoreAssetsPlugin으로 복사할 수 있다. MUI theme와 Core settings의 theme.main.table·dataGrid는 별도 공개 설정이며 예제 provider에서 같은 light/dark palette를 연결한다. 현재 DataGrid와 앱은 Theme 4.0.3을 사용한다. Playground의 Vite resolve.dedupe는 @owp/theme을 앱 설치본으로 연결해 같은 Theme Context를 공유. 직접 설치본과 각 패키지가 실제로 해석한 의존 버전은 별도로 검증. 테이블 설정은 Theme의 OwpTable* 타입을 직접 사용한다. 설정 값과 저장 파일 형식은 유지한다.

언어 선택은 Core metadata의 kr/en/lc와 i18next 코드를 구분한다. OwpI18nProvider는 supportedLngs와 languageMap에 맞는 언어를 제공한다. Provider 구성 예제는 ko/en을 지원하고 kr을 ko로 연결한다. 초기화 중에는 fallback을 표시하며 초기 설정 변경은 remount로 적용한다. 원격 리소스는 remote를 지정한 경우에만 조회한다. Playground의 기존 언어 전환 실행 예제는 reloadOnChange=false이며 kr/lc를 ko로 연결하는 앱 bridge를 사용한다. OwpI18nProvider로 이전한 앱에서는 같은 언어 동기화를 bridge에서 중복 구현하지 않는다.

Provider와 앱 초기화는 시작하기에서 확인한다. Hooks·Utils·Package Integration 분류에서 Core 앱 기능과 각 패키지의 연결 방법을 확인한다. 공통 Dialog·미저장 변경 UI·Table·PageCarded·PageContent·SearchFilter·ErrorBoundary는 Components, ZIP은 Utils, Excel workbook 생성은 Excel의 공개 API를 사용한다. Core는 공통 UI의 wrapper나 policy, 호환용 re-export를 제공하지 않는다. OwpQuerySelector·공통코드 선택·언어 전환·OwpRouteErrorElement는 앱 통합 기능으로 Core에 남는다.

MCP에서 현재 설치본을 조회하려면 11.2.2이 등록된 릴리스를 사용합니다. version=11.2.2로 요청하고 응답의 packageVersion을 확인합니다. 후속 조회에는 같은 version과 releaseId를 지정합니다.`,
  },
  ...coreFoundationGuides,
  {
    id: '@owp/core:guide.selection',
    packageId: 'core',
    title: 'API·공통코드 선택',
    description: '실제 요청과 공통코드 cache를 사용하는 선택 컴포넌트.',
    api: [
      'OwpQuerySelector',
      'OwpCommonCodeSelector',
      'OwpCommonCodeRadioGroup',
      'OwpCommonCodeQuerySelector',
    ],
    examples: ['query-selector', 'common-code'],
    body: `OwpQuerySelector는 apiUrl로 받은 목록을 valueKey/labelKey 또는 resolver를 사용해 option으로 변환한다. Select와 Autocomplete 모드를 지원한다. apiBaseUrl이 준비된 Core provider가 필요하다. responseListKey의 기본 OWP 응답 목록 구조와 resultCode 판정은 설치본 계약을 따른다.

이 예제는 src/playgrounds/core/data의 JSON을 ?url&no-inline으로 불러 실제 same-origin 요청을 실행한다. 정상·빈 목록·실패 resultCode를 별도 파일로 제공하며 외부 서버와 fetch 교체를 사용하지 않는다. 정적 JSON은 서버 검색 조건을 처리하지 않는다. queryKeyDeps로 필터·언어 변경을 query key에 반영한다. queryClientConfig에서 retry=false로 설정해 실패 상태를 즉시 비교한다.

OwpCommonCodeSelector와 OwpCommonCodeRadioGroup은 groupId에 맞는 초기화된 공통코드 cache가 필요하다. 실제 앱은 서버 초기화 과정에서 cache를 제공한다. 예제는 독립 OwpStoreProvider 안에서 공개 useSetCommonCodesByGroup로 샘플을 넣고, setter가 기록한 sessionStorage 원문을 즉시 복원한다. 기존 cache 저장 내용을 보존한다.

API 선택은 조회된 항목, 공통코드 선택은 공통코드 항목으로 라벨을 구분한다. 조회 결과 없음은 응답 본문이 없다는 뜻이 아니라 resultData가 빈 목록인 정상 응답. outlined Select는 표시 라벨과 OutlinedInput의 label을 함께 연결해 outline이 라벨 영역을 비우도록 구성한다.`,
  },
  {
    id: '@owp/core:guide.composition',
    packageId: 'core',
    title: '페이지·검색·공통 상태 관리',
    description: 'Core의 페이지 구성·검색 진행·다이얼로그 상태·오류 복구와 앱의 책임.',
    api: [
      '@owp/components:OwpPageContent',
      '@owp/components:OwpPageCarded',
      '@owp/components:OwpPageContent',
      '@owp/components:OwpPageCarded',
      '@owp/components:OwpDialog',
      '@owp/components:OwpErrorBoundary',
      '@owp/components:OwpSearchFilter',
      '@owp/components:useOwpDialogs',
      '@owp/components:OwpDialog',
      '@owp/components:OwpLoading',
      'usePageLockLoading',
      'useGetPageLockLoading',
      'useSearchAction',
      'usePageLeaveGuard',
      '@owp/components:OwpErrorBoundary',
      'OwpRouteErrorElement',
      '@owp/components:OwpTable',
      '@owp/components:OwpFieldTable',
      '@owp/components:OwpTable',
      '@owp/components:OwpFieldTable',
    ],
    examples: [
      'page-content',
      'app-settings',
      'page-carded',
      'search-filter',
      'dialog',
      'loading',
      'error-boundary',
      'excel-export',
    ],
    body: `${coreOwnershipIntroduction} ${Object.values(coreOwnershipNotes)
      .map((note) => `${note.name}: ${note.body}`)
      .join(' ')} ${coreOwnershipUsageNote}

useOwpDialogs는 Components의 OwpDialogsProvider 아래에서 결과 Promise를 반환한다. DialogProps는 @owp/components/types, useConfirm·useDiscardGuard는 @owp/components/hooks를 사용한다. OwpDialog의 isDirty·discardGuard prop이 닫기 확인을 처리하며 lifecycle·stack·focus 복원도 Components가 소유한다.

Core useSearchAction은 run·cancel·isRunning·isCanceling을 제공한다. 페이지는 이 값을 Components OwpSearchFilter에 직접 전달하고 progressFilter로 추적할 query를 지정한다. 일반 Promise의 강제 중단이나 서버 저장 취소를 보장하지 않는다. 페이지 이동의 미저장 상태는 Core usePageLeaveGuard에 전달한다.

Core OwpStyleProvider는 앱 설정을 Theme와 Components에 전달한다. Table·FieldTable·스크롤·반응형 스타일은 공통 패키지에서 직접 사용하며 FieldTable 날짜는 명시적인 dateFormatter로 표시한다. Core loading lock과 route/page exit query 취소는 OwpUiProvider가 연결한다.

일반 render 오류는 Components OwpErrorBoundary, Data Router 오류 해석은 Core OwpRouteErrorElement를 사용한다. chunk 복구 callback은 Utils/browser에서 가져온다. 같은 URL·오류의 sessionStorage key당 한 번 reload를 시도하며 storage 실패 시 reload하지 않는다. 오류 보고 callback은 앱에서 지정한다.

Excel 예제는 @owp/excel의 createExcelExport와 downloadExcelBuffer를 MUI Button에서 호출한다. ZIP은 @owp/utils/zip의 saveZipFile에 파일 목록과 최종 다운로드 이름을 전달한다. 변환·번역·알림은 호출부가 정한다. createJsonBody·createJsonString은 OWP 요청 계약으로 Core에 남으며 중복 rebuildValue API는 제공하지 않는다.`,
  },
];
