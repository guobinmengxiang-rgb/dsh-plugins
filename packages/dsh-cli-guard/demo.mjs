import { checkDshCli, formatReport } from './cli.mjs'

const report = await checkDshCli()
console.log(formatReport(report))
if (!['WRONG_PYPI', 'OK_OFFICIAL', 'UNKNOWN'].includes(report.verdict)) {
  throw new Error('unexpected verdict ' + report.verdict)
}
console.log("ok")
