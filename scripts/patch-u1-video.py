# Unit 1, lesson 1: the two recorded videos replace the mock clip, and the lesson's words and
# exercises follow what the videos teach. Safe to rerun (each step checks whether it is done).
import re, sys

P = 'unit1-hola.html'
s = open(P, encoding='utf-8').read()

def sub(old, new, once=True):
    global s
    if new in s:
        return
    assert old in s, old[:80]
    s = s.replace(old, new, 1 if once else -1)

# ---- words: retire the old sample words (kept in place so later card ids don't move), add the videos' words at the end
sub("V('צלילים: מילים לדוגמה',0,[", "V('צלילים: מילים לדוגמה',-2,[")
NEW_WORDS = """ V('אותיות וצלילים',0,[
  ['casa','בית','Mi casa es tu casa.','הבית שלי הוא הבית שלך.','a תמיד נשמעת "אַ": "קאסה"'],
  ['mesa','שולחן','','','e תמיד נשמעת "אֶ": "מסה"'],
  ['oso','דוב','','','o תמיד "אוֹ": "אוסו"'],
  ['uva','ענב','','','u תמיד "אוּ": "אובה"'],
  ['luna','ירח','','','לו·נה: מחברים עיצור ותנועה וקוראים'],
  ['niño','ילד','Un niño y una niña.','ילד וילדה.','ñ נשמעת כמו "ני": "ניניו"'],
  ['mañana','מחר, בוקר','Hasta mañana.','נתראה מחר.','ñ כמו "ני": "מאניאנה"'],
  ['España','ספרד','','','ñ כמו "ני": "אספניה"'],
  ['hola','שלום','¡Hola! ¿Qué tal?','שלום! מה נשמע?','h שקטה: "אולה"'],
  ['mano','יד','','','קוראים בדיוק כמו שכותבים: "מאנו"'],
  ['tomate','עגבנייה','','','"טומאטה"'],
  ['maleta','מזוודה','','','"מאלטה"'],
  ['cena','ארוחת ערב','','','c לפני e נשמעת th (באמריקה הלטינית: ס)'],
  ['cine','קולנוע','','','c לפני i נשמעת th (באמריקה הלטינית: ס)'],
  ['zapato','נעל','','','z נשמעת th (באמריקה הלטינית: ס)'],
  ['zona','אזור','','','z נשמעת th (באמריקה הלטינית: ס)'],
  ['queso','גבינה','','','qu נשמע ק, וה-u שותקת: "קסו"'],
  ['gato','חתול','','','g לפני a, o, u נשמעת ג: "גאטו"'],
  ['gente','אנשים','','','g לפני e נשמעת ח: "חנטה"'],
  ['gigante','ענק','','','gi = חי, ga = גה: "חיגאנטה"'],
  ['jefe','בוס, מנהל','','','j תמיד נשמעת ח: "חפה"'],
  ['guitarra','גיטרה','','','gu לפני i: ה-u שותקת'],
  ['cocina','מטבח','','','co = קו, ci = תי: "קותינה"']])
);"""
sub("V('מספרים ⁦0–20⁩',2,N20.map((w,i)=>[w,String(i),'','',NTIP[i]||'']))\n);",
    "V('מספרים ⁦0–20⁩',2,N20.map((w,i)=>[w,String(i),'','',NTIP[i]||''])),\n" + NEW_WORDS)
sub("VOCAB.forEach((v,i)=>{ alts(v.es)", "VOCAB.forEach((v,i)=>{ if(v.lesson===-2) return; alts(v.es)")
sub("const cards=()=>VOCAB.map((v,i)=>({id:'v'+i,...v})).concat(",
    "const cards=()=>VOCAB.map((v,i)=>({id:'v'+i,...v})).filter(c=>c.lesson!==-2).concat(")
sub("total=VOCAB.length,", "total=cards().filter(c=>c.lesson>=0).length,")

# ---- the lesson's clips: sections of the two recorded videos
sub("""const SEGS=[
 [{to:180,w:[0,1,2,3,4]},{to:280,w:[5,6,7,8,9]},{to:410,w:[10,11,12,13]}],""",
"""const VA='media/video/u01-l1-a.mp4', VB='media/video/u01-l1-b.mp4';
const SEGS=[
 [{src:VA,from:0,to:144.8,t:'האלפבית',w:[]},
  {src:VA,from:144.8,to:292.9,t:'חמש התנועות',w:[0,1,2,3]},
  {src:VA,from:292.9,to:462.5,t:'מתחילים לקרוא, האות Ñ וה-h השקטה',w:[4,5,6,7,8]},
  {src:VA,from:462.5,to:554.0,t:'תרגול וסיכום',w:[9,10,11]},
  {src:VB,from:0,to:230.1,t:'האות C',w:[12,13]},
  {src:VB,from:230.1,to:368.1,t:'האות Z',w:[14,15]},
  {src:VB,from:368.1,to:428.6,t:'QUE · QUI',w:[16]},
  {src:VB,from:428.6,to:576.5,t:'G ו-J',w:[17,18,19,20]},
  {src:VB,from:576.5,to:656.7,t:'GUE · GUI והטבלה',w:[21]},
  {src:VB,from:656.7,to:806.1,t:'תרגול וסיכום',w:[22]}],""")
