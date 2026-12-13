# Video 4 (stress and the tilde): cut list in source seconds, snapped to silences.
import os
HERE = os.path.dirname(os.path.abspath(__file__))
START, END_SRC = 3.7, 1202.3
CUTS_RAW = [
    (140.95, 147.10),   # "א-א-א... מקווה שאמרתי נכון"
    (181.70, 184.45),   # first "או אטונס, או סליחה"
    (288.50, 298.50),   # sentence said twice + "סליחה"
    (557.55, 560.62),   # "באמת ההברה היא ההברה, טעמה סליחה"
    (679.00, 703.15),   # lápiz: earlier takes, keep only the last one
    (967.66, 1054.80),  # plurals (exámenes) - user prefers not to go there
    (1063.47, 1101.05), # cámaras + difíciles (plurals) and the difícil tangle
    (1136.55, 1141.60), # público false start + "סליחה"
]
SIL = [tuple(map(float, l.split())) for l in open(os.path.join(HERE, 'v4sil.txt'))]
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
