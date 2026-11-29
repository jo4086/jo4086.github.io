# 기술 스택

[개요로 돌아가기](./README.md)

## 벤치마크 도구

현재 선언은 [루트 package.json](./references/package.json)을 기준으로 한다. 아래 이유는 구현에서 각 기술이 맡는 역할을 설명하며 별도 성능 우위를 주장하지 않는다.

| 기술 | 현재 구성 | 역할과 사용 이유 |
| --- | --- | --- |
| Node.js·JavaScript ESM | `.mjs`, Node.js 22.22 이상 안내 | 파일·프로세스·JSON 처리를 중심으로 CLI를 구성하고 별도 TypeScript 빌드 없이 실행 |
| pnpm | 의존성 및 명령 관리 | 잠금 파일 기반 설치, Node.js 과제의 패키지 매니저 통일 |
| Codex CLI | Runner의 비대화형 실행 | 같은 실행 옵션으로 구현을 요청하고 JSONL 이벤트·토큰을 수집 |
| Promptfoo | 0.126.0 | 저장 실행의 assertion 비교와 `agent-rubric` AI 채점 |
| Codex SDK | 0.167.0 | Promptfoo의 Codex 평가 provider 지원 |
| Playwright·Chromium | 루트 Playwright `^1.65.1` | 외부 브라우저 기능·키보드 검사, 에이전트 자체 검증 조건 제공 |
| ESLint·typescript-eslint | 9.39.5·8.56.0 | 참가자 설정과 분리된 평가기 고정 린트 검사 |
| Node.js test runner | `node --test` | Bootstrap·Tasks·Runner·Evaluators의 모듈·통합 테스트 |
| Git·zip·unzip·flock | 시스템 도구 | 설치 출처 고정, 원본·결과 보관·복원, 실행 번호와 환경 변경 잠금 |

구현 기본 모델은 `gpt-6.2-sol`, 코드 채점 모델은 `gpt-6.1-sol`·`medium`이다. 각각 [Runner](./references/runner/README.md)와 [AI 평가 설정](./references/evaluators/checks/ai-quality.mjs)에서 관리한다. 기록된 모델과 실행 옵션을 비교해야 하며 현재 기본값을 과거 실행에 소급 적용하지 않는다.

## 과제 앱의 기술

평가 대상 앱은 도구 자체와 다른 기술 스택이다. [공통 기술 사양](./references/tasks/shared/frontend/technical-spec.md)과 [초기 package.json](./references/tasks/shared/frontend/template/package.json)이 기준이다.

| 기술 | 공통 입력 | 목적 |
| --- | --- | --- |
| React | 19 | 동일한 UI 구현 기반 |
| TypeScript | `^5.5.3` | 타입 검사 가능한 구현 |
| Vite | `^6.0.0` | 개발 서버·빌드 |
| Tailwind CSS | v4 | 공통 스타일 도구 조건 |
| pnpm | 템플릿 `pnpm@12.5.1` | 설치·실행 방식 통일 |
| Playwright | 1.65.1 | 구현 에이전트가 선택적으로 자체 브라우저 검증 |

컴포넌트 구조·상태 관리·스타일 파일 배치는 고정하지 않는다. Skill의 영향으로 생성 구조가 어떻게 달라지는지도 관찰 대상이기 때문이다. 실제 설치 버전은 잠금 파일과 실행 기록으로 확인한다.
