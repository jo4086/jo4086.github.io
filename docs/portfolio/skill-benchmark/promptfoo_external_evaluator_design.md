# Promptfoo와 외부 Evaluator: 설계와 현재 구현

> 갱신: 2026-11-26. 2026-11-21 설계 초안을 현재 코드에 맞춰 정리했다. 당시 FE-03 REST Countries는 현재 FE-01이다. 과거 실행 기록의 ID는 변경하지 않는다.

## 역할과 책임

Runner는 과제를 구현하는 Codex 실행과 산출물·시간·토큰 기록을 맡는다. 외부 Evaluator는 저장된 결과물의 복사본을 검사하고, Promptfoo는 저장 결과의 비교와 AI 코드 채점에 사용한다. 구현 에이전트의 자체 검증은 별도 활동 증거이며 외부 합격 판정을 대신하지 않는다.

현재는 `execution_completed`뿐 아니라 FE-01 기능·접근성·기술 항목도 비교한다. 자동 품질 평가와 비교는 다음 두 진입점으로 나뉜다.

| 진입점 | 처리 | 결과 |
| --- | --- | --- |
| [`compare.mjs`](./references/evaluators/compare.mjs) | 동일 실행 조건 확인 → 객관 검사 → 저장 요약을 Promptfoo provider로 전달 → JavaScript assertion | 실행 성공, 모든 비교 실행에서 판정 가능한 객관 항목, 시간·토큰의 원값과 환경별 집계 |
| [`evaluate.mjs`](./references/evaluators/evaluate.mjs) | 저장 소스 복사·해시 검증 → 객관·정적 검사 → Promptfoo `agent-rubric` → 품질 채점 | 영역별 점수·근거, 자동 총점·합격, 구현·평가기 사용량 |

`compare`의 assertion은 `pass`, `score`, `reason`을 반환한다. 자동 종합 점수는 별도 `scoring/full-quality.mjs`가 계산한다. 별도 어댑터 디렉터리는 없다.

## 현재 디렉터리

```text
evaluators/
├── compare.mjs           # 저장 실행 비교
├── evaluate.mjs          # 저장 결과 품질 평가
├── checks/
│   ├── task.mjs          # 과제 검사 분기
│   ├── countries.mjs     # FE-01 브라우저 검사·원본 검증
│   ├── frontend-common.mjs
│   ├── static.mjs        # 고정 TypeScript·ESLint 검사
│   └── ai-quality.mjs    # AI 루브릭·모델·근거 검증
├── scoring/              # 객관 진단과 자동 종합 점수
├── reports/              # 비교·품질 보고서
└── artifacts/            # 평가 복사본 필터링·해시
```

과제별 판정 항목은 [FE-01 평가 기준](./references/tasks/FE-01/evaluation/criteria.md), 공통 판정은 [평가 기준](./references/evaluators/criteria.md), 배점과 합격 계약은 [REQ01 품질 계약](./references/docs/SPEC/REQ01/quality-evaluation.md)이 소유한다. 초안의 `functional/visual/accessibility/code-quality/`, `rubric.json`, `index.ts`는 구현된 경로가 아니다.

## 평가 범위와 점수

| 영역 | 현재 수단 | 자동 총점 배점 |
| --- | --- | ---: |
| 기능 | Playwright F01–F08 | 40 |
| 접근성 | Playwright A01 키보드 조작 검사 | 15 |
| 정적 분석 | 평가기 고정 TypeScript·ESLint 설정 | 20 |
| AI 코드 품질 | Promptfoo `agent-rubric` | 25 |
| 시각 유사도 | 별도 사용자 평가 | 제외 |

공통 기술 스택·빌드는 T01–T02 합격 조건으로 검사한다. 모든 영역이 판정되고 필수 기능 100%, 기술·빌드·타입·린트 통과, 자동 총점 90점 이상이어야 자동 품질 합격이다. 미평가·오류 영역은 총점 `null`로 남긴다. 시각 검토까지 포함한 완성도와 구분한다.

초안의 기능 40·시각 25·접근성 15·코드 20 배점은 채택되지 않았다. axe-core 전반 검사와 자동 시각 채점도 현재 구현 범위가 아니다. 브라우저 검사는 DOM 역할·이름·선택자에 의존하므로 탐색 시간 초과를 실제 기능 부재와 바로 동일시하지 않는다.

