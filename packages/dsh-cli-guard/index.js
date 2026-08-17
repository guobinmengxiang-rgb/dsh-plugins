import { defineTool } from '@deepseek-ai/dsh-tools'
import { checkDshCli, formatReport } from './cli.mjs'

export const name = 'dsh-cli-guard'
export const inject = ['tools']

export function apply(ctx) {
  ctx.tools.register(defineTool({
    name: 'check_dsh_cli',
    description: 'Check whether PATH dsh is official (@deepseek-ai/dsh with profile/web/plugin) or the wrong PyPI binary (doctor/chat). Never prints API keys.',
    parameters: {},
    output: {
      schema: { type: 'string' },
      render: (_args, value) => [{ type: 'text', text: value }],
    },
    async execute() {
      const report = await checkDshCli()
      return formatReport(report)
    },
  }))
}
