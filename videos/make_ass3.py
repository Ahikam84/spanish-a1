# Video 3: B/V, CH, LL/Y, Y = "and", R/RR, Ü, K/W/X, practice, summary.
# Times below are SOURCE times in the raw recording; at the end every event is
# remapped through the cut list in cuts3.py (mistakes and retakes removed).
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from board_lib import *
import board_lib
from cuts3 import START, END_SRC, m, TOTAL

sections([
    (START, 'B · V · CH · LL · Y · R · Ü'),
    (48.5, '1 · B ו-V'),
    (185.6, '2 · CH'),
    (265.9, '3 · LL ו-Y'),
    (496.1, '4 · y = ו'),
    (547.2, '5 · R ו-RR'),
    (758.0, '6 · Ü'),
    (1027.4, '7 · K · W · X'),
    (1264.1, '8 · תרגול'),
    (1312.98, '9 · סיכום'),
], END_SRC)

# ---------- opening ----------
ev(9.5, 13.5, '¡Hola!', y=330, size=76, bold=True, color=RED)
ev(13.6, 29.4, 'בסרטונים הקודמים', y=200, size=38, bold=True)
ev(16.2, 29.4, 'הצליל תלוי בתנועה שאחרי האות', y=270, size=32, color=MUTED)
ev(24.6, 29.4, 'casa', x=210, y=400, size=62, bold=True, color=RED)
ev(25.2, 29.4, 'ק', x=210, y=475, size=34, color=MUTED)
ev(28.3, 29.4, 'cine', x=470, y=400, size=62, bold=True, color=RED)
ev(28.3, 29.4, 'th', x=470, y=475, size=34, color=MUTED)
ev(29.5, 48.4, 'היום:', y=170, size=36, bold=True, color=TEAL)
ev(32.7, 48.4, 'שתי אותיות ← אותו צליל', y=250, size=38, bold=True)
ev(36.7, 48.4, 'שתי אותיות יחד ← צליל חדש', y=320, size=38, bold=True)
ev(40.8, 48.4, 'ועוד אותיות וסימנים מיוחדים', y=390, size=32, color=MUTED)
row([(42.0 + .3 * k, s) for k, s in enumerate(['B', 'V', 'CH', 'LL', 'Y', 'R', 'RR', 'Ü'])], 48.4, y=500, size=40, dx=74)

# ---------- B / V ----------
ev(49.97, 73.6, 'B b', x=200, y=240, size=110, bold=True)
ev(51.4, 73.6, 'be', x=200, y=360, size=40, bold=True, color=RED)
ev(52.0, 73.6, 'V v', x=470, y=240, size=110, bold=True)
ev(52.0, 73.6, 'uve', x=470, y=360, size=40, bold=True, color=RED)
ev(54.7, 73.6, 'בעברית: בּ ≠ ב', y=470, size=36)
ev(69.5, 73.6, 'באנגלית: B ≠ V', y=535, size=32, color=MUTED)
ev(73.7, 99.8, 'בספרדית: B = V', y=250, size=54, bold=True, color=RED)
ev(75.9, 99.8, 'אותו צליל בדיוק', y=340, size=40, bold=True)
ev(79.0, 99.8, 'אין שום הבדל בהגייה', y=405, size=32, color=MUTED)
ev(99.9, 131.6, 'שימו לב לאות הראשונה', y=150, size=32, color=MUTED)
words([(103.44, 'boca', 104.56, 'פה'), (106.14, 'barco', 107.26, 'סירה'), (108.40, 'beso', 109.24, 'נשיקה'),
       (110.52, 'vaca', 111.48, 'פרה'), (112.60, 'vaso', 113.64, 'כוס'), (114.58, 'vino', 115.60, 'יין')],
      131.6, y0=215, dy=68, size=44)
ev(123.3, 131.6, 'תמיד כמו בּ', y=640, size=32, bold=True, color=TEAL)
ev(131.6, 150.2, 'אותו צליל, מילים שונות', y=190, size=38, bold=True)
ev(141.66, 150.2, 'vaca', x=200, y=300, size=64, bold=True, color=RED)
ev(142.5, 150.2, 'פרה', x=200, y=380, size=36, bold=True, color=TEAL)
ev(144.22, 150.2, 'baca', x=470, y=300, size=64, bold=True, color=RED)
ev(145.5, 150.2, 'גגון לרכב', x=470, y=380, size=36, bold=True, color=TEAL)
ev(146.6, 150.2, 'נשמעות אותו דבר', y=480, size=32, color=MUTED)
ev(150.3, 168.4, 'איך יודעים מה לכתוב?', y=250, size=42, bold=True)
ev(153.2, 168.4, 'אין חוקים', y=340, size=52, bold=True, color=RED)
ev(154.3, 168.4, 'קוראים הרבה ← לומדים', y=430, size=34, color=MUTED)
ev(160.65, 168.4, 'כמו ת/ט בעברית', y=500, size=34, color=MUTED)
ev(172.2, 185.5, 'לפעמים נשמע רך יותר', y=290, size=40, bold=True)
ev(176.0, 185.5, 'בסרטון נפרד: צלילים רכים וקשים', y=370, size=32, color=MUTED)

