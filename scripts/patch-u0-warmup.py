# Unidad 0, lesson 1: for learners who don't know the Latin script (2026-12-15, the user's request).
#  1. the alphabet table shows each letter in capital and small, its name, and its sound in Hebrew;
#  2. a short warm-up between the table and the first video: letter ↔ sound pairs, capital ↔ small
#     pairs, and "which letter did you hear?". Safe to rerun.
P = 'unit0-sonidos.html'
s = open(P, encoding='utf-8').read()
if 'WARMUP' in s:
    print('already done'); raise SystemExit

def rep(old, new):
    global s
    assert s.count(old) == 1, old[:80]
    s = s.replace(old, new)

# 1. the table
rep("""const ABC=[['A','a'],['B','be'],['C','ce'],['D','de'],['E','e'],['F','efe'],['G','ge',1],['H','hache',1],['I','i'],['J','jota',1],['K','ka'],['L','ele'],['M','eme'],['N','ene'],['Ñ','eñe',1],['O','o'],['P','pe'],['Q','cu'],['R','erre',1],['S','ese'],['T','te'],['U','u'],['V','uve'],['W','uve doble'],['X','equis'],['Y','ye'],['Z','zeta',1]];
const tile=(big,small,say,cls)=>`<button class="tile${cls?' '+cls:''}" type="button" data-say="${esc(say)}" aria-label="השמעה: ${esc(say)}"><b lang="es">${big}</b><small lang="es">${small}</small></button>`;""",
"""/* letter, name, special (sounds other than expected), sound in Hebrew */
const ABC=[['A','a',0,'אַ'],['B','be',0,'ב'],['C','ce',1,'ק / th'],['D','de',0,'ד'],['E','e',0,'אֶ'],['F','efe',0,'פ'],['G','ge',1,'ג / ח'],['H','hache',1,'שקטה'],['I','i',0,'אִי'],['J','jota',1,'ח'],['K','ka',0,'ק'],['L','ele',0,'ל'],['M','eme',0,'מ'],['N','ene',0,'נ'],['Ñ','eñe',1,'נְי'],['O','o',0,'אוֹ'],['P','pe',0,'פּ'],['Q','cu',0,'ק'],['R','erre',1,'ר'],['S','ese',0,'ס'],['T','te',0,'ט'],['U','u',0,'אוּ'],['V','uve',0,'ב'],['W','uve doble',0,'ו'],['X','equis',0,'קס'],['Y','ye',0,'י'],['Z','zeta',1,'th']];
const tile=(big,small,say,cls,snd)=>`<button class="tile${cls?' '+cls:''}" type="button" data-say="${esc(say)}" aria-label="השמעה: ${esc(say)}"><b lang="es">${big}</b><small lang="es">${small}</small>${snd?`<i class="snd">${esc(snd)}</i>`:''}</button>`;""")
rep("""<span class="note">לחצו על אות כדי לשמוע את השם שלה. במסגרת: אותיות שנשמעות אחרת ממה שמצפים</span></div>
   <div class="tiles">${ABC.map(([l,n,s])=>tile(l,esc(n),n,s?'sp':'')).join('')}</div></div>`,""",
"""<span class="note">אות גדולה וקטנה, השם שלה, ומתחת הצליל שלה. לחצו על אות כדי לשמוע את השם. במסגרת: אותיות שנשמעות אחרת ממה שמצפים</span></div>
   <div class="tiles">${ABC.map(([l,n,s,snd])=>tile(l+' '+l.toLowerCase(),esc(n),n,s?'sp':'',snd)).join('')}</div></div>`,""")
rep(".tile em{font-style:normal;color:var(--accent)}",
    ".tile em{font-style:normal;color:var(--accent)}\n.tile .snd{font-style:normal;font-weight:600;color:var(--accent);font-size:.85rem;margin-top:1px;direction:rtl}")

