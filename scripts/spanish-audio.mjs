/**
 * Generates ElevenLabs recordings for a unit's Spanish texts into audio/es/ (one mp3 per text)
 * and writes audio/es/index.json: { "<text, lowercased>": "audio/es/<file>.mp3" }.
 *
 *   node scripts/spanish-audio.mjs scripts/texts-unit1.json [path/to/.env.local]
 *
 * The key is read from the env file (default: C:/VocApp/.env.local) and is never written anywhere.
 * Safe to run again: clips that already exist are skipped; changing a text or its voice makes a new clip.
 */
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const [listFile, envFile = 'C:/VocApp/.env.local'] = process.argv.slice(2)
const key = (readFileSync(envFile, 'utf8').match(/^\s*ELEVENLABS_API_KEY\s*=\s*["']?([^"'\r\n]+)/m) || [])[1]
if (!key) { console.error('No ELEVENLABS_API_KEY in ' + envFile); process.exit(1) }

const MODEL = 'eleven_multilingual_v2'
const VOICES = { carolina: 'UOIqAnmS11Reiei1Ytkc', jaime: '43h7ymOnaaYdWr3dRbsS' }
// letter names and spelling are read more slowly; everything else a touch slower than normal speech
const isSpelling = (t) => /^[a-zñ ]+(, [a-zñ ]+)+$/i.test(t) && t.split(', ').every((w) => w.length <= 9)
const speedFor = (t) => (isSpelling(t) ? 0.8 : 0.92)
// a lone short word gets a full stop so it is said as a word, not swallowed
const sayText = (t) => (/[.?!…]$/.test(t) || t.includes(' ') ? t : t + '.')
// Some texts are still misread alone (the letter name "ge" comes out "dʒe"). These are recorded inside
// a Spanish carrier sentence and cut out of it using the per-character timestamps; saved as WAV.
const CARRIER = {
  'ge': 'Esta letra se llama: ',
  'ge, erre, a, ce, i, a, ese': 'Gracias se escribe así: ',
}
// Spelled-out lists end on a lone letter that the voice stretches into the next sound ("a" drifting to "o").
// They get a short closing phrase, and the clip is cut in the pause before it.
const SPELL_END = '. Ya está.'
const carrierFor = (t) => (CARRIER[t.toLowerCase()] != null || isSpelling(t) ? { prefix: CARRIER[t.toLowerCase()] || '', suffix: isSpelling(t) ? SPELL_END : '.' } : null)
// multilingual_v2 ignores language_code and guesses the language from the text, so a lone word
// like "gente" or "once" can come out English. Unspoken Spanish context around it fixes that.
// Only context *before* the text: a next_text made the voice start saying it (a trailing "mmm").
const CONTEXT = { previous_text: 'Ahora vamos a decir una palabra en español:' }
const METHOD = 'ctx2-trim1'

const outDir = join(root, 'audio', 'es')
mkdirSync(outDir, { recursive: true })
const indexFile = join(outDir, 'index.json')
const index = existsSync(indexFile) ? JSON.parse(readFileSync(indexFile, 'utf8')) : {}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// The voices often take a breath after the last word. Every clip is cut TAIL seconds after the
// last letter ends (per-character timestamps from ElevenLabs), before the breath.
const TAIL = 0.12
const lastLetterEnd = (al) => { let i = al.characters.length - 1; while (i > 0 && !/\p{L}|\p{N}/u.test(al.characters[i])) i--; return al.character_end_times_seconds[i] }

async function tts(say, voice, text, fmt, extra = {}) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICES[voice]}/with-timestamps?output_format=${fmt}`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: say, model_id: MODEL, ...extra, voice_settings: { stability: 0.6, similarity_boost: 0.8, speed: speedFor(text) } }),
    })
    if ((res.status === 429 || res.status >= 500) && attempt < 20) { await sleep(Math.min(30000, 1500 * attempt)); continue }
    if (!res.ok) throw new Error(`${res.status}: ${(await res.text()).slice(0, 300)}`)
    const j = await res.json()
    return { audio: Buffer.from(j.audio_base64, 'base64'), al: j.alignment }
  }
}

// MPEG-1 Layer III frame walker: keep whole frames that start before `until` seconds (drops the tail, no re-encoding)
const BR = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320], SR = [44100, 48000, 32000]
function mp3Until(buf, until) {
  let p = 0
  if (buf.subarray(0, 3).toString('latin1') === 'ID3') p = 10 + ((buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9])
  const start = p; let t = 0
  while (p + 4 <= buf.length) {
    if (buf[p] !== 0xff || (buf[p + 1] & 0xe0) !== 0xe0) { p++; continue }
    const br = BR[buf[p + 2] >> 4] * 1000, sr = SR[(buf[p + 2] >> 2) & 3], pad = (buf[p + 2] >> 1) & 1
    if (!br || !sr) { p++; continue }
    if (t >= until) break
    p += Math.floor((144 * br) / sr) + pad; t += 1152 / sr
  }
  return fixInfo(Buffer.concat([buf.subarray(0, start), buf.subarray(start, p)]))
}
// The first frame's Xing/Info header still states the untrimmed frame count and size; correct both.
function fixInfo(buf) {
  let t = buf.indexOf('Info'); if (t < 0) t = buf.indexOf('Xing'); if (t < 0 || t > 200) return buf
  let p = 0
  if (buf.subarray(0, 3).toString('latin1') === 'ID3') p = 10 + ((buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9])
  let frames = 0, q = p
  while (q + 4 <= buf.length) {
    if (buf[q] !== 0xff || (buf[q + 1] & 0xe0) !== 0xe0) { q++; continue }
    const br = BR[buf[q + 2] >> 4] * 1000, sr = SR[(buf[q + 2] >> 2) & 3]
    if (!br || !sr) { q++; continue }
    q += Math.floor((144 * br) / sr) + ((buf[q + 2] >> 1) & 1); frames++
  }
  const flags = buf.readUInt32BE(t + 4); let o = t + 8
  if (flags & 1) { buf.writeUInt32BE(Math.max(0, frames - 1), o); o += 4 } // the Info frame itself carries no audio
  if (flags & 2) buf.writeUInt32BE(buf.length - p, o)
  return buf
}

async function synth(text, voice) {
  const { audio, al } = await tts(sayText(text), voice, text, 'mp3_44100_64', CONTEXT)
  return mp3Until(audio, lastLetterEnd(al) + TAIL + 0.03) // + mp3 decoder delay
}

function wav(pcm, rate) {
  const h = Buffer.alloc(44)
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8); h.write('fmt ', 12)
  h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24)
  h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40)
  return Buffer.concat([h, pcm])
}

async function synthCut(text, voice, { prefix, suffix }) {
  const { audio: pcm, al } = await tts(prefix + text + suffix, voice, text, 'pcm_22050', prefix ? {} : CONTEXT)
  const rate = 22050, i = prefix.length, last = i + text.length - 1
  // start: in the pause between the prefix and the target (or the very beginning)
  const t0 = prefix ? Math.max(0, (al.character_end_times_seconds[i - 2] + al.character_start_times_seconds[i]) / 2) : 0
  // end: in the pause between the target and the closing phrase, or TAIL after the last letter
  let t1 = al.character_end_times_seconds[last] + TAIL
  if (suffix.length > 1) { const next = al.character_start_times_seconds[last + 3]; t1 = Math.min((al.character_end_times_seconds[last] + next) / 2, al.character_end_times_seconds[last] + 0.25) }
  const body = Buffer.from(pcm.subarray(Math.floor(t0 * rate) * 2, Math.min(pcm.length, Math.floor(t1 * rate) * 2)))
  const n = body.length / 2, fin = Math.min(n, Math.floor(0.012 * rate)), fout = Math.min(n, Math.floor(0.06 * rate))
  if (prefix) for (let k = 0; k < fin; k++) body.writeInt16LE(Math.round(body.readInt16LE(k * 2) * (k / fin)), k * 2)
  for (let k = 0; k < fout; k++) { const q = n - 1 - k; body.writeInt16LE(Math.round(body.readInt16LE(q * 2) * (k / fout)), q * 2) }
  return { buf: wav(body, rate), cut: `${t0.toFixed(2)}–${t1.toFixed(2)}s` }
}

const list = JSON.parse(readFileSync(listFile, 'utf8'))
let made = 0, skipped = 0, chars = 0
for (const [text, voice] of list) {
  const k = text.toLowerCase(), carrier = carrierFor(text)
  const id = carrier ? `${voice}|${MODEL}|carrier2|${speedFor(text)}|${carrier.prefix}${text}${carrier.suffix}` : `${voice}|${MODEL}|${METHOD}|${speedFor(text)}|${text}`
  const file = createHash('sha1').update(id).digest('hex').slice(0, 12) + (carrier ? '.wav' : '.mp3')
  const rel = 'audio/es/' + file
  if (existsSync(join(outDir, file))) { index[k] = rel; skipped++; continue }
  if (carrier) {
    const { buf, cut } = await synthCut(text, voice, carrier)
    writeFileSync(join(outDir, file), buf)
    process.stdout.write(`   (carrier "${carrier.prefix}…${carrier.suffix}", kept ${cut})\n`)
    chars += carrier.prefix.length + carrier.suffix.length
  } else writeFileSync(join(outDir, file), await synth(text, voice))
  index[k] = rel; made++; chars += text.length
  process.stdout.write(`${made}. [${voice}] ${text}\n`)
  writeFileSync(indexFile, JSON.stringify(index, null, 0))
}
writeFileSync(indexFile, JSON.stringify(index, null, 0))
console.log(`\nmade ${made}, already there ${skipped}, ~${chars} characters used`)
