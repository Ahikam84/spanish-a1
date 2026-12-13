# Video 5 (optional): soft and hard b/v, d, g.
# Times are SOURCE times in the raw recording; remapped through cuts5.py at the end.
import sys, os, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from board_lib import *
import board_lib
from cuts5 import START, END_SRC, m, TOTAL

def hs(w):
    """'^b' = hard letter (red), '_b' = soft letter (teal)"""
    out, i = '', 0
    while i < len(w):
        c = w[i]
        if c in '^_' and i + 1 < len(w):
            col = RED if c == '^' else TEAL
            out += f'{{\\c{col}\\u1}}{w[i + 1]}{{\\c{DARK}\\u0}}'; i += 2
        else:
            out += c; i += 1
    return out

def hwords(items, end, y0=260, dy=78, xw=240, xh=480, size=48):
    """items: [(t, '^boca', he)]"""
    for k, (t, w, he) in enumerate(items):
        y = y0 + k * dy
        ev(t, end, hs(w), x=xw, y=y, size=size, bold=True, fade=(80, 150))
        if he: ev(t + .4, end, he, x=xh, y=y, size=30, bold=True, color=MUTED, fade=(80, 150))

def legend(a, b):
    ev(a, b, 'אדום = קשה · ירוק = רכה', y=672, size=24, color=MUTED)

sections([
    (START, 'צלילים רכים וקשים'),
    (109.5, '1 · שלושה עיצורים'),
    (230.0, '2 · B ו-V'),
    (483.6, '3 · D'),
    (822.4, '4 · G'),
    (994.6, '5 · הכלל'),
    (1164.0, '6 · בין מילים'),
    (1346.9, '7 · תרגול'),
    (1561.2, '8 · לסיום'),
], END_SRC)

# ---------- opening ----------
ev(2.5, 7.0, '¡Hola!', y=330, size=76, bold=True, color=RED)
ev(7.0, 31.5, 'שיעור רשות', y=230, size=46, bold=True, color=TEAL)
ev(9.0, 31.5, 'כבר יודעים לקרוא נכון', y=310, size=34)
ev(22.0, 31.5, 'ולהישמע כמו דוברי ספרדית?', y=390, size=36, bold=True)
ev(36.0, 74.4, 'יש אותיות עם שתי הגיות', y=190, size=38, bold=True)
ev(40.0, 74.4, 'קשה · רכה', y=270, size=54, bold=True, color=RED)
ev(46.0, 74.4, 'כמו בעברית:', y=370, size=30, color=MUTED)
ev(50.0, 74.4, 'בּ / ב · פּ / פ · כּ / כ', y=440, size=46, bold=True)
ev(60.7, 74.4, 'בספרדית: אותו רעיון, צלילים אחרים', y=530, size=30, color=MUTED)
ev(80.74, 109.4, hs('^boca'), x=200, y=260, size=64, bold=True)
ev(81.4, 109.4, 'פה', x=200, y=330, size=32, bold=True, color=MUTED)
ev(84.96, 109.4, hs('la _boca'), x=470, y=260, size=64, bold=True)
ev(85.4, 109.4, 'הפה', x=470, y=330, size=32, bold=True, color=MUTED)
ev(93.5, 109.4, 'ה-b בדוגמה השנייה רכה יותר', y=440, size=34, bold=True)
ev(96.7, 109.4, 'זו לא טעות, זו הגייה טבעית', y=510, size=30, color=MUTED)
legend(80.74, 109.4)

