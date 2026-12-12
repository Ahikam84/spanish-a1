"""One-off patch (2026-12-12): the word cards ("הכרות") get a "previous" button next to "next", back through the cards
of the same group. usage: python -I scripts/patch-cardback.py unit1-hola.html ...  (safe to run twice)"""
import sys

PATCHES = [
    # mark the word cards
    ("const T=words.map(c=>({stage:'הכרות',run:(el,cb)=>tIntro(el,c,cb)}));",
     "const T=words.map(c=>({stage:'הכרות',intro:true,run:(el,cb)=>tIntro(el,c,cb)}));"),
    # remember which task is on screen
    ("    const t=tasks[i++];\n    if(opts.bar)",
     "    const cur=i, t=tasks[i++];\n    if(opts.bar)"),
    # after a word card is drawn: a "previous" button when the card before it is a word card too
    ("      next();\n    },errs);\n  }\n  next();\n}",
     "      next();\n    },errs);\n"
     "    // word cards: \"previous\" goes back one card, within the run of cards\n"
     "    if(t.intro&&cur>0&&tasks[cur-1].intro){ const nb=root.querySelector('.tk [data-n]');\n"
     "      if(nb){ const row=document.createElement('div'); row.className='cardnav';\n"
     "        const bb=document.createElement('button'); bb.className='btn'; bb.type='button'; bb.textContent='הקודם';\n"
     "        bb.onclick=()=>{ if(called||root._s!==token) return; called=true; i=cur-1; next(); };\n"
     "        nb.replaceWith(row); row.append(bb,nb); } }\n"
     "  }\n  next();\n}"),
]
CSS_AFTER = "/* the quiz screen has no gap between its parts, so its bar sits under the header instead of being pulled up */"
CSS = "\n/* a word card's \"previous\" and \"next\" side by side */\n.cardnav{display:flex;gap:10px;justify-content:center}"
for page in sys.argv[1:]:
    s = open(page, encoding='utf-8').read()
    if 'cardnav' in s:
        print(page, 'already patched'); continue
    for old, new in PATCHES:
        assert s.count(old) == 1, f'{page}: expected once: {old[:70]!r} (found {s.count(old)})'
        s = s.replace(old, new)
    assert s.count(CSS_AFTER) == 1, page
    i = s.index('\n', s.index(CSS_AFTER) + len(CSS_AFTER))   # end of the rule line after the comment
    s = s[:i] + CSS + s[i:]
    open(page, 'w', encoding='utf-8').write(s)
    print(page, 'patched')
