# ONE-TIME: already run on 2026-12-12; unit 1 has changed since, so do not rerun (edit unit0-sonidos.html directly).
# Builds unit0-sonidos.html (Unidad 0 · Letras y sonidos) from the unit 1 page, which already has the
# recorded-video player. Lesson 1 = video A (alphabet, vowels, ñ, h), lesson 2 = video B (c, z, qu, g, j, gu),
# lesson 3 = a stand-in lesson (r/rr, b/v, ll/y) until its video is recorded.
# usage: python -I scripts/make-unit0.py   (run before scripts/patch-u1-cognates.py changes unit 1)
import re

s = open('unit1-hola.html', encoding='utf-8').read()

def between(a, b, new, keep_b=True):
    global s
    i = s.index(a); j = s.index(b, i)
    s = s[:i] + new + (s[j:] if keep_b else s[j + len(b):])

def rep(old, new, count=1):
    global s
    assert old in s, old[:70]
    s = s.replace(old, new, count)

# ---- identity
rep('<title>Unidad 1 · ¡Hola!</title>', '<title>Unidad 0 · Letras y sonidos</title>')
rep('<span>יחידה 1 מתוך 11</span><span class="nm" lang="es">¡Hola!</span>', '<span>יחידת פתיחה · האלפבית הספרדי</span><span class="nm" lang="es">Letras y sonidos</span>')
rep("localStorage.getItem('u01:'+k)", "localStorage.getItem('u00:'+k)")
rep("localStorage.setItem('u01:'+k", "localStorage.setItem('u00:'+k")
rep("k.startsWith('u01:')", "k.startsWith('u00:')")
rep("document.title='Unidad 1 · ¡Hola!'", "document.title='Unidad 0 · Letras y sonidos'")
rep("he:'7 מתוך 10 פותחים את יחידה 2'}", "he:'7 מתוך 10 פותחים את יחידה 1'}")
rep("note:pass?'יחידה 2 פתוחה.'", "note:pass?'יחידה 1 פתוחה.'")

# ---- words
between('const VOCAB=[].concat(', '\nconst GLOSS=', """const VOCAB=[].concat(
 V('האלפבית והתנועות',0,[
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
  ['maleta','מזוודה','','','"מאלטה"']]),
 V('אותיות שמשנות צליל',1,[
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
  ['cocina','מטבח','','','co = קו, ci = תי: "קותינה"']]),
 V('r, rr, b, v, ll, y',2,[
  ['pero','אבל','','','r קצרה. עם rr זה perro, כלב'],
  ['perro','כלב','El perro de Noa.','הכלב של נועה.','rr מתגלגלת. בלי גלגול זה pero, אבל'],
  ['rosa','ורד','','','r בתחילת מילה מתגלגלת'],
  ['vaso','כוס','Un vaso de agua.','כוס מים.','v נשמעת כמו ב: "באסו"'],
  ['vino','יין','','','v נשמעת כמו ב: "בינו"'],
  ['bueno','טוב','','','b ו-v נשמעות אותו דבר'],
  ['calle','רחוב','La calle de Noa.','הרחוב של נועה.','ll נשמעת כמו י: "קאיֶה"'],
  ['llave','מפתח','','','ll נשמעת כמו י: "יאבה"'],
  ['yo','אני','','','y נשמעת כמו י'],
  ['playa','חוף','','','y נשמעת כמו י: "פלאיה"']])
);
""")