# ---------- 1 three consonants ----------
ev(109.5, 163.9, 'שלושה עיצורים', y=170, size=42, bold=True)
ev(120.3, 163.9, 'B · V', x=150, y=320, size=70, bold=True, color=RED)
ev(127.0, 163.9, 'אותו צליל', x=150, y=400, size=28, color=MUTED)
ev(140.6, 163.9, 'D', x=338, y=320, size=70, bold=True, color=RED)
ev(141.5, 163.9, 'כמו ד', x=338, y=400, size=28, color=MUTED)
ev(146.5, 163.9, 'G', x=526, y=320, size=70, bold=True, color=RED)
ev(147.5, 163.9, 'כשהיא ג (לא ח)', x=526, y=400, size=28, color=MUTED)
ev(152.1, 163.9, 'לכל אחד: קשה · רכה', y=510, size=38, bold=True)
ev(164.0, 211.9, 'הגייה קשה', y=180, size=42, bold=True, color=RED)
ev(166.0, 211.9, 'חוסמים את האוויר ומשחררים', y=245, size=32)
ev(178.0, 211.9, 'הגייה רכה', y=350, size=42, bold=True, color=TEAL)
ev(179.0, 211.9, 'מקרבים, בלי לסגור לגמרי', y=415, size=32)
ev(212.0, 229.9, 'כמו דלת', y=200, size=44, bold=True)
ev(215.0, 229.9, 'קשה: סגורה לגמרי', y=300, size=38, bold=True, color=RED)
ev(220.1, 229.9, 'רכה: פתוחה קצת, האוויר עובר', y=380, size=36, bold=True, color=TEAL)

# ---------- 2 B / V ----------
ev(230.0, 284.9, 'B = V', y=190, size=70, bold=True)
ev(250.8, 284.9, 'אותו צליל, שתי הגיות', y=290, size=36, bold=True)
ev(259.4, 284.9, 'קשה: סוגרים את השפתיים, כמו בּ', y=380, size=32, color=RED, bold=True)
ev(285.0, 370.9, 'מתי קשה?', y=150, size=40, bold=True, color=RED)
ev(288.7, 370.9, 'בתחילת דיבור או אחרי הפסקה', y=210, size=32, bold=True)
row([(320.42, hs('^boca')), (321.44, hs('^beso')), (323.04, hs('^vaca')), (324.30, hs('^vino'))], 348.9, y=290, size=40, dx=150)
ev(338.4, 348.9, hs('la _boca'), x=200, y=370, size=40, bold=True)
ev(339.6, 348.9, hs('el _beso'), x=470, y=370, size=40, bold=True)
ev(340.5, 348.9, 'באמצע דיבור: רכה', y=440, size=30, color=TEAL, bold=True)
ev(353.6, 370.9, 'אחרי M או N', y=370, size=38, bold=True)
row([(358.56, hs('tam^bién')), (360.22, hs('cam^bio')), (361.76, hs('en^viar')), (363.02, hs('in^vierno'))], 370.9, y=460, size=36, dx=158)
legend(320.42, 370.9)
ev(371.0, 483.5, 'בכל שאר המקרים: רכה', y=150, size=38, bold=True, color=TEAL)
ev(382.6, 443.9, 'מקרבים את השפתיים בלי לסגור', y=215, size=30)
ev(390.5, 443.9, 'לא כמו ב רפויה, לא כמו V', y=270, size=28, color=MUTED)
hwords([(413.6, 'sa_ber', 'לדעת'), (416.46, 'a_buelo', 'סבא'), (419.12, 'u_va', 'ענב'), (421.24, 'la_var', 'לשטוף'), (422.52, 'ár_bol', 'עץ')],
       443.9, y0=340, dy=64, size=42)
ev(444.95, 483.5, hs('^be_ber'), y=300, size=72, bold=True)
ev(446.0, 483.5, 'לשתות', y=380, size=32, bold=True, color=MUTED)
ev(449.7, 483.5, 'הראשונה קשה (אחרי הפסקה), השנייה רכה', y=460, size=28, bold=True)
ev(461.9, 483.5, 'בתוך משפט: שתיהן רכות', y=530, size=30, color=TEAL, bold=True)
legend(444.95, 483.5)

