# Unidad 0 becomes 5 lessons + quiz (no wrap-up; the user's choice, 2026-12-12). Lesson 4 = stress and the
# written accent, lesson 5 = soft/hard sounds for advanced learners (optional: it doesn't hold back the quiz).
# Lessons 3–5 are stand-ins (timed narration) until their videos are recorded. Safe to rerun.
import re

P = 'unit0-sonidos.html'
s = open(P, encoding='utf-8').read()
if "{id:'l5'" in s:
    print('already done'); raise SystemExit

def rep(old, new, count=1):
    global s
    assert s.count(old) >= 1, old[:70]
    s = s.replace(old, new, count)

# sessions: 5 lessons, no wrap-up, lesson 5 optional
rep(""" {id:'l3',kind:'lesson',li:2,t:'שיעור 3',es:LESSONS[2].es,he:LESSONS[2].he},
 {id:'wrap',kind:'wrap',t:'משימות סיכום',he:'האזנה · כתיבה · דיבור'},""",
""" {id:'l3',kind:'lesson',li:2,t:'שיעור 3',es:LESSONS[2].es,he:LESSONS[2].he},
 {id:'l4',kind:'lesson',li:3,t:'שיעור 4',es:LESSONS[3].es,he:LESSONS[3].he},
 {id:'l5',kind:'lesson',li:4,t:'שיעור 5 · רשות',es:LESSONS[4].es,he:LESSONS[4].he,opt:true},""")
# "what's next" skips the optional lesson
rep("next=SESSIONS.find(s=>!done.has(s.id));", "next=SESSIONS.find(s=>!done.has(s.id)&&!s.opt);")
s = s.replace("SESSIONS.find(x=>!done.has(x.id))", "SESSIONS.find(x=>!done.has(x.id)&&!x.opt)")

s = re.sub(r"const LESSONS=\[.*?\];", """const LESSONS=[
 {es:'El abecedario',he:'האלפבית והתנועות'},
 {es:'C, Z, G, J',he:'אותיות שמשנות צליל'},
 {es:'R, RR, B, V',he:'r ו-rr, b ו-v, ll ו-y'},
 {es:'La tilde',he:'הטעמה וטילדה'},
 {es:'Sonidos suaves',he:'למתקדמים: צלילים רכים וקשים'}];""", s, count=1, flags=re.S)

# words for lessons 4 and 5
rep("""  ['playa','חוף','','','y נשמעת כמו י: "פלאיה"']])
);""", """  ['playa','חוף','','','y נשמעת כמו י: "פלאיה"']]),
 V('הטעמה וטילדה',3,[
  ['lunes','יום שני','','','נגמר ב-s: מדגישים את ההברה שלפני האחרונה, LU-nes'],
  ['papel','נייר','','','נגמר ב-l: מדגישים את האחרונה, pa-PEL'],
  ['ciudad','עיר','','','נגמר ב-d: מדגישים את האחרונה, ciu-DAD'],
  ['sofá','ספה','','','הטילדה מעבירה את ההדגשה לסוף'],
  ['canción','שיר','','','נגמר ב-n אבל מודגש בסוף, ולכן יש טילדה'],
  ['árbol','עץ','','','נגמר ב-l אבל מודגש בהתחלה, ולכן יש טילדה'],
  ['lápiz','עיפרון','','','נגמר ב-z אבל מודגש בהתחלה, ולכן יש טילדה'],
  ['sí','כן','','','sí עם טילדה = כן · si בלי = אם'],
  ['tú','אתה, את','','','tú = אתה · tu = שלך'],
  ['él','הוא','','','él = הוא · el = ה־']]),
 V('צלילים רכים וקשים',4,[
  ['dedo','אצבע','','','ה-d הראשונה קשה, השנייה רכה (כמו th ב-this)'],
  ['nada','כלום','','','d בין תנועות רכה'],
  ['lobo','זאב','','','b בין תנועות רכה: השפתיים כמעט לא נסגרות'],
  ['agua','מים','','','g בין תנועות רכה, כמעט נעלמת'],
  ['cansado','עייף','','','בדיבור מהיר בספרד: "cansao"'],
  ['los amigos','החברים','','','באנדלוסיה ובקריביים: "lo’ amigo’"']])
);""")

