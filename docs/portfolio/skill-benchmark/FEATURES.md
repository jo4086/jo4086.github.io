# 주요 기능과 현재 범위

[개요로 돌아가기](./README.md)

| 기능 | 동작 | 담당·상세 안내 |
| --- | --- | --- |
| 비교 환경 준비 | Baseline·codex-workspace 필수 구성, 공개 모음별 별도 환경 설치 | [Bootstrap](./references/bootstrap/README.md) |
| 버전·환경 검증 | Git 커밋 또는 로컬 출처, 설치 Skill·콘텐츠 해시 기록·검증 | [Bootstrap](./references/bootstrap/README.md) |
| 실행 전 버전 선택 | Git 기반 codex-workspace의 원격 버전 확인 후 사용자 선택 시 교체 | [Runner](./references/runner/README.md#실행-전-codex-workspace-버전-선택) |
| 과제 관리 | ZIP 원본 보존, 공개 Git 과제 검색·등록, 허용된 초기 파일 준비 | [과제 패키지](./references/tasks/README.md) |
| 독립 반복 실행 | 같은 입력을 환경·반복별 새 작업 디렉터리에서 구현 | [Runner](./references/runner/README.md) |
| 피드백 수정 | 같은 세션·폴더에서 최대 두 번 수정, 시도별 진단 점수·사용량 보존 | [REQ01](./references/docs/REQUIREMENTS/REQ01.md) |
| 객관 비교 | 실행 성공과 공통으로 판정 가능한 항목을 Promptfoo로 비교 | [평가 기준](./references/evaluators/criteria.md) |
| 자동 품질 평가 | 기능·접근성·빌드·타입·린트·AI 코드 품질 검사 | [품질 계약](./references/docs/SPEC/REQ01/quality-evaluation.md) |
| 자체 검증 증거 기록 | 관측된 브라우저 명령·스크린샷을 외부 평가 입력과 분리 | [REQ02](./references/docs/REQUIREMENTS/REQ02.md) |
| 보관·복원·재평가 | 시도별 artifact, 최종 ZIP, JSON·Markdown 보고서 및 재평가 이력 | [Runner 저장 구조](./references/runner/README.md#작업-폴더와-저장된-결과) |

## 결과를 읽을 때의 구분

프로세스가 정상 종료됐다는 사실은 요구사항을 모두 충족했다는 뜻이 아니다. FE-01 객관 진단, 자동 품질 합격, 사용자 시각 평가는 서로 다른 판정이다. 자동 품질 평가에 빠진 영역이 있으면 총점을 만들지 않는다.

Skill 등록 목록은 설치 증거다. 실제 활용 이벤트를 검증하지 못한 경우 사용 여부는 `unknown`으로 기록한다. 실행 시간·토큰과 평가기 사용량도 분리해 보존한다.

## 아직 검증하거나 확장할 영역

공개 Skill 모음의 실제 Codex 호환성, 같은 세션의 피드백 resume 실증, Skill 활용 이벤트 매핑에는 검증이 남아 있다. 자동 시각 품질 점수와 포괄적인 접근성 검사도 현재 제공 범위가 아니다. 현재 구현을 전체 비교 실험의 완료로 보지 않으며 상세 상태는 [ROADMAP](./references/ROADMAP.md)을 따른다.