# ---------- 3 D ----------
ev(483.6, 549.8, 'D', y=200, size=110, bold=True)
ev(490.7, 549.8, 'קשה: כמו ד בעברית', y=330, size=36, bold=True, color=RED)
ev(509.7, 549.8, 'הלשון נצמדת לשיניים', y=390, size=30)
ev(531.0, 549.8, 'רכה: הלשון כמעט נוגעת', y=480, size=36, bold=True, color=TEAL)
ev(573.0, 616.0, 'מתי קשה?', y=150, size=40, bold=True, color=RED)
ev(576.7, 616.0, 'בתחילת דיבור או אחרי הפסקה', y=210, size=32, bold=True)
ev(583.6, 616.0, 'ואחרי M או N', y=265, size=32, bold=True)
hwords([(591.54, '^día', 'יום'), (593.08, '^dos', 'שתיים'), (594.74, 'mun^do', 'עולם'), (596.20, 'tien^da', 'חנות')], 616.0, y0=350, dy=70, size=44)
legend(591.54, 646.9)
ev(622.7, 646.9, 'ול-D עוד כלל: אחרי L', y=160, size=38, bold=True, color=RED)
hwords([(631.60, 'fal^da', 'חצאית'), (632.74, 'cal^do', 'מרק'), (633.76, 'sol^da_do', 'חייל')], 646.9, y0=270, dy=78, size=48)
ev(637.9, 646.9, 'soldado: אחת קשה, אחת רכה', y=540, size=30, bold=True)
ev(726.75, 822.3, 'בכל שאר המקרים: רכה', y=150, size=38, bold=True, color=TEAL)
ev(735.2, 776.9, 'הלשון מתקרבת לשיניים, האוויר ממשיך לעבור', y=230, size=26)
ev(746.5, 776.9, 'דומה ל-th במילה there', y=310, size=36, bold=True)
ev(748.8, 776.9, '(לא כמו think)', y=375, size=30, color=MUTED)
hwords([(778.58, 'na_da', 'שום דבר'), (781.32, '^vi_da', 'חיים'), (783.26, 'to_do', 'הכל'), (785.42, 'ca_da', 'כל אחד'), (787.22, 'mo_da', 'אופנה')],
       796.0, y0=240, dy=70, size=46)
ev(797.9, 822.3, hs('^de_do'), y=300, size=76, bold=True)
ev(798.8, 822.3, 'אצבע', y=380, size=32, bold=True, color=MUTED)
ev(799.7, 822.3, 'הראשונה קשה (אחרי הפסקה), השנייה רכה', y=460, size=28, bold=True)
ev(814.4, 822.3, 'בדיוק כמו beber', y=530, size=30, color=MUTED)
legend(778.58, 822.3)

# ---------- 4 G ----------
ev(822.4, 871.5, 'G', y=180, size=100, bold=True)
ev(828.9, 871.5, 'כשהיא ג', y=280, size=34, bold=True)
ev(839.0, 871.5, 'ga · go · gu · gue · gui', y=350, size=40, bold=True, color=MUTED)
ev(846.3, 871.5, 'קשה: כמו ג בעברית', y=450, size=36, bold=True, color=RED)
ev(851.6, 871.5, 'גב הלשון נצמד לחך', y=510, size=30)
hwords([(875.76, '^gato', 'חתול'), (877.30, '^goma', 'גומי'), (879.08, '^guitarra', 'גיטרה'), (881.12, 'tan^go', 'טנגו'),
        (885.88, 'man^go', 'מנגו'), (888.72, 'man^guera', 'צינור')], 909.9, y0=180, dy=70, size=44)
ev(898.0, 909.9, 'אותם כללים: התחלה, הפסקה, אחרי M או N', y=640, size=26, bold=True, color=RED)
ev(910.0, 953.5, 'בכל שאר המקרים: רכה', y=150, size=38, bold=True, color=TEAL)
ev(918.6, 934.9, 'גב הלשון מתקרב, לא נצמד', y=230, size=32)
ev(928.0, 934.9, 'אין לזה מקבילה בעברית', y=300, size=30, color=MUTED)
hwords([(935.88, 'a_gua', 'מים'), (940.34, 'ami_go', 'חבר'), (942.04, 'la_go', 'אגם'), (942.90, 'pa_gar', 'לשלם'), (944.34, 'se_guro', 'בטוח')],
       953.5, y0=250, dy=72, size=46)
