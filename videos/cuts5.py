# Video 5 (soft and hard b/d/g): cut list in source seconds, snapped to silences.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
START, END_SRC = 2.2, 1691.9
CUTS_RAW = [
    (278.90, 285.00),   # "זה, אוקיי, אז בעצם אנחנו מההתחלה"
    (517.60, 523.60),   # "לא יודע איך לקרוא לזה, חניכיים..."
    (549.85, 572.90),   # first take of "when is D hard" + "מההתחלה?"
    (616.00, 622.70, 'fixed'),   # "טוב פה רציתי להגיד el día, אבל זה לא דוגמה טובה"
    (624.00, 625.60),   # repeated "אחרי שהיא באה"
    (647.30, 726.60),   # early un día explanation (explained better later)
    (816.35, 820.60),   # "עם ה- עם ה- ... או במקרה הזה"
    (1102.50, 1164.00), # first take of the word-linking part ("נעשה את כל החלק הזה מההתחלה")
    (1193.00, 1195.60), # "לעומת זאת... או לא לעומת זאת"
    (1341.90, 1346.85), # "אז זהו, אוקיי"
    (1431.90, 1433.70), # "המילה התשיעית, או נכון,"
    (1462.66, 1464.99, 'fixed'), # "להגות הגייה או"
    (1465.50, 1465.98), # "סליחה"
    (1475.30, 1492.10), # first take of Mi amigo vive en Madrid
    (1528.20, 1540.60), # first take of La vida es bonita + "נעשה את זה עוד פעם"
    (1589.70, 1591.45), # "שתאורטית יכול, לא תאורטית"
    (1593.40, 1623.30), # aside about r/rr and context
]
SIL = [tuple(map(float, l.split())) for l in open(os.path.join(HERE, 'v5sil.txt'))]
def snap(t):
    best = None
    for a, b in SIL:
        d = 0 if a <= t <= b else min(abs(t - a), abs(t - b))
        if d <= 0.35 and (best is None or d < best[0]): best = (d, (a + b) / 2)
    return best[1] if best else t
CUTS = [(c[0], c[1]) if len(c) > 2 else (snap(c[0]), snap(c[1])) for c in CUTS_RAW]
KEEP, cur = [], START
for a, b in CUTS:
    KEEP.append((cur, a)); cur = b
KEEP.append((cur, END_SRC))
def m(t):
    """source time -> edited time (times inside a cut go to the next kept moment)"""
    out = 0
    for a, b in KEEP:
        if t < a: return out
        if t <= b: return out + t - a
        out += b - a
    return out
TOTAL = m(END_SRC)
if __name__ == '__main__':
    for (a, b, *_), (sa, sb) in zip(CUTS_RAW, CUTS): print(f'{a:8.2f}-{b:8.2f} -> {sa:8.2f}-{sb:8.2f}')
    print('kept', len(KEEP), 'total', round(TOTAL, 1))
