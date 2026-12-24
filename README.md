# 이채원 포트폴리오 — React 과제

기존 정적 포트폴리오(`Course/1-1/my-portfolio`)의 소개와 디자인 방향을 참고해 만든 React 웹사이트입니다. 원본 폴더는 수정하지 않았습니다.

## 사이트

- **배포 사이트:** [my-portfolio-react-one-sage.vercel.app](https://my-portfolio-react-one-sage.vercel.app)
- **GitHub 저장소:** [Chaewon81/1-2-my_portfolio_react](https://github.com/Chaewon81/1-2-my_portfolio_react)

## 주요 기능

- 홈, 소개, 프로젝트 목록·상세, 프로젝트 등록·수정, 로그인, 찾을 수 없음 화면
- Supabase에서 프로젝트 조회·등록·수정·삭제
- Supabase Auth 이메일·비밀번호 가입과 로그인
- 로그인 사용자만 등록 가능, 본인이 만든 프로젝트만 수정·삭제 가능
- 로딩·오류·빈 목록 안내, 입력 검사, 저장 중 표시, 프로젝트 유형 필터
- 영어·한국어 전환, Context 언어 상태, `React.memo` 프로젝트 카드 최적화
- 모바일 화면에 대응하는 포트폴리오 레이아웃

## 완료한 보너스 과제

- **Context 언어 관리:** 언어 상태를 Context로 공유하고, 선택한 언어를 저장해 다시 방문해도 유지합니다.
- **React.memo 최적화:** 프로젝트 카드를 메모이제이션해 목록 필터를 바꿀 때 유지되는 카드의 불필요한 재렌더링을 줄였습니다.
- **Supabase Auth와 보호 경로:** 이메일 가입·로그인을 구현했습니다. 프로젝트 등록은 로그인한 사용자만 할 수 있고, 수정·삭제는 본인 소유 프로젝트에만 허용됩니다. 기존 프로젝트 열람은 로그인 없이 가능합니다.

## 페이지 경로와 역할

| 경로 | 화면 역할 |
| --- | --- |
| `/` | 소개 문구와 최신 프로젝트 2개를 보여줍니다. |
| `/about` | 경력과 관심 분야를 소개합니다. |
| `/projects` | 프로젝트 전체 목록과 유형별 필터를 보여줍니다. |
| `/projects/:id` | 선택한 프로젝트의 설명, 역할, 학습 내용과 도구를 보여줍니다. |
| `/login` | 이메일 계정 가입과 로그인을 제공합니다. |
| `/projects/new` | 로그인한 사용자가 새 프로젝트를 등록합니다. |
| `/projects/:id/edit` | 로그인한 소유자가 자신의 프로젝트를 수정합니다. |
| 그 외 경로 | `NotFoundPage`에서 404 안내를 보여줍니다. |

`App.jsx`의 `BrowserRouter`가 주소에 맞는 페이지를 고르고, 공통 헤더와 푸터를 가진 `SiteLayout`의 `<Outlet />`에 페이지를 렌더링합니다. 등록·수정 주소는 `RequireAuth`가 로그인 여부를 확인하며, 수정·삭제 소유권은 화면과 Supabase RLS 정책에서 각각 확인합니다.

## 데이터와 화면 상태 흐름

1. 홈과 프로젝트 목록은 `useProjects`를 사용합니다. 화면이 처음 열릴 때 `useEffect`가 `refresh()`를 호출해 Supabase에서 최신순으로 데이터를 읽습니다. 상세 화면은 URL의 ID를 `useProjectDetail`에 전달해 한 건만 조회합니다.
2. 요청 중에는 `loading`이 참이므로 `LoadingState`를 표시합니다. 요청 성공 시 데이터와 오류 상태를 갱신합니다. 데이터가 비어 있으면 `ProjectList`가 `EmptyState`를 표시하고, 요청에 실패하면 `ErrorState`와 다시 시도 버튼을 보여줍니다.
3. `ProjectForm`은 입력값을 자체 `form` state에 보관합니다. 입력 이벤트는 `setForm`으로 해당 필드를 갱신하고 React가 변경된 화면을 다시 그립니다. 필드 오류와 이전 요청 오류도 입력에 맞춰 지웁니다. 제목과 짧은 설명이 비어 있으면 제출을 막고, 저장 요청 중에는 버튼을 비활성화합니다.
4. 생성·수정은 `ProjectForm` → `ProjectFormPage` → `useProjects` → Supabase 순서로 전달됩니다. 생성 요청에는 로그인 사용자 ID도 저장합니다. 삭제는 상세 화면에서 확인 창을 거친 뒤 `useProjects`가 Supabase에 요청합니다. Supabase RLS가 소유자 ID가 일치하는 변경만 허용합니다.

## 폴더와 컴포넌트 역할

- `pages/`에는 URL 단위 화면을 둡니다. 각 페이지는 데이터를 읽고 필요한 공통 UI를 조합합니다.
- `components/`에는 여러 페이지에서 쓸 UI를 둡니다. 버튼, 프로젝트 카드·폼·목록, 공통 레이아웃과 접근 제어가 여기에 있습니다. 재사용 컴포넌트는 11개이며, 화면 역할이 달라지는 기준으로 나눴습니다.
- `components/states/`의 상태 컴포넌트는 비동기 화면 표현을 재사용합니다.
- `hooks/`에는 데이터 요청과 UI에서 공유할 상태 동작을 둡니다. 페이지 JSX가 Supabase 호출과 요청 상태 처리를 직접 반복하지 않게 분리했습니다.
- `context/`에는 인증과 언어처럼 화면 여러 곳에서 공유할 전역 상태를 둡니다.

| 공통 상태 컴포넌트 | 사용 화면 | 표시 시점 |
| --- | --- | --- |
| `LoadingState` | 홈, 목록, 상세, 수정 화면 | 데이터 요청 중 |
| `ErrorState` | 홈, 목록, 상세, 폼, 로그인 | 조회나 저장 요청 실패 |
| `EmptyState` | 홈, 프로젝트 목록 | 조회 성공 후 표시할 프로젝트가 없을 때 |

데이터 훅의 책임은 `useProjects`가 목록 조회와 생성·수정·삭제, `useProjectDetail`이 ID 기준 단건 조회입니다. 예를 들어 목록 필터를 바꿔도 데이터 요청 로직은 `ProjectsPage` 안에 복사하지 않고, 화면은 훅이 돌려준 배열을 필터링해 렌더링합니다.

## Props와 state 예시

`ProjectFormPage`는 `ProjectForm`에 `project`, `mode`, `onSave`, `t`를 props로 전달합니다. 이는 부모가 결정해 자식에게 건네는 값과 동작입니다. 반면 사용자가 아직 입력 중인 제목·설명은 `ProjectForm`의 `useState`에 둡니다. 입력 이벤트에서 `setForm((current) => ({ ...current, [name]: value }))`가 새 객체를 만들면 React가 컴포넌트를 다시 렌더링하고, input의 `value`가 새 state를 표시합니다. 같은 입력 이벤트에서 해당 필드 오류와 이전 요청 오류도 지웁니다.

## Supabase 연동을 선택한 이유와 권한

Supabase는 PostgreSQL 테이블, 브라우저에서 사용할 수 있는 API, 이메일 인증을 한 서비스에서 제공해 이 과제의 원격 CRUD와 로그인 기능을 연결하기 적합했습니다. 연결 과정에서는 Vite 환경변수와 테이블 RLS 정책을 함께 맞춰야 했습니다. Publishable key만으로는 쓰기 권한이 생기지 않기 때문에, SQL에서 공개 읽기는 허용하고 등록·수정·삭제는 인증 사용자와 `user_id`가 일치할 때만 허용하도록 구성했습니다. 기존 예시 데이터는 `user_id`가 비어 있어 공개 열람은 되지만 계정으로 변경할 수 없습니다.

## 화면 캡처

### 홈

![포트폴리오 홈 화면](public/screenshots/home.png)

### 프로젝트 목록

![프로젝트 목록](public/screenshots/projects.png)

### 프로젝트 상세

![프로젝트 상세](public/screenshots/project-detail.png)

### 프로젝트 등록 폼

![프로젝트 등록 폼](public/screenshots/project-form.png)

### 배포 CRUD 캡처

로그인한 상태에서 배포 사이트의 프로젝트 등록, 목록, 상세, 삭제 후 화면을 캡처했습니다. 아래 캡처는 모두 테스트 프로젝트 `test`를 사용합니다.

| 단계 | 캡처 |
| --- | --- |
| 등록 폼 입력 | ![테스트 프로젝트 등록 폼](public/screenshots/project-create-form.png) |
| 등록 후 목록에서 확인 | ![등록된 테스트 프로젝트가 표시된 목록](public/screenshots/project-create-result.png) |
| 상세 화면에서 수정·삭제 메뉴 확인 | ![수정과 삭제 메뉴가 있는 테스트 프로젝트 상세](public/screenshots/project-detail-actions.png) |
| 삭제 후 목록에서 사라짐 확인 | ![테스트 프로젝트 삭제 후 목록](public/screenshots/project-delete-result.png) |

원격 API로 수정 요청도 확인했고 임시 데이터는 정리했습니다. 현재 보관된 화면 캡처에는 수정 폼을 저장한 뒤의 결과 화면은 포함되어 있지 않습니다.

## 로컬 실행

1. Node.js LTS를 설치합니다.
2. 프로젝트 폴더에서 패키지를 설치합니다.

   ```bash
   npm install
   ```

3. Supabase SQL Editor에서 기존 데이터베이스라면 [`supabase/auth-migration.sql`](supabase/auth-migration.sql)을 실행합니다. 새 데이터베이스라면 [`supabase/setup.sql`](supabase/setup.sql)을 실행합니다. 이 설정은 기존 프로젝트를 누구나 읽을 수 있게 두고, 로그인 사용자는 자기 프로젝트만 변경할 수 있게 합니다. 현재 과제 Supabase에는 이 설정을 적용했습니다.
4. `.env.example`을 복사해 `.env`를 만들고 Supabase URL과 Publishable key를 입력합니다.

   ```env
   VITE_SUPABASE_URL=https://프로젝트-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_공개키
   ```

5. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

## 계정 만들기

사이트에서 **로그인 → 계정 만들기**를 선택하고 이메일과 비밀번호를 입력합니다. Supabase의 이메일 확인이 켜져 있으면 받은편지함에서 확인을 마친 후 로그인합니다. 로그인하면 프로젝트 등록 메뉴가 나타납니다. 예전 예시 프로젝트는 기존 데이터로 보존되며 계정에서 수정·삭제할 수 없습니다.

## 과제 확인

```bash
npm run lint
npm run build
```

환경변수 파일은 Git에 올리지 않습니다. Supabase의 Publishable key는 브라우저용 키이며, 데이터 접근 권한은 SQL의 RLS 정책으로 제한합니다.