sub("const segFrom=(li,k)=>k?SEGS[li][k-1].to:0;",
    "const segFrom=(li,k)=>SEGS[li][k].from!=null?SEGS[li][k].from:(k?SEGS[li][k-1].to:0);")

# ---- the player for a recorded section
RCLIP = r"""/* ---------- a recorded video, played one section at a time ---------- */
const RIC={back:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 5V2L7 6l5 4V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>',
  fs:'<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M5 5h5V3H3v7h2zm9-2v2h5v5h2V3zm5 16h-5v2h7v-7h-2zM5 14H3v7h7v-2H5z"/></svg>'};
function rClip(el,li,k,cb){
  const sg=SEGS[li][k], n=SEGS[li].length, from=sg.from, to=sg.to;
  el.innerHTML=`<div class="clip real">
    <div class="rtitle"><b>${esc(sg.t)}</b></div>
    <div class="rbox"><video class="rvid" src="${sg.src}#t=${from}" preload="metadata" playsinline></video>
      <button class="big" type="button" data-pp aria-label="נגן">${IC.bigplay}</button></div>
    <div class="cctl rctl"><button class="ib" type="button" data-pp aria-label="נגן">${IC.play}</button>
      <button class="ib" type="button" data-back aria-label="10 שניות אחורה">${RIC.back}</button>
      <div class="cbar seek" role="slider" aria-label="מיקום בקטע" tabindex="0"><i></i></div>
      <span class="time"></span><button class="ib" type="button" data-fs aria-label="מסך מלא">${RIC.fs}</button></div>
  </div>
  <div class="ract"><button class="btn wide" type="button" data-n>המשך</button></div>`;
  const v=el.querySelector('video'), q=x=>el.querySelector(x), nb=q('[data-n]'); let ended=false, raf=0;
  const clamp=t=>Math.min(Math.max(t,from),to);
  function draw(){ const t=clamp(v.currentTime); q('.cbar i').style.width=((t-from)/(to-from)*100)+'%'; q('.time').textContent=fmt(t-from)+' / '+fmt(to-from);
    const on=!v.paused; el.querySelectorAll('[data-pp]').forEach(b=>{ const big=b.classList.contains('big'); b.innerHTML=on?(big?IC.bigpause:IC.pause):(big?IC.bigplay:IC.play); b.setAttribute('aria-label',on?'השהיה':'נגן'); });
    q('.big').style.opacity=on?'0':'1'; }
  function tick(){ if(!el.isConnected){ v.pause(); v.removeAttribute('src'); v.load(); return; }
    if(v.currentTime>=to){ v.pause(); v.currentTime=to; if(!ended){ ended=true; nb.classList.add('pri'); nb.focus({preventScroll:true}); } }
    draw(); if(!v.paused) raf=requestAnimationFrame(tick); }
  const seek=t=>{ v.currentTime=clamp(t); draw(); };
  v.addEventListener('loadedmetadata',()=>{ if(v.currentTime<from-0.3||v.currentTime>to) v.currentTime=from; draw(); });
  v.addEventListener('play',()=>{ if(v.currentTime>=to-0.15||v.currentTime<from-0.3) v.currentTime=from; cancelAnimationFrame(raf); tick(); });
  v.addEventListener('pause',draw);
  v.addEventListener('seeked',()=>{ if(v.currentTime<from-0.3||v.currentTime>to) v.currentTime=clamp(v.currentTime); draw(); });
  el.querySelectorAll('[data-pp]').forEach(b=>b.onclick=()=>{ v.paused?v.play():v.pause(); });
  v.onclick=()=>{ v.paused?v.play():v.pause(); };
  q('[data-back]').onclick=()=>seek(v.currentTime-10);
  q('[data-fs]').onclick=()=>{ const box=q('.rbox'); (box.requestFullscreen||box.webkitRequestFullscreen||(()=>v.webkitEnterFullscreen&&v.webkitEnterFullscreen())).call(box); };
  const bar=q('.seek');
  bar.onclick=e=>{ const r=bar.getBoundingClientRect(); seek(from+(e.clientX-r.left)/r.width*(to-from)); };
  bar.onkeydown=e=>{ if(e.key==='ArrowRight'){ seek(v.currentTime+5); e.preventDefault(); } if(e.key==='ArrowLeft'){ seek(v.currentTime-5); e.preventDefault(); } };
  nb.onclick=()=>{ v.pause(); cancelAnimationFrame(raf); cb(true); };
  draw();
}

/* ---------- video clip ---------- */
function tClip(el,li,k,cb){
  if(SEGS[li][k].src) return rClip(el,li,k,cb);"""
sub("""/* ---------- video clip ---------- */
function tClip(el,li,k,cb){""", RCLIP)