# 2. pairs can say something other than what they show (a letter shows "B b" and says "be")
rep("if(b.dataset.side==='es') speak(words.find(w=>w.id===b.dataset.id).es);",
    "if(b.dataset.side==='es'){ const w=words.find(w=>w.id===b.dataset.id); speak(w.say||w.es); }")
rep("""function tMatch(el,words,cb){
  const L=shuffle(words), R=shuffle(words); let sel=null, left=words.length;
  el.innerHTML=`<p class="muted c" style="margin-bottom:14px">לחצו על מילה בספרדית ועל התרגום שלה</p>""",
"""function tMatch(el,words,cb,prompt){
  const L=shuffle(words), R=shuffle(words); let sel=null, left=words.length;
  el.innerHTML=`<p class="muted c" style="margin-bottom:14px">${prompt||'לחצו על מילה בספרדית ועל התרגום שלה'}</p>""")

# the warm-up itself
rep("/* ---------- a lesson: clip → its words → next clip … → exercises ---------- */",
"""/* ---------- lesson 1 warm-up: get to know the letters before the first video ---------- */
const abcPair=(l,snd)=>({id:'abc-'+l,es:l+' '+l.toLowerCase(),he:snd,say:ABC.find(x=>x[0]===l)[1]});
const caseRow=l=>({id:'case-'+l,es:l,he:l.toLowerCase(),say:ABC.find(x=>x[0]===l)[1]});
const WARMUP=[
 {stage:'חימום · אותיות וצלילים',pairs:[['B','ב'],['D','ד'],['F','פ'],['L','ל'],['M','מ']].map(([l,h])=>abcPair(l,h)),prompt:'לחצו על אות ועל הצליל שלה'},
 {stage:'חימום · אותיות וצלילים',pairs:[['N','נ'],['P','פּ'],['R','ר'],['S','ס'],['T','ט']].map(([l,h])=>abcPair(l,h)),prompt:'לחצו על אות ועל הצליל שלה'},
 {stage:'חימום · התנועות',pairs:[['A','אַ'],['E','אֶ'],['I','אִי'],['O','אוֹ'],['U','אוּ']].map(([l,h])=>abcPair(l,h)),prompt:'חמש התנועות: לחצו על אות ועל הצליל שלה'},
 {stage:'חימום · גדולה וקטנה',pairs:['B','D','G','Q','R'].map(caseRow),prompt:'לחצו על אות גדולה ועל אותה אות קטנה'},
 L('חימום · מה שמעתם','איזו אות שמעתם?','jota',['G','J','H','Y'],1,'jota = J, והיא נשמעת ח.'),
 L('חימום · מה שמעתם','איזו אות שמעתם?','eñe',['N','Ñ','M'],1,'eñe = Ñ, והיא נשמעת "נְי".'),
 L('חימום · מה שמעתם','איזו אות שמעתם?','uve',['B','V','U','W'],1,'uve = V, והיא נשמעת ב.'),
 L('חימום · מה שמעתם','איזו אות שמעתם?','hache',['H','J','A'],0,'hache = H, והיא שקטה.'),
 L('חימום · מה שמעתם','איזו אות שמעתם?','ce',['S','C','Z','K'],1,'ce = C.')];
const warmTasks=()=>WARMUP.map(w=>w.pairs?{stage:w.stage,run:(el,cb)=>tMatch(el,w.pairs,cb,w.prompt)}:itemTask(w));

/* ---------- a lesson: clip → its words → next clip … → exercises ---------- */""")
rep("""b.focus({preventScroll:true}); b.onclick=()=>cb(true); }});
    for(let k=k0;k<segs.length;k++){""",
"""b.focus({preventScroll:true}); b.onclick=()=>cb(true); }});
    if(li===0&&k0===0&&!again) T.push(...warmTasks());
    for(let k=k0;k<segs.length;k++){""")

open(P, 'w', encoding='utf-8').write(s)
print('ok')