# ---- the lessons' videos (1 and 2 recorded; 3 a stand-in with timed narration until it is recorded)
between('const VIDEOS=[', 'const LESSONS=[', """const VIDEOS=[
 {dur:554,chapters:[],lines:[],
  summary:['27 אותיות: 26 כמו באנגלית, ועוד {ñ}','חמש תנועות שתמיד נשמעות אותו דבר: {a}, {e}, {i}, {o}, {u}','מחברים עיצור ותנועה וקוראים: {ma}, {pa}, {la} → {mapa}, {luna}','{ñ} נשמעת כמו "ני": {niño}, {España}','{h} שקטה: {hola} נשמע "אולה"']},
 {dur:806,chapters:[],lines:[],
  summary:['{c} לפני a, o, u נשמעת ק · לפני e, i נשמעת th (באמריקה הלטינית: ס)','{z} נשמעת כמו {ce}, {ci} · כותבים {cero}, לא zero','{que}, {qui}: הצליל ק, וה-u שותקת','{g} לפני a, o, u נשמעת ג · לפני e, i נשמעת ח','{j} תמיד ח','{gue}, {gui}: הצליל ג, וה-u שותקת']},
 {dur:270,
  chapters:[{t:0,name:'פתיחה',slide:'r · rr · b · v · ll · y'},{t:20,name:'r ו-rr',slide:'pero · perro'},{t:110,name:'b ו-v',slide:'vaso · beso'},{t:180,name:'ll ו-y',slide:'calle · yo'},{t:250,name:'סיכום',slide:'¡Muy bien!'}],
  lines:[
   {t:0,he:'בסרטון הזה נכיר עוד כמה אותיות מיוחדות: {r} ו-{rr}, {b} ו-{v}, ו-{ll} ו-{y}.'},
   {t:20,he:'{r} בודדת באמצע מילה היא נקישה קצרה של הלשון: {pero}, {caro}.'},
   {t:45,he:'{rr} כפולה מתגלגלת: {perro}, {carro}. וזה משנה משמעות: {pero} זה "אבל", ו-{perro} זה "כלב".'},
   {t:75,he:'גם {r} בתחילת מילה מתגלגלת, אפילו שהיא בודדת: {rosa}, {radio}.'},
   {t:95,who:'Profesora',es:'Pero el perro es de Rosa.',tr:'אבל הכלב הוא של רוסה.'},
   {t:110,he:'{b} ו-{v} נשמעות בספרדית אותו דבר, כמו ב: {vaso}, {beso}, {vino}, {bueno}.'},
   {t:140,he:'לכן כשמאייתים אומרים {be} ו-{uve}, כדי שיהיה ברור איזו אות כותבים.'},
   {t:160,who:'Profesora',es:'Un vaso de vino, por favor.',tr:'כוס יין, בבקשה.'},
   {t:180,he:'{ll} נשמעת ברוב המקומות כמו י: {calle}, {llave}. גם {y} נשמעת כמו י: {yo}, {playa}.'},
   {t:215,he:'בארגנטינה ובאורוגוואי {ll} ו-{y} נשמעות כמו ש: {calle}, {yo}.'},
   {t:250,he:'{¡Muy bien!} עכשיו אתם מכירים את כל האותיות המיוחדות בספרדית.'}],
  summary:['{r} באמצע מילה: נקישה קצרה · {rr}, ו-{r} בתחילת מילה: מתגלגלת','{pero} אבל · {perro} כלב','{b} ו-{v} נשמעות אותו דבר: ב','{ll} ו-{y} נשמעות כמו י (בארגנטינה: כמו ש)']}
];
""")
s = re.sub(r"const LESSONS=\[.*?\];", """const LESSONS=[
 {es:'El abecedario',he:'האלפבית והתנועות'},
 {es:'C, Z, G, J',he:'אותיות שמשנות צליל'},
 {es:'R, RR, B, V',he:'r ו-rr, b ו-v, ll ו-y'}];""", s, count=1, flags=re.S)

