# REQ01-Phase02 완료 조건: 전체 폭 레이아웃과 1440px 내부 경계

[로드맵](../../ROADMAP.md) · [요구사항](../../REQUIREMENTS/REQ01.md) · [UI SPEC](../../SPEC/REQ01/ui.md)

- [x] `RootLayout`과 Header·Outlet·Footer의 외부 영역이 화면 전체 폭을 사용한다.
- [x] Header·Outlet·Footer의 내부 콘텐츠가 최대 1440px 경계와 같은 반응형 좌우 여백을 사용한다.
- [x] 전역·프로젝트 내비게이션이 Header 내부 경계를 모두 사용하고, 일반 화면과 프로젝트 이야기의 Main이 Outlet 내부 경계와 정렬된다.
- [x] 본문 가독성을 위한 내부 최대 너비와 기존 모바일 탐색·목차 동작은 유지한다.
- [x] 데스크톱 Playwright에서 전체 폭 외부 영역과 1440px 내부 경계를 수치로 확인하고 모바일에서 가로 넘침이 없는지 검증한다.
- [x] `pnpm check`, `pnpm build`, 관련 Playwright와 직접 화면 확인 결과를 [REVIEW](../../REVIEW/REQ01/Phase02.md)에 기록한다.
- [x] 검증된 레이아웃 책임과 라우트 구성을 현재 아키텍처에 반영한다.