# ---------- CH ----------
ev(194.3, 198.7, 'שתי אותיות ← צליל חדש', y=300, size=40, bold=True)
ev(200.97, 211.4, 'C + H = CH', y=270, size=80, bold=True, color=RED)
ev(206.5, 211.4, 'צליל: צ׳ (כמו צ׳יפס)', y=390, size=40, bold=True)
words([(213.86, 'chocolate', 215.32, 'שוקולד'), (216.22, 'chico', 217.10, 'בחור'), (217.80, 'chica', 218.64, 'בחורה'),
       (219.20, 'leche', 220.26, 'חלב'), (221.06, 'noche', 222.06, 'לילה'), (222.88, 'mucho', 223.76, 'הרבה')],
      229.6, y0=170, dy=75, size=46, xw=230)
ev(229.7, 241.6, 'לא ק + h', y=250, size=44, bold=True, color=GRAY)
ev(233.0, 241.6, 'ה-h שותקת', y=320, size=32, color=MUTED)
ev(238.8, 241.6, 'CH = צליל אחד', y=420, size=50, bold=True, color=RED)
ev(242.8, 265.8, 'שם הצירוף: dígrafo', y=250, size=40, bold=True)
ev(246.8, 265.8, 'פעם: אות נפרדת באלפבית', y=340, size=34)
ev(253.1, 265.8, 'היום: לא מופיעה במילון כאות', y=410, size=32, color=MUTED)

# ---------- L / LL / Y ----------
ev(269.7, 283.6, 'L = ל', y=200, size=60, bold=True)
words([(275.70, 'luna', 276.40, 'ירח'), (277.70, 'leche', 278.98, 'חלב'), (279.86, 'limón', 280.78, 'לימון')],
      283.6, y0=320, dy=80, size=50)
ev(283.7, 309.0, 'LL ll', y=230, size=110, bold=True, color=RED)
ev(289.5, 309.0, 'צליל חדש', y=360, size=40, bold=True)
ev(297.2, 309.0, 'כמו האות Y', y=430, size=38, bold=True)
ev(300.2, 309.0, 'ye · i griega', y=500, size=34, color=MUTED)
ev(311.3, 348.5, 'הצליל: כמו י', y=220, size=46, bold=True, color=RED)
ev(313.6, 348.5, 'לפעמים חזק יותר', y=300, size=34)
ev(319.4, 348.5, 'משתנה לפי אזור ודובר', y=390, size=32, color=MUTED)
ev(340.5, 348.5, 'בין י ל-ג׳', y=470, size=38, bold=True)
words([(349.72, 'llave', 350.60, 'מפתח'), (352.16, 'lluvia', 352.84, 'גשם'), (354.52, 'calle', 355.10, 'רחוב'),
       (356.32, 'silla', 356.94, 'כיסא'), (358.00, 'pollo', 358.70, 'עוף')], 360.6, y0=180, dy=80, size=50)
ev(362.1, 377.5, 'Y: אותו צליל', y=180, size=40, bold=True)
words([(369.26, 'yo', 368.80, 'אני'), (370.40, 'ya', 370.78, 'כבר'), (372.68, 'playa', 372.04, 'חוף'),
       (376.90, 'ayuda', 375.30, 'עזרה')], 377.5, y0=280, dy=80, size=50)
