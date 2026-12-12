# Builds the on-screen board text (ASS subtitles) for the alphabet video.
# Board = left 676px of a 1280x720 frame; the speaker sits on the right.
import sys

END = 558.4
CX = 338  # board centre x
RED, DARK, GRAY, TEAL, MUTED = '&H1915AD&', '&H202A3B&', '&HC2BCB4&', '&H6B7D2E&', '&H6E747A&'

def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'

EV = []
def ev(a, b, text, x=CX, y=360, size=40, color=DARK, bold=False, layer=0, fade=(180, 150), an=5):
    tags = f'{{\\an{an}\\pos({x},{y})\\fs{size}\\c{color}\\b{1 if bold else 0}\\fad({fade[0]},{fade[1]})}}'
    EV.append(f'Dialogue: {layer},{ts(a)},{ts(b)},B,,0,0,0,,{tags}{text}')

# ---------- sections (label at top of the board + a short title card) ----------
SECTIONS = [
    (0, 'El abecedario español', None),
    (70.0, '1 · היכרות עם האלפבית', 'היכרות עם האלפבית'),
    (149.3, '2 · חמש התנועות – Las vocales', 'חמש התנועות'),
    (297.4, '3 · מתחילים לקרוא', 'מתחילים לקרוא'),
    (353.7, '4 · האות המיוחדת Ñ', 'האות המיוחדת Ñ'),
    (419.6, '5 · האם תמיד מבטאים את מה שכותבים?', None),
    (467.0, '6 · תרגול קצר', 'תרגול קצר'),
    (521.2, '7 · סיום', None),
]
for i, (a, label, _) in enumerate(SECTIONS):
    b = SECTIONS[i + 1][0] if i + 1 < len(SECTIONS) else END
    ev(a, b, label, y=52, size=27, color=RED, bold=True, fade=(250, 250))
ev(0, END, '', y=0)  # keeps file non-empty at t=0
# thin rule under the label
EV.append(f'Dialogue: 0,{ts(0)},{ts(END)},B,,0,0,0,,{{\\an7\\pos(60,88)\\c{GRAY}\\p1}}m 0 0 l 556 0 l 556 2 l 0 2{{\\p0}}')

def card(a, b, title, sub=None):
    ev(a, b, title, y=330 if sub else 360, size=54, bold=True)
    if sub: ev(a, b, sub, y=410, size=32, color=MUTED)

# ---------- 0. opening ----------
ev(4.6, 11.0, '¡Hola! ¡Bienvenidos!', y=320, size=56, bold=True, color=RED)
ev(5.5, 11.0, 'שלום וברוכים הבאים!', y=400, size=34, color=MUTED)
ev(11.2, 22.6, 'האלפבית', y=340, size=60, bold=True)
ev(22.9, 35.3, 'el alfabeto', y=250, size=50, bold=True)
ev(24.3, 27.2, '(כמו "אלף-בית")', y=310, size=28, color=MUTED)
ev(27.3, 35.3, 'el abecedario', y=390, size=50, bold=True, color=RED)
# a-be-ce-de
for k, (t, s) in enumerate([(33.4, 'a'), (33.8, 'be'), (34.1, 'ce'), (34.6, 'de')]):
    ev(t, 35.3, s, x=168 + k * 114, y=470, size=40, bold=True, color=TEAL)
ev(35.5, 44.7, 'כמעט כל האותיות', y=320, size=44, bold=True)
ev(35.5, 44.7, 'כבר מוכרות לכם מאנגלית', y=385, size=36, color=MUTED)
ev(44.9, 52.8, 'אותן אותיות', y=320, size=44, bold=True)
ev(44.9, 52.8, '≠ אותה הגייה', y=385, size=44, bold=True, color=RED)
ev(53.3, 69.5, 'מכירים את הכללים?', y=320, size=40, color=MUTED)
ev(55.0, 69.5, 'קוראים כל מילה!', y=385, size=46, bold=True)

# ---------- 1. the alphabet ----------
card(70.0, 70.7, 'היכרות עם האלפבית')
ev(70.7, 74.0, '27', y=320, size=150, bold=True, color=RED)
ev(71.4, 74.0, 'אותיות', y=430, size=40)
ev(74.1, 79.9, '26 + 1', y=340, size=110, bold=True)
ev(76.8, 79.9, 'כמו באנגלית + אות מיוחדת', y=440, size=32, color=MUTED)
ev(80.0, 86.0, 'Ñ ñ', y=330, size=150, bold=True, color=RED)

