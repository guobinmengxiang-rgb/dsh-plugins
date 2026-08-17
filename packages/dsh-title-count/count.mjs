/**
 * Count Unicode code points. Limits people use: 20 Xiaohongshu, 30 Toutiao.
 * Node-runnable core; the dsh tool wraps the same function.
 */

export function countTitle(text, limit = 20) {
  const n = Array.from(String(text ?? "")).length
  const lim = Number(limit ?? 20)
  return { n, limit: lim, ok: n <= lim, overflow: Math.max(0, n - lim) }
}
