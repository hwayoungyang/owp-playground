# API와 예제 코드 연결 검수

Core·Charts·DataGrid의 예제 진입 파일, 공용 설정, JSX spread와 실제 수신 API를 대조한 검토본.
패키지 버전과 declaration/runtime hash는 `reviewed-packages.json`에 기록한 실제 설치본을 기준으로 한다. 코드 위치 검토는 공개 API와 소스의 연결 근거이며 브라우저 실행 검증을 대신하지 않는다.

2026-11-18 DataGrid 4.2.0 연동: 행 편집 툴바 예제의 `createRow`, `addPlacement`, `scrollOnAdd`를 공개 선언과 실제 설정 줄에 연결했습니다. 패키지 갱신 뒤 관련 API 링크가 크게 줄면 컴포넌트 분류부터 확인합니다. DataGrid는 호출 시그니처가 있는 인터페이스로 공개되므로 이를 상수로 분류하면 JSX props 연결이 누락됩니다. 선언 수집 테스트와 예제 링크 검사가 이 경로를 확인합니다.

2026-11-03 외부 의존성 정리: Core Query와 Charts 타입 import를 설치된 공개 re-export 경로로 전환한 4개 검토 소스를 다시 대조했습니다. QueryClient·useQueryClient의 모듈 동일성과 차트 타입 검사를 확인했고, 기존 API 전달 구간과 고유 anchor는 유지됩니다. 관련 예제 hash만 갱신하며 기존 검토 결론과 제외 항목은 보존합니다.

2026-10-30 Core 10.3.0·Charts 6.1.0·DataGrid 3.5.4 연동: Core의 Query·i18n re-export와 Charts의 공개 타입·event helper를 설치된 declaration과 대조합니다. API를 제공하는 원본 패키지와 re-export 경로를 기록하며, Core의 동명 QueryKey는 import 경로별로 구분합니다. DataGrid는 공개 선언·runtime 변경 없이 의존성이 갱신됐습니다. Components 4.0.1은 기존 참조 범위와 같은 declaration/runtime hash를 유지하며 버전만 반영합니다. Date Picker 2.1.1은 직접 설치본과 각 패키지가 참조하는 설치본을 함께 확인합니다. Components의 Playground·Knowledge 지원 확장은 포함하지 않습니다.

2026-10-27 Core 10.2.0 응답 정책: query·suspense·queryOptions의 resultCode 누락 허용과 요청별 owp/raw 반환, falsy·null·빈 성공 응답, 정책별 캐시 분리를 설치 선언·runtime 및 실제 HTTP 테스트로 대조합니다. API 요청은 모드별 응답 유형을 나누고 raw 원문을 표시합니다. 관련 패키지의 설치 버전·의존 해석·공개 소유권을 함께 확인하고 예제 hash·API 줄 링크·로컬 MCP draft를 갱신합니다.

2026-10-27 Core 10.1.0·Components 4.0.0·Charts 6.0.0·DataGrid 3.5.3 연동: 각 API의 제공 패키지와 declaration/runtime·예제 API 연결을 재검토합니다. Core 직접 구현의 hooks·utils·Inspector를 보완하고 공통 UI·외부 re-export·내부 API는 새 Core 메뉴에서 제외합니다. 변경한 예제 hash와 API anchor를 갱신하며 실제 브라우저와 로컬 MCP의 동일 draft 자료를 확인합니다.

2026-10-26 Core 8.1.0 연동: Components 3.1.1의 Dialog·PageCarded에 Core policy hook의 props와 styles를 함께 연결하고 ErrorBoundary callback·PageContent 스타일 slot을 공개 경로로 사용한다. 기존 Core adapter의 정책은 중복 적용하지 않는다. 실제 설치본의 Core·Components·Theme 선언/runtime 변경을 대조하며 소유자별 중첩 의존 계약을 별도 검토본으로 관리한다. Theme 공개 runtime export와 기존 기본 토큰을 대조한 뒤 번들에서 Theme Context를 공유한다. 테스트 실행과 브라우저 동작 확인은 사용자 검증 범위이며 자료 생성·타입·빌드 검사와 구분한다.

2026-10-25 Core 역할별 정리: Provider·앱 초기화는 시작하기에서 설명하고 실행 예제는 API·데이터 연결, 앱 상태·설정, 전역 상태·복구, UI Adapter로 분류한다. 기존 예제 ID·URL·조작·이벤트는 유지한다. API 결과·권한·Excel·페이지·검색의 표와 dialog의 저장 결과 표는 Components 공개 API를 직접 사용한다. 앱 설정 Table·FieldTable과 정책을 시연하는 Core adapter는 Core import를 유지한다. Core 고유 API와 dialog manager 타입은 이전 대상이 아니며, 검사기·Knowledge 생성은 메뉴 대신 symbol별 역할과 설치본 공개 API를 검사한다.

2026-10-25 Core 8.0.0 연동: Loading은 Components 3.1.0의 공개 API로 연결하고 Core 정책 adapter의 소유권은 유지한다. Core의 15개 진입점·5개 예제 카테고리를 보존하며 Data Router·loading lock·오류 복구의 정책용 runtime과 코드 위치를 함께 수집한다. Components 참조 선언은 전체 Playground 지원과 구분한다. Charts 5.0.2·DataGrid 3.5.1은 기존 검토본과 declaration/runtime hash이 같으며, Theme·Date Picker 등 변경된 의존성도 별도 hash으로 확인한다. 아래의 과거 검토 기록과 기존 제외 결정은 이력으로 보존한다.