# ---- exercises
between('const PRACTICE=[', '/* reference material', """const PRACTICE=[
 [C('האלפבית','כמה אותיות יש באלפבית הספרדי?',['26','27','28'],1,'26 האותיות שמוכרות מאנגלית, ועוד ñ.',{optsHe:true}),
  C('האלפבית','איך קוראים לאות ñ?',['ene','eñe','eme'],1,'ñ = eñe. הסימן שמעליה נקרא tilde או virgulilla.'),
  C('האלפבית','איך קוראים לאות h?',['hache','ache','jota'],0,'h = hache, והיא לא נשמעת במילים.'),
  C('התנועות','מהן חמש התנועות?',['a · e · i · o · u','a · e · o · u · y','a · i · o · u · w'],0,'a, e, i, o, u. וכל אחת נשמעת תמיד אותו דבר.'),
  C('קריאה','m + a = ?',['ma','am','me'],0,'מחברים עיצור ותנועה: ma. וכך גם pa, la…'),
  C('קריאה','מה פירוש luna?',['ירח','שמש','מפה'],0,'lu·na = ירח.',{optsHe:true}),
  C('h שקטה','איך מבטאים hola?',['הולה','אולה'],1,'h תמיד שקטה.',{optsHe:true}),
  L('ñ','הקשיבו: איזו מילה שמעתם?','niño',['nino','niño'],1,'ñ נשמעת כמו "ני".')],
 [C('C','באיזו מילה ה-c נשמעת כמו ק?',['cena','casa','cine'],1,'c לפני a, o, u נשמעת ק. לפני e, i היא נשמעת th.'),
  C('C ו-Z','איך כותבים "אפס" בספרדית?',['zero','cero'],1,'ספרדית מעדיפה ce, ci על פני ze, zi.'),
  C('QU','איך כותבים את הצליל "קֶה" (ke)?',['ce','que','ca'],1,'que: ה-u שותקת. ce נשמע th.'),
  F('QU','כתבו בספרדית: גבינה','queso','queso: qu + e, וה-u שותקת.'),
  C('G','באיזו מילה ה-g נשמעת כמו ח?',['gato','gente','goma'],1,'g לפני e או i נשמעת ח.'),
  C('J','איך נשמעת האות j?',['ח','ג','י'],0,'j תמיד נשמעת ח, לפני כל תנועה.',{optsHe:true}),
  C('GU','ב-guitarra, ה-u…',['נשמעת','שותקת'],1,'gue, gui: ה-u שומרת על צליל ה-ג, ולא נשמעת.',{optsHe:true}),
  C('קריאה','איך קוראים gigante?',['גיגאנטה','חיחאנטה','חיגאנטה'],2,'gi לפני i = חי, ga לפני a = גה.',{optsHe:true})],
 [L('r ו-rr','הקשיבו: איזו מילה שמעתם?','perro',['pero','perro'],1,'rr מתגלגלת: perro = כלב, pero = אבל.'),
  C('r ו-rr','מה פירוש pero?',['אבל','כלב'],0,'pero = אבל, perro = כלב.',{optsHe:true}),
  C('r ו-rr','ב-rosa, ה-r…',['נקישה קצרה','מתגלגלת'],1,'r בתחילת מילה מתגלגלת.',{optsHe:true}),
  C('b ו-v','איך נשמעת ה-v ב-vino?',['כמו ו','כמו ב'],1,'b ו-v נשמעות אותו דבר: ב.',{optsHe:true}),
  C('b ו-v','איך קוראים לאות v?',['be','uve','ve'],1,'v = uve, b = be.'),
  C('ll ו-y','ב-calle, ה-ll נשמעת כמו…',['ל','י'],1,'ll נשמעת כמו י (בארגנטינה: כמו ש).',{optsHe:true}),
  F('ll ו-y','כתבו בספרדית: מפתח','llave','llave: ll נשמעת כמו י.'),
  C('ll ו-y','מה פירוש yo?',['אני','את'],0,'yo = אני.',{optsHe:true})]
];

""")
s = re.sub(r"(const INTROS=\[\n \(\)=>`.*?`,\n) null,\n \(\)=>`.*?`\n\];", lambda m: m.group(1) + " null,\n null\n];", s, count=1, flags=re.S)
assert "const INTROS=[" in s and "לוח המספרים</h3>" not in s, 'INTROS'

# ---- wrap-up
s, _k = re.subn(r",\s*\{say:'seis, dos, cero[^}]*\}\];", "];", s, count=1); assert _k == 1, 'SPELL'
between('const WRITE=[', 'const QUIZ=[', """const WRITE=[
 F('כתיבה','כתבו בספרדית: בית',['casa'],'casa'),
 F('כתיבה','כתבו בספרדית: אנשים',['gente'],'gente: g לפני e נשמעת ח.'),
 F('כתיבה','כתבו בספרדית: גבינה',['queso'],'queso: qu + e, וה-u שותקת.'),
 F('כתיבה','כתבו בספרדית: נעל',['zapato'],'zapato: z לפני a.'),
 F('כתיבה','כתבו בספרדית: גיטרה',['guitarra'],'guitarra: gu לפני i, ו-rr באמצע.'),
 F('כתיבה','כתבו בספרדית: כלב',['perro'],'perro: rr מתגלגלת.')];

""")
s = re.sub(r",\n     \{stage:'משחק תפקידים · בכיתה'.*?cb\(true\); \}\}\]\);", "]);", s, count=1, flags=re.S)
assert 'משחק תפקידים · בכיתה' not in s, 'roleplay'

