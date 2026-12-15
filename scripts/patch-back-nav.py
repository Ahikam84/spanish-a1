# Moving back inside a session (2026-12-15, the user's request). All 13 unit pages. Safe to rerun.
#  1. a back arrow in the top bar goes back one screen (the previous video clip, word card or question).
#     An answer already given stays as it was: a question seen again is not counted again and
#     does not add another retry.
#  2. in lessons, a "קטעים" button in the top bar opens the lesson's sections at any time.
import glob

FILES = sorted(f for f in glob.glob('unit*-*.html') if 'prototype' not in f)

BAR_OLD = """<button class="ib" type="button" id="fClose" aria-label="יציאה לדף הבית"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.4 5 5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z"/></svg></button>"""
BAR_NEW = BAR_OLD + """
      <button class="ib" type="button" id="fBack" aria-label="המסך הקודם" hidden><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4 11h12.2l-5.6-5.6L12 4l8 8-8 8-1.4-1.4 5.6-5.6H4z"/></svg></button>"""
REF_OLD = """<button class="tog" type="button" id="fRefBtn" hidden></button>"""
REF_NEW = """<button class="tog" type="button" id="fSegs" hidden>קטעים</button>
      """ + REF_OLD

RUN_OLD = """function session(root,tasks,opts){
  let i=0; const errs={}; const token={}; root._s=token;
  function next(){
    if(root._s!==token) return;
    if(i>=tasks.length){ opts.done(errs); return; }
    const cur=i, t=tasks[i++];"""
RUN_NEW = """function session(root,tasks,opts){
  let i=0, gen=0; const errs={}; const token={}; root._s=token; const hist=[];
  const bk=document.getElementById('fBack');
  /* back arrow: the previous screen (silent steps are skipped) */
  function back(){ if(root._s!==token||hist.length<2) return; hist.pop(); i=hist.pop(); gen++;
    try{speechSynthesis.cancel()}catch(e){} if(typeof curAudio!=='undefined'&&curAudio) curAudio.pause(); next(); }
  function next(){
    if(root._s!==token) return;
    if(i>=tasks.length){ if(bk) bk.hidden=true; opts.done(errs); return; }
    const cur=i, t=tasks[i++], g=++gen;
    if(!t.silent){ hist.push(cur); if(bk){ bk.hidden=hist.length<2; bk.onclick=back; } }"""
CB_OLD = """    t.run(t.silent?null:root.querySelector('.tk'),ok=>{
      if(called||root._s!==token) return; called=true;
      if(t.word||t.item){"""
CB_NEW = """    t.run(t.silent?null:root.querySelector('.tk'),ok=>{
      if(called||root._s!==token||g!==gen) return; called=true;
      if((t.word||t.item)&&!t.answered){ t.answered=true;"""
CARD_OLD = """bb.onclick=()=>{ if(called||root._s!==token) return; called=true; i=cur-1; next(); };"""
CARD_NEW = """bb.onclick=()=>{ if(called||root._s!==token) return; called=true; hist.pop(); hist.pop(); i=cur-1; gen++; next(); };"""

# a retry is a fresh question, answered on its own
RETRY_OLD = "{retry:true,stage:t.stage+' · שוב'}"
RETRY_NEW = "{retry:true,answered:false,stage:t.stage+' · שוב'}"

FOCUS_OLD = "$('#fRefBtn').hidden=!ref;"
FOCUS_NEW = "$('#fRefBtn').hidden=!ref; $('#fSegs').hidden=true; $('#fBack').hidden=true;"

PICK_OLD = "function lessonPicker(s,resume,again){\n  const li=s.li, segs=SEGS[li], words=lessonWords(li);"
PICK_NEW = """function lessonPicker(s,resume,again){
  const li=s.li, segs=SEGS[li], words=lessonWords(li);
  const r=$('#fRun'); r._s=null; try{speechSynthesis.cancel()}catch(e){} $('#fBack').hidden=true; $('#fProg').style.width='0%';"""
START_OLD = "  logToday();\n  if(kPick==null&&(resume>0||again)) return lessonPicker(s,resume,again);"
START_NEW = """  logToday();
  /* "קטעים": the lesson's sections, at any point in it */
  const sb=$('#fSegs'); sb.hidden=false; sb.onclick=()=>{ const ag=done.has(s.id); lessonPicker(s,ag?0:Math.min(pos[s.id]||0,segs.length),ag); };
  if(kPick==null&&(resume>0||again)) return lessonPicker(s,resume,again);"""

for f in FILES:
    s = open(f, encoding='utf-8').read()
    if 'id="fBack"' in s:
        print(f, 'already done'); continue
    for old, new in [(BAR_OLD, BAR_NEW), (REF_OLD, REF_NEW), (RUN_OLD, RUN_NEW), (CB_OLD, CB_NEW), (CARD_OLD, CARD_NEW),
                     (FOCUS_OLD, FOCUS_NEW), (PICK_OLD, PICK_NEW), (START_OLD, START_NEW), (RETRY_OLD, RETRY_NEW)]:
        assert s.count(old) == 1, (f, old[:60])
        s = s.replace(old, new)
    open(f, 'w', encoding='utf-8').write(s)
    print(f, 'ok')
