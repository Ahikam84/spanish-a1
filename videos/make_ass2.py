# Video 2: C, Z, QU, G, J, GU (letters whose sound depends on the next vowel)
import sys
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from board_lib import *

END = 859.8
sections([
    (0, 'C · Z · G · J'),
    (52.0, '1 · האות C'),
    (234.6, '2 · האות Z'),
    (383.0, '3 · QUE · QUI'),
    (443.2, '4 · האות G'),
    (520.7, '5 · האות J'),
    (616.9, '6 · GUE · GUI'),
    (668.5, '7 · הטבלה'),
    (697.0, '8 · תרגול'),
    (810.7, '9 · סיום'),
], END)

# ---------- opening ----------
ev(4.1, 14.6, '¡Hola de nuevo!', y=320, size=60, bold=True, color=RED)
ev(5.7, 14.6, 'שלום שוב!', y=400, size=36, color=MUTED)
ev(15.2, 22.2, 'זוכרים את חמש התנועות?', y=220, size=36, bold=True)
row([(19.1, 'a'), (19.8, 'e'), (20.4, 'i'), (21.1, 'o'), (21.7, 'u')], 22.2, y=340, size=80)
ev(22.4, 41.1, 'M + תנועה', y=220, size=38, bold=True)
row([(29.3, 'ma'), (30.2, 'me'), (30.8, 'mi'), (31.2, 'mo'), (32.0, 'mu')], 41.1, y=340, size=64)
ev(32.3, 41.1, 'הצליל של M לא משתנה', y=460, size=34, color=TEAL, bold=True)
ev(36.0, 41.1, 'וכל שאר האותיות?', y=540, size=34, color=MUTED)
ev(41.3, 51.9, 'היום:', y=250, size=36, bold=True, color=TEAL)
ev(42.0, 51.9, 'אותיות שהצליל שלהן', y=330, size=42, bold=True)
ev(42.0, 51.9, 'תלוי בתנועה שאחריהן', y=395, size=42, bold=True, color=RED)

# ---------- C ----------
ev(52.0, 66.2, 'C c', y=250, size=130, bold=True)
ev(56.2, 66.2, 'ce', y=380, size=56, bold=True, color=RED)
ev(58.0, 66.2, 'בספרד: כמו th ב-think', y=480, size=34)
ev(63.7, 66.2, 'הלשון בין השיניים', y=540, size=30, color=MUTED)
ev(66.3, 83.7, 'ברוב העולם: כמו ס', y=300, size=40, bold=True)
ev(70.2, 83.7, 'אבל כאן נבדיל בין C ל-S', y=380, size=34, color=MUTED)
ev(83.8, 114.1, 'בקורס הזה:', y=260, size=36, bold=True, color=TEAL)
ev(83.8, 114.1, 'הגייה ספרדית (th)', y=330, size=46, bold=True)
ev(87.3, 114.1, 'ברוב העולם אין הבדל בין C ל-S', y=430, size=30, color=MUTED)
ev(87.3, 114.1, 'ושתיהן נשמעות כמו ס', y=475, size=30, color=MUTED)
# C + a o u = k
ev(115.4, 156.7, 'C + a · o · u', y=170, size=48, bold=True)
ev(127.1, 156.7, 'צליל: ק (k)', y=235, size=48, bold=True, color=RED)
row([(132.6, 'ca'), (133.7, 'co'), (134.1, 'cu')], 156.7, y=330, size=60, dx=140)
words([(139.5, 'casa', 140.4, 'בית'), (141.9, 'copa', 142.9, 'גביע'), (143.9, 'cuna', 144.7, 'עריסה')], 156.7, y0=430, dy=70, size=44)
# C + e i = th
ev(156.8, 192.3, 'C + e · i', y=170, size=48, bold=True)
ev(165.1, 192.3, 'צליל: th', y=235, size=48, bold=True, color=RED)
row([(169.3, 'ce'), (170.1, 'ci')], 184.9, y=340, size=70, dx=160)
ev(176.3, 184.9, 'באמריקה הלטינית: כמו ס', y=450, size=32, color=MUTED)
words([(185.1, 'cena', 185.8, 'ארוחת ערב'), (188.1, 'cine', 189.4, 'קולנוע'), (190.4, 'cero', 190.7, 'אפס')], 206.9, y0=330, dy=80, size=50)
ev(192.4, 206.9, 'באמריקה הלטינית, בקנריים ובדרום ספרד: ס', y=580, size=26, color=MUTED)
row([(205.0, 'sena'), (205.5, 'sine'), (206.1, 'sero')], 216.7, y=640, size=34, color=TEAL, dx=130, bold=False)
ev(207.0, 216.7, 'אנחנו: th, כדי להבדיל מ-S', y=250, size=34, bold=True, color=TEAL)
ev(217.4, 234.5, 'C + תנועה', y=200, size=38, bold=True)
row([(228.3, 'ca'), (229.7, 'ce'), (231.2, 'ci'), (232.4, 'co'), (233.5, 'cu')], 234.5, y=320, size=62)
row([(233.6, 'ק'), (233.6, 'th'), (233.6, 'th'), (233.6, 'ק'), (233.6, 'ק')], 234.5, y=400, size=28, color=MUTED, bold=False)