LETTERS = [('A', 'a'), ('B', 'be'), ('C', 'ce'), ('D', 'de'), ('E', 'e'), ('F', 'efe'), ('G', 'ge'), ('H', 'hache'),
           ('I', 'i'), ('J', 'jota'), ('K', 'ka'), ('L', 'ele'), ('M', 'eme'), ('N', 'ene'), ('Ñ', 'eñe'), ('O', 'o'),
           ('P', 'pe'), ('Q', 'cu'), ('R', 'erre'), ('S', 'ese'), ('T', 'te'), ('U', 'u'), ('V', 'uve'), ('W', 'uve doble'),
           ('X', 'equis'), ('Y', 'ye'), ('Z', 'zeta')]
LT = [96.9, 99.0, 100.3, 101.3, 102.5, 103.7, 104.9, 106.0, 107.0, 108.4, 109.4, 110.4, 111.3, 112.6, 113.8, 114.8,
      116.1, 117.2, 118.4, 119.5, 120.5, 121.6, 122.7, 123.5, 125.0, 126.1, 128.7]
G0, G1 = 86.0, 149.3
COLS = 7
def cell(i):
    r, c = divmod(i, COLS)
    return 338 + (c - 3) * 84, 150 + r * 72   # left-to-right grid
for i, (U, name) in enumerate(LETTERS):
    x, y = cell(i)
    ev(G0, G1, f'{U}{U.lower()}', x=x, y=y, size=40, color=GRAY, bold=True, fade=(300, 250))
    a = LT[i]; b = LT[i + 1] if i + 1 < len(LT) else 129.6
    ev(a, b, f'{U}{U.lower()}', x=x, y=y, size=40, color=RED, bold=True, layer=1, fade=(60, 60))
    ev(a, b, f'{U} {U.lower()}', y=500, size=96, bold=True, layer=1, fade=(60, 60))
    ev(a, b, name, y=590, size=44, color=RED, bold=True, layer=1, fade=(60, 60))
ev(86.0, 96.8, 'בואו נעבור על כל האותיות', y=520, size=34, color=MUTED)
ev(129.6, 138.4, '¡Muy bien!', y=520, size=48, bold=True, color=RED)
ev(138.5, 149.2, 'שם האות ≠ הצליל שלה', y=530, size=40, bold=True)

# ---------- 2. vowels ----------
card(149.3, 153.6, 'חמש התנועות', 'Las vocales')
V5 = ['A', 'E', 'I', 'O', 'U']
def vowels(times, end, y=330, size=88, he=False, label=None):
    for k, t in enumerate(times):
        x = 118 + k * 110
        ev(t, end, V5[k], x=x, y=y, size=size, bold=True, color=RED, fade=(80, 150))
        if he: ev(t, end, ['אַ', 'אֶ', 'אִי', 'אוֹ', 'אוּ'][k], x=x, y=y + 85, size=40, color=MUTED, fade=(80, 150))
    if label: ev(times[0] - 0.4, end, label, y=y - 110, size=36, bold=True)
vowels([155.4, 156.3, 157.3, 158.0, 158.8], 159.8, label='Las vocales – התנועות')
ev(160.6, 177.6, 'Las consonantes', y=250, size=50, bold=True, color=TEAL)
ev(161.4, 177.6, 'העיצורים = כל שאר האותיות', y=315, size=34, color=MUTED)
for k, (t, s) in enumerate([(170.9, 'B'), (171.3, 'G'), (171.9, 'D'), (172.4, 'J'), (172.9, 'P')]):
    ev(t, 177.6, s, x=118 + k * 110, y=430, size=72, bold=True, color=TEAL, fade=(80, 150))
ev(177.8, 187.8, 'בעברית: ניקוד', y=300, size=42, bold=True)
ev(182.0, 187.8, 'בספרדית: אותיות תנועה', y=380, size=42, bold=True, color=RED)
vowels([189.6, 189.9, 190.6, 190.7, 190.9], 194.8, label='התנועות')
ev(194.9, 198.3, 'כל השאר: עיצורים', y=500, size=36, color=TEAL, bold=True)
vowels([213.7, 214.3, 215.5, 216.2, 216.9], 219.3, he=True, label='כמו בעברית')
ev(219.4, 239.6, 'באנגלית: אותה אות, צלילים שונים', y=300, size=34, color=MUTED)
ev(230.4, 239.6, 'בספרדית: צליל קבוע ויציב', y=380, size=42, bold=True, color=RED)

def vowelword(a, b, L, w_t, word, he_t, he):
    ev(a, b, f'{L} {L.lower()}', y=270, size=130, bold=True, color=RED)
    ev(w_t, b, word, y=420, size=64, bold=True)
    if he: ev(he_t, b, he, y=500, size=38, color=MUTED)
