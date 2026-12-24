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

## 화면 캡처

### 홈

![포트폴리오 홈 화면](public/screenshots/home.png)

### 프로젝트 목록

![프로젝트 목록](public/screenshots/projects.png)

### 프로젝트 상세

![프로젝트 상세](public/screenshots/project-detail.png)

### 프로젝트 등록 폼

![프로젝트 등록 폼](public/screenshots/project-form.png)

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