# ---------- Z ----------
ev(234.8, 247.7, 'Z z', y=280, size=130, bold=True)
ev(240.8, 247.7, 'zeta', y=410, size=56, bold=True, color=RED)
ev(247.8, 264.3, 'Z: אותו צליל כמו ce · ci', y=300, size=40, bold=True)
ev(253.6, 264.3, 'בספרד: th · ובשאר העולם: ס', y=380, size=32, color=MUTED)
ev(264.4, 277.1, 'Z + a · o · u', y=200, size=48, bold=True)
row([(272.7, 'za'), (273.5, 'zo'), (274.4, 'zu')], 294.9, y=290, size=62, dx=140)
words([(278.3, 'zapato', 277.7, 'נעל'), (280.6, 'zona', 279.7, 'אזור'), (283.5, 'zumo', 282.3, 'מיץ')], 294.9, y0=400, dy=75, size=46)
ev(285.0, 294.9, 'zumo בספרד · jugo באמריקה הלטינית', y=640, size=28, color=MUTED)
ev(295.0, 316.3, 'הצליל th', y=200, size=40, bold=True)
row([(299.0, 'za'), (300.2, 'ce'), (301.0, 'ci'), (301.7, 'zo'), (302.6, 'zu')], 316.3, y=320, size=62)
ev(303.1, 316.3, 'אותו צליל, אותיות שונות', y=440, size=34, bold=True, color=TEAL)
ev(316.4, 326.9, 'למה?', y=200, size=44, bold=True)
ev(317.3, 326.9, 'c + a = ca (k)', y=300, size=46, bold=True)
ev(323.1, 326.9, '← לכן: za', y=380, size=46, bold=True, color=RED)
ev(327.1, 344.5, 'ספרדית מעדיפה:', y=210, size=38, bold=True)
ev(336.2, 344.5, 'ce · ci', x=200, y=310, size=60, bold=True, color=RED)
ev(339.0, 344.5, f'{{\\s1}}ze · zi{{\\s0}}', x=470, y=310, size=60, bold=True, color=GRAY)
ev(344.7, 374.1, 'cero ✓', x=200, y=260, size=56, bold=True, color=RED)
ev(351.9, 374.1, f'{{\\s1}}zero{{\\s0}}', x=470, y=260, size=56, bold=True, color=GRAY)
ev(357.3, 374.1, 'cebra ✓', x=200, y=380, size=56, bold=True, color=RED)
ev(363.8, 374.1, f'{{\\s1}}zebra{{\\s0}}', x=470, y=380, size=56, bold=True, color=GRAY)
ev(345.4, 374.1, 'אפס', x=200, y=320, size=30, color=MUTED)
ev(357.6, 374.1, 'זברה', x=200, y=440, size=30, color=MUTED)
ev(374.4, 382.9, 'th + e · i', y=260, size=44, bold=True)
ev(377.4, 382.9, '← ce · ci', y=350, size=60, bold=True, color=RED)

