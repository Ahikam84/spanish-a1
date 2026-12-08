"""Make a unit's activity code from the previous unit's: swap in this unit's culture card and writing task,
and adjust titles. usage: python -I scripts/make-unit-app.py scripts/unit5-app.json"""
import json, sys
c = json.load(open(sys.argv[1], encoding='utf-8'))
s = open(c['from'], encoding='utf-8').read()
def cutfn(name, new):
    global s
    i = s.index('function ' + name + '('); j = s.index('\n}\n', i) + 3
    s = s[:i] + new + s[j:]
s = s.replace('/* ---------- unit %d: lesson extras' % c['prev_n'], '/* ---------- unit %d: lesson extras' % c['n'])
s = s.replace('/* ---------- unit %d: wrap-up' % c['prev_n'], '/* ---------- unit %d: wrap-up' % c['n'])
cutfn('tCulture', open(c['culture'], encoding='utf-8').read())
cutfn('tEssay', open(c['essay'], encoding='utf-8').read())
cutfn('exTasks', 'function exTasks(li){\n  const ex=PRACTICE[li].map(itemTask);\n  return li===%d ? ex.concat([{stage:\'תרבות\',run:tCulture}],CQ.map(itemTask)) : ex;\n}\n' % c['culture_lesson'])
for a, b in c['replace']:
    assert a in s, a
    s = s.replace(a, b)
open(c['out'], 'w', encoding='utf-8').write(s)
print('wrote', c['out'])