# the two stand-in videos
rep("""  summary:['{r} באמצע מילה: נקישה קצרה · {rr}, ו-{r} בתחילת מילה: מתגלגלת','{pero} אבל · {perro} כלב','{b} ו-{v} נשמעות אותו דבר: ב','{ll} ו-{y} נשמעות כמו י (בארגנטינה: כמו ש)']}
];""", """  summary:['{r} באמצע מילה: נקישה קצרה · {rr}, ו-{r} בתחילת מילה: מתגלגלת','{pero} אבל · {perro} כלב','{b} ו-{v} נשמעות אותו דבר: ב','{ll} ו-{y} נשמעות כמו י (בארגנטינה: כמו ש)']},
 {dur:280,
  chapters:[{t:0,name:'פתיחה',slide:'ca-sa · ho-tel'},{t:20,name:'הכללים',slide:'LU-nes · pa-PEL'},{t:100,name:'הטילדה',slide:'café · canción · árbol'},{t:190,name:'טילדה שמבדילה',slide:'sí · si · tú · tu'},{t:235,name:'¿ ¡',slide:'¿Qué tal? ¡Hola!'}],
  lines:[
   {t:0,he:'בכל מילה בספרדית יש הברה אחת שמדגישים. בסרטון הזה נלמד איך יודעים איזו.'},
   {t:20,he:'כלל 1: מילה שנגמרת בתנועה, ב-n או ב-s מודגשת בהברה שלפני האחרונה: {casa}, {lunes}, {hablan}.'},
   {t:55,he:'כלל 2: מילה שנגמרת בעיצור אחר מודגשת בהברה האחרונה: {hotel}, {papel}, {ciudad}.'},
   {t:80,who:'Profesora',es:'casa, lunes, papel, ciudad',tr:'בית, יום שני, נייר, עיר'},
   {t:100,he:'וכשמילה לא מתנהגת לפי הכללים? מסמנים את ההברה המודגשת בטילדה: {café}, {sofá}, {canción}.'},
   {t:135,he:'וגם בכיוון ההפוך: {árbol} ו-{lápiz} נגמרות בעיצור, אבל מודגשות בהתחלה, ולכן יש להן טילדה.'},
   {t:165,who:'Profesora',es:'café, sofá, canción, árbol',tr:'קפה, ספה, שיר, עץ'},
   {t:190,he:'לפעמים הטילדה מבדילה בין שתי מילים: {sí} זה "כן" ו-{si} זה "אם", {tú} זה "אתה" ו-{tu} זה "שלך", {él} זה "הוא" ו-{el} זה "ה־".'},
   {t:235,he:'ועוד סימן מיוחד: שאלה וקריאה נפתחות בסימן הפוך: {¿Qué tal?} {¡Hola!}'},
   {t:260,he:'{¡Muy bien!} עכשיו תדעו איך לקרוא כל מילה, גם אם מעולם לא שמעתם אותה.'}],
  summary:['נגמרת בתנועה, n או s: מדגישים את ההברה שלפני האחרונה ({casa}, {lunes})','נגמרת בעיצור אחר: מדגישים את האחרונה ({hotel}, {papel})','טילדה = יוצא מן הכלל, והיא מראה איפה להדגיש ({café}, {árbol})','{sí} / si · {tú} / tu · {él} / el','שאלה וקריאה נפתחות ב-¿ וב-¡']},
 {dur:250,
  chapters:[{t:0,name:'פתיחה',slide:'suave · fuerte'},{t:25,name:'b, d, g',slide:'lobo · nada · agua'},{t:140,name:'בדיבור',slide:'cansao · lo’ amigo’'}],
  lines:[
   {t:0,he:'סרטון למתקדמים: בספרדית של כל יום, כמה אותיות נשמעות רכות יותר ממה שכתוב. לא חייבים לבטא כך, אבל כדאי לזהות.'},
   {t:25,he:'{b}, {d} ו-{g} נשמעות "קשות" בתחילת משפט ואחרי m או n: {bueno}, {donde}, {gato}.'},
   {t:55,he:'אבל בין שתי תנועות הן רכות: ב-{lobo} השפתיים כמעט לא נסגרות, ב-{nada} ה-d נשמעת כמו th ב-this, וב-{agua} ה-g כמעט נעלמת.'},
   {t:90,who:'Profesora',es:'dedo, nada, lobo, agua',tr:'אצבע, כלום, זאב, מים'},
   {t:115,he:'ב-{dedo} שומעים את שתיהן: ה-d הראשונה קשה, והשנייה רכה.'},
   {t:140,he:'בספרד, בדיבור מהיר, ה-d ב-{ado} כמעט נעלמת: {cansado} נשמע "cansao".'},
   {t:170,he:'באנדלוסיה, בקנריים ובקריביים ה-s בסוף הברה נחלשת, כמו ה: {los amigos} נשמע "lo’ amigo’".'},
   {t:200,who:'Profesora',es:'Estoy cansado. ¿Y los amigos?',tr:'אני עייף. והחברים?'},
   {t:225,he:'{¡Muy bien!} אלה הבדלים שתשמעו בסדרות, בשירים וברחוב. לאט לאט האוזן תתרגל.'}],
  summary:['{b}, {d}, {g} קשות בתחילת משפט ואחרי m או n · רכות בין תנועות','{dedo}: d קשה ואחריה d רכה','בספרד בדיבור מהיר: {cansado} נשמע "cansao"','באנדלוסיה ובקריביים ה-s בסוף הברה נחלשת']}
];""")

