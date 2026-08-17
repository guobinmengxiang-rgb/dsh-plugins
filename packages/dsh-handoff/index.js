import { defineTool } from '@deepseek-ai/dsh-tools'
import { writeHandoff } from './handoff.mjs'

export const name = 'dsh-handoff'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'write_handoff',
    description: 'Write HANDOFF.md in cwd (or DSH_HANDOFF_PATH) with bilingual Next goal / Decisions / Open / Unwritten assumptions. Redact secrets. Do not dump env.',
    parameters: {
      goal: { type: 'string', required: true, description: 'Next session goal / 下一趟' },
      decisions: { type: 'string', description: 'Decisions already made / 已定' },
      open: { type: 'string', description: 'Open questions / 未决' },
      assumptions: { type: 'string', description: 'Unwritten assumptions / 默认没写下来的' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      return writeHandoff(args)
    },
  }))
}
