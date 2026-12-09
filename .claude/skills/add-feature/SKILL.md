---
name: add-feature
description: 새 기능을 추가하거나 기존 동작을 바꿀 때 쓴다. 조사 → 계획(사람 승인) → 구현 → 확인 → 검토 → 커밋 순서를 따른다.
---

# 기능 추가 순서

작은 수정(오타·한 줄 버그)이면 3·5단계를 생략해도 된다. 그 외에는 순서대로.

## 1. 조사 — `researcher` 에이전트

- 바꿀 기능과 관련된 파일·함수·사용처를 전부 찾는다.
- 예: "할 일에 마감일 추가 — Todo 타입을 쓰는 곳, localStorage 읽기/쓰기 위치 전부"

## 2. 계획 — 사람에게 보여 주고 OK 받기

아래만 짧게:

```
바꿀 파일: src/types.ts, src/useTodos.ts, src/App.tsx
바꿀 내용: (파일별 한 줄)
기존 데이터 영향: (예: 예전 저장 데이터엔 dueDate 없음 → 없으면 빈 값으로 처리)
확인 방법: npm run build + 화면에서 마감일 입력·새로고침 후 유지 확인
```

**OK 전에는 코드를 고치지 않는다.**

## 3. 구현 — `implementer` 에이전트 (또는 직접)

- 계획의 "바꿀 파일"만 넘긴다.
- 여러 세션이 동시에 일하는 중이면 `coord/SESSIONS.md` 에서 해당 파일 담당을 먼저 확인.

## 4. 확인

```bash
npm run build
git status          # 계획 외 파일이 바뀌지 않았는지
```

화면 변경이면 `npm run dev` 로 띄워 직접 확인. 못 했으면 보고에 "화면 확인 안 함".

## 5. 검토 — `reviewer` 에이전트

- 판정이 "고친 뒤 커밋"이면 3단계로 돌아간다.

## 6. 커밋 — `commit-tag` 스킬

```bash
git add -N <새 파일>                     # 새 파일이 있을 때만
git commit -o -m "feat: 할 일에 마감일 추가" -- src/types.ts src/useTodos.ts src/App.tsx
git show --stat HEAD
```

## 7. 보고

```
🦾 완료: <한 줄 요약>
- 커밋: <해시> <메시지>
- 확인: npm run build 통과 / 화면 확인 함·안 함
- 남은 것: (있으면)
🐵 push: git push
```
