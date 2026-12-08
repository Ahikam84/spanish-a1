"""Point a unit page at the next unit, once that unit is published: the "finished" card on the home screen
and the button after passing the quiz.
usage: python -I scripts/link-next.py unit3-familia.html 4 "Mi casa, mi barrio" https://claude.ai/artifact/…"""
import re, sys
page, n, es, url = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
s = open(page, encoding='utf-8').read()
card = ('+(!next&&!rc?`<a class="task cur" href="%s" target="_blank" rel="noopener"><span class="tdot">${IC.play}</span>'
        '<span class="tt"><span>יחידה %d · <span class="es" lang="es">%s</span></span><small>היחידה הבאה</small></span></a>`:\'\')') % (url, n, es)
s, k1 = re.subn(r"\+\(!next&&!rc\?`.*?`:''\)", lambda m: card, s, count=1)
s, k2 = re.subn(r"note:pass\?'[^']*'", lambda m: f"note:pass?'יחידה {n} פתוחה.'", s, count=1)
button = '+(pass?`<a class="btn pri wide" href="%s" target="_blank" rel="noopener">ליחידה %d · <span lang="es">%s</span></a>`:' % (url, n, es)
s, k3 = re.subn(r"\+\(pass\?(?:''|`<a class=\"btn pri wide\"[^`]*`):", lambda m: button, s, count=1)
assert (k1, k2, k3) == (1, 1, 1), (k1, k2, k3)
open(page, 'w', encoding='utf-8').write(s)
print('linked', page, '-> unit', n)
