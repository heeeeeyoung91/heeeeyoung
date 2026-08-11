# 디자인 토큰 매핑 테이블

Figma 디자인 시스템에서 추출한 토큰과 코드 토큰의 1:1 대응표.

| 항목 | 값 |
|---|---|
| 출처 파일 | NHN 실습 디자인시스템 (Copy) |
| fileKey | `KNcEPjTxHfsR5tdwi0SnPt` |
| node | `146:10144` (Tokens) |
| 추출 도구 | `get_variable_defs` (변수), `get_design_context` (텍스트 스타일) |
| 추출일 | 2026-08-11 |

## 네이밍 변환 규칙

**CSS 변수명 = Tailwind 네임스페이스 + Figma 경로(`/` → `-`)**
단, 경로의 첫 마디가 네임스페이스와 겹치면 생략한다.

| Figma | CSS 변수 | 유틸리티 | 비고 |
|---|---|---|---|
| `blue/700` | `--color-blue-700` | `bg-blue-700` | 네임스페이스 `--color-` 추가 |
| `bg/canvas` | `--color-bg-canvas` | `bg-bg-canvas` | 그룹명 `bg`가 이름에 남음 |
| `scale/4` | `--spacing-scale-4` | `p-scale-4` | `scale-` 유지 (아래 참조) |
| `radius/1` | `--radius-1` | `rounded-1` | 첫 마디가 네임스페이스와 중복 → 생략 |
| `Typography/Display` | — | `typography-display` | 합성 토큰이라 `@utility` 클래스 |

## 파일 구성

| 파일 | 내용 |
|---|---|
| `src/tokens/colors.tokens.css` | 색상 Primitive + Semantic |
| `src/tokens/spacing.tokens.css` | 스페이싱 18종 |
| `src/tokens/radius.tokens.css` | 라디우스 3종 |
| `src/tokens/typography.tokens.css` | 타이포 Primitive + `@utility` 10종 |
| `src/tokens/design-tokens.css` | 4청크 중립 기본값 (Figma 무관, 이전 대상) |

---

## 1. 색상

### 1-1. Primitives

| Figma | CSS 변수 | 값 |
|---|---|---|
| `blue/100` ~ `blue/900` | `--color-blue-100` ~ `-900` | `#e9f1ff` `#c8dcff` `#a6c6ff` `#84b1ff` `#609afe` `#377cf4` `#125de6` `#1446c8` `#162faa` |
| `neutral/100` ~ `neutral/900` | `--color-neutral-100` ~ `-900` | `#f9f9f9` `#f4f4f4` `#eeeeee` `#e5e5e5` `#dddddd` `#cccccc` `#aaaaaa` `#777777` `#444444`(850) `#555555`(900) |
| `red/100` ~ `red/700` | `--color-red-100` ~ `-700` | `#fff0f0` `#ffd6d6` `#ffadad` `#e14040` `#b31111` |
| `green/100` ~ `green/700` | `--color-green-100` ~ `-700` | `#f2ffe8` `#c4eed4` `#6fd395` `#1ca653` `#1a7a33` |
| `purple/100` ~ `purple/700` | `--color-purple-100` ~ `-700` | `#f6e9ff` `#e2c4ff` `#bf84f5` `#9421db` `#6b18a0` |
| `static/white` | `--color-static-white` | `#ffffff` |
| `static/black` | `--color-static-black` | `#222222` |

