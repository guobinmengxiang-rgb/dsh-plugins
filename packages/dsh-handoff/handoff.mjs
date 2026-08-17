import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

function section(body) {
  const s = body == null ? "" : String(body).trim()
  return s || '(none)'
}

export function formatHandoff(input = {}) {
  const goal = String(input.goal ?? "").trim()
  if (!goal) throw new Error('goal is required')
  const lines = [
    '# HANDOFF',
    '',
    '## Next goal / 下一趟',
    '',
    goal,
    '',
    '## Decisions / 已定',
    '',
    section(input.decisions),
    '',
    '## Open / 未决',
    '',
    section(input.open),
    '',
    '## Unwritten assumptions / 默认没写下来的',
    '',
    section(input.assumptions),
    '',
    '## Out of scope / 不要做',
    '',
    'Redact API keys, tokens, PATs, cookies, and .env values. Replace with [REDACTED]. Do not dump env. Plugin code runs on your machine.',
    '',
  ]
  return lines.join('\n')
}

export function writeHandoff(input = {}) {
  const md = formatHandoff(input)
  const dest = process.env.DSH_HANDOFF_PATH || resolve(process.cwd(), 'HANDOFF.md')
  writeFileSync(dest, md, "utf8")
  return dest
}
