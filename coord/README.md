# coord/ — 세션 조율 문서

여러 Claude Code 세션(또는 사람 + Claude)이 한 저장소에서 같이 일할 때 쓰는 문서 모음.
코드가 아니라 **일하는 방식**을 담는다.

| 파일 | 언제 쓰나 |
|------|-----------|
| [SESSIONS.md](SESSIONS.md) | 세션을 2개 이상 열 때 — 누가 어떤 파일을 맡는지 먼저 적는다 |
| [DONT.md](DONT.md) | 「하면 안 되는 것」 누적 목록. 사고가 나면 여기에 한 줄 추가 |
| [handover/TEMPLATE.md](handover/TEMPLATE.md) | 세션을 끝내거나 다른 사람에게 넘길 때 인계 문서 틀 |
| [incidents/TEMPLATE.md](incidents/TEMPLATE.md) | 뭔가 잘못됐을 때 사고 기록 틀 |
| [runbook/TEMPLATE.md](runbook/TEMPLATE.md) | 되돌리기 어려운 작업(데이터 삭제·일괄 변경)을 하기 전 런북 틀 |

## 파일 이름 규칙

- 인계: `handover/YYYY-MM-DD-<주제>.md`
- 사고: `incidents/YYYY-MM-DD-<한 단어 요약>.md`
- 런북: `runbook/<작업 이름>.md`

## 원칙

- **불변 규칙은 `CLAUDE.md`**, 진행 상황은 여기(`handover/`). 섞지 않는다.
- 끝난 일은 지운다 — 이력은 `git log` 가 갖고 있다.