ev(958.79, 994.5, hs('^ga_go'), y=280, size=76, bold=True)
ev(960.37, 994.5, 'מגמגם', y=360, size=32, bold=True, color=MUTED)
ev(964.1, 994.5, 'הראשונה קשה, השנייה רכה', y=440, size=32, bold=True)
row([(975.86, hs('^be_ber')), (977.02, hs('^de_do')), (977.92, hs('^ga_go'))], 994.5, y=540, size=44, dx=190)
legend(935.88, 994.5)

# ---------- 5 the shared rule ----------
ev(994.9, 1102.2, 'הכלל המשותף', y=150, size=42, bold=True)
ev(999.4, 1102.2, 'קשה: בתחילת דיבור או אחרי הפסקה', y=240, size=32, bold=True, color=RED)
ev(1011.4, 1102.2, 'קשה: אחרי M או N', y=310, size=32, bold=True, color=RED)
ev(1016.9, 1102.2, 'הפה כבר סגור, אז קל להמשיך לחסום', y=370, size=26, color=MUTED)
ev(1054.75, 1102.2, 'ול-D: גם אחרי L', y=440, size=32, bold=True, color=RED)
ev(1083.2, 1102.2, 'בכל שאר המקרים (רוב המקרים): רכה', y=530, size=32, bold=True, color=TEAL)

# ---------- 6 between words ----------
ev(1164.1, 1183.5, 'בדיבור מחברים מילים', y=250, size=42, bold=True)
ev(1173.2, 1183.5, 'הצליל האחרון במילה משפיע על הבאה', y=330, size=32)
ev(1183.68, 1238.0, hs('^vaso'), x=230, y=190, size=52, bold=True)
ev(1186.4, 1238.0, 'כוס', x=480, y=190, size=30, bold=True, color=MUTED)
ev(1197.24, 1238.0, hs('un ^vaso'), x=230, y=280, size=52, bold=True)
ev(1197.6, 1238.0, 'כוס אחת', x=480, y=280, size=30, bold=True, color=MUTED)
ev(1203.9, 1238.0, 'אחרי N, גם כשזו מילה אחרת', y=345, size=26, bold=True, color=RED)
ev(1219.78, 1238.0, hs('el _vaso'), x=230, y=430, size=52, bold=True)
ev(1220.5, 1238.0, 'הכוס', x=480, y=430, size=30, bold=True, color=MUTED)
ev(1222.5, 1238.0, 'לא אחרי M או N: רכה', y=495, size=26, bold=True, color=TEAL)
legend(1183.68, 1346.8)
for k, (t, w, he) in enumerate([(1241.62, '^de_do', 'אצבע'), (1251.46, 'un ^de_do', 'אצבע אחת'), (1260.88, 'el ^de_do', 'האצבע (אחרי L)'), (1273.12, 'mi _de_do', 'האצבע שלי')]):
    ev(t, 1285.4, hs(w), x=220, y=200 + k * 95, size=52, bold=True)
    ev(t + .5, 1285.4, he, x=490, y=200 + k * 95, size=28, bold=True, color=MUTED)
for k, (t, w, he) in enumerate([(1289.54, '^gato', 'חתול'), (1292.10, 'un ^gato', 'חתול אחד'), (1312.14, 'el _gato', 'החתול'), (1322.18, 'mi _gato', 'החתול שלי')]):
    ev(t, 1346.8, hs(w), x=220, y=200 + k * 95, size=52, bold=True)
    ev(t + .5, 1346.8, he, x=490, y=200 + k * 95, size=28, bold=True, color=MUTED)

# ---------- 7 practice ----------
ev(1346.9, 1365.2, 'תרגול', y=230, size=56, bold=True, color=RED)
ev(1356.0, 1365.2, 'קשה או רכה?', y=320, size=42, bold=True)
PR = [(1365.3, 'boca', '^boca', 1368.15, 'קשה: תחילת דיבור'), (1373.33, 'la boca', 'la _boca', 1375.51, 'רכה'),
      (1380.55, 'también', 'tam^bién', 1383.35, 'קשה: אחרי M'), (1387.0, 'vida', '^vi_da', 1391.14, 'ה-d רכה'),
      (1397.20, 'mundo', 'mun^do', 1400.15, 'קשה: אחרי N'), (1405.93, 'falda', 'fal^da', 1408.6, 'קשה: אחרי L'),
      (1417.29, 'amigo', 'ami_go', 1419.39, 'רכה'), (1423.17, 'tengo', 'ten^go', 1427.15, 'קשה: אחרי N'),
      (1433.75, 'mi gato', 'mi _gato', 1436.90, 'רכה'), (1445.90, 'el día', 'el ^día', 1447.76, 'קשה: אחרי L')]
