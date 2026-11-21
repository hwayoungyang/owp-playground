export const koreanApiDescriptions: ReadonlyMap<string, string> = new Map([
  [
    'addRow 명령의 추가 후 스크롤 동작 설정',
    'addRow로 행을 추가한 뒤 새 행으로 스크롤할지 설정합니다.',
  ],
  ['DataGrid snapshot row id 생성 설정', 'DataGrid 스냅샷에 사용할 행 ID 생성 설정'],
  [
    '날짜와 시간을 함께 다루는 cell 설정.\n문자열은 시간대 없는 YYYY-MM-DD HH:mm[:ss] 또는 T 구분 형식만 허용.\nZ/offset 문자열은 자동 변환하지 않으며 Date/Dayjs/epoch millisecond 값은 로컬 시간으로 표시.\n조회와 변경 없는 편집 완료는 원본 정밀도를 보존하고 실제 변경값만 format으로 commit.',
    '날짜와 시간을 함께 다루는 cell 설정.\n문자열은 시간대가 없는 YYYY-MM-DD HH:mm[:ss] 또는 T 구분 형식만 허용한다.\nZ/offset 문자열은 자동 변환하지 않으며, Date/Dayjs/epoch millisecond 값은 로컬 시간으로 표시한다.\n조회하거나 값을 바꾸지 않고 편집을 완료할 때는 원본 정밀도를 보존하고, 실제로 변경된 값만 format으로 commit한다.',
  ],
  [
    'Master row 아래에 표시하는 상세 콘텐츠. 상세 row는 master 정렬·집계·Excel에 포함되지 않음',
    'Master row 아래에 표시하는 상세 콘텐츠 설정. 상세 row는 master의 정렬·집계·Excel에 포함되지 않는다.',
  ],
  [
    'Parent-reference 입력에서 찾을 수 없는 parent 처리',
    'Parent-reference 입력에서 상위 행을 찾을 수 없을 때 적용하는 정책',
  ],
  [
    '왼쪽 fixed row panel의 JSON 직렬화 가능한 표시 정책',
    '왼쪽 고정 행 패널의 표시 설정. JSON으로 직렬화할 수 있습니다.',
  ],
  [
    'Time cell editor 설정. 선택·입력값은 format에 맞는 24시간제 문자열, clear는 빈 문자열로 commit',
    'Time cell editor 설정. 선택하거나 입력한 값은 format에 맞는 24시간제 문자열로, clear 시에는 빈 문자열로 commit한다.',
  ],
  [
    'current 전체와 새 theme을 defaults와 current에 함께 반영하는 atom\nlayout·customScrollbars 등 비테마 설정도 이후 reset의 기준이 된다.',
    '현재 설정(current) 전체와 새 theme을 defaults와 current에 함께 반영하는 atom.\nlayout·customScrollbars 등 비테마 설정도 이후 reset의 기준이 된다.',
  ],
  [
    '쿼리의 retry 옵션에 전달할 함수를 만든다. 지정한 오류에만 기존 정책 대신 횟수를 적용한다.\n횟수는 현재 조회의 전체 실패 횟수를 기준으로 비교한다. 미분류 오류는 fallback을 따른다.\nretryDelay에는 영향을 주지 않는다. 같은 키의 진행 중인 요청은 재시도 정책도 공유한다.',
    '쿼리의 retry 옵션에 전달할 함수를 만든다. 지정한 오류에만 기존 정책 대신 설정한 재시도 횟수를 적용한다.\n이 횟수는 현재 조회의 전체 실패 횟수를 기준으로 비교하며, 미분류 오류는 fallback을 따른다.\nretryDelay에는 영향을 주지 않으며, 같은 키의 진행 중인 요청은 재시도 정책도 공유한다.',
  ],
  [
    '기본 layout 설정\n@param style layout 스타일',
    '기본 layout 설정 반환\n@param style layout 스타일',
  ],
  ['기본 layout 설정', '기본 layout 설정 반환'],
  [
    '기본 theme 설정\n@param themesConfig 앱 theme 설정',
    '기본 theme 설정 반환\n@param themesConfig 앱 theme 설정',
  ],
  ['기본 theme 설정', '기본 theme 설정 반환'],
  [
    'OWP 기본 옵션과 인증 리소스 loader로 i18next 초기화. 앱 시작 시 instance당 한 번 호출\n@param options 앱 환경과 번역 리소스 API 계약\n@param instance 초기화할 i18next instance. 기본값은 공유 i18next instance\n@returns 초기 리소스 로딩 완료 후 translation 함수',
    'OWP 기본 옵션과 인증 리소스 loader로 i18next를 초기화한다. 앱 시작 시 instance당 한 번 호출한다.\n@param options 앱 환경과 번역 리소스 API 계약\n@param instance 초기화할 i18next instance. 기본값은 공유 i18next instance\n@returns 초기 리소스 로딩 완료 후 사용할 translation 함수',
  ],
  [
    'OWP 기본 옵션과 인증 리소스 loader로 i18next 초기화. 앱 시작 시 instance당 한 번 호출',
    'OWP 기본 옵션과 인증 리소스 loader로 i18next를 초기화한다. 앱 시작 시 instance당 한 번 호출한다.',
  ],
  [
    '초기화부터 언어 동기화까지 처리한다. app은 저장 언어를 공유하고 local은 독립적으로 동작한다.',
    '다국어 리소스를 초기화하고 언어를 동기화하는 Provider. app 범위는 저장된 언어 설정을 공유하고 local 범위는 독립적으로 동작합니다.',
  ],
  [
    '설정으로 초기화하고 언어를 동기화한다. 초기 설정 변경은 remount로 적용한다.',
    'OwpI18nProvider의 초기화와 언어 동기화 설정. 초기 설정을 바꾸려면 Provider를 다시 마운트합니다.',
  ],
  ['Route loading skeleton item layout 설정', '경로별 로딩 Skeleton에 표시할 항목의 레이아웃 설정'],
  [
    'API 응답 목록을 value/label resolver로 option화하는 원격 selector\n@param props API URL, query 조건, 응답 목록 key, value/label resolver, async search, option 억제 설정',
    'value/label resolver로 API 응답 목록을 option으로 변환하는 원격 selector\n@param props API URL, query 조건, 응답 목록 key, value/label resolver, async search, option 억제 설정',
  ],
  [
    'API 응답 목록을 value/label resolver로 option화하는 원격 selector',
    'value/label resolver로 API 응답 목록을 option으로 변환하는 원격 selector',
  ],
  [
    'OWP app 전역 MUI theme, Emotion cache, global style을 제공하는 provider\n@param props 직접 theme 또는 store fallback theme, root global style 여부, CacheProvider 설정',
    'OWP app 전역의 MUI theme, Emotion cache, global style을 제공하는 provider\n@param props 직접 전달한 theme 또는 store fallback theme, root global style 적용 여부, CacheProvider 설정',
  ],
  [
    'OWP app 전역 MUI theme, Emotion cache, global style을 제공하는 provider',
    'OWP app 전역의 MUI theme, Emotion cache, global style을 제공하는 provider',
  ],
  [
    'App UI와 runtime을 선택적으로 연결한다. 옵션 생략 시 기존 구성을 유지한다.',
    'App UI와 runtime을 선택적으로 연결하는 설정. 옵션을 생략하면 기존 구성을 유지한다.',
  ],
  [
    '개별 query의 route/page 종료 취소 예외 설정',
    '경로를 바꾸거나 페이지를 벗어날 때 개별 query를 취소 대상에서 제외하는 설정',
  ],
  [
    'current 전체와 새 theme을 defaults와 current에 함께 반영하는 setter.\nlayout·customScrollbars 등 비테마 설정도 이후 reset의 기준이 된다.',
    '현재 설정(current) 전체와 새 theme을 defaults와 current에 함께 반영하는 setter.\nlayout·customScrollbars 등 비테마 설정도 이후 reset의 기준이 된다.',
  ],
  [
    'USERSEQ가 없으면 snackbar를 표시하고 undefined 반환\n@param options 사용자 정보 부재 안내 메시지 key',
    'USERSEQ가 없으면 snackbar를 표시하고 undefined를 반환한다.\n@param options 사용자 정보가 없을 때 표시할 안내 메시지 key',
  ],
  [
    'USERSEQ가 없으면 snackbar를 표시하고 undefined 반환',
    'USERSEQ가 없으면 snackbar를 표시하고 undefined를 반환한다.',
  ],
  [
    '현재 settings의 custom scrollbar 사용 여부',
    '현재 settings에서 맞춤 스크롤바의 사용 여부를 반환하는 Hook',
  ],
  [
    '페이지를 벗어날 때 미저장 변경이 있는지 확인하는 Hook\n@param isDirty 페이지 이동 전에 평가할 dirty 상태. getter는 부작용 없이 동기적으로 평가하며 저장 후 dirty 갱신은 호출부 책임\n@returns 미저장 변경 확인 후 action을 실행하는 requestDiscard\naction 완료 시 true, 취소·중복 요청·action 실행 전 unmount 시 false. callback 오류 시 Promise가 reject된다.\n활성화 시 Data Router와 OwpUiProvider 필요. 페이지당 한 번 사용하며 OwpPageCarded.isDirty는 별도 지정하지 않아도 됨.\nRouter 연속 이동은 하나의 확인창에서 latest navigation을 처리. 코어는 dirty를 해제하지 않음.\n기존 requestDiscard는 페이지 전체 dirty를 확인. 일부 영역만 확인하려면 useDiscardGuard 사용.',
    '페이지를 벗어날 때 저장하지 않은 변경이 있는지 확인하는 Hook.\n@param isDirty 페이지 이동 전에 평가할 dirty 상태. getter는 부작용 없이 동기적으로 평가해야 하며, 저장 후 dirty 갱신은 호출부가 책임진다.\n@returns 저장하지 않은 변경을 확인한 뒤 action을 실행하는 requestDiscard.\naction 완료 시 true를, 취소·중복 요청·action 실행 전 unmount 시 false를 반환하며, callback에서 오류가 나면 Promise가 reject된다.\n활성화하려면 Data Router와 OwpUiProvider가 필요하다. 페이지당 한 번 사용하며 OwpPageCarded.isDirty는 별도로 지정하지 않아도 된다.\nRouter 연속 이동은 하나의 확인창에서 latest navigation을 처리하며, 코어는 dirty를 해제하지 않는다.\n기존 requestDiscard는 페이지 전체의 dirty를 확인한다. 일부 영역만 확인하려면 useDiscardGuard를 사용한다.',
  ],
  [
    '페이지를 벗어날 때 미저장 변경이 있는지 확인하는 Hook',
    '페이지를 벗어날 때 저장하지 않은 변경이 있는지 확인하는 Hook.',
  ],
  [
    '기존 query refetch를 조회·진행 추적·취소가 가능한 단일 사용자 action으로 구성\n\n`run`은 callback이 완료되고 해당 callback 이후 시작된 대상 query가 모두 끝날 때 resolve.\n대상 query가 시작되지 않으면 동기 callback은 1초, Promise callback은 완료 후 50ms 대기 뒤 resolve하며,\ncallback 오류는 대상 query tracking을 정리한 뒤 reject. 진행 중 다시 호출하면 기존 completion 반환.\n`cancel`은 action 시작 시점과 관계없이 현재 filter에 일치하는 진행 중 query의 `cancelQueries`와\ncallback 정리가 완료될 때 resolve. 취소 중 다시 호출하면 동일한 Promise 반환.\nunmount 시 query를 취소하지 않고 tracking과 completion만 정리.\n\n@param options progressFilter의 기본 method는 `get`',
    '기존 query refetch를 조회·진행 추적·취소가 가능한 단일 사용자 action으로 구성하는 Hook.\n\n`run`은 callback이 완료되고, 해당 callback 이후 시작된 대상 query가 모두 끝날 때 resolve한다.\n대상 query가 시작되지 않으면 동기 callback은 1초, Promise callback은 완료 후 50ms 대기한 뒤 resolve한다.\ncallback에서 오류가 발생하면 대상 query tracking을 정리한 뒤 reject하며, 진행 중에 다시 호출하면 기존 completion을 반환한다.\n`cancel`은 action 시작 시점과 관계없이 현재 filter와 일치하는 진행 중 query의 `cancelQueries`와 callback 정리가 끝날 때 resolve한다. 취소 중에 다시 호출하면 동일한 Promise를 반환한다.\nunmount 시에는 query를 취소하지 않고 tracking과 completion만 정리한다.\n\n@param options progressFilter의 기본 method는 `get`',
  ],
  [
    '기존 query refetch를 조회·진행 추적·취소가 가능한 단일 사용자 action으로 구성',
    '기존 query refetch를 조회·진행 추적·취소가 가능한 단일 사용자 action으로 구성하는 Hook.',
  ],
  [
    '한글 입력을 영문 대문자 바코드 값으로 정규화하는 TextField\n@param props MUI TextField 속성. `value`가 전달되면 controlled 입력으로 동작하고,\n`defaultValue`만 전달되면 내부 상태로 정규화된 값을 유지.\n`preventVirtualKeyboard`가 true이면 mobile virtual keyboard 표시 차단',
    '한글 입력을 영문 대문자 바코드 값으로 정규화하는 TextField\n@param props MUI TextField 속성. `value`가 전달되면 controlled 입력으로 동작하고, `defaultValue`만 전달되면 내부 상태로 정규화된 값을 유지한다. `preventVirtualKeyboard`가 true이면 mobile virtual keyboard 표시를 차단한다.',
  ],
  [
    '요청 시 평가할 미저장 변경 여부. Getter는 부작용 없는 동기 함수',
    '요청 시 평가할 미저장 변경 여부. Getter는 부작용 없는 동기 함수여야 한다.',
  ],
  [
    '강제 blur 없는 공통 미저장 확인 UI. 이 확인창으로의 focus 이동에만 editor blur 차단.\nBackdrop click은 무시하고 계속 편집 버튼·ESC로 취소.\n@param controller 확인 수명과 요청을 소유하는 controller\n@param onResolve Router adapter의 continuation 처리 override',
    '강제 blur 없이 동작하는 공통 미저장 변경 확인 UI. 이 확인창으로 focus가 이동할 때만 editor blur를 차단한다.\nBackdrop click은 무시하며, 계속 편집 버튼이나 ESC로 취소한다.\n@param controller 확인 수명과 요청을 소유하는 controller\n@param onResolve Router adapter의 continuation 처리 override',
  ],
  [
    '강제 blur 없는 공통 미저장 확인 UI. 이 확인창으로의 focus 이동에만 editor blur 차단.\nBackdrop click은 무시하고 계속 편집 버튼·ESC로 취소.',
    '강제 blur 없이 동작하는 공통 미저장 변경 확인 UI. 이 확인창으로 focus가 이동할 때만 editor blur를 차단한다.\nBackdrop click은 무시하며, 계속 편집 버튼이나 ESC로 취소한다.',
  ],
  [
    '하위 render 오류의 fallback 표시와 외부 복구·관찰 callback.',
    '하위 컴포넌트에서 렌더링 오류가 발생했을 때 표시할 fallback과 오류 관찰·복구 callback 설정.',
  ],
  [
    'header map과 row data로 단순 display table을 구성\ndataGrid variant는 theme 색상의 1px 헤더 외곽선과 내부 구분선 유지\n@param canTotalCountRow 전체 row 수 표시 여부\n@param radius table 모서리 곡률\n@param variant table 시각 스타일 preset\n@param headers header label map 또는 header row 목록\n@param rows body row 데이터 목록\n@param totalCount 외부에서 계산한 전체 row 수',
    'header map과 row data로 단순 display table을 구성한다.\ndataGrid variant는 theme 색상의 1px 헤더 외곽선과 내부 구분선을 유지한다.\n@param canTotalCountRow 전체 row 수 표시 여부\n@param radius table 모서리 곡률\n@param variant table 시각 스타일 preset\n@param headers header label map 또는 header row 목록\n@param rows body row 데이터 목록\n@param totalCount 외부에서 계산한 전체 row 수',
  ],
  [
    'header map과 row data로 단순 display table을 구성\ndataGrid variant는 theme 색상의 1px 헤더 외곽선과 내부 구분선 유지',
    'header map과 row data로 단순 display table을 구성한다.\ndataGrid variant는 theme 색상의 1px 헤더 외곽선과 내부 구분선을 유지한다.',
  ],
  [
    'Dialog open 전 focus 정리 상태\n@param open 요청 open 여부',
    'Dialog open 전 focus 정리 상태를 제공하는 Hook\n@param open open 요청 여부',
  ],
  ['Dialog open 전 focus 정리 상태', 'Dialog open 전 focus 정리 상태를 제공하는 Hook'],
  [
    'header 한 줄 배치 가능 여부 계산 Hook\n@param measureDependencies 측정 재실행 의존성\n@param options 측정 활성화와 비활성 상태의 wrap fallback',
    'header를 한 줄로 배치할 수 있는지 계산하는 Hook\n@param measureDependencies 측정 재실행 의존성\n@param options 측정 활성화와 비활성 상태의 wrap fallback',
  ],
  ['header 한 줄 배치 가능 여부 계산 Hook', 'header를 한 줄로 배치할 수 있는지 계산하는 Hook'],
  [
    '생략한 영역은 상위 provider를 상속하며, provider 없이도 기본 테마로 동작한다.',
    'OWP 테마를 제공하는 provider. 생략한 영역은 상위 provider를 상속하며, provider 없이도 기본 테마로 동작한다.',
  ],
  [
    'DataGrid와 TreeGrid가 서로의 설정을 읽지 않도록 영역을 명시한다.',
    '지정한 영역의 Grid 테마를 조회한다. DataGrid와 TreeGrid가 서로의 설정을 읽지 않도록 영역을 명시한다.',
  ],
  [
    '숫자 막대 값을 한 줄·여러 줄로 표시한다. null이나 빈 문자열은 숨긴다.',
    '숫자 막대 값을 한 줄 또는 여러 줄로 표시하는 formatter. null이나 빈 문자열은 숨긴다.',
  ],
  [
    'series ID 또는 `${seriesId}/${itemId}`를 key로 사용하는 표시 상태. true가 표시다.',
    'series ID 또는 `${seriesId}/${itemId}`를 key로 사용하는 표시 상태. 값이 true인 항목을 표시합니다.',
  ],
  [
    'Native Filler의 baseline과 stack을 사용하며 입력 배열을 수정하지 않습니다.',
    'Area chart 데이터를 생성합니다. Native Filler의 baseline과 stack을 사용하며 입력 배열을 수정하지 않습니다.',
  ],
  [
    '합계가 0인 visible ring을 native radius·cutout·rotation·circumference로 표시합니다.',
    '합계가 0인 visible ring을 native radius·cutout·rotation·circumference로 표시하는 plugin을 생성합니다.',
  ],
  [
    '뒤의 옵션이 우선한다. 배열은 교체하며 undefined는 앞의 값을 유지한다. callback은 교체한다.',
    '차트 옵션을 병합할 때 뒤에 전달한 값이 우선합니다. 배열과 callback은 새 값으로 교체하며, undefined를 전달하면 기존 값을 유지합니다.',
  ],
  [
    '숫자 Locale 문자열 포맷\n@param value 원본 숫자 값\n@param options 소수점 자릿수 옵션',
    '숫자를 로케일에 맞는 문자열로 변환',
  ],
  ['숫자 Locale 문자열 포맷', '숫자를 로케일에 맞는 문자열로 변환'],
  [
    '빈 문자열 표시값 치환\n@param value 원본 문자열 값\n@param emptyDisplay 빈 값 대체 표시값',
    '빈 문자열을 화면에 표시할 대체 문자열로 바꿈',
  ],
  ['빈 문자열 표시값 치환', '빈 문자열을 화면에 표시할 대체 문자열로 바꿈'],
  [
    'React-PDF Document → Blob\n@param pdfDocument React-PDF Document element\n@param options PDF font asset 경로 설정',
    'React-PDF Document를 Blob으로 변환\n@param pdfDocument React-PDF Document element\n@param options PDF font asset 경로 설정',
  ],
  ['React-PDF Document → Blob', 'React-PDF Document를 Blob으로 변환'],
  [
    'MUI-like DatePicker calendar header와 제목 fade·달력 page slide 전환\n@param className CSS 클래스명\n@param disableDropdown dropdown 비활성 여부\n@param hideNextButton 다음 이동 버튼 숨김 여부\n@param hidePreviousButton 이전 이동 버튼 숨김 여부\n@param pickerView dropdown body view\n@param selectedDate selected date value\n@param view active dropdown body view',
    '제목 fade와 달력 page slide 전환을 지원하는 MUI-like DatePicker calendar header\n@param className CSS 클래스명\n@param disableDropdown dropdown 비활성 여부\n@param hideNextButton 다음 이동 버튼 숨김 여부\n@param hidePreviousButton 이전 이동 버튼 숨김 여부\n@param pickerView dropdown body view\n@param selectedDate selected date value\n@param view active dropdown body view',
  ],
  [
    'MUI-like DatePicker calendar header와 제목 fade·달력 page slide 전환',
    '제목 fade와 달력 page slide 전환을 지원하는 MUI-like DatePicker calendar header',
  ],
  [
    '전달된 신규행만 취소. 삭제 상태인 신규 row도 가능하며 다른 미저장 변경은 보존.\n기존행/없는 ID 포함 시 invalid-target, loaded descendant ID 누락 시 incomplete-subtree.\n편집 중이면 editing-active. 전체 성공/실패하며 []는 no-op, 중복 ID는 한 번 처리.\nspan 그룹으로 자동 확장하지 않음. 취소한 행은 undeleteRows/resetChanges로 복원되지 않음.',
    '전달한 신규 행만 취소한다. 삭제 상태인 신규 row도 취소할 수 있으며 다른 미저장 변경은 보존한다.\n기존 행이나 없는 ID가 포함되면 invalid-target, loaded descendant ID가 누락되면 incomplete-subtree, 편집 중이면 editing-active로 실패한다.\n전체 성공 또는 전체 실패로 동작하며, []는 no-op이고 중복 ID는 한 번만 처리한다.\nspan 그룹으로 자동 확장하지 않으며, 취소한 행은 undeleteRows·resetChanges로 복원되지 않는다.',
  ],
  [
    '현재 표시 컬럼과 상세 패널의 Excel 누락 안내. 행을 순회하지 않는다.',
    '현재 표시 중인 컬럼과 상세 패널의 Excel 누락 안내를 반환한다. 행은 순회하지 않는다.',
  ],
  [
    'filter/sort/expansion과 삭제된 row 표시 설정을 적용한 flat row 반환',
    '필터·정렬·펼침 상태와 삭제된 행의 표시 설정을 적용한 평면 행 목록을 반환합니다.',
  ],
  [
    'Working-copy의 추가·수정·삭제·이동 또는 현재 cell의 미확정 입력 변경 여부.\n편집 확정·검증·callback 호출 없이 조회. 비교 기준은 마지막 승인 baseline.',
    'Working-copy의 추가·수정·삭제·이동이나 현재 cell의 미확정 입력 변경이 있는지 반환한다.\n편집 확정·검증·callback 호출 없이 조회하며, 비교 기준은 마지막 승인 baseline이다.',
  ],
  [
    'Cell 표시값·editor·필터 값의 horizontal alignment. 필터 기본값은 number right, boolean center, 나머지 left',
    '셀 표시값, 편집기, 필터 값의 가로 정렬을 지정합니다. 필터의 기본 정렬은 number가 right, boolean이 center, 나머지가 left입니다.',
  ],
  [
    'Cell별 CSS style. 내부 sx에 합성하며 row/value에 따른 동적 style도 지원',
    '셀별 CSS 스타일을 내부 sx와 합칩니다. 행이나 셀 값에 따라 스타일을 바꿀 수도 있습니다.',
  ],
  [
    '기본 editor 활성화 여부. 함수면 같은 column도 row별 cell 단위로 판정',
    '기본 편집기를 사용할지 지정합니다. 함수를 전달하면 같은 컬럼에서도 셀마다 개별적으로 판단합니다.',
  ],
  [
    '현재 working row로 cell type을 결정하는 부작용 없는 동기 callback.\nundefined면 column.type을, column.type도 없으면 text를 사용한다. 표시·편집·검증·Excel에 적용하며\n컬럼 정렬·필터 UI와 비교에는 column.type과 원래 값을 쓴다. 별도 비교는 sortComparator/filterPredicate 사용.\n호출 횟수와 표시 위치에 의존하지 않으며 row/value를 변경하지 않는다.\n타입 변경 자체는 저장값과 editor draft를 변경하지 않음.',
    '현재 working row로 cell type을 결정하는 부작용 없는 동기 callback.\nundefined를 반환하면 column.type을, column.type도 없으면 text를 사용한다. 표시·편집·검증·Excel에 적용하며, 컬럼 정렬·필터 UI와 비교에는 column.type과 원래 값을 쓴다.\n별도 비교가 필요하면 sortComparator/filterPredicate를 사용한다.\n호출 횟수와 표시 위치에 의존하지 않아야 하며 row/value를 변경하지 않는다. 타입 변경 자체는 저장값과 editor draft를 변경하지 않는다.',
  ],
  [
    'Data cell context menu. 병합 cell은 anchor row·column 기준.\n메뉴 설정이 있는 grid에서 callback이 없거나 []를 반환하면 메뉴 없음 안내를 표시한다.\n모든 column에 callback이 없는 grid는 browser 기본 동작을 유지한다.',
    'Data cell의 context menu 항목을 반환하는 callback. 병합 cell은 anchor row·column을 기준으로 동작한다.\n메뉴 설정이 있는 grid에서 callback이 없거나 []를 반환하면 메뉴 없음 안내를 표시한다.\n모든 column에 callback이 없는 grid는 browser 기본 동작을 유지한다.',
  ],
  [
    '행별 표시·편집·검증·Excel option. 지정 시 valueOptions 대신 사용',
    '행별 표시·편집·검증·Excel 내보내기에 사용할 옵션입니다. 이 값을 지정하면 valueOptions 대신 사용합니다.',
  ],
  [
    'Cell 표시를 대체하는 renderer. 콘텐츠의 자연 높이 + 상하 6px 여백에 맞춰 행 높이를 자동 확장·축소하며 내부 컴포넌트 스타일을 보존',
    'Cell 표시를 대체하는 renderer. 콘텐츠의 자연 높이와 상하 6px 여백에 맞춰 행 높이를 자동 확장·축소하며, 내부 컴포넌트 스타일을 보존한다.',
  ],
  ['빈 값을 invalid로 처리', '빈 값을 invalid로 처리할지 여부'],
  [
    '일반 select 설정. multi value는 콤마 없는 비어 있지 않은 문자열이며 autocompleteOptions가 있으면 무시',
    '빈 값을 유효하지 않은 값으로 처리할지 지정합니다.',
  ],
  [
    'undefined 값의 정렬 위치. false면 sortComparator, 설정하지 않으면 기본 정책 사용',
    'undefined 값의 정렬 위치. false이면 sortComparator를 따르고, 설정하지 않으면 기본 정책을 사용한다.',
  ],
  [
    '기본 value의 text/number 표시 변환. React element는 renderCell 사용',
    '기본 value를 text/number 표시값으로 변환하는 formatter. React element를 표시하려면 renderCell을 사용한다.',
  ],
  [
    'Time wheel의 오전/오후 column 표시 여부. 기본값 false. 입력·반환은 항상 24시간제',
    'Time wheel의 오전/오후 column 표시 여부. 기본값은 false이며 입력·반환은 항상 24시간제다.',
  ],
  [
    '내부 DataGrid 설정. 행·높이·로딩 상태는 master가 관리',
    '중첩 DataGrid의 설정입니다. 행, 높이, 로딩 상태는 상위 DataGrid가 관리합니다.',
  ],
  [
    '하단 고정 데이터 행 포함 여부. 기본값 true이며 scope와 무관',
    'Excel 내보내기에 하단 고정 데이터 행을 포함할지 지정합니다. 기본값은 true이며 scope와 관계없이 적용됩니다.',
  ],
  [
    'Filter 적용 여부. false면 value와 operator를 유지하고 filtering에서 제외',
    '필터 적용 여부입니다. false를 지정하면 value와 operator를 유지하고 이 항목을 필터링에서 제외합니다.',
  ],
  [
    'Column filter 입력 row 표시. 기본값 false',
    '컬럼별 필터를 입력할 행을 표시할지 지정합니다. 기본값은 false입니다.',
  ],
  [
    '음수 허용 여부. 기본값 true. false이면 min과 별개로 0 미만을 허용하지 않음.\n중간 입력은 허용하며 최종 범위는 validate로 확인. 값을 자동 보정하지 않음.\n빈 값은 required로 검사. 잘못된 범위 설정은 비어 있지 않은 값의 검증에 실패함.',
    '음수 허용 여부. 기본값은 true이며, false이면 min과 별개로 0 미만을 허용하지 않는다.\n중간 입력은 허용하고 최종 범위는 validate로 확인하며, 값을 자동 보정하지 않는다.\n빈 값은 required로 검사한다. 범위 설정이 잘못되면 비어 있지 않은 값은 검증에 실패한다.',
  ],
  [
    '찾을 수 없는 parent를 root로 둘지 여부. 기본값 error',
    '상위 행을 찾을 수 없는 행을 최상위에 둘지 지정합니다. 기본값은 error입니다.',
  ],
  ['전체 row 수 표시 영역. 기본값 true', '전체 행 수를 표시할지 지정합니다. 기본값은 true입니다.'],
  [
    '삭제된 row를 다시 클릭할 때 완전 삭제 확인창 표시 여부. false면 즉시 복원, 기본값 true',
    '삭제된 row를 다시 클릭할 때 완전 삭제 확인창을 표시할지 여부. 기본값은 true이며, false이면 즉시 복원한다.',
  ],
  [
    'Master row를 펼쳐 별도 높이의 중첩 DataGrid 표시',
    '상위 행을 펼치면 별도 높이의 중첩 DataGrid를 표시하는 설정입니다.',
  ],
  [
    '명시한 getRowId에만 적용한다. 기본값 strict.\npreserve는 전체 목록을 받는 읽기 전용 평면 표에서 중복 행을 모두 표시한다.\n중복 행의 선택과 이벤트는 현재 rows 배열에서만 유효한 그리드 ID를 사용한다.',
    '중복 row ID 처리 정책으로, 명시한 getRowId에만 적용한다. 기본값은 strict다.\npreserve는 전체 목록을 받는 읽기 전용 평면 표에서 중복 행을 모두 표시하며, 중복 행의 선택과 이벤트에는 현재 rows 배열에서만 유효한 그리드 ID를 사용한다.',
  ],
  [
    'Enter 확정 후 다음 editable body cell로 이동(기본값 nextEditableCell). stay는 현재 cell 유지.\nTab/Shift+Tab은 editable과 무관하게 다음/이전 body cell로 이동하며 row 경계를 넘는다.\nFilter/sort/expansion 결과와 column 표시 순서를 따르며 끝에서는 현재 cell을 유지한다.',
    'Enter로 편집을 확정한 뒤의 셀 이동 동작. 기본값인 nextEditableCell은 다음 editable body cell로 이동하고, stay는 현재 cell을 유지한다.\nTab/Shift+Tab은 editable 여부와 무관하게 다음/이전 body cell로 이동하며 row 경계를 넘는다.\nFilter/sort/expansion 결과와 column 표시 순서를 따르며, 끝에서는 현재 cell을 유지한다.',
  ],
  [
    'Group header 아래 child leaf header의 sort UI와 사용자 sort 동작 숨김. 기본값 true',
    'Group header 아래 child leaf header의 sort UI와 사용자 sort 동작을 숨길지 여부. 기본값 true',
  ],
  ['Loading overlay 표시', '로딩 화면을 표시할지 지정합니다.'],
  [
    'Data cell surface 클릭 시 호출. 선택·편집·DnD 기본 동작을 변경하지 않음',
    'Data cell surface를 클릭할 때 호출되는 callback. 선택·편집·DnD 기본 동작은 변경하지 않는다.',
  ],
  [
    '정렬·필터·선택·편집·변경·건수 집계에서 제외되는 하단 고정 데이터. getRowId와 컬럼 표시·병합 규칙 적용',
    '정렬·필터·선택·편집·변경·건수 집계에서 제외되는 하단 고정 데이터. getRowId와 컬럼 표시·병합 규칙은 적용된다.',
  ],
  [
    '선택된 row의 삭제 버튼 표시. 기본값 true',
    '선택한 행을 삭제하는 버튼을 표시할지 지정합니다. 기본값은 true입니다.',
  ],
  [
    '전체 working-copy reset 버튼 표시. 기본값 true',
    '모든 작업 중 변경 내용을 되돌리는 버튼을 표시할지 지정합니다. 기본값은 true입니다.',
  ],
  [
    '직전 delete command 복구 버튼 표시. 기본값 true',
    '직전 삭제를 되돌리는 버튼을 표시할지 지정합니다. 기본값은 true입니다.',
  ],
  [
    'delete/undelete control 표시. 기본값 rowDeletion에 따름',
    '행 패널에 삭제·복원 버튼을 표시할지 지정합니다. 기본값은 rowDeletion 설정을 따릅니다.',
  ],
  [
    'Panel delete action 노출 범위. added면 신규행에만 표시, 기본값 all',
    '행 패널에 삭제 버튼을 표시할 범위입니다. 기본값은 all이며, added를 지정하면 새로 추가한 행에만 표시합니다.',
  ],
  [
    'Selection control 표시. 기본값 rowSelectionMode에 따름',
    '행 패널에 선택 컨트롤을 표시할지 지정합니다. 기본값은 rowSelectionMode 설정을 따릅니다.',
  ],
  [
    '화면 표시만 변환. Excel은 원래 값과 column의 numFmt 사용',
    '화면에 표시하는 값만 바꿉니다. Excel에는 원래 값과 컬럼의 numFmt를 사용합니다.',
  ],
  [
    '입력 거부 알림 문구. 미지정·빈 문자열·공백만 있으면 기본 i18n 문구 사용, 그 외에는 원문 그대로 표시',
    '입력을 거부했을 때 표시할 알림 문구입니다. 값을 지정하지 않거나 빈 문자열 또는 공백만 전달하면 기본 번역 문구를 사용합니다. 그 외에는 입력한 문구를 그대로 표시합니다.',
  ],
  [
    '입력 거부 시 테두리 pulse와 warning 알림 표시. 기본값 false',
    '입력을 거부했을 때 테두리를 깜빡이고 경고 알림을 표시할지 지정합니다. 기본값은 false입니다.',
  ],
  [
    '입력 거부 알림 표시. showRejectedInputFeedback이 true일 때 적용하며 기본값 true',
    '입력을 거부했을 때 알림을 표시할지 지정합니다. showRejectedInputFeedback이 true일 때 적용하며 기본값은 true입니다.',
  ],
  [
    '오전/오후 column 사용 여부. 기본값 false. Commit 값은 항상 24시간제 문자열',
    '오전/오후 column 사용 여부. 기본값은 false이며, commit 값은 항상 24시간제 문자열이다.',
  ],
  [
    'access token 전송 방식. 미지정 시 env 설정 또는 기존 호환을 위한 query',
    'access token 전송 방식. 미지정 시 env 설정 또는 기존 호환을 위한 query를 사용한다.',
  ],
  [
    'snackbar 없이 auth error로 처리할 resultMessage 포함 문자열 목록',
    'resultMessage에 포함될 때 snackbar 없이 auth error로 처리할 문자열 목록',
  ],
  [
    'mutation body WUSERSEQ 기본값 주입 여부',
    'mutation 요청 body에 WUSERSEQ 기본값을 넣을지 지정합니다.',
  ],
  [
    'OWP 기본 언어·namespace·번역 옵션 override. backend는 core에서 구성',
    'OWP 기본 언어·namespace·번역 옵션 override. backend는 core에서 구성한다.',
  ],
  ['content height를 채우는 skeleton 여부', 'Skeleton이 콘텐츠 영역의 높이를 채울지 지정합니다.'],
  ['viewport 전체 기준 skeleton 여부', 'Skeleton의 크기를 뷰포트 전체에 맞출지 지정합니다.'],
  [
    'false인 runtime을 생성하지 않는다. 생략 시 기존 env·실행 조건을 따른다.',
    'runtime 기능별 활성화 설정. false로 지정한 runtime은 생성하지 않으며, 생략하면 기존 env와 실행 조건을 따른다.',
  ],
  [
    '대상 query와 callback의 취소 처리가 완료될 때까지 true.',
    '취소 처리 중인지 나타냅니다. 대상 query와 callback의 취소 처리가 끝날 때까지 true입니다.',
  ],
  [
    'API Inspector dialog lazy load 또는 enter transition 진행 여부',
    'API Inspector 다이얼로그를 불러오거나 열기 전환 효과가 실행 중인지 나타냅니다.',
  ],
  [
    '닫기와 내부 동작에 같은 guard를 사용한다. 확인 UI는 Dialog가 render한다.',
    '다이얼로그를 닫을 때와 내부 동작을 실행할 때 같은 확인 절차를 적용합니다. 확인창은 다이얼로그에서 표시합니다.',
  ],
  [
    'ESC·취소 버튼의 닫기 동작을 연결한다. 생략하면 즉시 닫기 callback을 실행한다.',
    'ESC나 취소 버튼으로 닫기를 요청할 때 호출되는 callback입니다. 생략하면 닫기 callback을 바로 실행합니다.',
  ],
  [
    'dirty가 아니면 바로 실행하고, dirty면 확인 후 한 번 실행.\n실행 완료 시 true, 취소·중복 요청·실행 전 unmount 시 false. getter나 callback에서 오류가 나면 Promise가 reject된다.\ntrue는 action 실행 완료만 뜻하며 dirty나 저장 기준을 바꾸지 않음.\n실행 중 추가 요청은 false. 이미 실행 중인 callback은 unmount로 중단되지 않음.\n@param options 이 동작의 dirty override와 확인 문구',
    'dirty가 아니면 action을 바로 실행하고, dirty이면 확인 후 한 번 실행한다.\n실행이 완료되면 true를, 취소·중복 요청·실행 전 unmount 시에는 false를 반환한다. getter나 callback에서 오류가 나면 Promise가 reject된다.\ntrue는 action 실행 완료만 뜻하며 dirty나 저장 기준을 바꾸지 않는다.\n실행 중 들어온 추가 요청은 false를 반환하고, 이미 실행 중인 callback은 unmount되어도 중단되지 않는다.\n@param options 이 동작의 dirty override와 확인 문구',
  ],
  [
    'dirty가 아니면 바로 실행하고, dirty면 확인 후 한 번 실행.\n실행 완료 시 true, 취소·중복 요청·실행 전 unmount 시 false. getter나 callback에서 오류가 나면 Promise가 reject된다.\ntrue는 action 실행 완료만 뜻하며 dirty나 저장 기준을 바꾸지 않음.\n실행 중 추가 요청은 false. 이미 실행 중인 callback은 unmount로 중단되지 않음.',
    'dirty가 아니면 action을 바로 실행하고, dirty이면 확인 후 한 번 실행한다.\n실행이 완료되면 true를, 취소·중복 요청·실행 전 unmount 시에는 false를 반환한다. getter나 callback에서 오류가 나면 Promise가 reject된다.\ntrue는 action 실행 완료만 뜻하며 dirty나 저장 기준을 바꾸지 않는다.\n실행 중 들어온 추가 요청은 false를 반환하고, 이미 실행 중인 callback은 unmount되어도 중단되지 않는다.',
  ],
  [
    'body row가 container 높이를 채우도록 stretch 적용 여부',
    '본문 행이 컨테이너 높이를 채우도록 늘릴지 지정합니다.',
  ],
  [
    '명시한 footer. OwpTable에서 생략하면 canTotalCountRow에 따라 건수 footer를 표시한다.',
    '직접 지정하는 footer. OwpTable에서 생략하면 canTotalCountRow에 따라 건수 footer를 표시한다.',
  ],
  [
    'filter row 하단 구분선 두께(px). 기본값 1, 음수는 0, NaN/±Infinity는 1로 처리',
    '필터 행 하단 구분선의 두께(px)입니다. 기본값은 1이며 음수는 0, NaN과 ±Infinity는 1로 처리합니다.',
  ],
  [
    'family는 palette, 나머지는 chart.options.font와 Chart.js 기본값을 따른다.',
    '라벨 font 설정. family는 palette를, 나머지 속성은 chart.options.font와 Chart.js 기본값을 따른다.',
  ],
  [
    '기본값 4. 숫자 또는 방향별 padding을 사용한다.',
    '라벨 padding 설정. 숫자 또는 방향별 padding을 지정하며, 기본값은 4다.',
  ],
  [
    '미지정 시 재시도 버튼을 표시하지 않는다.',
    '재시도 버튼을 누르면 호출되는 callback입니다. 생략하면 재시도 버튼을 숨깁니다.',
  ],
  [
    '빈 데이터 표시는 호출자가 제어한다. 기본값 false이며 null·0·숨김 상태로 자동 판정하지 않는다.',
    '빈 데이터 안내를 표시할지 호출부에서 결정합니다. 기본값은 false입니다. null, 0 또는 숨김 상태만으로 빈 데이터 여부를 판정하지 않습니다.',
  ],
  [
    'OWP theme·HTML tooltip·interaction 기본값. 미지정 시 기존 동작을 유지한다.',
    'OWP theme·HTML tooltip·interaction 기본값을 적용하는 preset. 미지정 시 기존 동작을 유지한다.',
  ],
  [
    'auto는 단일 원형의 항목, 그 외 차트의 series를 표시한다.',
    '범례 표시 모드. auto는 단일 원형 차트에서는 항목을, 그 외 차트에서는 series를 표시한다.',
  ],
  [
    'time picker에서 오전/오후 표시 사용 여부. 통합 datetime 기본값 false, 입력·반환은 항상 24시간제',
    'time picker에서 오전/오후 표시 사용 여부. 통합 datetime 기본값은 false이며, 입력·반환은 항상 24시간제다.',
  ],
  [
    '입력 영역과 popper 사이 간격(px). 기본값 0으로 입력 영역에 붙여 표시',
    '입력 영역과 popper 사이의 간격(px)입니다. 기본값은 0이며, 이때 popper를 입력 영역에 붙여 표시합니다.',
  ],
  ['외부 표시 TextField props', '외부에 표시하는 TextField에 전달할 props'],
]);
