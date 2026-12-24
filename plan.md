# My Portfolio React — 과제 진행 계획

이 문서는 AI/SW Basic의 React SPA 과제를 완료하기 위한 전체 작업 및 학습 계획이다. 기존 `Course/1-1/my-portfolio`는 보존하고, 이 폴더에서 별도의 React 프로젝트를 완성한다.

## 1. 만들 서비스

**서비스 이름:** My Portfolio — Engineering Meets Technology

기존 포트폴리오의 소개와 디자인 방향을 React로 옮긴다. 핵심 데이터는 포트폴리오에 소개할 **프로젝트 사례**다. 프로젝트 사례를 Supabase에 저장하고 목록·상세·등록·수정·삭제한다.

프로젝트 데이터 초안:

- 제목
- 짧은 설명
- 유형 (Professional Experience / Learning Project)
- 맡은 역할
- 배운 점 또는 결과
- 사용 기술
- 생성·수정 시각 (Supabase에서 자동 관리 가능)

공개 포트폴리오에서 보여줄 실제 경험 내용은 정확성과 공개 가능성을 확인한다. 고객명, 회사 내부 자료, 가격, 도면, 민감한 사양은 입력하지 않는다.

## 2. 과제 요구사항 추적표

| 과제 요구사항 | 이 프로젝트에서 구현할 내용 | 완료 |
|---|---|---|
| React 18 이상 | Vite + React 프로젝트 | [x] |
| 페이지 라우트 5개 이상 | 홈, 소개, 프로젝트 목록, 신규 등록, 상세, 수정, Not Found | [x] 경로 골격 |
| 목록·상세 화면 | `/projects`, `/projects/:id` | [x] 예시 데이터 화면 |
| 잘못된 주소 처리 | Not Found 화면 | [x] |
| 주요 화면 내비게이션 | 공통 헤더 메뉴 | [x] |
| 페이지·컴포넌트·훅/lib 분리 | `pages/`, `components/`, `hooks/`, `lib/` | [x] |
| 재사용 컴포넌트 8개 이상 | props 기반 UI 컴포넌트 8개 이상 | [x] |
| controlled form | 등록·수정 폼 입력을 React state로 관리 | [x] |
| 필수값 검증과 에러 표시 | 제목·설명 필수 검증 및 필드 근처 메시지 | [x] |
| 제출 중 상태 | 제출 버튼 비활성화 또는 진행 표시 | [x] |
| Supabase 원격 CRUD | Supabase 테이블 기준 CRUD | [x] API 요청 흐름 구현 및 API 확인 |
| 데이터 요청 커스텀 훅 | `useProjects`, `useProjectDetail` 등 | [x] |
| 로딩·오류·빈 상태 | 핵심 데이터 화면에서 일관된 컴포넌트 사용 | [x] |
| 이벤트 → 상태 → 렌더링 사례 3개 이상 | 입력 검증, 필터, 저장 결과 등 | [x] |
| README | 기술, 설치·실행 방법, 화면 캡처, 배포 URL | [x] 기본 안내와 화면 캡처; URL 추후 추가 |
| 외부 배포 | Vercel 및 Production 환경변수 설정 | [x] |
| GitHub 소스 공유 | 저장소에 커밋·푸시 후 URL 기록 | [x] |

현재 체크된 항목은 경로 및 초기 UI 골격 기준이다. 예시 데이터 화면은 원격 데이터 CRUD 완료로 계산하지 않는다.

## 3. 라우트 설계

| URL | 화면 | 주요 동작 |
|---|---|---|
| `/` | 홈 | 포트폴리오 소개, 대표 프로젝트 링크 |
| `/about` | 소개 | 경력, 전문 분야, 학습 중인 기술 |
| `/projects` | 프로젝트 목록 | Supabase 목록 조회, 필터, 등록 화면 이동 |
| `/projects/new` | 프로젝트 등록 | 입력·검증·제출·성공 후 상세 또는 목록 이동 |
| `/projects/:id` | 프로젝트 상세 | 주소의 id로 한 건 조회, 수정·삭제 |
| `/projects/:id/edit` | 프로젝트 수정 | 기존 데이터 입력란에 표시, 저장 후 갱신 |
| 그 외 | Not Found | 홈이나 목록으로 돌아가기 |

