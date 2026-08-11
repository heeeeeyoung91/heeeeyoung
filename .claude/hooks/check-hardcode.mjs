#!/usr/bin/env node
/**
 * L3 자동차단 — 하드코딩된 시각 값을 편집 시점에 막는다.
 *
 * CLAUDE.md G1의 위반 6종을 감지하고, 하나라도 걸리면 exit 2로 도구 호출을 차단한다.
 * 의존성 0, stdin으로 PreToolUse JSON을 받는다.
 *
 * exit 0 = 통과 / exit 2 = 차단(stderr가 모델에게 전달됨)
 */

const TARGET_EXT = /\.(tsx|jsx|ts|js|css)$/

/** raw 값이 허용되는 토큰 파일 */
function isTokenFile(filePath) {
  const base = filePath.split('/').pop() ?? ''
  return base === 'design-tokens.css' || base.endsWith('.tokens.css')
}

/** 줄 끝 `token-exempt: <사유>` — 사유가 있어야만 예외로 인정 */
function hasExemption(line) {
  return /token-exempt:\s*\S+/.test(line)
}

const PALETTE =
  '(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)'

/** 숫자 스케일을 검사할 접두사 — 이 목록 밖(z-10, opacity-50, duration-200 등)은 건드리지 않는다 */
const SPACING_PREFIX =
  '(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|w|h|min-w|min-h|max-w|max-h|size|inset|inset-x|inset-y|top|right|bottom|left|basis|translate-x|translate-y|scroll-m|scroll-p)'

const RULES = [
  {
    id: 'hex',
    label: 'raw hex 색상',
    re: /#[0-9a-fA-F]{3,8}\b/g,
    hint: () => 'design-tokens.css에 색 토큰을 추가하고 bg-* / text-* / border-* 유틸로 사용',
  },
  {
    id: 'color-fn',
    label: '색 함수 리터럴',
    re: /\b(?:rgba?|hsla?)\s*\(/g,
    hint: () => 'design-tokens.css의 --color-* 토큰으로 옮기고 유틸로 참조',
  },
  {
    id: 'raw-px',
    label: 'raw px 값',
    re: /\b\d+(?:\.\d+)?px\b/g,
    hint: () => '--spacing-* 또는 --radius-* 토큰으로 옮길 것',
  },
  {
    id: 'arbitrary',
    label: 'Tailwind arbitrary value',
    re: /\b[a-z][a-z0-9-]*-\[[^\]\s]+\]/g,
    hint: () => '값을 design-tokens.css에 토큰으로 등록한 뒤 이름 있는 유틸로 사용',
  },
  {
    id: 'palette',
    label: 'Tailwind 기본 팔레트',
    re: new RegExp(
      `\\b(?:bg|text|border|ring|from|to|via|fill|stroke|outline|decoration|divide|accent|caret|placeholder|shadow)-${PALETTE}-(?:50|[1-9]00|950)\\b`,
      'g',
    ),
    hint: (v) => {
      const prop = v.split('-')[0]
      const map = { bg: 'bg-surface / bg-accent', text: 'text-fg / text-fg-muted', border: 'border-border' }
      return `의미 기반 토큰으로 교체 (예: ${map[prop] ?? `${prop}-accent`})`
    },
  },
  {
    id: 'scale',
    label: 'Tailwind 기본 숫자 스케일',
    // 뒤에 `/`가 오면(w-1/2 같은 분수) 매치하지 않는다
    re: new RegExp(`\\b${SPACING_PREFIX}-\\d+(?:\\.\\d+)?\\b(?!\\/)`, 'g'),
    // 값이 0인 유틸(inset-0, min-h-0 …)은 대응하는 토큰이 존재할 수 없다. 0은 그냥 0이다.
    skip: (v) => parseFloat(v.slice(v.lastIndexOf('-') + 1)) === 0,
    hint: (v) => {
      const i = v.lastIndexOf('-')
      const prefix = v.slice(0, i)
      const n = parseFloat(v.slice(i + 1))
      const name =
        n <= 0.5 ? '3xs' : n <= 1 ? '2xs' : n <= 1.5 ? 'xs' : n <= 2 ? 'sm' : n <= 4 ? 'md' : n <= 6 ? 'lg' : n <= 8 ? 'xl' : '2xl'
      return `${prefix}-${name} 처럼 이름 있는 spacing 토큰 사용`
    },
  },
]

/** PreToolUse tool_input에서 새로 쓰일 텍스트를 모은다 */
function extractText(toolInput) {
  if (!toolInput) return ''
  if (typeof toolInput.content === 'string') return toolInput.content
  if (typeof toolInput.new_string === 'string') return toolInput.new_string
  if (Array.isArray(toolInput.edits)) {
    return toolInput.edits.map((e) => e?.new_string ?? '').join('\n')
  }
  return ''
}

function scan(text) {
  const found = []
  text.split('\n').forEach((line, idx) => {
    if (hasExemption(line)) return
    for (const rule of RULES) {
      rule.re.lastIndex = 0
      let m
      while ((m = rule.re.exec(line)) !== null) {
        if (rule.skip?.(m[0])) continue
        found.push({ line: idx + 1, value: m[0], label: rule.label, hint: rule.hint(m[0]) })
      }
    }
  })
  return found
}

function main(raw) {
  let payload
  try {
    payload = JSON.parse(raw)
  } catch {
    process.exit(0) // 입력을 못 읽으면 통과 — 차단은 확실할 때만
  }

  const filePath = payload?.tool_input?.file_path ?? ''
  if (!TARGET_EXT.test(filePath)) process.exit(0)
  if (isTokenFile(filePath)) process.exit(0)

  const violations = scan(extractText(payload.tool_input))
  if (violations.length === 0) process.exit(0)

  const lines = violations.map((v) => `  ${filePath}:${v.line}  ${v.value}  [${v.label}]\n    → ${v.hint}`)
  process.stderr.write(
    `하드코딩된 시각 값 ${violations.length}건이 감지되어 편집을 차단했습니다.\n\n` +
      `${lines.join('\n')}\n\n` +
      `모든 시각 값은 src/tokens 의 토큰만 참조해야 합니다 (CLAUDE.md G1).\n` +
      `토큰이 없으면 src/tokens/design-tokens.css 에 먼저 추가하세요.\n` +
      `불가피하면 줄 끝에 \`token-exempt: <사유>\` 를 붙일 수 있으나, G1 위반 집계에는 그대로 남습니다.\n`,
  )
  process.exit(2)
}

let input = ''
process.stdin.setEncoding('utf8')
process.stdin.on('data', (c) => (input += c))
process.stdin.on('end', () => main(input))
