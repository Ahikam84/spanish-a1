/**
 * Lists every Spanish text a unit page speaks, with the narrator for each, as JSON for spanish-audio.mjs.
 *   node scripts/unit-texts.mjs unit2-quien.html > scripts/texts-unit2.json
 * Words and their examples alternate between the two voices; dialogue lines follow the speaker.
 */
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(process.argv[2], 'utf8')
const js = html.slice(html.indexOf('<script>') + 8, html.lastIndexOf('</script>'))
const block = (a, b) => js.slice(js.indexOf(a), js.indexOf(b, js.indexOf(a)))
const data = block('/* ---------------- data ---------------- */', '/* ---------------- state ---------------- */')
const line = (name) => { const i = js.indexOf('const ' + name + '='); return i < 0 ? '' : js.slice(i, js.indexOf('\n', i)) }
const ctx = { esc: (s) => String(s) }
vm.createContext(ctx)
vm.runInContext(data + '\n' + line('PROMPTS') + '\n' + line('CHAT') + `
this.out = { VOCAB, GLOSS, VIDEOS, PRACTICE: typeof PRACTICE!=='undefined'?PRACTICE:[], DIALOG: typeof DIALOG!=='undefined'?DIALOG:[],
  PROMPTS: typeof PROMPTS!=='undefined'?PROMPTS:[], INTROS: typeof INTROS!=='undefined'?INTROS:[], numEs: typeof numEs!=='undefined'?numEs:null };`, ctx)
const { VOCAB, GLOSS, VIDEOS, PRACTICE, DIALOG, PROMPTS, INTROS, numEs } = ctx.out

// same rule as the page: "a/b" forms are spoken as "a, b"
function alts(es) {
  const out = []
  es.split(' / ').forEach((p) => { p = p.trim()
    if (p.includes('/')) { const [m, f] = p.split('/'); out.push(m); out.push(f.length <= 2 ? (/[oe]$/.test(m) ? m.slice(0, -1) + f : m + f) : f) } else out.push(p) })
  return out.map((x) => x.toLowerCase())
}
const sayForm = (t) => (t.includes('/') ? alts(t).join(', ') : t)

const list = [], seen = new Set()
// prompts are spoken with ' · ' read as ', ' (tSay); Hebrew tips are never spoken
const add = (t, v) => { t = sayForm(String(t || '').trim()).replace(/ · /g, ', '); if (!t || /[\u0590-\u05FF]/.test(t)) return; const k = t.toLowerCase(); if (seen.has(k)) return; seen.add(k); list.push([t, v]) }
const WHO = { Carlos: 'jaime', Dan: 'jaime', Cliente: 'jaime', Noa: 'carolina', Profesora: 'carolina', Recepcionista: 'carolina' }

VOCAB.forEach((c, i) => { if (c.lesson === -2) return; const v = i % 2 ? 'jaime' : 'carolina'; add(c.es, v); add(c.ex, v) }) // retired word blocks (lesson -2) are not shown
VIDEOS.forEach((vd) => vd.lines.forEach((l) => l.es && add(l.es, WHO[l.who] || 'carolina')))
DIALOG.forEach(([w, t]) => add(t, w === 'R' || w === 'N' ? 'carolina' : 'jaime'))
PROMPTS.forEach(([q, a]) => { add(q, 'jaime'); add(a, 'carolina') })
PRACTICE.flat().forEach((it) => it.say && add(it.say, 'carolina'))
INTROS.forEach((f) => { if (f) for (const m of f().matchAll(/data-say="([^"]+)"/g)) add(m[1], 'carolina') })
if (numEs) for (let n = 21; n <= 100; n++) add(numEs(n), n % 2 ? 'jaime' : 'carolina')
Object.keys(GLOSS).forEach((w, i) => add(w, i % 2 ? 'jaime' : 'carolina'))

console.log(JSON.stringify(list))
console.error(`${list.length} texts, ${list.reduce((a, [t]) => a + t.length, 0)} characters`)
