# 디자인 토큰

`src/tokens/`는 이 프로젝트의 모든 시각 값에 대한 **단일 소스(SSOT)**다.
여기 정의되지 않은 시각 값은 코드에 존재할 수 없다.

## 파일 구성

| 파일 | 역할 | raw 값 |
|---|---|---|
| `design-tokens.css` | 전 그룹 기본 토큰 (`@theme`) | **허용** |
| `*.tokens.css` | 그룹별 분리 파일 (선택) | **허용** |
| 그 외 `src/` 전체 | 컴포넌트·페이지 | **금지** |

토큰이 늘어나면 `color.tokens.css`, `spacing.tokens.css`처럼 쪼갠 뒤 `src/index.css`에서 import 한다.
raw 값이 허용되는 것은 위 두 종류의 파일뿐이며, 그 밖의 파일에 hex/rgb/px가 들어가면 hook이 차단한다.

## 네이밍 규칙 — 의미 기반만

**값이 아니라 역할로 이름 짓는다.** 색상 팔레트 이름(`slate`, `blue-500`)이나 값 자체(`gray-16px`)를 이름에 쓰지 않는다.

```css
/* ✅ 역할이 이름에 드러남 */
--color-surface-subtle
--color-fg-muted
--color-accent-hover
--spacing-md

/* ❌ 팔레트·값이 이름에 박힘 */
--color-slate-900
--color-blue-500
--spacing-16px
```

이유: 브랜드 색이 파랑에서 초록으로 바뀌어도 `--color-accent`는 그대로 쓸 수 있지만, `--color-blue-500`은 이름부터 거짓말이 된다.

## 토큰 그룹과 생성되는 유틸리티

Tailwind v4의 `@theme`는 변수 이름의 네임스페이스로 유틸리티를 만든다.

| 그룹 | 변수 | 사용 예 |
|---|---|---|
| color | `--color-accent` | `bg-accent` `text-accent` `border-accent` |
| spacing | `--spacing-md` | `p-md` `px-md` `gap-md` `mt-md` |
| radius | `--radius-md` | `rounded-md` |
| typography | `--text-lg` `--font-weight-medium` | `text-lg` `font-medium` |
| shadow | `--shadow-md` | `shadow-md` |
| breakpoint | `--breakpoint-md` | `md:flex` |

## 코드에서 지켜야 할 것

1. **raw 값 금지** — `#0a0a0a`, `rgb(0,0,0)`, `13px`, `w-[13px]`
2. **Tailwind 기본 팔레트 금지** — `bg-slate-900`, `text-gray-500`
3. **Tailwind 기본 숫자 스케일 금지** — `px-4`, `gap-6`, `w-12`

세 가지 모두 `.claude/hooks/check-hardcode.mjs`가 편집 시점에 차단한다.
판정 기준 전체는 프로젝트 루트 `CLAUDE.md`의 G1을 따른다.

## 새 토큰이 필요할 때

컴포넌트를 만들다 기존 토큰으로 표현이 안 되면, **컴포넌트에 raw 값을 쓰지 말고** 토큰을 먼저 추가한다.
Figma 변수에서 오는 값이라면 `/sync-tokens` (→ `token-guardian`)로 동기화한다.

## 예외 주석

정말 불가피한 경우 줄 끝에 사유와 함께 예외를 표시할 수 있다.

```css
box-shadow: 0 0 0 1px #ff0000; /* token-exempt: 서드파티 위젯이 리터럴만 허용 */
```

**사유 없는 `token-exempt`는 예외로 인정되지 않는다.** 또한 이 주석은 hook 차단만 면제하며, G1 위반 집계에는 그대로 잡힌다 — 넘어갈 수는 있어도 빚은 남는다.
