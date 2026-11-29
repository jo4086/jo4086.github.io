# REQ01-Phase02 검증 기록

[GOAL](../../GOAL/REQ01/Phase02.md) · [요구사항](../../REQUIREMENTS/REQ01.md) · [UI SPEC](../../SPEC/REQ01/ui.md)

## 확인 결과

- [x] `RootLayout`과 Header·Outlet·Footer 외부 영역이 화면 전체 폭을 사용한다. Header·Outlet·Footer의 내부 콘텐츠와 독립 `NotFoundLayout`의 Outlet만 최대 1440px 경계를 사용한다.
- [x] `Navigation.Global`, `Navigation.Project`, `Navigation.Toc`를 `components/navigation/`의 공개 진입점으로 묶고 기존 전역 탐색과 프로젝트 목차 동작을 유지했다.
- [x] Home·Projects·Project Detail·Blog List·Blog Detail·프로젝트 이야기의 최상위 `main`, 내비게이션, Footer 콘텐츠가 모바일 18px, `sm` 이상 32px의 좌우 여백을 공유한다. 본문과 소개 문단의 내부 읽기 폭은 유지했다.
- [x] Home의 데스크톱 제목 최대 크기를 84px에서 76px로 줄이고 내비게이션 아래 상단 간격을 약 절반으로 줄였다. Projects·Blog·About·프로젝트 이야기의 첫 콘텐츠 간격도 같은 방향으로 정리했다.
- [x] `tests/e2e/layout.spec.ts`에서 1600px 뷰포트의 Root·Header·Footer 외부 폭이 1600px이고 Navigation·Outlet·Main·Footer 내부 폭이 1440px인지 확인했다. 내부 32px 여백의 일치와 Pixel 7 대상 경로·404의 가로 넘침 없음도 검증했다.
- [x] 전체 Playwright 결과는 39건 통과, 환경 조건에 따른 3건 스킵이다. 기존 탐색·목차·라이트박스·프로젝트 상세 회귀 검증을 함께 통과했다.
- [x] `pnpm check`와 `pnpm build`가 종료 코드 0으로 통과했다. 의존성은 변경하지 않아 `pnpm check:deps`는 실행하지 않았다.
- [x] [데스크톱 Home](../../../screenshots/playwright/chromium-home.png), [모바일 Home](../../../screenshots/playwright/mobile-chromium-home.png), [데스크톱 Blog Detail](../../../screenshots/playwright/chromium-blog-detail.png), [모바일 Blog Detail](../../../screenshots/playwright/mobile-chromium-blog-detail.png), 프로젝트 목록과 이야기 화면 캡처를 확인했다. 1600px Home 캡처에서는 Header·Footer 구분선이 화면 양끝까지 이어지고 내부 콘텐츠 시작점만 정렬되는 것을 직접 확인했다.

## 참고

Playwright 실행 시 `NO_COLOR`와 `FORCE_COLOR`가 함께 설정됐다는 Node 경고가 출력됐으나 테스트 결과에는 영향을 주지 않았다. 첫 전체 실행에서는 기존 테스트가 프로젝트 상세에 전역 `About` 링크가 있다고 가정해 실패했고, 프로젝트 전용 내비게이션에서 홈으로 복귀한 뒤 전역 메뉴를 사용하는 새 동선으로 기대값을 갱신했다. 최종 전체 실행은 통과했다.
