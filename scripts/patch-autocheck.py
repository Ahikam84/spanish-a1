"""One-off patch (2026-12-11): in every unit page, a typed answer that is exactly right is accepted as soon as
its last letter is in, without pressing "check". Wrong or almost-right answers still wait for the button.
usage: python -I scripts/patch-autocheck.py unit1-hola.html unit2-quien.html ...  (safe to run twice)"""
import sys

HELPER = ("\n// a typed answer that is exactly right is accepted as soon as its last letter is in, no need to press \"check\"\n"
          "const autoCheck=(inp,ok,go)=>inp.addEventListener('input',()=>{ if(!inp.disabled&&ok(clean(inp.value))) (go||(()=>inp.form.requestSubmit()))(); });")
PATCHES = [
    # the helper, right after clean()
    ("const clean=s=>s.toLowerCase().replace(/[¿?¡!.,;:«»\"…]/g,'').replace(/\\s+/g,' ').trim();",
     "const clean=s=>s.toLowerCase().replace(/[¿?¡!.,;:«»\"…]/g,'').replace(/\\s+/g,' ').trim();" + HELPER),
    # letters added with the special-letter keys count as typing
    ("  inp.focus({preventScroll:true}); inp.setSelectionRange(a+1,a+1);\n});",
     "  inp.focus({preventScroll:true}); inp.setSelectionRange(a+1,a+1); inp.dispatchEvent(new Event('input',{bubbles:true}));\n});"),
    # type the word
    ("  el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n    const v=clean(inp.value); if(!v) return;\n    const as=",
     "  autoCheck(inp,v=>ans.flatMap(a=>[a,a.replace(/^(el|la) /,'')]).map(clean).includes(v));\n"
     "  el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n    const v=clean(inp.value); if(!v) return;\n    const as="),
    # fill in (exercise tasks)
    ("    el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n      const v=clean(inp.value); if(!v) return;\n      const ok=it.a.map(clean).includes(v)",
     "    autoCheck(inp,v=>it.a.map(clean).includes(v));\n"
     "    el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n      const v=clean(inp.value); if(!v) return;\n      const ok=it.a.map(clean).includes(v)"),
    # fill in (one-question-at-a-time runner)
    ("      root.querySelector('[data-chk]').onclick=check;",
     "      root.querySelector('[data-chk]').onclick=check; autoCheck(inp,v=>it.a.map(clean).includes(v),check);"),
    # dictation
    ("  el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n    const raw=clean(inp.value); if(!raw) return;",
     "  autoCheck(inp,raw=>d.digits?/^[\\d\\s]+$/.test(raw)&&raw.replace(/\\D/g,'')===d.a:raw===d.a);\n"
     "  el.querySelector('form').onsubmit=e=>{ e.preventDefault(); if(inp.disabled) return;\n    const raw=clean(inp.value); if(!raw) return;"),
]
for page in sys.argv[1:]:
    s = open(page, encoding='utf-8').read()
    if 'const autoCheck=' in s:
        print(page, 'already patched'); continue
    for old, new in PATCHES:
        assert s.count(old) == 1, f'{page}: expected once: {old[:70]!r} (found {s.count(old)})'
        s = s.replace(old, new)
    open(page, 'w', encoding='utf-8').write(s)
    print(page, 'patched')