2026-10-24 Core 7.1.0 추가: 시작 가이드와 14개 실행 예제의 직접 import·JSX prop·provider를 설치본 declaration과 대조. Components 이관 대상인 Table·FieldTable의 독립 예제는 제외하고 Dialog는 Core 상태 관리에 집중. `core.json`은 예외 없는 빈 검토 목록이며 연결은 AST의 실제 코드 위치에서 생성. 기존 Charts·DataGrid 검토 결론은 유지. source audit의 외부 원본 변경도 현재 계약과 대조하고 hash를 갱신. 작업 중 추가 갱신된 12개 원본은 공개 예제·옵션 설명을 Knowledge 조회로 축약한 내용이며, 기존 가이드와 계약 충돌이 없음을 독립 검토로 확인.

2026-10-22 구성별 코드 검토: Charts의 메뉴는 70개로 유지하고 97개 실행 구성을 별도 소스로 연결. 통합된 13개 메뉴의 40개 구성은 선택한 코드·데이터·이벤트·관련 API를 함께 표시. Box plot·Heatmap·Treemap의 native 비교 소스는 `examples/native/`로 유지.

`baseline.json`의 Charts 항목은 구성별 예제 ID와 원본 검토 의무에 맞춰 복원. 통합 시점의 검토·baseline·소스 hash은 `archive/charts-2026-10-22-consolidated.json`에 보존. 기존 제외 결론·DataGrid 검토 의무와 소스 hash·고유 anchor 검증은 유지.

최상위 prop은 실제 public 컴포넌트 JSX와 연결된 객체·hook 반환값을 AST로 확인해 추가. 직접 prop·literal spread·확인된 반환 객체만 연결하고 broad 타입이나 알 수 없는 rest로 prop을 추정하지 않음. 같은 API ID는 수동 검토 위치를 우선해 한 번만 발행. source 위치가 없는 기존 암시적 사용 3개는 아래의 검토 결론을 유지. 최신 연결 수와 수집 제외 항목은 생성된 `exampleLinkAudit`·`propDiagnostics`에서 확인.

2026-10-21 검수 기준:

| 대상 | 검수 전 연결 | 검수 후 연결 | 코드 위치 확인 | 명시 위치 없음 |
| --- | ---: | ---: | ---: | ---: |
| Charts | 216 | 212 | 212 | 0 |
| DataGrid | 134 | 132 | 129 | 3 |
| 전체 | 350 | 344 | 341 | 3 |

기존 미확정 120개는 위치 연결 97개, API 대상 수정 후 연결 14개, 잘못된 연관 제외 6개, 명시 위치 없이 유지 3개로 정리.
기존 위치가 있던 230개도 검토했으며, Charts의 `scales.type` 2개는 선언 대상까지 수정.

- `baseline.json`: 현재 예제 구조에 대응하는 검토 기준 연결과 위치 확인 여부. 통합 전 Charts 기준은 archive에 보존.
- `charts.json`, `datagrid.json`: 원래 API ID·label과 검토 결론, 고유 코드 구간, 전달 근거. `replace`는 실제 수신 API로 수정하고 `remove`는 관련 API 목록에서 제외.
- `sources.json`: 검토한 코드·전달 근거 파일의 SHA-256. 파일 변경 시 재검토 필요.

명시 위치 없이 유지한 3개:

| 예제 | API | 이유 |
| --- | --- | --- |
| row-actions | `OwpDataGridApi.resetChanges` | 내장 행 편집 툴바의 되돌리기 기능을 사용하며 예제에서 직접 호출하지 않음 |
| row-deletion | `OwpDataGridProps.confirmDeletedRowRemoval` | 해당 prop을 명시하지 않고 설치본 기본 동작에 의존 |
| span-export | `OwpDataGridApi.getExcelSnapshot` | 공통 Excel 버튼을 사용하며 예제에서 직접 호출하지 않음 |

사용하지 않는 연관 6개는 `custom-style/style`, `ref-changes/hasUnsavedChanges`, `grouped-bar/order`, `area/baseline`, `radar/labelOptions`, `png-export/downloadPng`.
실제 기능이 없는 것으로 해석하지 않도록, 제외 이유와 대체 사용 경로는 검토 JSON에 보존.

`pnpm knowledge:generate`는 AST 탐색 결과에 검토 결론을 적용하고 코드 위치와 해시를 계산.
검토 소스 변경, 발췌 중복·삭제, 예제 의존 범위를 벗어난 강조 대상, API 삭제, 미확정 항목의 검토 누락 시 생성 실패.
전달 근거는 같은 패키지의 runtime·registry도 참조할 수 있으며, 강조 위치는 해당 예제에서 접근 가능한 코드로 제한.
소스 hash을 자동 갱신해 검사를 통과시키지 않고 실제 전달 경로와 API 계약부터 다시 검토.

화면·API JSON·JSONL은 같은 `codeUrl`·`location`·`codeReview`를 사용.
배포 카탈로그의 API label도 검토 결과와 일치하도록 생성.
`/knowledge/example-links.json`에 전체 연결, 소속 수정·제외 이유, 전달 근거·버전·검수 집계를 제공하며 Playground 본문에는 이 메타데이터를 출력하지 않음.
