"""Put the whole course under one address: course/index.html (the course home) + course/unitN.html + their audio.
Units link to each other with relative links and back to the home; progress is shared because it's one site.
usage: python -I scripts/build-course.py   → prints the files to publish into course/files.json"""
import hashlib
import json, re, shutil, os
UNITS = [(0, 'unit0-sonidos.html', 'Letras y sonidos'), (1, 'unit1-hola.html', '¡Hola!'), (2, 'unit2-quien.html', '¿Quién eres?'), (3, 'unit3-familia.html', 'Mi familia'),
         (4, 'unit4-casa.html', 'Mi casa, mi barrio'), (5, 'unit5-dia.html', 'Mi día a día'),
         (6, 'unit6-comer.html', 'Comer y beber'),
         (7, 'unit7-compras.html', 'De compras'),
         (8, 'unit8-libre.html', 'Tiempo libre'),
         (9, 'unit9-tiempo.html', '¿Qué tiempo hace?'),
         (10, 'unit10-planes.html', 'Planes'),
         (11, 'unit11-salud.html', 'Salud y viajes'),
         (12, 'unit12-repaso.html', 'Repaso + DELE A1')]
OUT = 'course'
os.makedirs(OUT, exist_ok=True)
audio = set()
HUB_CSS = '.hublink{justify-self:start;display:inline-flex;align-items:center;gap:6px;font-size:.86rem;font-weight:500;color:var(--accent);text-decoration:none;margin-bottom:6px}\n.hublink:hover{text-decoration:underline}\n'
# sign-in with Google and cloud progress (Supabase, the course's own project; its URL and publishable key are public by design)
SYNC_TAGS = ('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js"></script>\n'
             '<script src="sync.js"></script>\n')
_cfg = json.load(open('sync-config.json', encoding='utf-8'))
os.makedirs(OUT, exist_ok=True)
open(f'{OUT}/sync.js', 'w', encoding='utf-8').write(
    'window.A1_SUPABASE=' + json.dumps({'url': _cfg['url'], 'anonKey': _cfg['anonKey']}) + ';\n' + open('sync-src.js', encoding='utf-8').read())
STAMP_CSS = ('.estamp{width:132px;height:132px;transform:rotate(-8deg);animation:stampIn .5s cubic-bezier(.2,1.5,.4,1) both;filter:drop-shadow(0 2px 3px rgba(0,0,0,.12))}\n'
             '@keyframes stampIn{0%{transform:scale(1.9) rotate(-22deg);opacity:0}70%{opacity:1}100%{transform:scale(1) rotate(-8deg);opacity:1}}\n'
             '@media (prefers-reduced-motion: reduce){.estamp{animation:none}}\n'
             '.end .tick.retry{background:var(--gold-soft,#FFF3CC);color:var(--gold-ink,#7A5500)}\n')
# a failed quiz: "try again" arrows instead of a check mark
RETRY_SVG = ('<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
             '<path d="M20 12a8 8 0 1 1-2.34-5.66"/><path d="M20 4v5h-5"/></svg>')
SECT_CSS = ('.hmore summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px}\n'
            '.hmore summary::-webkit-details-marker{display:none}\n'
            '.hmore summary::after{content:"";width:8px;height:8px;flex:none;margin-inline-end:6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .15s}\n'
            '.hmore[open] summary::after{transform:rotate(-135deg)}\n'
            '.prevunit{border-top:1px solid var(--line);padding-top:14px}\n')

