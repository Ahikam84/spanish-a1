"""One-off patch (2026-12-11): explanations that mix Spanish and Hebrew ("¿Cómo se dice…? = איך אומרים…?") are shown with
each Spanish run marked as Spanish, so it reads left to right and keeps ¿ ? in place; and the green "right!" note with an
explanation stays long enough to read. usage: python -I scripts/patch-esmix.py unit1-hola.html ...  (safe to run twice)"""
import sys

HELPER = ("\n/* text that mixes Hebrew and Spanish: each Spanish run becomes a left-to-right span, the rest is escaped */\n"
          "const LATIN=/[¿¡«\"]*[A-Za-zÀ-ÿ0-9][A-Za-zÀ-ÿ0-9 ,.;:…?!«»\"'’\\-\\/()]*/g;\n"
          "const esMix=s=>{ s=String(s); let out='',last=0;\n"
          "  s.replace(LATIN,(m,i)=>{ const t=m.replace(/\\s+$/,''); out+=esc(s.slice(last,i))+`<span class=\"es\" lang=\"es\">${esc(t)}</span>`; last=i+t.length; return m; });\n"
          "  return out+esc(s.slice(last)); };")
PATCHES = [
    ("function feedback(el,ok,msg,cb,warn,okEx){", HELPER.lstrip('\n') + "\nfunction feedback(el,ok,msg,cb,warn,okEx){"),
    ("${okEx?` <span class=\"muted\">${esc(okEx)}</span>`:''}</div>`; setTimeout(()=>cb(true),okEx?1700:700); return; }",
     "${okEx?` <span class=\"muted\">${esMix(okEx)}</span>`:''}</div>`; setTimeout(()=>cb(true),okEx?Math.min(6000,1800+okEx.length*60):700); return; }"),
    ("root.querySelector('[data-rfb]').innerHTML=`<div class=\"fb ${cls}\">${esc(msg)}</div>`;",
     "root.querySelector('[data-rfb]').innerHTML=`<div class=\"fb ${cls}\">${esMix(msg)}</div>`;"),
    (":`התשובה: <b lang=\"es\" class=\"es\">${esc(it.a[0])}</b>. ${esc(it.ex||'')}`, cb, near, it.ex);",
     ":`התשובה: <b lang=\"es\" class=\"es\">${esc(it.a[0])}</b>. ${esMix(it.ex||'')}`, cb, near, it.ex);"),
    ("feedback(el,ok,esc(it.ex||''),cb,false,it.ex);", "feedback(el,ok,esMix(it.ex||''),cb,false,it.ex);"),
]
for page in sys.argv[1:]:
    s = open(page, encoding='utf-8').read()
    if 'const esMix=' in s:
        print(page, 'already patched'); continue
    for old, new in PATCHES:
        assert s.count(old) == 1, f'{page}: expected once: {old[:70]!r} (found {s.count(old)})'
        s = s.replace(old, new)
    open(page, 'w', encoding='utf-8').write(s)
    print(page, 'patched')