# ---------- QUE / QUI ----------
ev(383.1, 402.0, 'אם ce · ci כבר לא ק…', y=290, size=40, bold=True)
ev(396.1, 402.0, 'איך כותבים ke · ki ?', y=370, size=44, bold=True, color=RED)
ev(402.1, 424.1, 'QU', y=230, size=110, bold=True, color=RED)
ev(409.1, 424.1, 'que', x=220, y=380, size=64, bold=True)
ev(410.6, 424.1, 'qui', x=460, y=380, size=64, bold=True)
ev(412.7, 424.1, 'ה-u שותקת', y=480, size=38, bold=True, color=TEAL)
ev(418.2, 424.1, '3 אותיות · 2 צלילים', y=550, size=32, color=MUTED)
words([(426.1, 'queso', 427.3, 'גבינה'), (428.7, 'quema', 429.4, 'שריפה'), (430.6, 'quinto', 431.4, 'חמישי')], 432.7, y0=250, dy=100, size=56)
ev(432.8, 443.1, 'הצליל ק', y=200, size=40, bold=True)
row([(437.7, 'ca'), (438.4, 'que'), (439.5, 'qui'), (440.3, 'co'), (441.1, 'cu')], 443.1, y=320, size=58, dx=115)

# ---------- G ----------
ev(443.3, 453.5, 'G g', y=300, size=130, bold=True)
ev(448.0, 453.5, 'ge', y=430, size=56, bold=True, color=RED)
ev(453.6, 473.0, 'G + a · o · u', y=170, size=48, bold=True)
ev(459.1, 473.0, 'צליל: ג', y=235, size=48, bold=True, color=RED)
row([(461.1, 'ga'), (461.6, 'go'), (463.0, 'gu')], 473.0, y=320, size=60, dx=140)
words([(466.5, 'gato', 467.3, 'חתול'), (468.6, 'goma', 470.1, 'גומי · מחק'), (471.4, 'gusano', 472.5, 'תולעת')], 473.0, y0=430, dy=70, size=44)
ev(473.1, 498.5, 'G + e · i', y=170, size=48, bold=True)
ev(486.4, 498.5, 'צליל: ח', y=235, size=48, bold=True, color=RED)
row([(483.8, 'ge'), (484.8, 'gi')], 498.5, y=320, size=64, dx=160)
words([(493.5, 'gente', 494.2, 'אנשים'), (495.1, 'gemelo', 496.1, 'תאום'), (496.8, 'gigante', 498.0, 'ענק')], 498.5, y0=430, dy=70, size=44)
ev(498.6, 520.6, 'gigante', y=250, size=80, bold=True)
ev(507.9, 520.6, 'gi = חי', x=200, y=380, size=50, bold=True, color=RED)
ev(513.3, 520.6, 'ga = גה', x=470, y=380, size=50, bold=True, color=TEAL)
ev(498.6, 520.6, 'ענק', y=320, size=32, color=MUTED)

# ---------- J ----------
ev(520.8, 530.5, 'J j', y=300, size=130, bold=True)
ev(523.5, 530.5, 'jota', y=430, size=56, bold=True, color=RED)
ev(526.4, 530.5, 'הצליל: ח', y=520, size=40, bold=True, color=TEAL)
ev(530.6, 548.6, 'כמו ge · gi, אבל תמיד ח', y=200, size=38, bold=True)
row([(545.8, 'ja'), (546.3, 'je'), (546.8, 'ji'), (547.2, 'jo'), (547.8, 'ju')], 555.7, y=200 + 90, size=58)
words([(549.9, 'jabón', 550.4, 'סבון'), (551.5, 'jefe', 552.0, 'בוס'), (552.3, 'jirafa', 552.8, "ג'ירפה"),
       (553.7, 'joven', 554.1, 'צעיר'), (554.3, 'junio', 554.8, 'יוני')], 555.7, y0=380, dy=62, size=40)