for n, src, es in UNITS:
    s = open(src, encoding='utf-8').read()
    # back to the course home, at the top of the unit's home screen
    if 'class="hublink"' not in s:
        s, k = re.subn(r'(<header class="hhead">\s*)', lambda m: m.group(1) + '<a class="hublink" href="index.html">→ כל היחידות</a>\n      ', s, count=1)
        assert k == 1, src
        s = s.replace('/* tasks */', HUB_CSS + '/* tasks */', 1)
    # previous unit: relative link, same tab
    s = re.sub(r'היחידה הקודמת: <a href="[^"]*"(?: target="_blank" rel="noopener")?>',
               lambda m: f'היחידה הקודמת: <a href="unit{n-1}.html">', s)
    # the previous-unit line sat between the collapsible sections and read as part of the one above it:
    # move it below them, and give the section titles an open/close arrow
    if 'class="note prevunit"' not in s:
        m = re.search(r'\s*<p class="note">היחידה הקודמת: .*?</p>', s)
        if m:
            line = m.group(0).strip().replace('<p class="note">', '<p class="note prevunit">', 1)
            s = s[:m.start()] + s[m.end():]
            v = re.search(r'<details class="hmore" id="voiceBlk">.*?</details>', s, re.S)
            assert v, src
            s = s[:v.end()] + '\n    ' + line + s[v.end():]
        s = s.replace('/* tasks */', SECT_CSS + '/* tasks */', 1)
    # next unit (if it exists): the "finished" card and the button after passing the quiz
    nxt = next((u for u in UNITS if u[0] == n + 1), None)
    if nxt:
        url, nes = f'unit{n+1}.html', nxt[2]
        card = ('+(!next&&!rc?`<a class="task cur" href="%s"><span class="tdot">${IC.play}</span>'
                '<span class="tt"><span>יחידה %d · <span class="es" lang="es">%s</span></span><small>היחידה הבאה</small></span></a>`:\'\')') % (url, n + 1, nes)
        s, k1 = re.subn(r"\+\(!next&&!rc\?`.*?`:''\)", lambda m: card, s, count=1)
        s, k2 = re.subn(r"note:pass\?'[^']*'", lambda m: f"note:pass?'יחידה {n+1} פתוחה.'", s, count=1)
        button = '+(pass?`<a class="btn pri wide" href="%s">ליחידה %d · <span lang="es">%s</span></a>`:' % (url, n + 1, nes)
        s, k3 = re.subn(r"\+\(pass\?(?:''|`<a class=\"btn pri wide\"[^`]*`):", lambda m: button, s, count=1)
        assert (k1, k2, k3) == (1, 1, 1), (src, k1, k2, k3)
    # the A1 plan has 12 units
    s = re.sub(r'(<span>יחידה \d+ מתוך )\d+(</span>)', lambda m: m.group(1) + '12' + m.group(2), s)
    # passing the quiz shows the unit's stamp, "stamped" onto the end screen
    if 'class="estamp"' not in s:
        R = [("function endScreen({title,stats,extra,next,note,quietHome}){",
              "function endScreen({title,stats,extra,next,note,quietHome,stamp,retry}){"),
             ('<div class="tick">${IC.check}</div>',
              '${stamp?`<img class="estamp" src="${stamp}" alt="החותמת של היחידה" width="132" height="132">`'
              ':retry?`<div class="tick retry" aria-hidden="true">' + RETRY_SVG + '</div>`:`<div class="tick">${IC.check}</div>`}'),
             ("endScreen({title:pass?'עברתם את הבוחן':'עוד לא',quietHome:true,",
              f"endScreen({{title:pass?'עברתם את הבוחן':'עוד לא',quietHome:true,stamp:{"pass?'stamps/unit%d.webp':null" % n if os.path.exists(f'stamps/unit{n}.webp') else 'null'},retry:!pass,"),
             ("note:pass?'", "note:pass?'קיבלתם את החותמת של היחידה. " if os.path.exists(f'stamps/unit{n}.webp') else "note:pass?'")]
        for a, b in R:
            assert s.count(a) == 1, (src, a)
            s = s.replace(a, b)
        s = s.replace('/* tasks */', STAMP_CSS + '/* tasks */', 1)
    # cloud progress: units save to the signed-in account when the learner leaves the page
    if 'src="sync.js"' not in s:
        assert s.count('</body>') == 1, src
        s = s.replace('</body>', SYNC_TAGS + '</body>')
    # any leftover absolute links to the old one-unit pages
    assert 'claude.ai/artifact/' not in s, src
    m = re.search(r'const AUDIO=(\{.*?\});', s, re.S)
    amap = json.loads(m.group(1)); packed = {}; blob = bytearray(); at = {}
    os.makedirs(f'{OUT}/audio', exist_ok=True)
    for text, f in amap.items():
        if f not in at:
            if f.endswith('.wav'):  # WAV clips stay separate files (WAVs can't be joined); MP3 frames can
                os.makedirs(os.path.dirname(f'{OUT}/{f}'), exist_ok=True)
                shutil.copyfile(f, f'{OUT}/{f}'); at[f] = f; audio.add(f)
            else:
                data = open(f, 'rb').read(); at[f] = [len(blob), len(data), 'mp3']; blob += data
        packed[text] = at[f]
    if blob:  # one MP3 per unit; units without recordings yet get none (the page falls back to the browser voice)
        open(f'{OUT}/audio/unit{n}.mp3', 'wb').write(blob)
        audio.add(f'audio/unit{n}.mp3')
    elif os.path.exists(f'{OUT}/audio/unit{n}.mp3'):
        os.remove(f'{OUT}/audio/unit{n}.mp3')
    # the bundle's address carries a hash of its content: a phone that cached an older bundle would
    # otherwise cut the clips at the new offsets out of the old file and play the wrong words
    ver = hashlib.sha1(bytes(blob)).hexdigest()[:10] if blob else '0'
    s = s[:m.start()] + 'const AUDIO_BIN=' + json.dumps(f'audio/unit{n}.mp3?v={ver}') + ';\nconst AUDIO=' + json.dumps(packed, ensure_ascii=False, separators=(',', ':')) + ';' + s[m.end():]
    # play recordings out of the bundle (one download per unit, then a blob URL per clip)
    a = re.search(r'( *)const a=curAudio=new Audio\(rec\); a\.onended=end;\s*const fallback=\(\)=>\{ if\(curAudio===a&&!fin\) synth\(text,opt\)\.then\(end\); \};\s*a\.onerror=fallback; a\.play\(\)\.catch\(fallback\); setTimeout\(end,15000\); return;', s)
    assert a, src
    s = s[:a.start()] + a.group(1) + ("clipURL(rec).then(u=>{ const a=curAudio=new Audio(u); a.onended=end;\n"
        "        const fallback=()=>{ if(curAudio===a&&!fin) synth(text,opt).then(end); };\n"
        "        a.onerror=fallback; a.play().catch(fallback); }).catch(()=>{ if(!fin) synth(text,opt).then(end); }); setTimeout(end,15000); return;") + s[a.end():]
    b = "function speak(text,opt){"
    assert b in s, src
    s = s.replace(b, ("let binP=null; const clipURLs={};\n"
        "function clipURL(rec){ if(typeof rec==='string') return Promise.resolve(rec); const k=rec[0]+'';\n"
        "  if(clipURLs[k]) return Promise.resolve(clipURLs[k]);\n"
        "  if(!binP) binP=fetch(AUDIO_BIN).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).catch(e=>{ binP=null; throw e; });\n"
        "  return binP.then(buf=>clipURLs[k]=URL.createObjectURL(new Blob([buf.slice(rec[0],rec[0]+rec[1])],{type:rec[2]==='wav'?'audio/wav':'audio/mpeg'}))); }\n"
        "setTimeout(()=>{ if(Object.keys(AUDIO).length) clipURL(Object.values(AUDIO)[0]).catch(()=>{}); },1500);\n") + b, 1)
    open(f'{OUT}/unit{n}.html', 'w', encoding='utf-8').write(s)

