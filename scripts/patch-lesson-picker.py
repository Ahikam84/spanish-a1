# Going back inside a lesson (2026-12-15, the user's request). When a lesson is resumed or repeated,
# a first screen lists its sections: carry on where you stopped, or go back to any section (its clip,
# then a short practice of its words) or straight to the lesson's exercises. Going back never moves
# the saved place backwards. All 13 unit pages. Safe to rerun.
import glob, re

FILES = sorted(f for f in glob.glob('unit*-*.html') if 'prototype' not in f)

PICKER = r"""/* ---------- where to start a lesson that was already begun or finished ---------- */
function segName(li,k){ const sg=SEGS[li][k]; if(sg.t) return sg.t;
  const from=segFrom(li,k), ch=(VIDEOS[li].chapters||[]).filter(c=>c.t>=from&&c.t<sg.to).map(c=>c.name);
  return ch.length?ch.join(' · '):`קטע ${k+1}`; }
function lessonPicker(s,resume,again){
  const li=s.li, segs=SEGS[li], words=lessonWords(li);
  const row=(k)=>{ const ws=segs[k].w.map(i=>words[i]).filter(Boolean), seen=again||k<resume;
    return `<button class="prow${seen?' seen':''}" type="button" data-k="${k}"><span class="pn">${seen?IC.check:k+1}</span>
      <span class="pt"><b>${esc(segName(li,k))}</b>${ws.length?`<small lang="es" dir="ltr">${esc(ws.slice(0,4).map(c=>c.es).join(', '))}${ws.length>4?'…':''}</small>`:''}</span></button>`; };
  const cont=!again&&resume>0 ? (resume<segs.length ? `המשך מקטע ${resume+1}: ${esc(segName(li,resume))}` : 'המשך לתרגילי השיעור') : '';
  $('#fRun').innerHTML=`<div class="picker"><h2>${again?'חוזרים על השיעור':'מאיפה ממשיכים?'}</h2>
    ${cont?`<button class="btn pri wide" type="button" data-k="${resume}">${cont}</button>`:''}
    <p class="muted">${again?'בחרו קטע להתחיל ממנו, או התחילו מההתחלה':'או חזרו לקטע שכבר ראיתם, כדי לצפות שוב ולתרגל את המילים שלו'}</p>
    <div class="plist">${segs.map((_,k)=>row(k)).join('')}</div>
    <button class="btn ghost wide" type="button" data-k="${segs.length}">רק תרגילי השיעור</button></div>`;
  $('#fRun').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>startLesson(s,+b.dataset.k));
  const f=$('#fRun [data-k]'); if(f) f.focus({preventScroll:true});
}
/* going back to a section: its words again, as practice (no change to the review schedule) */
function revisitTasks(ws){
  const T=[]; if(ws.length>=3) T.push({stage:'חזרה על המילים',run:(el,cb)=>tMatch(el,ws,cb)});
  shuffle(ws).forEach((c,k)=>T.push({stage:'חזרה על המילים',word:c,run:(el,cb)=>tPick(el,c,k%2?'read':'listen',cb)}));
  return T;
}
"""

CSS = """.picker{display:grid;gap:12px;padding-top:8px}
.picker h2{font-size:1.4rem;text-align:center}
.picker>.muted{text-align:center;margin:4px 0 -2px;font-size:.9rem}
.plist{display:grid;gap:8px}
.prow{display:flex;align-items:center;gap:12px;width:100%;text-align:right;border:1px solid var(--line);background:var(--card);border-radius:14px;padding:10px 12px;color:inherit;transition:border-color .15s,background .15s}
.prow:hover{border-color:var(--accent);background:var(--softer)}
.prow .pn{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--soft);font-weight:600;font-size:.9rem;color:var(--muted)}
.prow.seen .pn{background:var(--ok-soft);color:var(--ok)}
.prow .pn svg{width:16px;height:16px}
.prow .pt{display:grid;min-width:0}
.prow .pt small{color:var(--muted);font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:right}
"""

for f in FILES:
    s = open(f, encoding='utf-8').read()
    if 'function lessonPicker' in s:
        print(f, 'already done'); continue
    def rep(old, new):
        global s
        assert s.count(old) == 1, (f, old[:70])
        s = s.replace(old, new)
    rep("function startLesson(s){\n  const li=s.li, words=lessonWords(li), segs=SEGS[li], again=done.has(s.id), k0=again?0:(pos[s.id]||0);",
        PICKER + "function startLesson(s,kPick){\n  const li=s.li, words=lessonWords(li), segs=SEGS[li], again=done.has(s.id), resume=again?0:Math.min(pos[s.id]||0,segs.length), k0=kPick!=null?kPick:resume;")
    # the picker comes first when the lesson was begun or finished before
    rep("  logToday();\n  const T=[]; let learned=0, okN=0, n=0, gid=0;",
        "  logToday();\n  if(kPick==null&&(resume>0||again)) return lessonPicker(s,resume,again);\n  const T=[]; let learned=0, okN=0, n=0, gid=0;")
    rep("      const fresh=segs[k].w.map(i=>words[i]).filter(c=>c&&!st(c.id).seen);",
        "      const fresh=segs[k].w.map(i=>words[i]).filter(c=>c&&!st(c.id).seen);\n      if(kPick!=null&&!fresh.length) T.push(...revisitTasks(segs[k].w.map(i=>words[i]).filter(Boolean)));")
    rep("      if(!again) T.push(silent(()=>{ pos[s.id]=k+1; store.set('pos',pos); }));",
        "      if(!again) T.push(silent(()=>{ pos[s.id]=Math.max(pos[s.id]||0,k+1); store.set('pos',pos); }));")
    # styles, next to the end-screen ones
    m = re.search(r"\n\.end\{", s); assert m, f
    s = s[:m.start()] + "\n" + CSS.rstrip('\n') + s[m.start():]
    open(f, 'w', encoding='utf-8').write(s)
    print(f, 'ok')
