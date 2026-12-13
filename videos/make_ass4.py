# Video 4: stress (הטעמה) and the written accent (tilde).
# Times are SOURCE times in the raw recording; remapped through cuts4.py at the end.
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from board_lib import *
import board_lib
from cuts4 import START, END_SRC, m, TOTAL

def st(w):
    """'co·MI·da' -> syllables with the stressed one (upper case) in red"""
    out = []
    for p in w.split('·'):
        out.append(f'{{\\c{RED}}}{p.lower()}{{\\c{DARK}}}' if p.upper() == p and p.lower() != p else p)
    return '·'.join(out)

def swords(items, end, y0=260, dy=80, xw=250, xh=490, size=48):
    """items: [(t, 'co·MI·da', he)]"""
    for k, (t, w, he) in enumerate(items):
        y = y0 + k * dy
        ev(t, end, st(w), x=xw, y=y, size=size, bold=True, fade=(80, 150))
        if he: ev(t + .4, end, he, x=xh, y=y, size=32, bold=True, color=TEAL, fade=(80, 150))

def grid(items, end, y0, dy=70, xs=(200, 470), size=48):
    for k, (t, w) in enumerate(items):
        ev(t, end, st(w), x=xs[k % 2], y=y0 + (k // 2) * dy, size=size, bold=True, fade=(80, 150))

sections([
    (START, 'הטעמה וטילדה'),
    (76.7, '1 · מהי הברה?'),
    (158.4, '2 · ההברה המוטעמת'),
    (298.6, '3 · שלוש קבוצות'),
    (382.5, '4 · הטילדה'),
    (427.1, '5 · שני כללים'),
    (565.2, '6 · יוצאים מן הכלל'),
    (760.2, '7 · שלישית מהסוף'),
    (830.2, '8 · מילה חדשה'),
    (924.1, '9 · תרגול'),
    (1126.6, '10 · סיכום'),
], END_SRC)

# ---------- opening ----------
ev(3.9, 7.4, '¡Hola otra vez!', y=330, size=66, bold=True, color=RED)
ev(21.4, 29.7, 'איזו הברה מדגישים?', y=300, size=44, bold=True)
for k, (t, w, th, he) in enumerate([(30.54, 'público', 31.96, 'קהל'), (32.70, 'publico', 33.80, 'אני מפרסם'), (35.20, 'publicó', 35.6, 'הוא פרסם')]):
    ev(t, 63.5, w, x=138 + 200 * k, y=230, size=52, bold=True, color=RED)
    ev(th, 63.5, he, x=138 + 200 * k, y=295, size=28, bold=True, color=TEAL)
ev(38.0, 63.5, 'אותן אותיות, הגייה שונה', y=400, size=34)
ev(46.5, 63.5, 'ההבדל: מיקום ההטעמה', y=480, size=42, bold=True, color=RED)
ev(63.6, 76.6, 'ומה הסימן מעל התנועה?', y=230, size=40, bold=True)
ev(64.5, 76.6, 'á · é · í · ó · ú', y=350, size=66, bold=True, color=RED)

# ---------- 1 syllable ----------
ev(78.0, 96.5, 'הברה = sílaba', y=190, size=46, bold=True)
ev(87.5, 96.5, 'יחידה קטנה של הגייה', y=260, size=32, color=MUTED)
ev(91.84, 96.5, 'casa', y=380, size=70, bold=True)
ev(94.22, 96.5, 'ca · sa', y=470, size=56, bold=True, color=RED)
ev(94.62, 96.5, '2 הברות', y=545, size=32, bold=True, color=TEAL)
for k, (t, w, n) in enumerate([(103.40, 'sol', 1), (107.36, 'me · sa', 2), (112.14, 'to · ma · te', 3),
                               (116.14, 'cho · co · la · te', 4), (122.52, 'ma · te · má · ti · cas', 5)]):
    ev(t, 136.5, w, x=270, y=170 + k * 85, size=44, bold=True)
    ev(t + .5, 136.5, str(n), x=580, y=170 + k * 85, size=44, bold=True, color=TEAL)
ev(136.6, 158.3, 'בכל הברה: לפחות תנועה אחת', y=270, size=40, bold=True)
ev(147.4, 158.3, 'לפעמים שתי תנועות יחד = דיפתונג', y=360, size=30, color=MUTED)

# ---------- 2 stressed syllable ----------
ev(158.4, 185.4, 'ההברה המוטעמת', y=190, size=46, bold=True)
ev(161.8, 185.4, 'ההברה שמדגישים', y=260, size=34)
ev(173.0, 185.4, 'sílaba tónica', y=360, size=54, bold=True, color=RED)
ev(177.3, 185.4, 'ושאר ההברות:', y=450, size=30, color=MUTED)
ev(184.6, 185.4, 'átonas', y=510, size=44, bold=True, color=MUTED)
ev(187.5, 253.0, st('CA·sa'), x=200, y=230, size=60, bold=True)
ev(189.5, 253.0, 'הראשונה', x=200, y=300, size=30, bold=True, color=TEAL)
ev(194.3, 253.0, st('ho·TEL'), x=470, y=230, size=60, bold=True)
ev(196.0, 253.0, 'האחרונה', x=470, y=300, size=30, bold=True, color=TEAL)
ev(201.5, 253.0, 'גם בעברית:', y=390, size=30, color=MUTED)
ev(203.0, 253.0, 'אֹכֶל', x=200, y=455, size=52, bold=True)
ev(207.0, 253.0, 'אוֹכֵל', x=470, y=455, size=52, bold=True)
ev(212.0, 253.0, 'מִלְעֵיל', x=200, y=525, size=30, color=TEAL, bold=True)
ev(212.8, 253.0, 'מִלְרַע', x=470, y=525, size=30, color=TEAL, bold=True)
ev(254.0, 261.9, st('te·LÉ·fo·no'), y=300, size=62, bold=True)
ev(256.5, 261.9, 'השלישית מהסוף', y=390, size=34, bold=True, color=TEAL)
ev(262.0, 289.2, 'המיקום משתנה ממילה למילה', y=210, size=38, bold=True)
ev(271.6, 289.2, 'גם בעברית:', y=300, size=30, color=MUTED)
ev(277.4, 289.2, 'בֹּקֶר · בּוֹקֵר', y=380, size=52, bold=True)
ev(284.9, 289.2, 'ההטעמה משנה משמעות', y=470, size=38, bold=True, color=RED)

# ---------- 3 three groups ----------
ev(305.3, 308.5, 'שלוש קבוצות', y=320, size=52, bold=True)
ev(308.6, 335.7, 'ההטעמה באחרונה', y=170, size=40, bold=True)
ev(313.8, 335.7, 'מִלְרַע', y=235, size=32, bold=True, color=TEAL)
ev(318.76, 335.7, 'palabras agudas', y=300, size=44, bold=True, color=RED)
grid([(325.70, 'ho·TEL'), (326.76, 'pa·PEL'), (328.14, 'ca·FÉ'), (329.26, 'co·ra·ZÓN')], 335.7, y0=400, dy=80)
ev(335.8, 354.8, 'ההטעמה לפני האחרונה', y=170, size=40, bold=True)
ev(340.5, 354.8, 'מִלְעֵיל', y=235, size=32, bold=True, color=TEAL)
ev(344.68, 354.8, 'palabras llanas', y=300, size=44, bold=True, color=RED)
grid([(348.10, 'CA·sa'), (349.02, 'ME·sa'), (350.12, 'za·PA·to'), (351.46, 'LÁ·piz')], 354.8, y0=400, dy=80)
ev(354.9, 371.8, 'ההטעמה בשלישית מהסוף', y=170, size=40, bold=True)
ev(357.5, 371.8, 'palabras esdrújulas', y=260, size=44, bold=True, color=RED)
grid([(362.32, 'MÚ·si·ca'), (363.18, 'PÁ·ja·ro'), (364.40, 'te·LÉ·fo·no'), (365.44, 'ma·te·MÁ·ti·cas')], 371.8, y0=380, dy=80, xs=(190, 480), size=44)
ev(372.0, 382.4, 'יש גם רביעית מהסוף, אבל זה נדיר', y=300, size=32, color=MUTED)

# ---------- 4 tilde ----------
ev(389.0, 394.6, 'á · é · í · ó · ú', y=270, size=70, bold=True, color=RED)
ev(393.88, 394.6, 'tilde', y=390, size=56, bold=True)
ev(396.86, 427.0, 'casa', x=200, y=250, size=64, bold=True)
ev(403.2, 427.0, 'אין טילדה', x=200, y=320, size=30, color=MUTED, bold=True)
ev(405.0, 427.0, 'café', x=470, y=250, size=64, bold=True, color=RED)
ev(410.9, 427.0, 'יש טילדה', x=470, y=320, size=30, color=TEAL, bold=True)
ev(413.5, 427.0, 'בשתיהן יש הברה מוטעמת', y=430, size=32)
ev(419.8, 427.0, 'אבל רק באחת יש טילדה', y=500, size=38, bold=True, color=RED)

# ---------- 5 two rules ----------
ev(427.2, 431.1, 'שני כללים פשוטים', y=320, size=50, bold=True)
ev(431.2, 451.5, 'כלל 1', y=160, size=42, bold=True, color=RED)
ev(433.5, 451.5, 'מילה שנגמרת ב:', y=235, size=34)
ev(436.4, 451.5, 'תנועה, N או S', y=315, size=58, bold=True)
ev(439.0, 451.5, 'a e i o u', y=385, size=34, color=MUTED)
ev(445.8, 451.5, 'ההטעמה לפני האחרונה', y=470, size=44, bold=True, color=TEAL)
ev(451.6, 509.3, 'כלל 1: תנועה, N או S', y=150, size=32, bold=True, color=RED)
ev(451.6, 509.3, 'ההטעמה לפני האחרונה', y=200, size=30, color=TEAL)
swords([(455.24, 'CA·sa', 'בית'), (462.16, 'to·MA·te', 'עגבנייה'), (466.52, 'JO·ven', 'צעיר'), (474.0, 'LU·nes', 'יום שני')],
       509.3, y0=290, dy=80)
ev(503.0, 509.3, 'הכלל מתקיים ← אין טילדה', y=620, size=32, bold=True, color=TEAL)
ev(509.4, 565.1, 'כלל 2', y=160, size=42, bold=True, color=RED)
ev(511.5, 565.1, 'כל עיצור אחר (לא N ולא S)', y=230, size=32)
ev(520.0, 565.1, 'ההטעמה באחרונה', y=300, size=44, bold=True, color=TEAL)
grid([(525.40, 'ho·TEL'), (526.28, 'pa·PEL'), (527.72, 'co·LOR'), (528.66, 'co·MER'), (529.52, 'ciu·DAD'), (530.52, 'fe·LIZ')],
     565.1, y0=400, dy=70)
ev(561.6, 565.1, 'הכלל מתקיים ← אין טילדה', y=630, size=30, bold=True, color=TEAL)

# ---------- 6 exceptions ----------
ev(568.4, 619.4, 'ומה עם café?', y=170, size=42, bold=True)
ev(573.4, 619.4, 'נגמרת בתנועה', y=250, size=34)
ev(577.9, 619.4, 'לפי כלל 1 היינו אומרים', y=320, size=30, color=MUTED)
ev(580.0, 619.4, f'{{\\s1}}{st("CA·fe")}{{\\s0}}', y=390, size=52, bold=True, color=GRAY)
ev(590.98, 619.4, st('ca·FÉ'), y=480, size=62, bold=True)
ev(597.4, 619.4, 'הטילדה מראה איפה הדגש', y=570, size=36, bold=True, color=TEAL)
ev(619.5, 675.4, 'נגמרות בתנועה, N או S', y=160, size=34, bold=True)
ev(619.5, 675.4, 'אבל הדגש באחרונה', y=215, size=34, bold=True, color=RED)
swords([(621.0, 'ma·MÁ', 'אמא'), (626.24, 'so·FÁ', 'ספה'), (630.06, 'can·CIÓN', 'שיר'), (634.16, 'in·GLÉS', 'אנגלית')],
       675.4, y0=300, dy=80)
ev(648.5, 675.4, 'לא לפי הכלל ← טילדה', y=630, size=34, bold=True, color=RED)
ev(676.0, 760.1, 'נגמרות בעיצור אחר', y=160, size=34, bold=True)
ev(676.0, 760.1, 'אבל הדגש לפני האחרונה', y=215, size=34, bold=True, color=RED)
swords([(677.68, 'LÁ·piz', 'עיפרון'), (717.64, 'ÁR·bol', 'עץ'), (726.78, 'FÁ·cil', 'קל'), (735.92, 'a·ZÚ·car', 'סוכר'), (739.58, 'di·FÍ·cil', 'קשה')],
       760.1, y0=290, dy=76, size=46)

# ---------- 7 third from the end ----------
ev(760.2, 778.2, 'ההטעמה בשלישית מהסוף', y=230, size=40, bold=True)
ev(766.8, 778.2, '(או אפילו ברביעית)', y=290, size=30, color=MUTED)
ev(770.2, 778.2, 'תמיד טילדה!', y=390, size=60, bold=True, color=RED)
ev(778.3, 830.1, 'תמיד טילדה!', y=150, size=36, bold=True, color=RED)
swords([(779.82, 'MÚ·si·ca', 'מוזיקה'), (780.70, 'MÉ·di·co', 'רופא'), (781.94, 'SÁ·ba·do', 'שבת'), (782.88, 'te·LÉ·fo·no', 'טלפון'), (783.96, 'PÁ·ja·ro', 'ציפור')],
       830.1, y0=230, dy=74, size=46)
ev(802.5, 830.1, 'הכללים מכסים רק אחרונה ולפני אחרונה', y=620, size=28, color=MUTED)

# ---------- 8 reading a new word ----------
ev(830.3, 867.6, 'איך קוראים מילה חדשה?', y=160, size=42, bold=True)
ev(842.1, 867.6, 'קודם: יש טילדה? שם הדגש', y=250, size=34, bold=True)
ev(846.7, 867.6, 'אין טילדה? בודקים את האות האחרונה', y=320, size=32)
ev(850.5, 867.6, 'תנועה, N או S ← לפני האחרונה', y=400, size=36, bold=True, color=TEAL)
ev(857.8, 867.6, 'עיצור אחר ← האחרונה', y=470, size=36, bold=True, color=TEAL)
for show, w, info, ti, ans, sw, end in [
        (870.64, 'ventana', 'אין טילדה · נגמרת בתנועה', 874.3, 880.94, 'ven·TA·na', 887.8),
        (891.6, 'animal', 'נגמרת ב-l · אין טילדה', 892.4, 899.2, 'a·ni·MAL', 908.1),
        (909.84, 'plátano', 'יש טילדה ← בלי לחשוב', 911.0, 915.9, 'PLÁ·ta·no', 924.0)]:
    ev(show, end, w, y=250, size=66, bold=True)
    ev(ti, end, info, y=340, size=30, color=MUTED)
    ev(ans, end, st(sw), y=440, size=62, bold=True)

# ---------- 9 practice ----------
ev(924.2, 933.3, 'תורכם!', y=260, size=60, bold=True, color=RED)
ev(926.0, 933.3, 'איזו הברה מוטעמת?', y=360, size=38, bold=True)
PR = [(933.4, 'comida', 'co·MI·da', 937.14, 938.5), (938.6, 'profesor', 'pro·fe·SOR', 942.28, 944.9),
      (945.0, 'naranja', 'na·RAN·ja', 948.74, 949.5), (949.6, 'ordenador', 'or·de·na·DOR', 953.40, 954.2),
      (954.3, 'corazón', 'co·ra·ZÓN', 957.78, 962.5), (962.6, 'examen', 'e·XA·men', 966.86, 967.6),
      (1054.9, 'cámara', 'CÁ·ma·ra', 1058.26, 1101.4),
      (1101.5, 'difícil', 'di·FÍ·cil', 1103.32, 1110.3), (1110.4, 'español', 'es·pa·ÑOL', 1113.34, 1126.5)]
for k, (show, w, sw, ans, end) in enumerate(PR):
    ev(show, end, f'{k + 1} / {len(PR)}', y=150, size=26, color=MUTED, fade=(0, 0))
    ev(show, ans, w, y=300, size=80, bold=True, fade=(80, 0))
    ev(ans, end, st(sw), y=300, size=80, bold=True, fade=(0, 150))
ev(1105.3, 1110.3, 'לפי הכלל: di·fi·CIL ← לכן טילדה', y=430, size=30, color=MUTED)
ev(1118.4, 1126.5, 'נגמרת ב-l · אין טילדה', y=430, size=30, color=MUTED)

# ---------- 10 summary ----------
ev(1127.7, 1148.3, 'היום למדנו', y=150, size=42, bold=True, color=RED)
ev(1132.0, 1148.3, 'ההגייה תלויה גם במיקום ההטעמה', y=230, size=32)
for k, (t, w) in enumerate([(1142.82, 'PÚ·bli·co'), (1143.62, 'pu·BLI·co'), (1144.80, 'pu·bli·CÓ')]):
    ev(t, 1148.3, st(w), x=128 + 210 * k, y=340, size=42, bold=True)
ev(1146.0, 1148.3, 'משמעות אחרת לגמרי', y=430, size=32, color=MUTED)
ev(1148.4, 1173.1, 'ההטעמה שומעים, הטילדה כותבים', y=180, size=32, color=MUTED)
ev(1155.2, 1173.1, 'שני כללים', y=260, size=42, bold=True)
ev(1157.0, 1173.1, 'תנועה, N או S ← לפני האחרונה', y=340, size=34, bold=True, color=TEAL)
ev(1157.6, 1173.1, 'עיצור אחר ← האחרונה', y=410, size=34, bold=True, color=TEAL)
ev(1159.3, 1173.1, 'אחרת: טילדה', y=490, size=44, bold=True, color=RED)
ev(1173.2, 1199.7, 'בסרטון הבא (רשות):', y=240, size=36, bold=True, color=TEAL)
ev(1177.2, 1199.7, 'צלילים רכים וקשים', y=320, size=48, bold=True)
ev(1183.1, 1199.7, 'כבר אפשר להתחיל לקרוא!', y=420, size=34, color=MUTED)
ev(1199.8, END_SRC, '¡Hasta la próxima!', y=330, size=60, bold=True, color=RED)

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
write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'board4.ass'))
print('edited length', round(TOTAL, 1))
