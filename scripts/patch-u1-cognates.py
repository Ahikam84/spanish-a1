# Unit 1, lesson 1 becomes "Palabras que ya conoces" (words that look like Hebrew/English), now that the
# letters-and-sounds videos live in Unidad 0. Run after scripts/make-unit0.py. Safe to rerun.
import re

P = 'unit1-hola.html'
s = open(P, encoding='utf-8').read()
if "es:'Palabras que ya conoces'" in s:
    print('already done'); raise SystemExit

def rep(old, new):
    global s
    assert old in s, old[:70]
    s = s.replace(old, new, 1)

def between(a, b, new):
    global s
    i = s.index(a); j = s.index(b, i)
    s = s[:i] + new + s[j:]

# words: the video words move to unit 0 (kept in place, retired, so card ids don't move); the new words go at the end
rep("V('אותיות וצלילים',0,[", "V('אותיות וצלילים',-2,[")
rep("  ['cocina','מטבח','','','co = קו, ci = תי: \"קותינה\"']])\n);",
    """  ['cocina','מטבח','','','co = קו, ci = תי: "קותינה"']]),
 V('מילים שכבר מכירים',0,[
  ['hotel','מלון','Un hotel en Madrid.','מלון במדריד.','h שקטה: "אוטל"'],
  ['taxi','מונית','','','"טאקסי"'],
  ['café','קפה','Un café, por favor.','קפה אחד, בבקשה.','ההטעמה בסוף, לפי הסימן'],
  ['chocolate','שוקולד, שוקו','','','ch נשמעת כמו צ׳: "צ׳וקולאטה"'],
  ['música','מוזיקה','','','c לפני a = ק, וההטעמה על ה-ú: "מוּסיקה"'],
  ['teléfono','טלפון','','','ההטעמה על ה-é: "טלֶפונו"'],
  ['hospital','בית חולים','','','h שקטה: "אוספיטאל"'],
  ['banco','בנק','','',''],
  ['restaurante','מסעדה','','','r בתחילת מילה מתגלגלת'],
  ['universidad','אוניברסיטה','','','v נשמעת כמו ב'],
  ['aeropuerto','שדה תעופה','','','"אאירופוארטו"'],
  ['televisión','טלוויזיה','','','v כמו ב, וההטעמה על ה-ó'],
  ['fútbol','כדורגל','','','ההטעמה על ה-ú'],
  ['familia','משפחה','','',''],
  ['doctor','רופא','','',''],
  ['idea','רעיון','¡Buena idea!','רעיון טוב!',''],
  ['problema','בעיה','','','el problema: זכר, אף שנגמר ב-a']])
);""")

# the lesson's (stand-in) video: timed narration until it is recorded
between('const VIDEOS=[\n', '\n {dur:360,', """const VIDEOS=[
 {dur:300,
  chapters:[{t:0,name:'פתיחה',slide:'hotel · taxi · café'},{t:100,name:'בעיר',slide:'banco · hospital · restaurante'},{t:200,name:'בבית ובחיים',slide:'familia · fútbol · televisión'},{t:280,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'{¡Hola!} ביחידת הפתיחה למדנו לקרוא. עכשיו נגלה שאתם כבר מכירים הרבה מילים בספרדית.'},
   {t:20,he:'הרבה מילים דומות לעברית או לאנגלית: {hotel}, {taxi}, {café}, {chocolate}, {música}.'},
   {t:50,he:'רק זוכרים את כללי הקריאה: ב-{hotel} ה-h שקטה, וב-{chocolate} ה-ch נשמעת כמו צ׳.'},
   {t:75,who:'Profesora',es:'Un café y un chocolate, por favor.',tr:'קפה ושוקו, בבקשה.'},
   {t:100,he:'בעיר: {banco}, {hospital}, {restaurante}, {universidad}, {aeropuerto}, ו-{teléfono}.'},
   {t:140,he:'כשיש סימן הטעמה, מדגישים את ההברה שלו: {teléfono}, {música}.'},
   {t:170,who:'Dan',es:'¿El hospital? ¿El aeropuerto?',tr:'בית החולים? שדה התעופה?'},
   {t:200,he:'ובבית ובחיים: {familia}, {televisión}, {fútbol}, {doctor}, {idea}.'},
   {t:235,he:'שימו לב: {el problema} הוא זכר, אף שהוא נגמר ב-a.'},
   {t:255,who:'Noa',es:'¡Buena idea!',tr:'רעיון טוב!'},
   {t:280,he:'{¡Muy bien!} אתם כבר מכירים לפחות 17 מילים בספרדית.'}],
  summary:['הרבה מילים דומות לעברית ולאנגלית: {hotel}, {taxi}, {café}','קוראים לפי הכללים: {hotel} עם h שקטה, {chocolate} עם צ׳','סימן הטעמה מראה איפה להדגיש: {teléfono}, {música}','{el problema}: זכר, אף שנגמר ב-a']},""")