for k, (show, w, mk, ans, why) in enumerate(PR):
    end = PR[k + 1][0] if k + 1 < len(PR) else 1453.0
    ev(show, end, f'{k + 1} / {len(PR)}', y=150, size=26, color=MUTED, fade=(0, 0))
    ev(show, ans, w, y=300, size=80, bold=True, fade=(80, 0))
    ev(ans, end, hs(mk), y=300, size=80, bold=True, fade=(0, 150))
    ev(ans + .3, end, why, y=410, size=36, bold=True, color=RED if why.startswith('קשה') else TEAL)
legend(1365.3, 1453.0)
ev(1453.1, 1467.4, 'עכשיו משפטים שלמים', y=280, size=44, bold=True)
ev(1456.9, 1467.4, 'רק לתרגל הגייה, בלי דקדוק', y=360, size=32, color=MUTED)
for q, he, plain, mk, ans, end in [
        (1467.5, 'החבר שלי גר במדריד', 'Mi amigo vive en Madrid', 'Mi ami_go _vi_ve en Ma_drid', 1493.65, 1502.4),
        (1502.43, 'יש לי חתול', 'Tengo un gato', 'Ten^go un ^gato', 1508.80, 1523.7),
        (1523.74, 'החיים יפים', 'La vida es bonita', 'La _vi_da es _bonita', 1542.61, 1561.1)]:
    ev(q, end, he, y=220, size=38, bold=True, color=MUTED)
    ev(q + 1.5, ans, plain, y=330, size=50, bold=True, fade=(80, 0))
    ev(ans, end, hs(mk), y=330, size=50, bold=True, fade=(0, 150))
ev(1510.3, 1523.7, 'שתיהן קשות: אחרי N', y=430, size=34, bold=True, color=RED)
ev(1547.5, 1561.1, 'לא בהתחלה, לא אחרי M או N: הכל רך', y=430, size=32, bold=True, color=TEAL)
legend(1467.5, 1561.1)

# ---------- 8 closing ----------
ev(1561.9, 1646.0, 'חייבים לשלוט בזה?', y=170, size=40, bold=True)
ev(1563.0, 1646.0, 'לא!', y=245, size=50, bold=True, color=RED)
ev(1574.3, 1646.0, 'קודם כל: לשמוע את ההבדל', y=330, size=34, bold=True)
ev(1623.5, 1646.0, 'קשה או רכה: המשמעות לא משתנה', y=410, size=32)
ev(1627.1, 1646.0, 'יבינו אתכם בכל מקרה', y=470, size=32, color=MUTED)
ev(1641.8, 1646.0, 'לאט לאט זה יהפוך לטבעי', y=550, size=34, bold=True, color=TEAL)
ev(1646.1, 1689.0, 'היום למדנו', y=150, size=40, bold=True, color=RED)
ev(1650.5, 1689.0, 'B · V · D · G: קשה או רכה', y=230, size=38, bold=True)
ev(1658.6, 1689.0, 'גם החיבור בין מילים משפיע', y=300, size=32)
ev(1662.3, 1689.0, 'סיימנו את המבוא להגייה!', y=390, size=40, bold=True, color=TEAL)
ev(1673.5, 1689.0, 'בשיעורים הבאים: ברכות, היכרות, שיחות ראשונות', y=470, size=26, color=MUTED)
ev(1689.09, END_SRC, '¡Hasta pronto!', y=330, size=66, bold=True, color=RED)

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
write(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'board5.ass'))
print('edited length', round(TOTAL, 1))
