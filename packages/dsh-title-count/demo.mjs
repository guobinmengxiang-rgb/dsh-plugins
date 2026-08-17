import { countTitle } from './count.mjs'

const sample = '别 pip 装错 dsh'
const r = countTitle(sample)
console.log(sample, r)
if (r.n !== 12) throw new Error("expected 12 code points, got " + r.n)
if (!r.ok || r.overflow !== 0 || r.limit !== 20) throw new Error("sample should pass default limit 20")

const fail = countTitle('abcdefghijklmnopqrstu', 20)
if (fail.n !== 21) throw new Error("expected 21, got " + fail.n)
if (fail.ok || fail.overflow !== 1) throw new Error("21-char string should fail limit 20")

const tt = countTitle('abcdefghijklmnopqrstu', 30)
if (!tt.ok) throw new Error("21 should pass Toutiao 30")
console.log("ok")