rep("{es:'Los sonidos del español',he:'אלפבית והגייה'}", "{es:'Palabras que ya conoces',he:'מילים שכבר מכירים'}")

# clips: back to timed sections for lesson 1
s = re.sub(r"const VA='[^']*', VB='[^']*';\nconst SEGS=\[\n \[\{src:VA.*?\}\],\n", """const SEGS=[
 [{to:100,w:[0,1,2,3,4]},{to:200,w:[5,6,7,8,9,10]},{to:300,w:[11,12,13,14,15,16]}],
""", s, count=1, flags=re.S)
assert "src:VA" not in s, 'SEGS'
# the alphabet board now opens Unidad 0; lesson 1 here starts straight with the video (the board stays for the wrap-up spelling)
rep("const intro=INTROS[li];", "const intro=li===0?null:INTROS[li];")
s = re.sub(r"const BOARD=\['לוח האלפבית',", "const BOARD=[null,", s, count=1)

# exercises
i = s.index("const PRACTICE=[\n [C('האלפבית'"); j = s.index("\n [C('מילות נימוס'", i)
s = s[:i] + """const PRACTICE=[
 [C('מה הפירוש?','מה פירוש hospital?',['בית חולים','מלון','מסעדה'],0,'hospital = בית חולים. וה-h שקטה.',{optsHe:true}),
  C('מה הפירוש?','מה פירוש restaurante?',['מסעדה','מלון','חנות'],0,'restaurante = מסעדה.',{optsHe:true}),
  C('מה הפירוש?','מה פירוש aeropuerto?',['שדה תעופה','תחנת רכבת','נמל'],0,'aeropuerto = שדה תעופה.',{optsHe:true}),
  C('מה הפירוש?','מה פירוש fútbol?',['כדורגל','כדורסל'],0,'fútbol = כדורגל.',{optsHe:true}),
  C('הגייה','איך מבטאים hotel?',['הוטל','אוטל'],1,'h תמיד שקטה.',{optsHe:true}),
  C('הגייה','ב-chocolate, ה-ch נשמעת כמו…',['צ׳','ח','ק'],0,'ch נשמעת כמו צ׳.',{optsHe:true}),
  C('הגייה','איפה ההטעמה ב-teléfono?',['te-LE-fo-no','te-le-FO-no'],0,'סימן ההטעמה מראה איפה להדגיש: telé.'),
  F('כתיבה','כתבו בספרדית: מונית','taxi','taxi'),
  F('כתיבה','כתבו בספרדית: משפחה','familia','familia'),
  C('דקדוק','problema הוא…',['זכר (el problema)','נקבה (la problema)'],0,'el problema: זכר, אף שנגמר ב-a.',{optsHe:true})],""" + s[j:]

# quiz: the sound questions moved to Unidad 0
rep("""C('בוחן','איך כותבים "גבינה"?',['keso','queso','ceso'],1),""",
    """C('בוחן','מה פירוש el hospital?',['בית החולים','המלון','הבנק'],0,'',{optsHe:true}),""")
rep("""C('בוחן','במילה gente, ה-g נשמעת כמו…',['ג','ח'],1,'',{optsHe:true}),""",
    """C('בוחן','איך אומרים "מסעדה" בספרדית?',['restaurante','hotel','banco'],0),""")
rep("'לבטא נכון את c, z, g, j, ñ, qu, gu ואת ה-h השקטה'", "'לזהות מילים בספרדית שדומות לעברית ולאנגלית'")

# speaking prompts in the wrap-up: this unit's words and phrases instead of the sound drills
s = re.sub(r"const PROMPTS=\[.*?\];", """const PROMPTS=[['hotel · hospital','h שקטה'],['café · teléfono','מדגישים את ההברה עם הסימן'],['chocolate','ch כמו צ׳'],['Perdón, no entiendo.',''],['¿Cómo se dice «book» en español?',''],['Más despacio, por favor.',''],['quince · dieciséis','']];""", s, count=1, flags=re.S)

rep("let pos=store.get('pos',{});", "let pos=store.get('pos',{});\n/* a saved place past the lesson's last clip (the lesson was rebuilt with fewer clips) starts it over */\nSESSIONS.forEach(s=>{ if(s.kind==='lesson'&&pos[s.id]>SEGS[s.li].length) delete pos[s.id]; });")

open(P, 'w', encoding='utf-8').write(s)
print('unit 1 lesson 1 = Palabras que ya conoces')