# clips for lessons 4 and 5
rep(""" [{to:110,w:[0,1,2]},{to:180,w:[3,4,5]},{to:270,w:[6,7,8,9]}]];""",
    """ [{to:110,w:[0,1,2]},{to:180,w:[3,4,5]},{to:270,w:[6,7,8,9]}],
 [{to:100,w:[0,1,2]},{to:190,w:[3,4,5,6]},{to:280,w:[7,8,9]}],
 [{to:115,w:[0,1,2,3]},{to:250,w:[4,5]}]];""")
s = re.sub(r"const BOARD=\[.*?\];", "const BOARD=['לוח האלפבית',null,null,null,null];", s, count=1)
s = re.sub(r"const NOUN=\[.*?\];", "const NOUN=Array.from({length:5},()=>({u:'מילים',nw:'מילים חדשות'}));", s, count=1)
rep(" null,\n null\n];", " null,\n null,\n null,\n null\n];")

# exercises for lessons 4 and 5
rep("""  C('ll ו-y','מה פירוש yo?',['אני','את'],0,'yo = אני.',{optsHe:true})]
];""", """  C('ll ו-y','מה פירוש yo?',['אני','את'],0,'yo = אני.',{optsHe:true})],
 [C('הטעמה','איפה ההטעמה ב-casa?',['CA-sa','ca-SA'],0,'נגמרת בתנועה: מדגישים את ההברה שלפני האחרונה.'),
  C('הטעמה','איפה ההטעמה ב-papel?',['PA-pel','pa-PEL'],1,'נגמרת ב-l: מדגישים את האחרונה.'),
  C('הטעמה','איפה ההטעמה ב-lunes?',['LU-nes','lu-NES'],0,'נגמרת ב-s: מדגישים את ההברה שלפני האחרונה.'),
  C('טילדה','למה יש טילדה ב-café?',['מדגישים את הסוף, נגד הכלל','כי המילה נגמרת ב-e'],0,'נגמרת בתנועה אבל מודגשת בסוף, ולכן צריך טילדה.',{optsHe:true}),
  C('טילדה','איך כותבים "שיר"?',['cancion','canción','cánción'],1,'canción: נגמרת ב-n אבל מודגשת בסוף.'),
  C('טילדה','מה פירוש sí (עם טילדה)?',['כן','אם'],0,'sí = כן, si = אם.',{optsHe:true}),
  C('טילדה','"הוא" בספרדית:',['el','él'],1,'él = הוא, el = ה־.'),
  C('¿ ¡','איך כותבים שאלה בספרדית?',['¿Qué tal?','Qué tal?','¿Qué tal¿'],0,'שאלה נפתחת ב-¿ ונסגרת ב-?.')],
 [C('b, d, g','ב-nada, ה-d שבין התנועות נשמעת…',['קשה, כמו ד','רכה, כמו th ב-this'],1,'בין תנועות d נשמעת רכה.',{optsHe:true}),
  C('b, d, g','מתי ה-b נשמעת קשה?',['בתחילת משפט ואחרי m','בין שתי תנועות'],0,'בתחילת משפט ואחרי m או n: קשה. בין תנועות: רכה.',{optsHe:true}),
  C('b, d, g','ב-dedo…',['שתי ה-d קשות','הראשונה קשה, השנייה רכה'],1,'d בתחילת מילה קשה, ובין תנועות רכה.',{optsHe:true}),
  C('בדיבור','בספרד בדיבור מהיר, cansado נשמע לפעמים…',['cansao','cansadoo','canado'],0,'ה-d ב-ado כמעט נעלמת.'),
  C('בדיבור','איפה ה-s בסוף הברה נחלשת?',['באנדלוסיה, בקנריים ובקריביים','בכל העולם הדובר ספרדית'],0,'שם los amigos נשמע "lo’ amigo’".',{optsHe:true}),
  C('בדיבור','צריך לבטא כך?',['לא חייבים, אבל כדאי לזהות','כן, זו ההגייה הנכונה היחידה'],0,'אלה הבדלי מבטא. מספיק לזהות אותם כששומעים.',{optsHe:true})]
];""")

# quiz: one question on stress instead of a second one on c/z
rep("""C('בוחן','איך כותבים "אפס"?',['zero','cero','sero'],1)];""",
    """C('בוחן','איפה ההטעמה ב-hotel?',['HO-tel','ho-TEL'],1)];""")
s = re.sub(r"const CANDO=\[(.*?)\];", lambda m: "const CANDO=[" + m.group(1) + ",'לדעת איזו הברה מדגישים ומה תפקיד הטילדה'];", s, count=1, flags=re.S)

open(P, 'w', encoding='utf-8').write(s)
print('unit 0 = 5 lessons + quiz')