vowelword(243.6, 249.0, 'A', 245.1, 'casa', 246.9, 'בית')
vowelword(249.1, 256.8, 'E', 251.1, 'mesa', 260, None)
ev(252.1, 256.8, 'שם התנועה = הצליל שלה', y=580, size=30, color=TEAL, bold=True)
vowelword(256.9, 259.1, 'A', 257.4, 'casa', 258.0, 'בית')
vowelword(259.2, 262.8, 'E', 260.1, 'mesa', 261.1, 'שולחן')
vowelword(262.9, 279.1, 'I', 264.1, 'isla', 265.0, 'אִי (אי בודד)')
vowelword(279.2, 281.8, 'O', 279.8, 'oso', 281.5, 'דוב')
vowelword(281.9, 288.0, 'U', 283.5, 'uva', 284.6, 'ענב')
vowels([289.2, 289.8, 290.4, 291.0, 291.7], 297.3, label='חמש התנועות')

# ---------- 3. start reading ----------
card(297.4, 302.6, 'מתחילים לקרוא', 'תנועה + עיצור')
ev(302.7, 307.6, 'M m', y=320, size=130, bold=True)
ev(305.0, 307.6, 'הצליל: מ', y=450, size=40, color=MUTED)
def syl_rows(C, rows, end, y0=170, dy=78):
    for k, (t_c, t_v, t_s) in enumerate(rows):
        y = y0 + k * dy; v = V5[k]
        ev(t_c, end, f'{C} + {v} =', x=270, y=y, size=46, color=MUTED, fade=(80, 150))
        ev(t_s, end, f'{C}{v}'.lower(), x=440, y=y, size=54, bold=True, color=RED, fade=(80, 150))
syl_rows('M', [(307.8, 309.2, 309.8), (310.2, 312.0, 312.7), (313.2, 314.6, 315.2), (315.9, 317.1, 317.5), (318.1, 319.3, 319.8)], 321.3)
ev(320.2, 321.3, 'פשוט!', y=600, size=36, bold=True, color=TEAL)
def syl_line(C, t_letter, times, end, y):
    ev(t_letter, end, C, x=90, y=y, size=64, bold=True)
    for k, t in enumerate(times):
        ev(t, end, f'{C}{V5[k]}'.lower(), x=190 + k * 100, y=y, size=50, bold=True, color=RED, fade=(80, 150))
syl_line('P', 322.5, [322.9, 324.2, 325.1, 325.9, 326.4], 332.4, 280)
syl_line('L', 328.0, [328.8, 330.1, 330.6, 331.2, 331.8], 332.4, 420)
ev(332.5, 338.3, 'מחברים צלילים ← קוראים מילים', y=360, size=38, bold=True)
for k, (t, syl, w, he) in enumerate([(339.9, 'ma · pa', 'mapa', 'מפה'), (340.8, 'me · sa', 'mesa', 'שולחן'),
                                      (342.1, 'pa · lo', 'palo', 'מקל'), (343.0, 'lu · na', 'luna', 'ירח')]):
    y = 190 + k * 95
    ev(t - 0.3, 353.6, syl, x=150, y=y, size=36, color=MUTED, fade=(80, 150))
    ev(t, 353.6, f'→  {w}', x=330, y=y, size=52, bold=True, fade=(80, 150))
    ev(t + 0.2, 353.6, he, x=520, y=y, size=36, color=TEAL, fade=(80, 150))
ev(345.1, 353.6, 'עוד בלי דקדוק, וכבר קוראים!', y=600, size=32, bold=True, color=RED)

# ---------- 4. Ñ ----------
card(353.7, 357.7, 'האות המיוחדת', 'Ñ')
ev(357.8, 364.4, 'N', x=200, y=320, size=150, bold=True, color=GRAY)
ev(357.8, 364.4, 'Ñ', x=470, y=320, size=150, bold=True, color=RED)
ev(357.8, 364.4, 'eñe', x=470, y=450, size=48, bold=True)
ev(364.5, 380.6, 'Ñ', y=300, size=200, bold=True, color=RED)
ev(364.5, 380.6, '~', y=160, size=90, bold=True, color=TEAL, layer=1)
ev(369.8, 380.6, 'tilde', x=210, y=480, size=46, bold=True)
ev(370.9, 380.6, 'virgulilla', x=450, y=480, size=46, bold=True)
ev(380.7, 397.0, 'ñ ≈ נ + י', y=330, size=90, bold=True, color=RED)
ev(384.2, 397.0, 'נון חזקה ומודגשת', y=450, size=36, color=MUTED)
for k, (t, w, he) in enumerate([(398.9, 'España', 'ספרד'), (400.0, 'niño', 'ילד'), (401.2, 'mañana', 'מחר · בוקר'), (402.6, 'año', 'שנה')]):
    y = 180 + k * 95
    ev(t, 403.5, w, x=230, y=y, size=54, bold=True, fade=(80, 150))
    ev(t + 0.2, 403.5, he, x=480, y=y, size=36, color=TEAL, fade=(80, 150))