AI 코드 평가 설정은 [`ai-quality.mjs`](./references/evaluators/checks/ai-quality.mjs)에 고정되어 있다. 현재 모델은 `gpt-6.1-sol`, 추론 수준은 `medium`, 루브릭은 버전 2다. 구조·가독성·유지보수성·복잡성·책임 분리의 점수와 파일·줄 근거를 검증한다. 구현 Runner의 기본 모델 `gpt-6.2-sol`과 구분한다.

## 실행과 보존 흐름

1. Runner가 환경별 독립 작업 디렉터리에서 구현하고 시도별 `run.json`과 `artifact/`를 보존한다.
2. 피드백 모드에서는 객관 진단을 이용해 같은 세션·작업 폴더에서 최대 두 번 수정한다. 기본 중단 점수 50은 자동 품질 합격 기준이 아니다.
3. 두 개 이상 실행하면 Promptfoo 비교를 수행한다. FE-01은 모든 시도의 저장 결과를 전체 품질 평가기로 전달한다.
4. 평가기는 별도 복사본에서 설치·빌드·브라우저·정적 검사를 실행하고 AI 평가용 복사본은 따로 준비한다.
5. AI 평가에 비교군 라벨·Skill 지침을 전달하지 않고 별도 홈과 읽기 전용 설정을 사용한다. 전후 소스 해시로 변경을 검사한다.
6. 평가 JSON과 Markdown 보고서를 보존하고 사용자가 별도로 시각·추가 기능 점검을 수행한다.

기본 영구 경로는 `~/.local/state/skill-benchmark/results/<과제>/run-NN/`이다. 저장소 루트의 `results/`가 아니다. 경로 설정과 복원 명령은 [Runner 안내](./references/runner/README.md)에 있다.

| 기록 | 주요 내용 |
| --- | --- |
| `result.json` | 시도·보고서·최종 ZIP의 경로 인덱스 |
| `attempts/<환경>/attempt-NN/run.json` | 실행 조건, 환경 manifest, 시간·구현 토큰, 산출물 해시 |
| `trials/<환경>/trial.json` | 피드백 시도별 진단 점수, 토큰 증분·누적값, 중단 사유 |
| `comparisons/<단계>/comparison.json`·`promptfoo.json` | 객관 비교와 Promptfoo 원본 결과 |
| `quality/evaluation.json`·`evaluation.md` | 객관·정적·AI 근거, 영역별 점수·총점, 구현 및 평가기 사용량 |
| `user-checklist.md`·`snapshots/` | 사용자 평가와 최종 복원 ZIP |

현재 평가 JSON은 `schemaVersion: 1`, `evaluator`, `entries`, `totals`를 갖는다. 각 entry에는 `objective`, `static`, `aiCode`, `quality`, `implementationUsage`, `evaluatorUsage`가 있다. 초안의 `weightedScore` 단일 필드 예시는 현재 스키마가 아니다.

저장 실행은 `pnpm run evaluate -- --result <result.json>`으로 다시 평가할 수 있다. `--skip-ai`는 AI 호출을 생략하지만 총점은 미완성으로 남는다. 재평가는 `quality/rechecks/`, 재비교는 `comparisons/rechecks/`에 추가된다. 최초 결과를 덮어쓰지 않는다.

## 공정성과 남은 한계

- 비교기는 과제·입력·manifest 해시, 모델·추론 수준, Codex 버전·옵션의 일치를 검사한다. 코드 품질 점수는 같은 평가 모델·루브릭·설정끼리 해석한다.
- 구현 토큰과 외부 AI 채점 토큰을 분리한다. 총토큰 감소만으로 비용 감소를 단정하지 않는다.
- 원본 ZIP·정답·평가 자료·AI 행동 지침은 과제 실행 입력에서 제외한다. 과거 FE-03는 원본 ZIP 해시가 일치해야 FE-01 평가를 적용한다.
- 환경 변수·작업 경로 분리는 완전한 파일 시스템 보안 격리를 보장하지 않는다. 등록 Skill과 실제 사용도 별개이며 활용 증거가 없으면 `unknown`이다.
- 자동 시각 평가, 포괄적 접근성 평가, AI 채점의 반복 변동성 분석은 남은 검증 영역이다.
- 초안 작성 당시의 FE-03 첫 실행은 모델 ID가 없고 수동 수정 기회도 비대칭이었다. 이후 FE-01 외부 점수가 생겼더라도 이 과거 조건을 소급해 동일하게 취급하지 않는다.

실제 실행별 수치와 해석은 [벤치마크 비교 분석](./references/docs/analyses/벤치마크-비교-문서.md), 프로젝트 전체 설명은 [개요](./README.md)를 참조한다.
