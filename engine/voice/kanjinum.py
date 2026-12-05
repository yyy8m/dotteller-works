"""Write a spoken form ("say") for every line of works/<id>/lines.json whose text has Arabic numerals,
「」 brackets or ・ — Open JTalk reads digits fine, but the reading check (reading.py) and the segment
bounds go out of step on them, so the spoken text uses kanji numerals and drops the brackets.

  python3 engine/voice/kanjinum.py works/<id>          # writes "say" where needed (keeps existing ones)
  python3 engine/voice/kanjinum.py works/<id> --force  # rewrites every generated "say"

1979 → 千九百七十九, 1.5 → 一点五, 12,000 → 一万二千. A hand-written "say" is kept unless --force.
"""
import json, re, sys

D = '〇一二三四五六七八九'


def under10k(n):
    s = ''
    for v, u in ((1000, '千'), (100, '百'), (10, '十')):
        q, n = divmod(n, v)
        if q:
            s += ('' if q == 1 else D[q]) + u
    return s + (D[n] if n else '')


def kanji(n):
    if n == 0:
        return '〇'
    s = ''
    for v, u in ((10 ** 8, '億'), (10 ** 4, '万')):
        q, n = divmod(n, v)
        if q:
            s += under10k(q) + u
    return s + under10k(n)


def conv(text):
    t = re.sub(r'(\d+)\.(\d+)', lambda m: kanji(int(m.group(1))) + '点' + ''.join(D[int(c)] for c in m.group(2)), text)
    t = re.sub(r'\d{1,3}(?:,\d{3})+|\d+', lambda m: kanji(int(m.group(0).replace(',', ''))), t)
    t = t.replace('「', '').replace('」', '').replace('・', '')
    return t


def main():
    work = sys.argv[1]
    force = '--force' in sys.argv
    p = work.rstrip('/') + '/lines.json'
    d = json.load(open(p, encoding='utf-8'))
    n = 0
    for l in d['lines']:
        if not re.search(r'[0-9「」・]', l['text']):
            continue
        if 'say' in l and not force:
            continue
        l['say'] = conv(l['text'])
        n += 1
    json.dump(d, open(p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'say written: {n} lines')


if __name__ == '__main__':
    main()
