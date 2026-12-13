# Video 3 (B/V, CH, LL/Y, R/RR, Ü, K/W/X): cut list in source seconds, snapped to silences.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
START, END_SRC = 9.3, 1380.3
CUTS_RAW = [
    (48.45, 49.12),     # stray "כן"
    (379.26, 380.52),   # false start "הדמיון הוא כמעט זה"
    (388.28, 392.02),   # "ונותנות ונותנים... סליחה"
    (401.14, 412.46),   # tangle about the letter names
    (416.96, 419.24),   # "הוגים אותם... לא"
    (426.24, 430.62),   # slip "העולם הערבי"
    (501.10, 504.96),   # first take "כאשר היא מופיעה לבד"
    (506.74, 508.84),   # repeated "היא בעצם"
    (734.84, 737.98),   # first take "לתינוקות..."
    (764.42, 766.70),   # "אין לא בדיוק..."
    (857.76, 859.80),   # repeated "אין סיבה"
    (864.04, 865.90),   # "לא יודע אם יש..."
    (926.30, 928.45),   # cough after the gue/gui table
    (947.86, 1027.39),  # false starts K/X/W + "כל זה נמחוק, נתחיל עוד פעם"
    (1032.29, 1032.95), # repeated "נעבור עליהן"
    (1124.63, 1127.67), # "זה ממש לא מילה... סליחה"
    (1200.27, 1211.81), # first take xilófono + "עוד פעם"
    (1298.55, 1312.98), # first take of the summary + "מוי ביין"
]
SIL = [tuple(map(float, l.split())) for l in open(os.path.join(HERE, 'v3sil.txt'))]
def snap(t):
    best = None
    for a, b in SIL:
        d = 0 if a <= t <= b else min(abs(t - a), abs(t - b))
        if d <= 0.35 and (best is None or d < best[0]): best = (d, (a + b) / 2)
    return best[1] if best else t
CUTS = [(snap(a), snap(b)) for a, b in CUTS_RAW]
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
    for (a, b), (sa, sb) in zip(CUTS_RAW, CUTS): print(f'{a:8.2f}-{b:8.2f} -> {sa:8.2f}-{sb:8.2f}')
    print('kept', len(KEEP), 'total', round(TOTAL, 1))
