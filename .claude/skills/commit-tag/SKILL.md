---
name: commit-tag
description: 커밋하거나 버전 태그를 붙일 때 쓴다. 경로 지정 커밋(git commit -o), 메시지 형식, 새 파일 처리, 태그 이름 규칙.
---

# 커밋·태그 규칙

## 커밋

### 왜 경로를 지정하나
여러 세션(또는 사람과 Claude)이 같은 작업 폴더를 쓰면 **스테이징 영역을 공유**한다.
`git add .` 후 커밋하면 다른 세션이 작업 중인 파일까지 내 커밋에 섞인다.
`git commit -o -- <경로>` 는 **지정한 경로만** 커밋하고 나머지 스테이징은 건드리지 않는다.

### 순서
```bash
git status                                   # 1. 내가 바꾼 파일 확인
git add -N src/NewThing.tsx                  # 2. 새 파일만: 경로 등록(내용은 스테이징 안 함)
git commit -o -m "feat: 요약" -- src/App.tsx src/NewThing.tsx   # 3. 경로 지정 커밋
git show --stat HEAD                         # 4. 의도한 파일만 들어갔는지 확인
```

### 메시지 형식
```
<type>: <무엇을 했는지 한 줄, 한국어 가능>

(필요하면 빈 줄 뒤에 이유·주의사항)
```

| type | 언제 |
|------|------|
| `feat` | 기능 추가·변경 |
| `fix` | 버그 수정 |
| `refactor` | 동작 변화 없는 구조 변경 |
| `docs` | 문서만 |
| `chore` | 설정·의존성·빌드 |

### 하지 않는 것
- `git add .` / `git add -A` / `git commit -a`
- 인자 없는 `git reset` (공유 스테이징 전체가 풀린다) → 대신 `git restore --staged <경로>`
- `git commit --amend` 로 이미 다른 사람이 본 커밋 고치기
- 서로 상관없는 변경을 한 커밋에 섞기

## 태그

- 형식: `vMAJOR.MINOR.PATCH` (예: `v0.3.1`)
  - PATCH: 버그 수정만 / MINOR: 기능 추가 / MAJOR: 저장 형식 변경 등 호환 깨짐
- 주석 태그로 붙인다: `git tag -a v0.3.1 -m "할 일 삭제 버그 수정"`
- 태그를 붙이기 전 `npm run build` 통과 확인.
- **태그 push 는 사람이 직접**: `git push origin v0.3.1`
- 이미 push 된 태그는 지우거나 옮기지 않는다 — 새 PATCH 태그를 붙인다.
