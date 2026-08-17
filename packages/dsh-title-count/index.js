import { defineTool } from '@deepseek-ai/dsh-tools'
import { countTitle } from './count.mjs'

export const name = 'dsh-title-count'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'count_title',
    description: 'Count Unicode code points in text. Limits people use: 20 Xiaohongshu, 30 Toutiao. Default limit 20.',
    parameters: {
      text: { type: 'string', required: true, description: 'Text to count (Unicode code points)' },
      limit: { type: 'number', description: 'Max allowed length (default 20 Xiaohongshu; use 30 for Toutiao)' },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute(args) {
      const limit = args.limit == null ? 20 : Number(args.limit)
      return JSON.stringify(countTitle(args.text, limit))
    },
  }))
}
