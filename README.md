# 이채원 포트폴리오 — React 과제

기존 정적 포트폴리오(`Course/1-1/my-portfolio`)의 소개와 디자인 방향을 참고해 만든 React 웹사이트입니다. 원본 폴더는 수정하지 않았습니다.

## 사이트

- **배포 사이트:** [my-portfolio-react-one-sage.vercel.app](https://my-portfolio-react-one-sage.vercel.app)
- **GitHub 저장소:** [Chaewon81/1-2-my_portfolio_react](https://github.com/Chaewon81/1-2-my_portfolio_react)

## 주요 기능

- 홈, 소개, 프로젝트 목록, 상세, 등록, 수정, 찾을 수 없음 페이지
- Supabase 원격 데이터 목록·상세 조회와 등록·수정·삭제
- 제목과 설명 필수 입력 검사, 저장 중·오류 상태 표시
- 로딩·오류·빈 목록 안내와 프로젝트 유형 필터
- 영어/한국어 화면 전환 및 선택 언어 저장
- Context 전역 언어 상태와 `React.memo` 프로젝트 카드 최적화
- 화면에서 사용하는 공통 React 컴포넌트와 데이터 훅 분리

## 화면 캡처

### 홈

![포트폴리오 홈 화면](public/screenshots/home.png)

### 프로젝트 목록

![Supabase 데이터가 표시된 프로젝트 목록](public/screenshots/projects.png)

### 프로젝트 상세

![프로젝트 상세와 가독성을 개선한 기술 목록](public/screenshots/project-detail.png)

### 프로젝트 등록

![프로젝트 등록 폼](public/screenshots/project-form.png)

## 사용 기술

React, Vite, React Router, Supabase, CSS

## 로컬 실행 방법

1. Node.js LTS를 설치합니다.
2. 터미널에서 이 폴더로 이동해 패키지를 설치합니다.

   ```bash
   npm install
   ```

3. Supabase 대시보드의 SQL Editor에서 [`supabase/setup.sql`](supabase/setup.sql) 내용을 실행해 `projects` 테이블과 예시 데이터를 만듭니다.
4. `.env.example`을 복사해 `.env` 파일을 만들고 Supabase 프로젝트 URL과 Publishable key를 입력합니다.

   ```env
   VITE_SUPABASE_URL=https://내-프로젝트-id.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_내-공개키
   ```

5. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

6. 터미널에 표시되는 로컬 주소를 브라우저에서 엽니다.

## Supabase 데이터 정책 안내

과제에서 로그인 없이 CRUD를 시연할 수 있도록 SQL에 공개 쓰기 정책을 포함했습니다. 배포 사이트에 접근할 수 있는 누구나 프로젝트를 조회·추가·수정·삭제할 수 있으므로, 공개해도 되는 예시 내용만 저장합니다. 실제 서비스로 운영할 때는 로그인과 쓰기 권한 제한을 추가해야 합니다.

`.env` 파일은 GitHub에 올리지 않습니다. `.gitignore`에서 `.env`를 제외하며, Vercel 배포 환경에는 Supabase 환경변수를 별도로 등록했습니다.
