"""Build a unit page on the shared framework, using an earlier unit's page as the template.
usage: python -I scripts/build-unit.py scripts/unit4.json
The json gives: n, es (unit title), out, template (an earlier unit page), data, app, extra (PROMPTS/CHAT lines),
segs, board, noun, conf, prev {url, es}, optional css. Recordings are added afterwards with embed-audio.py."""
import json, re, sys
cfg = json.load(open(sys.argv[1], encoding='utf-8'))
s = open(cfg['template'], encoding='utf-8').read()
data = open(cfg['data'], encoding='utf-8').read()
app = open(cfg['app'], encoding='utf-8').read()
extra = open(cfg['extra'], encoding='utf-8').read().split('\n')
n, es = cfg['n'], cfg['es']

def sub(pat, new, flags=0, count=1):
    global s
    s, k = re.subn(pat, lambda m: new, s, count=0 if count > 1 else 1, flags=flags)
    assert k == count, (k, pat)

# content
i = s.index('/* ---------------- data ---------------- */'); j = s.index('/* ---------------- state ---------------- */')
s = s[:i] + data + '\n' + s[j:]
sub(r'const AUDIO=\{.*?\};', 'const AUDIO={};', re.S)
sub(r'const CONF=\{[^\n]*\};', 'const CONF=' + json.dumps(cfg['conf'], ensure_ascii=False) + ';')
sub(r'const PROMPTS=[^\n]*\n', extra[0] + '\n')
sub(r'const CHAT=[^\n]*\n', extra[1] + '\n')
segs = ',\n '.join('[' + ','.join('{to:%d,w:%s}' % (x['to'], json.dumps(x['w'])) for x in L) + ']' for L in cfg['segs'])
sub(r'const SEGS=\[\n.*?\]\];\n', 'const SEGS=[\n ' + segs + '];\n', re.S)
sub(r'const BOARD=\[[^\n]*\];', 'const BOARD=' + json.dumps(cfg['board'], ensure_ascii=False) + ';')
sub(r'const NOUN=\[[^\n]*\];', 'const NOUN=' + json.dumps(cfg['noun'], ensure_ascii=False) + ';')
# unit-specific activities: from the template's "lesson extras" marker up to the quiz
m = re.search(r'/\* ---------- unit \d+: lesson extras ---------- \*/', s); j = s.index('/* ---------- quiz ---------- */')
s = s[:m.start()] + app + '\n' + s[j:]

# names, storage, links
sub(r'<title>Unidad \d+ · [^<]*</title>', f'<title>Unidad {n} · {es}</title>')
sub(r"document\.title='Unidad \d+ · [^']*';", f"document.title='Unidad {n} · {es}';")
sub(r'<span>יחידה \d+ מתוך 11</span><span class="nm" lang="es">[^<]*</span>', f'<span>יחידה {n} מתוך 11</span><span class="nm" lang="es">{es}</span>')
sub(r"'u\d\d:'", "'u%02d:'" % n, count=3)
sub(r"he:'7 מתוך 10 פותחים את יחידה \d+'", f"he:'7 מתוך 10 פותחים את יחידה {n+1}'")
sub(r"\+\(!next&&!rc\?`.*?`:''\)", "+(!next&&!rc?`<div class=\"task\"><span class=\"tdot\">${IC.play}</span><span class=\"tt\"><span>יחידה %d</span><small>בקרוב</small></span></div>`:'')" % (n + 1))
sub(r"note:pass\?'[^']*'", f"note:pass?'כל הכבוד. יחידה {n+1} תגיע בקרוב.'")
s = re.sub(r"\+\(pass\?`<a class=\"btn pri wide\"[^`]*`:", "+(pass?'':", s)
sub(r'היחידה הקודמת: <a href="[^"]*" target="_blank" rel="noopener">יחידה \d+ · <span class="es" lang="es">[^<]*</span></a>',
    f'היחידה הקודמת: <a href="{cfg["prev"]["url"]}" target="_blank" rel="noopener">יחידה {n-1} · <span class="es" lang="es">{cfg["prev"]["es"]}</span></a>')
sub(r'/\* Unit \d+ · .*? — ', f'/* Unit {n} · {es} — ')
if cfg.get('css') and cfg['css'] not in s:
    s = s.replace('/* tasks */', cfg['css'] + '\n/* tasks */', 1)

# number ranges read left-to-right inside Hebrew
s = re.sub(r'(?<![⁦\d])(\d+)–(\d+)(?!⁩)', lambda m: '⁦' + m.group(1) + '–' + m.group(2) + '⁩', s)
assert '\x01' not in s
open(cfg['out'], 'w', encoding='utf-8').write(s)
print('built', cfg['out'], len(s))