# CSS for the recorded player
CSS = """.clip.real{gap:12px}
.rtitle{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:.84rem;color:var(--muted)}
.rtitle b{color:var(--ink);font-weight:500;font-size:1rem}
.rbox{position:relative;border-radius:20px;overflow:hidden;background:#111;aspect-ratio:16/9}
.rbox:fullscreen{border-radius:0}
.rvid{display:block;width:100%;height:100%;object-fit:contain;cursor:pointer}
.rbox .big{position:absolute;inset:0;margin:auto;width:64px;height:64px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;display:grid;place-items:center;transition:opacity .3s;pointer-events:auto}
.rctl .cbar.seek{direction:ltr;height:8px;cursor:pointer}
"""
sub(".clip{display:grid;gap:10px}\n", ".clip{display:grid;gap:10px}\n" + CSS)

# ---- end-of-lesson summary
sub("summary:['חמש תנועות שתמיד נשמעות אותו דבר',",
    "summary:['27 אותיות: 26 כמו באנגלית, ועוד {ñ}','חמש תנועות שתמיד נשמעות אותו דבר: {a}, {e}, {i}, {o}, {u}','{h} שקטה: {hola} נשמע \"אולה\"','{c} לפני a, o, u נשמעת ק · לפני e, i נשמעת th (באמריקה הלטינית: ס)','{z} נשמעת כמו {ce}, {ci} · כותבים {cero}, לא zero','{que}, {qui}, {gue}, {gui}: ה-u שותקת','{g} לפני e, i נשמעת ח, ו-{j} תמיד ח'],\n  oldSummary:['חמש תנועות שתמיד נשמעות אותו דבר',")

# ---- the lesson's exercises
if "const PRACTICE=[\n [C('h שקטה'" in s:
    a = s.index("const PRACTICE=[\n [C('h שקטה'"); b = s.index("\n [C('מילות נימוס'", a)
    s = s[:a] + """const PRACTICE=[
 [C('האלפבית','כמה אותיות יש באלפבית הספרדי?',['26','27','28'],1,'26 האותיות שמוכרות מאנגלית, ועוד ñ.',{optsHe:true}),
  C('האלפבית','איך קוראים לאות ñ?',['ene','eñe','eme'],1,'ñ = eñe. הסימן שמעליה נקרא tilde או virgulilla.'),
  C('האלפבית','איך קוראים לאות h?',['hache','ache','jota'],0,'h = hache, והיא לא נשמעת במילים.'),
  C('התנועות','מהן חמש התנועות?',['a · e · i · o · u','a · e · o · u · y','a · i · o · u · w'],0,'a, e, i, o, u. וכל אחת נשמעת תמיד אותו דבר.'),
  C('h שקטה','איך מבטאים hola?',['הולה','אולה'],1,'h תמיד שקטה.',{optsHe:true}),
  L('ñ','הקשיבו: איזו מילה שמעתם?','niño',['nino','niño'],1,'ñ נשמעת כמו "ני".'),
  C('C','באיזו מילה ה-c נשמעת כמו ק?',['cena','casa','cine'],1,'c לפני a, o, u נשמעת ק. לפני e, i היא נשמעת th.'),
  C('C ו-Z','איך כותבים "אפס" בספרדית?',['zero','cero'],1,'ספרדית מעדיפה ce, ci על פני ze, zi.'),
  C('QU','איך כותבים את הצליל "קֶה" (ke)?',['ce','que','ca'],1,'que: ה-u שותקת. ce נשמע th.'),
  F('QU','כתבו בספרדית: גבינה','queso','queso: qu + e, וה-u שותקת.'),
  C('G','באיזו מילה ה-g נשמעת כמו ח?',['gato','gente','goma'],1,'g לפני e או i נשמעת ח.'),
  C('J','איך נשמעת האות j?',['ח','ג','י'],0,'j תמיד נשמעת ח, לפני כל תנועה.',{optsHe:true}),
  C('GU','ב-guitarra, ה-u…',['נשמעת','שותקת'],1,'gue, gui: ה-u שומרת על צליל ה-ג, ולא נשמעת.',{optsHe:true}),
  C('קריאה','איך קוראים gigante?',['גיגאנטה','חיחאנטה','חיגאנטה'],2,'gi לפני i = חי, ga לפני a = גה.',{optsHe:true})],""" + s[b:]

# ---- quiz: an item on rr (not taught yet) becomes one on qu
sub("""C('בוחן','איזו מילה פירושה "כלב"?',['pero','perro'],1),""",
    """C('בוחן','איך כותבים "גבינה"?',['keso','queso','ceso'],1),""")

# ---- can-do list (same number of items, so saved ticks keep their meaning)
sub("'לבטא נכון את הצלילים המיוחדים: h, j, ll, ñ, rr','לדעת איפה ההטעמה במילה'",
    "'לבטא נכון את c, z, g, j, ñ, qu, gu ואת ה-h השקטה','לקרוא מילה חדשה גם בלי לשמוע אותה קודם'")

sub('  const cs=cards(), cats=[...new Set(cs.map(c=>c.cat))];', '  const cs=cards().sort((a,b)=>(a.lesson<0?99:a.lesson)-(b.lesson<0?99:b.lesson)), cats=[...new Set(cs.map(c=>c.cat))];')

open(P, 'w', encoding='utf-8').write(s)
print('ok')