ev(555.8, 584.0, 'ge = je · gi = ji', y=280, size=52, bold=True)
ev(558.0, 584.0, 'אותו צליל!', y=350, size=36, color=TEAL, bold=True)
ev(577.8, 584.0, 'אין כלל: לומדים עם כל מילה', y=450, size=36, bold=True, color=RED)
ev(584.0, 616.8, 'הבדלים בין אזורים:', y=270, size=38, bold=True)
ev(605.0, 616.8, 'ח  ←  ח רכה  ←  ה', y=360, size=48, bold=True, color=TEAL)

# ---------- GUE / GUI ----------
ev(617.0, 627.0, 'זוכרים?', y=220, size=38, bold=True, color=TEAL)
ev(620.0, 627.0, 'ק לפני e · i  ←  que · qui', y=320, size=42, bold=True)
ev(627.0, 639.5, 'וג לפני e · i ?', y=280, size=44, bold=True)
ev(635.3, 639.5, 'מוסיפים u', y=360, size=48, bold=True, color=RED)
ev(641.9, 660.0, 'gue', x=220, y=230, size=72, bold=True, color=RED)
ev(645.0, 660.0, 'gui', x=460, y=230, size=72, bold=True, color=RED)
ev(650.7, 660.0, 'ה-u שותקת', y=320, size=34, bold=True, color=TEAL)
words([(654.1, 'guerra', 654.8, 'מלחמה'), (655.9, 'guitarra', 656.4, 'גיטרה'), (658.0, 'manguera', 658.9, 'צינור')], 660.0, y0=420, dy=75, size=46)
ev(660.1, 668.5, 'הצליל ג', y=200, size=40, bold=True)
row([(665.0, 'ga'), (665.7, 'gue'), (666.7, 'gui'), (667.4, 'go'), (668.1, 'gu')], 668.5, y=320, size=58, dx=115)

# ---------- table ----------
T0, T1 = 668.6, 696.9
cols = ['a', 'e', 'i', 'o', 'u']
rows = [('ק', ['ca', 'que', 'qui', 'co', 'cu']),
        ('th', ['za', 'ce', 'ci', 'zo', 'zu']),
        ('ג', ['ga', 'gue', 'gui', 'go', 'gu']),
        ('ח', ['ja', 'ge·je', 'gi·ji', 'jo', 'ju'])]
X = [80, 190, 300, 410, 520, 615]
for k, c in enumerate(cols):
    ev(T0, T1, c, x=X[k + 1] if k < 4 else 620, y=150, size=34, bold=True, color=TEAL)
for r, (lab, cells) in enumerate(rows):
    y = 240 + r * 100
    ev(T0 + 0.3 * r, T1, lab, x=X[0], y=y, size=36, bold=True, color=MUTED)
    for k, c in enumerate(cells):
        ev(T0 + 0.3 * r, T1, c, x=X[k + 1] if k < 4 else 620, y=y, size=30 if '·' in c else 40, bold=True,
           color=RED if k in (1, 2) else DARK)
ev(676.2, T1, 'הצליל משתנה לפני e · i', y=660, size=30, bold=True, color=RED)

# ---------- practice: pairs ----------
ev(697.1, 704.6, 'תרגול', y=280, size=54, bold=True)
ev(698.8, 704.6, 'קראו בעצמכם לפני שתשמעו אותי', y=360, size=32, color=MUTED)
PAIRS = [(704.7, 'casa', 708.7, 'cena', 710.0, 'בית', 710.8, 'ארוחת ערב', 712.4, 713.3),
         (713.4, 'copa', 716.7, 'queso', 718.0, 'גביע', 719.0, 'גבינה', 720.2, 720.7),
         (720.8, 'gato', 724.9, 'gente', 725.9, 'חתול', 727.1, 'אנשים', 728.1, 729.0),
         (733.4, 'goma', 736.3, 'guitarra', 737.8, 'גומי', 739.0, 'גיטרה', 739.0, 738.7),
         (738.8, 'zona', 743.3, 'cine', 744.4, 'אזור', 748.5, 'קולנוע', 749.5, 749.9)]