ev(403.6, 419.5, 'N ≠ Ñ', y=280, size=120, bold=True)
ev(404.3, 419.5, 'שתי אותיות נפרדות', y=390, size=38, color=MUTED)
ev(414.4, 419.5, 'N = נ', x=200, y=490, size=48, bold=True)
ev(416.2, 419.5, 'Ñ = ני', x=470, y=490, size=48, bold=True, color=RED)

# ---------- 5. do we always pronounce what we write? ----------
ev(419.7, 435.2, 'האם תמיד מבטאים', y=310, size=46, bold=True)
ev(419.7, 435.2, 'את מה שכותבים?', y=375, size=46, bold=True)
ev(427.4, 435.2, 'יש אותיות שהצליל שלהן משתנה, ויש שלא מבטאים בכלל', y=470, size=26, color=MUTED)
ev(435.4, 438.9, 'H h', y=320, size=130, bold=True)
ev(436.5, 438.9, 'hache', y=450, size=48, bold=True, color=RED)
ev(439.0, 447.1, f'{{\\c{GRAY}}}h{{\\c{DARK}}}ola', y=300, size=110, bold=True)
ev(440.0, 447.1, 'שלום', y=400, size=40, color=MUTED)
ev(442.3, 447.1, 'ה-h שקטה', y=480, size=36, bold=True, color=RED)
ev(445.5, 447.1, 'אומרים: ola', y=560, size=40, bold=True)
ev(447.2, 454.3, 'עוד כללים, בהמשך הקורס', y=360, size=38, color=MUTED)
ev(454.4, 466.8, 'ספרדית מדוברת במדינות רבות', y=320, size=38, bold=True)
ev(457.6, 466.8, 'ולכן יש הבדלי הגייה, וזה טבעי', y=390, size=34, color=MUTED)

# ---------- 6. practice ----------
card(467.0, 470.3, 'תרגול קצר')
def q(a, b, n, text):
    ev(a, b, f'שאלה {n}', y=200, size=34, bold=True, color=TEAL)
    ev(a, b, text, y=270, size=38, bold=True)
q(470.4, 476.5, 1, 'כמה אותיות יש באלפבית הספרדי?')
ev(473.8, 476.5, '27', y=420, size=130, bold=True, color=RED)
q(476.6, 485.3, 2, 'מהן חמש התנועות?')
vowels([481.4, 482.1, 482.8, 483.5, 484.2], 485.3, y=420)
q(485.4, 491.1, 3, 'איך קוראים לאות הזאת?')
ev(485.4, 491.1, 'Ñ', y=420, size=150, bold=True)
ev(488.8, 491.1, 'eñe', y=560, size=56, bold=True, color=RED)
WORDS = [('mano', 'יד', 508.9), ('tomate', 'עגבנייה', 510.8), ('moto', 'אופנוע', 513.8), ('luna', 'ירח', 516.5), ('maleta', 'מזוודה', 518.7)]
ev(491.2, 521.1, 'נסו לקרוא בעצמכם:', y=150, size=36, bold=True, color=TEAL)
for k, (w, he, t) in enumerate(WORDS):
    y = 240 + k * 82
    ev(493.7 + k * 0.6, 521.1, w, x=250, y=y, size=54, bold=True, fade=(150, 150))
    ev(t - 0.4, 521.1, he, x=470, y=y, size=38, color=RED, bold=True, fade=(80, 150))
ev(521.3, 522.8, '¡Muy bien!', y=360, size=70, bold=True, color=RED)

# ---------- 7. wrap-up ----------
ev(522.8, 553.9, 'היום:', y=170, size=36, bold=True, color=TEAL)
for k, (t, s) in enumerate([(522.9, 'הכרנו את האלפבית הספרדי'), (525.6, 'למדנו את חמש התנועות'),
                            (527.4, 'הכרנו את האות Ñ'), (528.7, 'קראנו מילים ראשונות בספרדית')]):
    ev(t, 553.9, f'✓  {s}', y=250 + k * 75, size=36, bold=(k == 0) or True, fade=(150, 150))
ev(532.8, 553.9, 'אפשר לחזור לסרטון הזה בכל פעם', y=600, size=28, color=MUTED)
ev(554.0, END, '¡Hasta pronto!', y=320, size=72, bold=True, color=RED, fade=(200, 0))
ev(555.0, END, 'נתראה בקרוב!', y=410, size=40, color=MUTED, fade=(200, 0))

HEAD = """[Script Info]
ScriptType: v4.00+
PlayResX: 1280
PlayResY: 720
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: B,Arial,40,&H00202A3B,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,-1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
open(sys.argv[1], 'w', encoding='utf-8-sig').write(HEAD + '\n'.join(EV) + '\n')
print(len(EV), 'events')