# the home screen: the 12 scenes, and each unit's three lesson names (for "today: …")
lessons = {}
for n, src, es in UNITS:
    s = open(src, encoding='utf-8').read()
    m = re.search(r'const LESSONS=\[(.*?)\];', s, re.S)
    lessons[n] = [[a.replace("\\'", "'"), b.replace("\\'", "'")] for a, b in
                  re.findall(r"\{es:'((?:[^'\\]|\\.)*)',he:'((?:[^'\\]|\\.)*)'\}", m.group(1))]
    assert len(lessons[n]) == (5 if n == 0 else 3), (src, lessons[n])  # Unidad 0 has 5 lessons
scenes = open('scenes/scenes-a.js', encoding='utf-8').read() + '\n' + open('scenes/scenes-b.js', encoding='utf-8').read()
home = open('course-home.html', encoding='utf-8').read().replace('__READY__', str(len(UNITS)))
# pictures made in another app replace the drawn scene of their unit: scenes/photos/unitN.webp
photos = sorted(n for n, _, _ in UNITS if os.path.exists(f'scenes/photos/unit{n}.webp'))
os.makedirs(f'{OUT}/scenes', exist_ok=True)
for n in photos:
    shutil.copyfile(f'scenes/photos/unit{n}.webp', f'{OUT}/scenes/unit{n}.webp')
