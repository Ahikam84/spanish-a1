"""The last unit of the level has no next unit: turn its "next unit soon" texts into an end-of-course message,
and name its wrap-up and quiz as the mock exam and final test.
usage: python -I scripts/finalize-last-unit.py unit11-repaso.html"""
import re, sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
n = int(re.search(r"'u(\d\d):'", s).group(1)) + 1
R = [
    ("{id:'wrap',kind:'wrap',t:'משימות סיכום',he:'האזנה · כתיבה · דיבור'}",
     "{id:'wrap',kind:'wrap',t:'מבחן DELE מדומה',he:'קריאה · שמיעה · כתיבה · דיבור'}"),
    ("{id:'quiz',kind:'quiz',t:'בוחן יחידה',he:'7 מתוך 10 פותחים את יחידה %d'}" % n,
     "{id:'quiz',kind:'quiz',t:'מבחן מסכם',he:'7 מתוך 10 מסיימים את רמה A1'}"),
    ("<span>יחידה %d</span><small>בקרוב</small>" % n,
     "<span>סיימתם את רמה A1</span><small lang=\"es\">¡Enhorabuena!</small>"),
    ("note:pass?'כל הכבוד. יחידה %d תגיע בקרוב.'" % n,
     "note:pass?'כל הכבוד! סיימתם את קורס A1, ואתם מוכנים לגשת למבחן DELE A1.'"),
]
for a, b in R:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
open(p, 'w', encoding='utf-8').write(s)
print('finalized', p)
