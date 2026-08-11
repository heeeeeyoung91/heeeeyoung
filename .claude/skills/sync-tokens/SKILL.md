---
name: sync-tokens
description: Figma 변수를 디자인 토큰으로 동기화하거나, 코드의 하드코딩된 값을 찾아 토큰으로 매핑한다. 새 토큰 추가가 필요할 때도 사용한다. token-guardian 에이전트를 호출한다.
---

# /sync-tokens

Figma 변수 → 토큰 동기화, 하드코딩 감지·매핑 절차.

## 라우팅 — 고정

이 스킬은 **반드시 `token-guardian` 에이전트를 호출한다.** 다른 에이전트를 고르지 않는다.

```
Agent(subagent_type: "token-guardian", prompt: <동기화 대상 또는 스캔 범위>)
```

## 절차

### 1. 목적 확인 (호출 전)
셋 중 어느 것인지 정한다:
- **Figma 변수 동기화** — Figma 파일/컬렉션 지정 필요
- **하드코딩 스캔** — 대상 경로 지정
- **새 토큰 추가** — 어떤 값이 왜 필요한지

### 2. 에이전트 호출
프롬프트에 포함할 것:
- 위 세 목적 중 어느 것인지
- Figma 출처면 URL, 스캔이면 경로 범위
- 기존 토큰과 충돌이 예상되는 이름이 있으면 명시

### 3. 결과 확인
- 추가된 토큰 이름이 **의미 기반**인가 (`--color-accent` ✅ / `--color-blue-500` ❌)
- 값이 중복되는 토큰이 생기지 않았는가
- 편집된 파일이 `src/tokens/**` 안에만 있는가

### 4. 컴포넌트 수정은 별도
`token-guardian`은 컴포넌트 코드를 고치지 않는다. 매핑 표만 돌려준다.
그 표를 들고 `/new-component`(또는 `/figma-to-code`)로 넘겨 실제 교체를 진행한다.

## 주의

- 토큰이 많아지면 `*.tokens.css`로 분리하고 `src/index.css` import를 갱신한다
- 토큰 파일은 raw 값이 허용되는 유일한 곳이다 — hook 예외 대상
- 네이밍 규칙 전문은 `src/tokens/README.md`
