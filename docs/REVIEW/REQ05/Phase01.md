# REQ05-Phase01 검증 기록

[GOAL](../../GOAL/REQ05/Phase01.md) · [요구사항](../../REQUIREMENTS/REQ05.md) · [통합 SPEC](../../SPEC/REQ05/portfolio-integration.md)

- [x] [프로젝트 데이터](../../../src/features/portfolio/projects.ts)에 Skill Benchmark 카드와 JavaScript·Node.js·Promptfoo·Playwright 필터 값을 추가했다. Playwright에서 Promptfoo 필터로 카드를 찾고 `/projects/skill-benchmark` 이동을 확인했다.
- [x] [설명 데이터](../../../src/features/portfolio/projectStories.ts)와 [고정 경로](../../../src/router/config.tsx)를 추가했다. 기존 [상세 이야기 화면](../../../src/features/portfolio/ProjectStoryPage.tsx)을 재사용해 문제·역할·프로젝트 연결·Bootstrap→Runner→Evaluator 구조·실행 흐름·현재 결과와 한계를 표시한다.
- [x] 데스크톱과 Pixel 7 에뮬레이션에서 목차의 `구조 이해하기`를 선택했을 때 해당 절에 초점이 이동하고 가로 넘침과 페이지 오류가 없음을 확인했다. [데스크톱 화면](../../../screenshots/playwright/chromium-skill-benchmark.png)과 [모바일 화면](../../../screenshots/playwright/mobile-chromium-skill-benchmark.png)을 직접 확인했다.
- [x] [PDF HTML 원고](../../portfolio/resume.html)에 세 번째 프로젝트와 기술을 추가하고 [배포 PDF](../../../public/portfolio.pdf)와 [편집용 PDF](../../portfolio/portfolio-draft.pdf)를 다시 만들었다. PDF 객체에서 A4 `MediaBox`, 1페이지, 태그 구조·한국어 언어·ToUnicode 문자 매핑과 세 상세 URL의 링크 주석 6개를 확인했다. 동일 원고의 A4 렌더링에서 잘림·겹침 없이 세 프로젝트를 직접 확인했다.
- [x] `pnpm check`와 `pnpm build`가 통과했다. `tests/e2e/portfolio-stories.spec.ts`와 `tests/e2e/site.spec.ts`의 데스크톱·모바일 Chromium 16개가 통과했다. 실행 중 `NO_COLOR`가 `FORCE_COLOR` 때문에 무시된다는 경고가 있었으나 검사 실패는 없었다.
- [x] [현재 아키텍처](../../architecture.md)에 세 번째 고정 경로, 이야기 데이터 소유권과 PDF 범위를 반영했다.

PDF의 태그·문자 매핑 구조는 확인했지만 실제 스크린 리더 낭독과 배포된 URL은 검증하지 않았다. 공개 배포는 이번 요청 범위에 포함되지 않았다.
