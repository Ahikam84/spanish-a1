# Shared helpers for the on-screen board (ASS subtitles), 1280x720, board = left 676px.
CX = 338
RED, DARK, GRAY, TEAL, MUTED = '&H1915AD&', '&H202A3B&', '&HC2BCB4&', '&H6B7D2E&', '&H6E747A&'
EV = []

def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'

import re
def ev(a, b, text, x=CX, y=360, size=40, color=DARK, bold=False, layer=0, fade=(180, 150), an=5):
    if re.search('[\u0590-\u05FF]', text) and '=' not in text: text = '\u200F' + text
    tags = f'{{\\an{an}\\pos({x},{y})\\fs{size}\\c{color}\\b{1 if bold else 0}\\fad({fade[0]},{fade[1]})}}'
    EV.append(f'Dialogue: {layer},{ts(a)},{ts(b)},B,,0,0,0,,{tags}{text}')

def sections(secs, end):
    for i, (a, label) in enumerate(secs):
        b = secs[i + 1][0] if i + 1 < len(secs) else end
        ev(a, b, label, y=52, size=27, color=RED, bold=True, fade=(250, 250))
    EV.append(f'Dialogue: 0,{ts(0)},{ts(end)},B,,0,0,0,,{{\\an7\\pos(60,88)\\c{GRAY}\\p1}}m 0 0 l 556 0 l 556 2 l 0 2{{\\p0}}')

def card(a, b, title, sub=None):
    ev(a, b, title, y=330 if sub else 360, size=54, bold=True)
    if sub: ev(a, b, sub, y=410, size=32, color=MUTED)

def row(items, end, y, size=58, color=RED, x0=None, dx=110, bold=True):
    """items: [(t, text)] laid out left-to-right, each appearing at its time"""
    n = len(items); x0 = CX - (n - 1) * dx / 2 if x0 is None else x0
    for k, (t, s) in enumerate(items):
        ev(t, end, s, x=int(x0 + k * dx), y=y, size=size, bold=bold, color=color, fade=(80, 150))

def words(items, end, y0=190, dy=90, xw=250, xh=480, size=52):
    """items: [(t_word, word, t_he, he)] as a list: Spanish left, Hebrew right"""
    for k, (tw, w, th, he) in enumerate(items):
        y = y0 + k * dy
        ev(tw, end, w, x=xw, y=y, size=size, bold=True, fade=(80, 150))
        if he: ev(th, end, he, x=xh, y=y, size=36, color=TEAL, bold=True, fade=(80, 150))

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

def write(path):
    open(path, 'w', encoding='utf-8-sig').write(HEAD + '\n'.join(EV) + '\n')
    print(len(EV), 'events')
