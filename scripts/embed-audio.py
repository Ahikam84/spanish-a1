"""Embed a unit's recordings into its page: const AUDIO={text: file} for exactly the texts the unit speaks.
usage: python -I scripts/embed-audio.py unit2-quien.html scripts/texts-unit2.json
Prints the audio files the page uses (for publishing)."""
import json, re, sys
page, texts = sys.argv[1], sys.argv[2]
idx = json.load(open('audio/es/index.json', encoding='utf-8'))
keys = [t.lower() for t, _ in json.load(open(texts, encoding='utf-8'))]
audio = {k: idx[k] for k in keys if k in idx}
missing = [k for k in keys if k not in idx]
s = open(page, encoding='utf-8').read()
s, n = re.subn(r'const AUDIO=\{.*?\};', lambda m: 'const AUDIO=' + json.dumps(audio, ensure_ascii=False, separators=(',', ':')) + ';', s, count=1, flags=re.S)
assert n == 1
open(page, 'w', encoding='utf-8').write(s)
json.dump(sorted(set(audio.values())), open(page + '.files.json', 'w'), indent=0)
print(f'{len(audio)} recordings embedded, {len(set(audio.values()))} files, {len(missing)} without a recording')