등록·수정은 별도 페이지 경로지만 같은 `ProjectForm` 컴포넌트를 재사용한다. 편집 모드에서는 route parameter로 id를 가져온다.

## 4. 폴더 구조 목표

```text
my-portfolio-react/
├─ public/
├─ src/
│  ├─ assets/
│  ├─ components/        # 재사용 UI와 공통 레이아웃
│  │  └─ states/         # LoadingState, ErrorState, EmptyState
│  ├─ data/              # 초기 예시 또는 정적 콘텐츠
│  ├─ hooks/             # useProjects, useProjectDetail 등
│  ├─ lib/               # Supabase client, 공통 유틸
│  ├─ pages/             # 라우트별 화면
│  ├─ App.jsx            # 라우트 정의
│  └─ main.jsx           # React 시작점
├─ .env.example          # 공개 가능한 변수 이름 예시만 기록
├─ .gitignore            # .env 제외
├─ README.md
├─ plan.md
└─ study.md              # 단계별 배운 내용과 데이터 흐름 메모
```

## 5. 학습 및 구현 순서


### 단계 1 — 개발 환경과 웹 기초 (약 8시간)

**배울 것**

- 파일·폴더, 터미널에서 현재 위치 이동
- HTML의 문서 구조, 링크, 폼, 입력 요소
- CSS 선택자, 박스 모델, flex/grid, 반응형 기초
- JavaScript 변수, 문자열, 배열, 객체, 함수, 조건문, 반복문
- npm, `package.json`, 개발 서버의 역할

**할 일**

- `npm install`로 의존성 설치
- `npm run dev`로 개발 서버 실행
- 포트폴리오 원본의 HTML/CSS/JS 구조와 React 프로젝트 구조 비교

**완료 기준**

- 로컬 사이트를 열고 파일을 고친 뒤 화면 변화가 생기는 이유를 설명한다.

### 단계 2 — React 렌더링 기초 (약 12시간)

**배울 것**

- JSX와 함수 컴포넌트
- 컴포넌트를 나누는 이유와 재사용 기준
- props: 부모가 자식에게 전달하는 값
- 배열 렌더링과 `key`
- 조건부 렌더링
- 이벤트 핸들러와 React state

**할 일**

- `SiteLayout`, `ProjectCard`, `ProjectList`의 역할을 코드와 화면에 연결해 읽는다.
- `ProjectCard`의 props를 바꾸어 같은 컴포넌트가 서로 다른 데이터를 표시하는 것을 확인한다.
- 메뉴 링크와 카드 클릭이 URL 및 화면 전환을 일으키는 흐름을 살펴본다.

**완료 기준**

- 컴포넌트, props, state 차이를 본인 코드 예시로 설명할 수 있다.

### 단계 3 — 라우팅과 UI 컴포넌트 (약 8시간)

**배울 것**

- SPA와 URL 라우팅
- React Router의 `Routes`, `Route`, `Link`, `NavLink`
- 동적 경로와 `useParams`
- 공통 레이아웃과 중첩 라우트
- 페이지 컴포넌트와 재사용 UI의 책임 구분

**할 일**

- 현재 7개 경로를 브라우저에서 하나씩 확인한다.
- 모르는 주소에서 Not Found가 나오는 경로를 읽는다.
- Loading, Error, Empty 상태 컴포넌트를 실제 데이터 요청 화면에 연결할 준비를 한다.

**완료 기준**

- 주소가 페이지 컴포넌트와 어떻게 연결되고, 상세 id가 어떻게 전달되는지 설명한다.

### 단계 4 — React 폼과 state (약 12시간)

**배울 것**

- `useState`
- controlled input (`value`와 `onChange`)
- 폼 submit 이벤트와 `preventDefault`
- 필수값·길이 검증
- 오류 메시지, 제출 중, 성공 상태 표현
- state 변경과 리렌더링

**할 일**

- `ProjectForm` 재사용 컴포넌트를 만든다.
- 신규/수정 페이지에서 제목, 설명, 유형, 역할, 배운 점, 사용 기술을 입력받는다.
- 제목과 설명이 비어 있으면 필드 옆 오류와 상단 요약을 보여준다.
- 요청 중 버튼을 비활성화하고 진행 상태를 표시한다.
- 입력 내용 일부를 미리보기로 표시한다.

**완료 기준**

- 입력값이 어디에 저장되고 입력 이벤트가 어떤 화면 변화를 만드는지 설명한다.