home = home.replace('__PHOTOS__', json.dumps(photos)).replace('__STAMPS__', json.dumps([n for n, _, _ in UNITS if os.path.exists(f'stamps/unit{n}.webp')]))
home = home.replace('__LESSONS__', json.dumps(lessons, ensure_ascii=False)).replace('__SCENES__', scenes)
assert home.count('<script>\n') >= 1
home = home.replace('<script>\n', SYNC_TAGS + '<script>\n', 1)
assert '__' not in re.sub(r'<style>.*?</style>', '', home, flags=re.S).replace('__proto__', ''), 'placeholder left in course-home.html'
open(f'{OUT}/index.html', 'w', encoding='utf-8').write(home)
# privacy policy and terms of service (linked from the home screen and from the Google sign-in screen)
for page in ('privacy.html', 'terms.html'):
    shutil.copyfile(f'legal/{page}', f'{OUT}/{page}')
# song pages (a YouTube video embedded, our own exercises around it)
for page in sorted(os.listdir('songs')) if os.path.isdir('songs') else []:
    if page.endswith('.html'):
        os.makedirs(f'{OUT}/songs', exist_ok=True)
        shutil.copyfile(f'songs/{page}', f'{OUT}/songs/{page}')
# recorded lesson videos (media/video/*.mp4, already compressed for the web); copied only when changed
os.makedirs(f'{OUT}/media/video', exist_ok=True)
for v in sorted(os.listdir('media/video')) if os.path.isdir('media/video') else []:
    if v.endswith('.mp4'):
        src, dst = f'media/video/{v}', f'{OUT}/media/video/{v}'
        if not os.path.exists(dst) or os.path.getsize(dst) != os.path.getsize(src):
            shutil.copyfile(src, dst)
# the lesson icons on the home screen's metro map (cut from one sheet by scripts/cut-icons.py)
os.makedirs(f'{OUT}/icons', exist_ok=True)
for i in range(1, 39):
    shutil.copyfile(f'scenes/icons/{i:02d}.webp', f'{OUT}/icons/{i:02d}.webp')
# the stamp each unit earns, shown on the home screen
os.makedirs(f'{OUT}/stamps', exist_ok=True)
for n, _, _ in UNITS:
    if os.path.exists(f'stamps/unit{n}.webp'):
        shutil.copyfile(f'stamps/unit{n}.webp', f'{OUT}/stamps/unit{n}.webp')
base = os.path.abspath('.').replace('\\', '/') + '/'
files = [{'as': 'index.html', 'path': base + f'{OUT}/index.html'}] + \
        [{'as': f'unit{n}.html', 'path': base + f'{OUT}/unit{n}.html'} for n, _, _ in UNITS] + \
        [{'as': a, 'path': base + f'{OUT}/' + a} for a in sorted(audio)] + \
        [{'as': f'stamps/unit{n}.webp', 'path': base + f'{OUT}/stamps/unit{n}.webp'} for n, _, _ in UNITS if os.path.exists(f'stamps/unit{n}.webp')]
json.dump(files, open(f'{OUT}/files.json', 'w'), indent=0)
print(len(UNITS), 'units,', len(audio), 'audio bundles,', len(files), 'files to publish')
