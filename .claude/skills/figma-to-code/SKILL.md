---
name: figma-to-code
description: Figma 디자인을 React 컴포넌트로 구현한다. Figma URL이나 노드 ID가 주어졌을 때 사용한다. figma-implementer 에이전트를 호출한다.
---

# /figma-to-code

Figma 디자인 → 코드 변환 절차.

## 라우팅 — 고정

이 스킬은 **반드시 `figma-implementer` 에이전트를 호출한다.** 다른 에이전트를 고르지 않는다.

```
Agent(subagent_type: "figma-implementer", prompt: <Figma URL/노드 ID + 요구사항>)
```

## 절차

### 1. 입력 확인 (호출 전)
- Figma URL 또는 노드 ID가 있는가? **없으면 에이전트를 부르지 말고 사용자에게 먼저 묻는다.**
- 어느 노드를 구현할지 특정되었는가? 파일 전체를 통째로 넘기지 않는다.

### 2. 에이전트 호출
아래를 프롬프트에 포함한다:
- Figma URL(노드 ID 포함)
- 구현 대상 컴포넌트 이름과 배치 경로
- 필요한 변형·상태 (알고 있다면)

### 3. 결과 확인
에이전트가 돌려준 결과에서 확인할 것:
- 새로 만든 파일과 스토리 파일 경로
- 사용한 토큰 목록, 새로 필요했던 토큰이 있는지
- 빌드·린트 통과 여부

### 4. 검증 게이트
구현이 끝나면 **`/review-design`으로 넘긴다.** 이 스킬 안에서 완료를 선언하지 않는다.

## 주의

- 새 토큰이 필요하다고 보고되면 `/sync-tokens`를 먼저 돌린 뒤 재구현한다
- `figma-implementer`는 토큰 파일을 편집하지 않는다 — 설계상 그렇다