ev(380.5, 437.8, 'רק במעט מדינות יש הבדל', y=170, size=34, color=MUTED)
ev(396.7, 437.8, 'LL = Y', y=270, size=84, bold=True, color=RED)
ev(421.7, 437.8, 'yeísmo', y=400, size=56, bold=True)
ev(431.0, 437.8, 'כמעט בכל העולם דובר הספרדית', y=480, size=30, color=MUTED)
ev(437.9, 472.7, 'ההגייה משתנה', y=170, size=40, bold=True)
ev(444.2, 472.7, 'י', x=140, y=290, size=60, bold=True)
ev(446.0, 472.7, 'י חזקה', x=338, y=290, size=44, bold=True)
ev(449.7, 472.7, 'ג׳', x=540, y=290, size=60, bold=True)
ev(457.6, 472.7, 'ארגנטינה: ש', y=410, size=46, bold=True, color=RED)
ev(461.4, 472.7, 'yo ← שוֹ', y=490, size=40)
ev(472.8, 496.0, 'אנחנו: כמו י', y=280, size=50, bold=True, color=RED)
ev(476.7, 496.0, 'הכי נוח ומקובל', y=360, size=34, color=MUTED)
ev(485.0, 496.0, 'כל ההגיות טבעיות', y=430, size=32, color=MUTED)

# ---------- y = "and" ----------
ev(497.7, 513.5, 'y', y=240, size=130, bold=True, color=RED)
ev(504.96, 513.5, 'מילה לבד', y=380, size=36)
ev(511.98, 513.5, 'y = ו', y=460, size=50, bold=True)
ev(516.0, 530.8, 'הגייה: i', y=170, size=44, bold=True)
ev(525.06, 530.8, 'pan y tomate', y=290, size=52, bold=True, color=RED)
ev(526.36, 530.8, 'לחם ועגבנייה', y=360, size=34, bold=True, color=TEAL)
ev(528.30, 530.8, 'café y leche', y=460, size=52, bold=True, color=RED)
ev(529.40, 530.8, 'קפה וחלב', y=530, size=34, bold=True, color=TEAL)
ev(530.9, 547.1, 'בסוף מילה: גם i', y=180, size=40, bold=True)
words([(541.82, 'hoy', 542.26, 'היום'), (543.24, 'muy', 543.98, 'מאוד'), (545.04, 'rey', 545.80, 'מלך')],
      547.1, y0=300, dy=90, size=56)

# ---------- R / RR ----------
ev(551.9, 568.4, 'R r', y=240, size=120, bold=True)
ev(560.2, 568.4, 'צליל קשה לישראלים', y=380, size=34, color=MUTED)
ev(564.0, 568.4, 'שני צלילים', y=450, size=42, bold=True, color=RED)
ev(568.5, 591.1, 'r בין תנועות: קצר', y=170, size=40, bold=True)
ev(580.3, 591.1, 'בלי גלגול', y=230, size=32, color=MUTED)
words([(584.46, 'cara', 585.60, 'פנים'), (586.54, 'pera', 587.24, 'אגס'), (588.38, 'pero', 589.08, 'אבל'),
       (590.10, 'caro', 590.76, 'יקר')], 591.1, y0=330, dy=75, size=48)
ev(598.6, 612.5, 'rr: מתגלגל', y=170, size=42, bold=True, color=RED)
words([(604.52, 'perro', 605.38, 'כלב'), (606.94, 'carro', 607.90, 'מכונית'), (609.78, 'tierra', 610.56, 'אדמה'),
       (611.30, 'torre', 612.16, 'מגדל')], 612.5, y0=290, dy=80, size=48)
ev(619.9, 642.1, 'משנה את המשמעות!', y=160, size=40, bold=True, color=RED)
for k, (t1, w1, t2, h1, t3, w2, t4, h2) in enumerate([
        (625.24, 'pero', 626.08, 'אבל', 627.32, 'perro', 628.36, 'כלב'),
        (629.40, 'caro', 630.02, 'יקר', 631.20, 'carro', 632.30, 'מכונית'),
        (635.52, 'pera', 637.14, 'אגס', 638.48, 'perra', 639.50, 'כלבה')]):
    y = 270 + k * 95
    ev(t1, 642.1, w1, x=120, y=y, size=48, bold=True)
    ev(t2, 642.1, h1, x=240, y=y, size=30, bold=True, color=TEAL)
    ev(t3, 642.1, w2, x=430, y=y, size=48, bold=True, color=RED)
    ev(t4, 642.1, h2, x=570, y=y, size=30, bold=True, color=TEAL)
ev(643.0, 688.4, 'בתחילת מילה: תמיד מתגלגל', y=170, size=38, bold=True)
ev(655.3, 688.4, 'גם עם r אחת', y=230, size=30, color=MUTED)
words([(658.36, 'rosa', 659.28, 'ורד'), (660.00, 'rojo', 661.04, 'אדום'), (661.74, 'ratón', 662.90, 'עכבר'),
       (664.12, 'ropa', 664.84, 'בגדים')], 688.4, y0=320, dy=78, size=48)
