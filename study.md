# 짧은 학습 메모

이 문서는 과제 구현과 함께 필요한 내용만 간단히 기록한다. 세부 내용을 한 번에 외울 필요는 없다.

## 화면 구조

- `App.jsx`: 주소에 맞춰 페이지를 선택한다.
- `pages/`: 주소별 화면이다.
- `components/`: 여러 화면에서 재사용하는 UI다.
- `hooks/`: 데이터 요청과 상태 흐름을 모아둔다.
- `lib/supabase.js`: Supabase 연결을 만든다.

## 프로젝트 목록 흐름

```text
ProjectsPage → useProjects → Supabase projects table → projects state → ProjectList → 화면
```

요청 중에는 LoadingState, 실패하면 ErrorState, 결과가 없으면 EmptyState를 보여준다.

## 프로젝트 폼 흐름

```text
사용자 입력 → onChange → form state 변경 → React 화면 갱신
저장 버튼 → 필수값 확인 → Supabase insert/update → 상세 화면으로 이동
```

폼의 값은 `useState`로 관리한다. 요청 중에는 저장 버튼이 비활성화되고, 오류가 나면 폼 안에 메시지를 표시한다.

## 주소와 상세 조회

`/projects/:id`의 `:id`는 프로젝트를 찾는 주소 값이다. `useParams()`로 id를 읽고 `useProjectDetail(id)`가 Supabase에서 해당 행을 가져온다.

## 보안 메모

현재 `supabase/setup.sql`은 로그인 없이 CRUD를 시연하도록 공개 쓰기 정책을 포함한다. 배포본에서는 누구나 예시 프로젝트를 수정하거나 삭제할 수 있으므로 공개 가능한 자료만 사용한다. 실제 서비스로 바꿀 때는 인증과 쓰기 권한 제한을 추가한다.
