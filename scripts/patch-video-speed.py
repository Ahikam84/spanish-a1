# Speed button on the lesson video player (rClip): 0.75 / 1 / 1.25 / 1.5 / 2, remembered across units.
# Units 0 and 1 have the player. Safe to rerun.
FILES = ['unit0-sonidos.html', 'unit1-hola.html']

CSS_OLD = ".rctl .cbar.seek{direction:ltr;height:8px;cursor:pointer}"
CSS_NEW = CSS_OLD + "\n.rctl .spd{width:auto;min-width:46px;padding:0 8px;border-radius:18px;font:600 .85rem/1 inherit;font-variant-numeric:tabular-nums;direction:ltr}"

BTN_OLD = """<span class="time"></span><button class="ib" type="button" data-fs aria-label="מסך מלא">"""
BTN_NEW = """<span class="time"></span><button class="ib spd" type="button" data-spd aria-label="מהירות ההשמעה"></button><button class="ib" type="button" data-fs aria-label="מסך מלא">"""

JS_OLD = "  q('[data-back]').onclick=()=>seek(v.currentTime-10);"
JS_NEW = JS_OLD + """
  const RATES=[0.75,1,1.25,1.5,2], sb=q('[data-spd]');
  let rate=+(localStorage.getItem('es-vrate')||1); if(!RATES.includes(rate)) rate=1;
  const setRate=r=>{ rate=r; v.defaultPlaybackRate=v.playbackRate=r; sb.textContent=String(r).replace(/^0/,'')+'×'; sb.setAttribute('aria-label','מהירות ההשמעה: '+r); };
  setRate(rate); v.addEventListener('loadedmetadata',()=>{ v.playbackRate=rate; });
  sb.onclick=()=>{ const r=RATES[(RATES.indexOf(rate)+1)%RATES.length]; setRate(r); try{ localStorage.setItem('es-vrate',r); }catch(e){} };"""

for f in FILES:
    s = open(f, encoding='utf-8').read()
    if 'data-spd' in s:
        print(f, 'already done'); continue
    for old, new in [(CSS_OLD, CSS_NEW), (BTN_OLD, BTN_NEW), (JS_OLD, JS_NEW)]:
        assert s.count(old) == 1, (f, old[:60])
        s = s.replace(old, new)
    open(f, 'w', encoding='utf-8').write(s)
    print(f, 'ok')