### 단계 5 — 비동기 JavaScript와 React effect (약 10시간)

**배울 것**

- Promise와 `async`/`await`
- `try`/`catch` 및 요청 실패 처리
- `useEffect`의 실행 시점과 dependency 배열
- 데이터 요청의 loading/success/error/empty 상태
- state 초기화와 stale response 기본 개념

**할 일**

- Supabase가 준비되기 전에는 작은 비동기 함수의 흐름을 읽고, 기존 상태 UI의 목적을 이해한다.
- 목록 데이터와 단일 데이터 요청이 각 페이지에서 어떤 상태를 보여야 하는지 설계한다.
- 데이터 조회 흐름을 커스텀 훅으로 이동할 계획을 세운다.

**완료 기준**

- effect가 언제 실행되며 URL의 id 변경이 상세 요청과 어떤 관계인지 설명한다.

### 단계 6 — Supabase와 원격 CRUD (약 14시간)

**배울 것**

- 테이블, 행, 컬럼, 고유 id 기초
- 브라우저에서 Supabase client를 사용하는 방식
- 환경변수와 `.env`
- 비동기 `select`, `insert`, `update`, `delete`
- 요청 실패 및 갱신 후 UI 반영

**할 일**

1. Supabase 프로젝트를 만들고 `projects` 테이블을 준비한다.
2. 필드를 결정한다: id, title, summary, kind, role, learning, tools, created_at.
3. 앱에서 사용할 URL 및 브라우저용 publishable key (또는 기존 anon key)를 환경변수로 설정한다.
4. `src/lib/supabase.js`에서 client를 만든다.
5. `useProjects()`와 `useProjectDetail(id)`로 조회 흐름을 분리한다.
6. 목록과 상세를 원격 데이터로 표시한다.
7. 등록 및 수정 폼에서 Supabase 요청을 보낸다.
8. 삭제 후 목록으로 이동하거나 목록 데이터를 다시 가져온다.
9. 실패, 빈 결과, 처리 중 화면을 실제 요청과 연결한다.

**완료 기준**

- 새로고침 후에도 저장한 데이터가 보이고, 등록·조회·수정·삭제가 원격 데이터에 반영된다.

### 단계 7 — 통합, 접근성, 오류 UX (약 8시간)

**배울 것**

- 의미 있는 HTML 요소와 label 연결
- `aria-live`, `role="alert"`, 키보드 포커스 기초
- 오류 메시지를 사용자가 이해할 수 있게 쓰는 방법
- 실제 클릭 → state 변경 → 화면 렌더링 추적

**할 일**

- 목록, 상세, 등록, 수정, 삭제 각 흐름의 상태 UI를 일관되게 정리한다.
- 아래 세 가지 이상의 상태 변화 지점을 문서화한다.
  - 입력값 변경 → 입력 미리보기 변경
  - 필수값 검증 실패 → 필드 오류 표시 및 제출 방지
  - 저장 성공 → 성공 안내 또는 상세/목록 이동
  - 필터 변경 → 목록 결과 변경 (추가 선택 기능)
- `study.md`에 이벤트 → state → 렌더링 흐름을 자기 말로 쓴다.

**완료 기준**

- 네트워크 지연·실패·빈 결과에서 사용자가 다음 행동을 알 수 있다.

### 단계 8 — README, 배포, 제출 정리 (약 8시간)

**배울 것**

- production build와 배포 개념
- SPA 새로고침 시 라우팅 fallback
- 배포 서비스의 환경변수 설정
- Git 기본 상태 확인, commit, push, 저장소 URL 공유

**할 일**

- README에 기능, 기술 스택, 로컬 설치/실행 명령어를 쓴다.
- GitHub에 소스를 올린다. `.env`와 키가 포함되지 않았는지 확인한다.
- Vercel 또는 Netlify에 배포하고 환경변수를 등록한다.
- 배포 URL에서 목록·상세·등록·수정·삭제 경로를 확인한다.
- 제출할 배포 URL과 GitHub 저장소 URL을 README에 기록한다.

**완료 기준**

- 다른 사람이 저장소를 받아 실행할 수 있고 외부 배포 URL에서 CRUD를 사용할 수 있다.

## 6. 컴포넌트 목록

현재 만든 재사용 컴포넌트:

1. `ButtonLink` — 목적지와 표시 문구를 받는 내부 링크 버튼
2. `Button` — 버튼 종류, 클릭 동작, disabled 상태를 받는 버튼
3. `SectionHeading` — 제목과 선택적 액션 링크를 받는 섹션 제목
4. `ProjectCard` — 프로젝트 데이터를 받아 카드로 표시
5. `ProjectList` — 프로젝트 배열을 받아 목록으로 표시
6. `ProjectForm` — 저장 동작, 데이터, 언어 문구를 받아 등록·수정 폼 표시
7. `LoadingState` — 진행 문구를 받아 로딩 표시
8. `ErrorState` — 오류 문구와 선택적 재시도 동작을 표시
9. `EmptyState` — 제목과 안내 문구를 받아 빈 결과 표시
10. `SiteLayout` — 공통 헤더, 내비게이션, footer

추가 예정:

- `TextField` 또는 `FormField` — label, 입력, 오류 메시지 재사용 (현재 폼 안에 통합됨)
- `ConfirmDialog` — 삭제 전 사용자 확인 (범위와 학습 속도에 따라 선택)
- `Toast` 또는 `Notice` — 저장/삭제 결과 안내 (선택)

## 7. 데이터와 상태 설계 목표

### 페이지/컴포넌트 상태

- 폼 입력값과 필드 오류: `ProjectForm`
- 제출 중 및 제출 실패: 폼 또는 mutation hook
- 목록 데이터, loading, error: `useProjects()`
- 상세 데이터, loading, error: `useProjectDetail(id)`
- 성공 안내: 작업을 시작한 페이지에서 관리하거나 작은 Notice 컴포넌트로 표시

목록 데이터는 목록 화면과 필요한 카드가 읽도록 아래 방향으로 props를 전달한다. 수정 폼은 URL에서 id를 읽고, id에 맞는 데이터를 hook으로 가져온다. 폼 값은 입력 폼이 관리한다.

## 8. 환경변수와 보안

- `.env`에 로컬 환경값을 둔다.
- `.gitignore`에서 `.env`가 무시되는지 확인한다. 현재 `.env`, `.env.*` 규칙이 추가되어 있다.
- `.env.example`에는 변수 이름과 예시용 빈/가짜 값만 적는다.
- Supabase의 브라우저 공개용 키만 사용한다. `service_role` key는 프론트엔드에 넣지 않는다.
- 실제 값은 GitHub에 올리지 않는다.
- 배포 서비스에도 같은 환경변수를 따로 등록한다.
- 과제 범위에서 복잡한 인증은 필수가 아니므로, 공개 CRUD에 필요한 최소한의 Supabase 설정을 선택하고 제출 전에 권한 설정이 어떻게 동작하는지 확인한다.

## 9. 지금까지 만든 것과 다음 할 일

### 시작된 항목

- [x] `my-portfolio-react`를 기존 포트폴리오와 분리해 생성
- [x] React Router 설치 및 라우트 골격 작성
- [x] 목록·상세 예시 화면
- [x] 재사용 UI 및 공통 상태 컴포넌트
- [x] README와 이 계획 문서 작성
- [x] 기존 프로필 이미지 복사

### 현재 남은 작업

1. [x] Supabase SQL과 publishable key로 연결했다.
2. [x] 임시 행으로 원격 등록·수정·삭제 API를 확인하고 임시 행을 지웠다.
3. [x] 홈, 목록, 상세, 등록 폼 화면 캡처를 README에 추가했다.
4. [x] Vercel에 배포하고 Production 환경변수를 등록했다.
5. [x] GitHub 저장소를 만들고 `main` 브랜치에 소스를 올렸다.
6. [x] 배포 URL을 README에 추가했다.

## 10. 선택 보너스 — 필수 기능 뒤에 진행

- [x] Context로 언어 상태를 전역 관리하고 선택을 저장
- [x] `React.memo`로 프로젝트 카드를 메모이제이션해 필터 변경 시 유지되는 카드의 불필요한 재렌더링을 줄임
- [x] Supabase Auth 이메일 로그인·가입과 보호 경로 추가 (코드·SQL 마이그레이션 준비; Supabase SQL Editor에서 마이그레이션 실행 필요)
- [x] 한국어/영어 화면 문구 전환
- 기존 포트폴리오의 다크 모드 확장

보너스는 필수 CRUD와 배포 흐름이 완성된 후에 진행한다.
