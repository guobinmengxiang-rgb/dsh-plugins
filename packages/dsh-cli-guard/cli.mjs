import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const execFileP = promisify(execFile)

async function listDshPaths() {
  try {
    const { stdout } = await execFileP('which', ['-a', 'dsh'], { timeout: 5000 })
    return stdout.split("\n").map((s) => s.trim()).filter(Boolean)
  } catch {
    try {
      const { stdout } = await execFileP('sh', ['-c', 'command -v dsh'], { timeout: 5000 })
      const p = stdout.trim()
      return p ? [p] : []
    } catch {
      return []
    }
  }
}

function helpText(result) {
  const out = String(result.stdout || '')
  const err = String(result.stderr || '')
  return (out + "\n" + err).trim()
}

async function dshHelp(bin) {
  try {
    const r = await execFileP(bin, ['--help'], { timeout: 8000, maxBuffer: 1024 * 1024 })
    return helpText(r) || null
  } catch (err) {
    const t = helpText(err)
    return t || null
  }
}

function classify(help) {
  const h = String(help).toLowerCase()
  const hasDoctorChat = /\bdoctor\b/.test(h) || /\bchat\b/.test(h)
  const hasWebPlugin = /\bweb\b/.test(h) || /\bplugin\b/.test(h)
  const hasOfficial = hasWebPlugin || /\bprofile\b/.test(h)
  if (hasDoctorChat && !hasWebPlugin) return 'WRONG_PYPI'
  if (hasOfficial) return 'OK_OFFICIAL'
  return 'UNKNOWN'
}

export async function checkDshCli() {
  const paths = await listDshPaths()
  if (!paths.length) {
    return { paths: [], verdict: 'UNKNOWN', reason: 'no dsh on PATH' }
  }
  const help = await dshHelp(paths[0])
  if (!help) {
    return { paths, verdict: 'UNKNOWN', reason: 'dsh --help failed or timed out (8s)' }
  }
  const verdict = classify(help)
  let reason = 'help classified as ' + verdict
  if (verdict === 'WRONG_PYPI') reason = 'help has doctor/chat and not web/plugin'
  if (verdict === 'OK_OFFICIAL') reason = 'help has web/plugin/profile'
  return { paths, verdict, reason }
}

export function formatReport(report) {
  const paths = report.paths.length ? report.paths.join(", ") : "(none)"
  return ["paths: " + paths, "verdict: " + report.verdict, "reason: " + report.reason].join("\n")
}