# ---- quiz and can-do
between('const QUIZ=[', 'const CANDO=', """const QUIZ=[
 C('בוחן','כמה אותיות יש באלפבית הספרדי?',['26','27','29'],1,'',{optsHe:true}),
 C('בוחן','איך מבטאים hotel?',['הוטל','אוטל'],1,'',{optsHe:true}),
 C('בוחן','איך קוראים לאות ñ?',['eñe','ene','ñe'],0),
 C('בוחן','באיזו מילה ה-c נשמעת כמו ק?',['cine','cena','copa'],2),
 C('בוחן','איך כותבים "גבינה"?',['keso','queso','ceso'],1),
 C('בוחן','במילה gente, ה-g נשמעת כמו…',['ג','ח'],1,'',{optsHe:true}),
 C('בוחן','איזו מילה פירושה "כלב"?',['pero','perro'],1),
 C('בוחן','איך נשמעת ה-v ב-vaso?',['כמו ו','כמו ב'],1,'',{optsHe:true}),
 C('בוחן','ב-guitarra, ה-u…',['נשמעת','שותקת'],1,'',{optsHe:true}),
 C('בוחן','איך כותבים "אפס"?',['zero','cero','sero'],1)];

""")
s = re.sub(r"const CANDO=\[.*?\];", "const CANDO=['לאיית את השם שלי בספרדית','לבטא את חמש התנועות נכון','לבטא נכון את c, z, g, j ו-qu, gu','להבחין בין r ל-rr','לקרוא מילה חדשה גם בלי לשמוע אותה קודם','לדעת שה-h שקטה ושה-b וה-v נשמעות אותו דבר'];", s, count=1, flags=re.S)

# ---- clips: one recorded video per lesson, lesson 3 timed narration
between('const VA=', 'const BOARD=', """const VA='media/video/u00-l1.mp4', VB='media/video/u00-l2.mp4';
const SEGS=[
 [{src:VA,from:0,to:144.8,t:'האלפבית',w:[]},
  {src:VA,from:144.8,to:292.9,t:'חמש התנועות',w:[0,1,2,3]},
  {src:VA,from:292.9,to:462.5,t:'מתחילים לקרוא · Ñ · h שקטה',w:[4,5,6,7,8]},
  {src:VA,from:462.5,to:554.0,t:'תרגול וסיכום',w:[9,10,11]}],
 [{src:VB,from:0,to:230.1,t:'האות C',w:[0,1]},
  {src:VB,from:230.1,to:368.1,t:'האות Z',w:[2,3]},
  {src:VB,from:368.1,to:428.6,t:'QUE · QUI',w:[4]},
  {src:VB,from:428.6,to:576.5,t:'G ו-J',w:[5,6,7,8]},
  {src:VB,from:576.5,to:656.7,t:'GUE · GUI והטבלה',w:[9]},
  {src:VB,from:656.7,to:806.1,t:'תרגול וסיכום',w:[10]}],
 [{to:110,w:[0,1,2]},{to:180,w:[3,4,5]},{to:270,w:[6,7,8,9]}]];
""")
s = re.sub(r"const BOARD=\[.*?\];", "const BOARD=['לוח האלפבית',null,null];", s, count=1)
s = re.sub(r"const NOUN=\[.*?\];", "const NOUN=[{u:'מילים',nw:'מילים חדשות'},{u:'מילים',nw:'מילים חדשות'},{u:'מילים',nw:'מילים חדשות'}];", s, count=1)
rep("PRACTICE[li].map(itemTask).concat(li===2?numDict():[])", "PRACTICE[li].map(itemTask)")
# the old sample words are gone, so no retired-word filters are needed (harmless if left)

open('unit0-sonidos.html', 'w', encoding='utf-8').write(s)
print('unit0-sonidos.html written')