ev(674.1, 688.4, 'ropa: ביחיד, גם כשמדובר בהרבה בגדים', y=640, size=26, color=TEAL)
ev(690.1, 714.1, 'אחרי l · n · s: מתגלגל', y=170, size=38, bold=True)
words([(702.52, 'sonrisa', 703.70, 'חיוך'), (704.46, 'alrededor', 705.64, 'מסביב'), (708.36, 'Israel', 708.36, '')],
      714.1, y0=290, dy=90, size=50, xw=260)
ev(709.5, 714.1, 'ה-s כמעט נבלעת', y=590, size=30, color=MUTED)
ev(714.2, 758.0, 'עוד לא מצליחים? זה בסדר!', y=250, size=42, bold=True)
ev(721.0, 758.0, 'צליל שגם ילדים דוברי ספרדית לומדים אחרון', y=340, size=28, color=MUTED)
ev(754.0, 758.0, 'עניין של תרגול', y=430, size=44, bold=True, color=RED)

# ---------- Ü ----------
ev(761.98, 766.6, 'ü', y=290, size=150, bold=True, color=RED)
ev(762.4, 766.6, 'שתי נקודות מעל ה-u', y=440, size=36)
ev(769.5, 798.9, 'gue · gui', y=190, size=64, bold=True)
ev(776.68, 798.9, 'guerra', x=230, y=300, size=48, bold=True)
ev(777.30, 798.9, 'מלחמה', x=470, y=300, size=34, bold=True, color=TEAL)
ev(779.94, 798.9, 'guitarra', x=230, y=380, size=48, bold=True)
ev(780.2, 798.9, 'גיטרה', x=470, y=380, size=34, bold=True, color=TEAL)
ev(781.8, 798.9, 'ה-u שותקת', y=480, size=36, bold=True, color=RED)
ev(786.5, 798.9, 'היא שומרת על הצליל ג (ולא ח)', y=550, size=30, color=MUTED)
ev(799.8, 844.0, 'ומה אם ה-u צריכה להישמע?', y=190, size=40, bold=True)
ev(805.6, 844.0, 'נשמע קצת כמו w', y=280, size=34, color=MUTED)
ev(838.3, 844.0, 'güe · güi', y=390, size=72, bold=True, color=RED)
ev(840.0, 844.0, 'שתי נקודות = ה-u נשמעת', y=490, size=34, bold=True, color=TEAL)
ev(845.1, 911.3, 'güe · güi: רק כאן צריך נקודות', y=160, size=38, bold=True)
ev(865.9, 911.3, 'וב-gua? אין צורך בנקודות', y=220, size=28, color=MUTED)
words([(871.94, 'pingüino', 873.04, 'פינגווין'), (882.02, 'vergüenza', 883.04, 'בושה'),
       (884.38, 'bilingüe', 885.44, 'דו-לשוני'), (887.26, 'cigüeña', 888.46, 'חסידה')], 911.3, y0=310, dy=80, size=48, xw=230)
for k, (t, es, he) in enumerate([(914.1, 'ge · gi', 'חֶה · חִי'), (916.2, 'gue · gui', 'גֶה · גִי'), (917.6, 'güe · güi', 'גְוֶה · גְוִי')]):
    ev(t, 928.4, es, x=230, y=220 + k * 110, size=54, bold=True, color=RED if k == 2 else DARK)
    ev(t, 928.4, he, x=500, y=220 + k * 110, size=34, bold=True, color=TEAL)
ev(928.5, 947.9, 'ü אינה אות נפרדת', y=280, size=44, bold=True)
ev(939.0, 947.9, 'רק סימן שעוזר להגות נכון', y=370, size=32, color=MUTED)