names = ['זוג ראשון', 'זוג שני', 'זוג שלישי', 'זוג רביעי', 'זוג אחרון']
for n, (a, w1, t1, w2, t2, h1, th1, h2, th2, b) in enumerate(PAIRS):
    ev(a, b, names[n], y=180, size=36, bold=True, color=TEAL)
    ev(a + 0.3, b, w1, x=200, y=320, size=64, bold=True)
    ev(a + 0.3, b, w2, x=470, y=320, size=64, bold=True)
    ev(t1, b, w1, x=200, y=320, size=64, bold=True, color=RED, layer=1, fade=(60, 150))
    ev(t2, b, w2, x=470, y=320, size=64, bold=True, color=RED, layer=1, fade=(60, 150))
    if n != 3:
        ev(th1, b, h1, x=200, y=410, size=34, color=MUTED)
        ev(th2, b, h2, x=470, y=410, size=34, color=MUTED)
ev(745.4, 749.9, '¡Muy bien!', y=540, size=44, bold=True, color=RED)

# ---------- practice: new words ----------
ev(750.0, 753.5, 'מילים חדשות', y=330, size=50, bold=True)
def newword(a, b, w, he, t_he, note=None, t_note=None, parts=None):
    ev(a, b, w, y=260, size=84, bold=True)
    if he: ev(t_he, b, he, y=350, size=36, color=MUTED)
    if parts:
        for k, (t, s, c) in enumerate(parts):
            ev(t, b, s, x=CX + (k - (len(parts) - 1) / 2) * 120, y=460, size=48, bold=True, color=c, fade=(80, 150))
    if note: ev(t_note, b, note, y=560, size=32, bold=True, color=TEAL)
newword(753.6, 761.3, 'cocina', 'מטבח', 755.6, parts=[(758.3, 'co', DARK), (759.5, 'ci', RED), (759.9, 'na', DARK)])
newword(761.4, 769.2, 'mosquito', 'יתוש', 761.6, note='qui: ה-u שותקת', t_note=765.0)
newword(769.3, 785.0, 'laguna', None, 0, note='gu + a: ה-u נשמעת', t_note=778.9)
newword(785.1, 794.0, 'paquete', None, 0, note='que: ה-u שותקת', t_note=786.3)
newword(794.1, 809.2, 'gigante', 'ענק', 797.1, parts=[(803.5, 'gi = חי', RED), (806.0, 'ga = גה', TEAL)])
ev(809.3, 810.6, '¡Excelente!', y=360, size=70, bold=True, color=RED)

# ---------- wrap-up ----------
ev(810.8, 835.3, 'היום:', y=160, size=36, bold=True, color=TEAL)
for k, (t, s) in enumerate([(811.8, 'מסתכלים גם על האות שאחרי'), (820.3, 'C ו-G משנות צליל לפני e · i'),
                            (825.2, 'Z ו-J: אותם צלילים'), (831.1, 'que · qui · gue · gui')]):
    ev(t, 835.3, f'✓  {s}', y=240 + k * 75, size=34, bold=True, fade=(150, 150))
ev(835.4, 853.7, 'בסרטון הבא:', y=230, size=38, bold=True, color=TEAL)
ev(839.1, 853.7, 'אותיות שונות, אותו צליל', y=320, size=38, bold=True)
ev(848.1, 853.7, 'r או rr?', y=410, size=48, bold=True, color=RED)
ev(853.8, END, '¡Hasta la próxima!', y=320, size=64, bold=True, color=RED, fade=(200, 0))
ev(855.8, END, 'נתראה בסרטון הבא!', y=410, size=38, color=MUTED, fade=(200, 0))

write(sys.argv[1])
