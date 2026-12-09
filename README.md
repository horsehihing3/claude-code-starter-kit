# claude-code-starter-kit

Claude Code 로 바이브 코딩할 때 **"작업 세팅을 이렇게 하면 된다"** 를 보여 주는 시작 키트입니다.

아주 작은 예제 앱(할 일 메모) 위에 다음이 갖춰져 있습니다.

- **규칙 파일** — Claude 가 매번 읽는 프로젝트 규칙 (`CLAUDE.md`)
- **서브에이전트** — 조사 / 구현 / 검토 역할 분리 (`.claude/agents/`)
- **스킬** — 반복 작업 절차서 (`.claude/skills/`)
- **권한 설정** — 위험 명령은 묻고, 비밀 파일은 막기 (`.claude/settings.json`)
- **조율 문서** — 여러 세션 나눠 쓰기, 인계, 사고 기록, 런북 틀 (`coord/`)

앱은 일부러 작습니다. 중요한 건 앱이 아니라 **주변 세팅**입니다. 자기 프로젝트에 그대로 복사해 고쳐 쓰세요.

---

## 빠른 시작

```bash
git clone <이 저장소 주소>
cd claude-code-starter-kit
npm install
npm run dev        # http://localhost:5173
```

다른 터미널에서:

```bash
claude
```

첫 지시 예:

> CLAUDE.md 읽고, add-feature 스킬 순서대로 할 일에 「중요」 표시 기능을 추가해 줘.

단계별 사용법은 **[GUIDE.md](GUIDE.md)**, 토큰 아끼는 방법은 **[docs/TOKEN_SAVING.md](docs/TOKEN_SAVING.md)** 를 보세요.

---

## 구성

```
CLAUDE.md                     프로젝트 규칙 (답변 형식·커밋·금지·확인 방법)
GUIDE.md                      단계별 사용 안내
docs/
  TOKEN_SAVING.md             토큰 아끼는 방법 10가지
.claude/
  settings.json               권한 기본값 (아래 「권한 설정 근거」)
  agents/
    researcher.md             조사 전용 (읽기만)
    implementer.md            구현 (지정 파일만 수정, 커밋 안 함)
    reviewer.md               검토 (보고만, 수정 안 함)
  skills/
    add-feature/SKILL.md      기능 추가 순서
    deploy-brief/SKILL.md     배포 지시문 틀
    commit-tag/SKILL.md       커밋·태그 규칙
coord/
  README.md                   coord 폴더 안내
  SESSIONS.md                 세션 나눠 쓰기 규칙 + 담당표
  DONT.md                     「하면 안 되는 것」 누적 목록
  handover/TEMPLATE.md        인계 문서 틀
  incidents/TEMPLATE.md       사고 기록 틀
  runbook/TEMPLATE.md         위험 작업 런북 틀
src/                          예제 앱 (React + TypeScript, localStorage)
```

---

## 권한 설정 근거

`.claude/settings.json` 은 JSON 이라 주석을 달 수 없어 이유를 여기 적습니다.
개인 설정은 `.claude/settings.local.json` 에 두세요(`.gitignore` 에 포함).

### allow — 묻지 않고 실행

| 규칙 | 이유 |
|------|------|
| `npm run build`, `npm run dev` | 확인 절차의 핵심. 매번 물으면 확인을 건너뛰게 된다 |
| `git status` · `diff` · `log` · `show` | 읽기만 하는 명령 |
| `git add -N` | 새 파일 경로 등록만 (내용 스테이징 안 함) |
| `git commit -o` | 경로 지정 커밋은 규칙대로의 커밋. push 가 아니므로 로컬에서 되돌릴 수 있다 |

### ask — 실행 전에 사람에게 확인

| 규칙 | 이유 |
|------|------|
| `git push` | 저장소 밖으로 나간다. 원칙은 사람이 직접 |
| `git reset` · `restore` · `checkout` · `stash` · `clean` · `rebase` | 작업 중인 변경(다른 세션 포함)을 없앨 수 있다 |
| `git tag` | 태그는 배포 기준점. 의도 확인 |
| `rm` | 파일 삭제 |
| `npm install <패키지>` | 의존성 추가는 합의 사항 |
| `npm publish` | 외부 공개 |
| `ssh` · `scp` · `curl` | 외부 서버·네트워크 접근. 서버 작업은 사람 몫 |

### deny — 막음

| 규칙 | 이유 |
|------|------|
| `git push --force` / `-f` | 원격 이력 파괴. 어떤 경우에도 Claude 가 하지 않는다 |
| `.env` · `.env.*` 읽기·수정 | 비밀값이 대화 기록에 남지 않게 |
| `*.pem` · `*.key` 읽기 | 키 파일 |

> 패턴 문법과 우선순위(deny > ask > allow)는 Claude Code 공식 문서의 settings 항목을 참고하세요.

---

## 라이선스

자유롭게 복사·수정해 쓰세요.
