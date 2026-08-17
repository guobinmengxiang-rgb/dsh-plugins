import { mkdtempSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { writeHandoff } from './handoff.mjs'

const dir = mkdtempSync(join(tmpdir(), 'dsh-handoff-'))
const dest = join(dir, 'HANDOFF.md')
process.env.DSH_HANDOFF_PATH = dest

const path = writeHandoff({
  goal: 'Ship dsh-plugins collection',
  decisions: 'Three tiny no-build packages in one repo',
  open: 'Whether dump-config shows each layer',
  assumptions: 'Official CLI is @deepseek-ai/dsh, not PyPI',
})
const text = readFileSync(path, "utf8")
if (!text.includes('Ship dsh-plugins collection')) throw new Error('goal missing')
if (!text.includes('Next goal / 下一趟')) throw new Error('missing Next goal header')
if (!text.includes('Decisions / 已定')) throw new Error('missing Decisions header')
if (!text.includes('Open / 未决')) throw new Error('missing Open header')
if (!text.includes('Unwritten assumptions / 默认没写下来的')) throw new Error('missing assumptions header')
if (!text.includes('Redact')) throw new Error('missing redact note')
console.log("wrote", path)
console.log(text)
console.log("ok")