# ---------- K / W / X ----------
ev(1029.6, 1034.4, 'K · W · X', y=320, size=84, bold=True, color=RED)
ev(1035.15, 1093.3, 'K k', y=190, size=100, bold=True)
ev(1038.9, 1093.3, 'צליל: ק', y=300, size=42, bold=True, color=RED)
ev(1040.5, 1093.3, 'מילים שהגיעו משפות אחרות', y=365, size=30, color=MUTED)
row([(1055.9, 'kilo'), (1056.7, 'kiwi'), (1057.96, 'karate')], 1093.3, y=470, size=50, dx=180)
ev(1082.6, 1093.3, 'ושמות זרים: Kevin', y=570, size=30, color=MUTED)
ev(1096.25, 1131.9, 'W w', y=190, size=100, bold=True)
ev(1096.5, 1131.9, 'uve doble', y=300, size=40, bold=True, color=RED)
ev(1099.97, 1131.9, 'גם היא: מילים זרות', y=365, size=30, color=MUTED)
words([(1112.54, 'web', 1113.46, 'אתר אינטרנט'), (1118.48, 'whisky', 1119.60, 'ויסקי')], 1131.9, y0=470, dy=80, size=50)
ev(1133.63, 1167.0, 'X x', y=190, size=100, bold=True)
ev(1137.97, 1167.0, 'צליל: ks', y=300, size=44, bold=True, color=RED)
row([(1142.10, 'taxi'), (1142.96, 'texto'), (1144.20, 'examen')], 1167.0, y=410, size=50, dx=190)
ev(1148.2, 1167.0, 'מקור לטיני, ולכן נפוצה יותר', y=510, size=30, color=MUTED)
ev(1170.4, 1197.3, 'בספרד לפעמים x נשמעת כמו s', y=220, size=38, bold=True)
ev(1179.2, 1197.3, 'texto → testo', y=340, size=58, bold=True, color=RED)
ev(1197.5, 1219.9, 'הגיות אחרות', y=180, size=40, bold=True)
ev(1213.37, 1219.9, 'xilófono', y=300, size=58, bold=True, color=RED)
ev(1214.8, 1219.9, 'בתחילת מילה: כמו s', y=380, size=34)
ev(1221.16, 1264.0, 'México', x=200, y=260, size=56, bold=True, color=RED)
ev(1224.72, 1264.0, 'Texas', x=470, y=260, size=56, bold=True, color=RED)
ev(1222.2, 1264.0, 'x נשמעת כמו ח', y=350, size=44, bold=True)
ev(1238.2, 1264.0, 'רק מילים בודדות', y=440, size=32, color=MUTED)
ev(1259.3, 1264.0, 'בדרך כלל: ks', y=530, size=40, bold=True, color=TEAL)

# ---------- practice ----------
ev(1266.0, 1275.0, 'כמעט כל כללי הקריאה!', y=260, size=40, bold=True)
ev(1271.3, 1275.0, 'קראו בעצמכם לפני שאתם שומעים', y=340, size=32, color=MUTED)
P = [(1275.07, 'חלון', 'ventana', 1280.87), (1281.81, 'כף', 'cuchara', 1286.57),
     (1287.37, 'סוס', 'caballo', 1292.12), (1292.92, 'צהוב', 'amarillo', 1296.20)]
for k, (q, he, es, ans) in enumerate(P):
    nxt = P[k + 1][0] if k + 1 < len(P) else 1298.9
    ev(q, nxt, he, y=210, size=40, bold=True, color=TEAL)
    ev(q + .3, nxt, es, y=330, size=84, bold=True)
    ev(ans, nxt, '✓', y=450, size=54, bold=True, color=TEAL)

# ---------- summary ----------
ev(1314.4, 1344.1, 'היום למדנו', y=150, size=40, bold=True, color=RED)
for k, (t, s) in enumerate([(1321.4, 'B = V'), (1326.8, 'CH · LL = Y'), (1335.2, 'r · rr'), (1338.7, 'güe · güi')]):
    ev(t, 1344.1, s, y=250 + k * 85, size=52, bold=True)
ev(1344.2, 1356.5, 'עכשיו: כמעט כל כללי הקריאה', y=260, size=38, bold=True)
ev(1349.8, 1356.5, 'אבל: איזו הברה מדגישים?', y=350, size=42, bold=True, color=RED)
row([(1358.90, 'público'), (1360.28, 'publico'), (1361.78, 'publicó')], 1377.5, y=290, size=52, dx=200)
ev(1364.1, 1377.5, 'שלוש מילים, שלוש משמעויות', y=400, size=34, color=MUTED)
ev(1372.1, 1377.5, 'בסרטון הבא: הטעמה וטילדה', y=490, size=38, bold=True, color=TEAL)
ev(1377.6, END_SRC, '¡Hasta pronto!', y=330, size=66, bold=True, color=RED)

# ---------- remap source times -> edited timeline ----------
def secs(s):
    h, mi, se = s.split(':'); return int(h) * 3600 + int(mi) * 60 + float(se)
out = []
for e in board_lib.EV:
    mt = re.match(r'(Dialogue: \d+,)([^,]+),([^,]+),(.*)', e)
    a, b = m(secs(mt.group(2))), m(secs(mt.group(3)))
    if b - a < 0.3: continue
    out.append(f'{mt.group(1)}{ts(a)},{ts(b)},{mt.group(4)}')
board_lib.EV[:] = out
write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'board3.ass'))
print('edited length', round(TOTAL, 1))