> `neutral/850`(#444444)이 `neutral/900`(#555555)보다 어둡다. Figma 원본 그대로 유지했다.

### 1-2. Semantics — 전부 Primitive를 `var()`로 참조

| Figma | CSS 변수 | → Primitive | 값 |
|---|---|---|---|
| `bg/canvas` | `--color-bg-canvas` | `static/white` | `#ffffff` |
| `bg/surface` | `--color-bg-surface` | `neutral/100` | `#f9f9f9` |
| `bg/subtle` | `--color-bg-subtle` | `neutral/200` | `#f4f4f4` |
| `bg/muted` | `--color-bg-muted` | `neutral/400` | `#e5e5e5` |
| `bg/inverse` | `--color-bg-inverse` | `neutral/850` | `#444444` |
| `border/subtle` | `--color-border-subtle` | `neutral/300` | `#eeeeee` |
| `border/default` | `--color-border-default` | `neutral/500` | `#dddddd` |
| `border/medium` | `--color-border-medium` | `neutral/600` | `#cccccc` |
| `border/strong` | `--color-border-strong` | `neutral/700` | `#aaaaaa` |
| `border/primary` | `--color-border-primary` | `blue/700` | `#125de6` |
| `border/caution` | `--color-border-caution` | `red/700` | `#b31111` |
| `border/inverse` | `--color-border-inverse` | `static/white` | `#ffffff` |
| `text/default` | `--color-text-default` | `static/black` | `#222222` |
| `text/primary` | `--color-text-primary` | `blue/700` | `#125de6` |
| `text/secondary` | `--color-text-secondary` | `neutral/900` | `#555555` |
| `text/disabled` | `--color-text-disabled` | `neutral/700` | `#aaaaaa` |
| `icon/default` | `--color-icon-default` | `static/black` | `#222222` |
| `icon/subtle` | `--color-icon-subtle` | `neutral/700` | `#aaaaaa` |
| `icon/accent` | `--color-icon-accent` | `blue/700` | `#125de6` |
| `icon/on-white` | `--color-icon-on-white` | `neutral/100` | `#f9f9f9` |
| `icon/tertiary` | `--color-icon-tertiary` | `neutral/500` | `#dddddd` |
| `interactive/primary` | `--color-interactive-primary` | `blue/700` | `#125de6` |
| `interactive/hover` | `--color-interactive-hover` | `blue/800` | `#1446c8` |
| `interactive/light` | `--color-interactive-light` | `blue/100` | `#e9f1ff` |
| `status/critical` | `--color-status-critical` | `red/500` | `#e14040` |
| `status/critical-surface` | `--color-status-critical-surface` | `red/100` | `#fff0f0` |
| `status/success` | `--color-status-success` | `green/500` | `#1ca653` |
| `status/success-surface` | `--color-status-success-surface` | `green/100` | `#f2ffe8` |
| `status/urgent` | `--color-status-urgent` | `purple/500` | `#9421db` |
| `status/urgent-surface` | `--color-status-urgent-surface` | `purple/100` | `#f6e9ff` |
| `status/info` | `--color-status-info` | `blue/400` | `#84b1ff` |
| `status/info-surface` | `--color-status-info-surface` | `blue/100` | `#e9f1ff` |
| `fill/default` | `--color-fill-default` | `static/black` | `#222222` |
| `fill/primary-01` | `--color-fill-primary-01` | `blue/700` | `#125de6` |
| `fill/primary-02` | `--color-fill-primary-02` | `blue/800` | `#1446c8` |
| `fill/secondary-01` | `--color-fill-secondary-01` | `neutral/800` | `#777777` |
| `fill/secondary-02` | `--color-fill-secondary-02` | `neutral/900` | `#555555` |
| `fill/tertiary-01` | `--color-fill-tertiary-01` | `neutral/100` | `#f9f9f9` |
| `fill/subtle` | `--color-fill-subtle` | `neutral/100` | `#f9f9f9` |
| `fill/muted` | `--color-fill-muted` | `neutral/400` | `#e5e5e5` |
| `fill/white` | `--color-fill-white` | `static/white` | `#ffffff` |

**코드에서는 Semantic만 사용한다.** Primitive 직접 참조는 금지 — 브랜드 색이 바뀌면 Semantic만 갈아끼우면 되기 때문이다.

---

## 2. 스페이싱

| Figma | CSS 변수 | 값 | 유틸 예 |
|---|---|---|---|
| `scale/1` | `--spacing-scale-1` | `1px` | `p-scale-1` |
| `scale/2` | `--spacing-scale-2` | `2px` | `gap-scale-2` |
| `scale/4` | `--spacing-scale-4` | `4px` | `px-scale-4` |
| `scale/5` | `--spacing-scale-5` | `5px` | |
| `scale/6` | `--spacing-scale-6` | `6px` | |
| `scale/8` | `--spacing-scale-8` | `8px` | |
| `scale/10` | `--spacing-scale-10` | `10px` | |
| `scale/11` | `--spacing-scale-11` | `11px` | |
| `scale/12` | `--spacing-scale-12` | `12px` | |
| `scale/13` | `--spacing-scale-13` | `13px` | |
| `scale/15` | `--spacing-scale-15` | `15px` | |
| `scale/16` | `--spacing-scale-16` | `16px` | |
| `scale/20` | `--spacing-scale-20` | `20px` | |
| `scale/24` | `--spacing-scale-24` | `24px` | |
| `scale/25` | `--spacing-scale-25` | `25px` | |
| `scale/26` | `--spacing-scale-26` | `26px` | |
| `scale/30` | `--spacing-scale-30` | `30px` | |
| `scale/50` | `--spacing-scale-50` | `50px` | `mt-scale-50` |

**`scale-` 접두사를 남긴 이유**: `--spacing-4`로 두면 Tailwind 기본 `p-4`(1rem = 16px)를 4px로 조용히 덮어쓴다. 게다가 hook이 `p-4`를 "기본 숫자 스케일" 위반으로 차단하므로, 정의해도 쓸 수 없는 토큰이 된다. `p-scale-4`는 차단되지 않고 Figma 변수와 1:1로 추적된다.

---

## 3. 라디우스

| Figma | CSS 변수 | 값 | 유틸 | 용도 |
|---|---|---|---|---|
| `radius/1` | `--radius-1` | `1px` | `rounded-1` | 최소 라운드 — 미세한 모서리 처리 |
| `radius/2` | `--radius-2` | `2px` | `rounded-2` | 기본 라운드 — 카드, 태그 등 |
| `radius/18` | `--radius-18` | `18px` | `rounded-18` | 큰 라운드 — 버튼, 뱃지 등 |

---

## 4. 타이포그래피

폰트: **Pretendard** (`--font-pretendard`, 유틸 `font-pretendard`)
Noto Sans KR은 숫자 강조 등 보조 용도로 제한 사용 (Figma 원본 주석).

타이포는 size·lineHeight·weight·family가 함께 움직이는 **합성 토큰**이라 CSS 변수 하나로 표현할 수 없다. 그래서 `@utility` 클래스로 생성했다. 개별 값을 따로 쓰는 것을 막고 레벨 단위로만 쓰게 하려는 의도이기도 하다.

| Figma 스타일 | 유틸리티 클래스 | Size | Weight | Line Height | 용도 |
|---|---|---|---|---|---|
| `Typography/Display` | `typography-display` | 34px | 700 | 50px | 서비스·페이지 메인 타이틀 |
| `Typography/Heading 1` | `typography-heading-1` | 22px | 400 | 34px | 섹션 대표 설명 / 서브타이틀 |
| `Typography/Heading 2` | `typography-heading-2` | 20px | 400 | 28px | 섹션 헤딩 |
| `Typography/Heading 3` | `typography-heading-3` | 19px | 700 | 34px | 모달·다이얼로그 타이틀 |
| `Typography/Heading 4` | `typography-heading-4` | 18px | 400 | 44px | 스텝 인디케이터·특수 강조 |
| `Typography/Body Large` | `typography-body-large` | 16px | 500 | 20px | 두드러진 레이블 |
| `Typography/Body Base` | `typography-body-base` | 15px | 500 | 22px | 내비게이션·버튼·폼 레이블 |
| `Typography/Body Small` | `typography-body-small` | 14px | 400 | 20px | 본문·목록 아이템 |
| `Typography/Caption Base` | `typography-caption-base` | 13px | 400 | 20px | 기본 UI 텍스트 (최다 사용) |
| `Typography/Caption Small` | `typography-caption-small` | 12px | 400 | 18px | 푸터·저작권·메타 정보 |

letter-spacing은 10개 레벨 모두 `0`이다.

### 사용 예

```tsx
<h1 className="typography-display text-text-default">NHN Cloud Console</h1>
<p className="typography-caption-base text-text-secondary">서비스 이용 안내</p>
```

---

## 5. 그림자 — 해당 없음

**이 Figma 파일에는 그림자(shadow) 변수가 정의되어 있지 않다.**
`get_variable_defs` 결과에 shadow/elevation 계열 변수가 없고, Tokens 페이지도 Typography / Color / Spacing / Radius 4개 가이드만 포함한다.

현재 `src/tokens/design-tokens.css`의 `--shadow-sm/md/lg`는 4청크에서 만든 **중립 기본값이며 Figma 출처가 아니다.** Figma에 그림자 토큰이 추가되면 `/sync-tokens`로 다시 추출해야 한다.

---

## 6. 남은 작업

1. **`design-tokens.css` 이전** — `src/App.tsx`, `src/components/Button.tsx`가 아직 4청크 중립 토큰(`--color-accent`, `--spacing-md`, `--radius-md` 등)을 참조한다. Figma 토큰으로 옮긴 뒤 `design-tokens.css`를 제거해야 토큰 소스가 하나로 정리된다.
2. **`bg-bg-*` / `text-text-*` 반복** — Figma 그룹명(`bg/`, `text/`)이 Tailwind 접두사와 겹쳐 `bg-bg-canvas` 같은 형태가 나온다. `'/' → '-'` 규칙을 그대로 지킨 결과이며, 추적성을 버리고 짧게 갈지는 별도 결정이 필요하다.
3. **Pretendard 웹폰트 로딩** — `--font-pretendard`는 폰트 패밀리만 선언한다. 실제 폰트 파일 로딩(CDN 또는 self-host)은 아직 설정되지 않았다.
