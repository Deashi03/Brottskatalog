#!/usr/bin/env python3
"""Källregister för Lär dig brotten: alla rättsfall, JO-beslut och propositioner som lagen.nu knyter till varje paragraf.

Körs så här:  python3 scripts/kallregister.py            (hämtar brottsbalken och rättegångsbalken och skriver kallor/register-*.json)
              python3 scripts/kallregister.py --check    (kontrollerar att registren finns och har rätt form, utan nätverk)
Registret säger vad som finns att läsa. Vad som faktiskt är läst står i källbladen, kallor/blad/.
"""
import html, json, os, re, sys, urllib.request, datetime
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'kallor')
LAWS = {'brb': ('1962:700', 'Brottsbalken', None), 'rb': ('1942:740', 'Rättegångsbalken', range(23, 29))}

def key(k):
    m = re.fullmatch(r'K(\d+)P(\d+)([a-z]?)', k)
    return m and (int(m.group(1)), int(m.group(2)), m.group(3))

def fetch(sfs):
    req = urllib.request.Request('https://lagen.nu/' + sfs, headers={'User-Agent': 'kallregister/1.0'})
    return urllib.request.urlopen(req, timeout=300).read().decode('utf8', 'replace')

def build(page, chapters):
    ctx = json.loads(re.search(r'<script type="application/json" id="lagen-context">(.*?)</script>', page, re.S).group(1))
    out = {}
    for k, v in ctx.items():
        kk = key(k)
        if not kk or (chapters and kk[0] not in chapters):
            continue
        sec = {}
        for s in re.finditer(r'<details class="rail-sec (\w+)"[^>]*>(.*?)</details>', v, re.S):
            sec[s.group(1)] = [(a.group(1), html.unescape(re.sub('<[^>]+>', '', a.group(2))).strip()) for a in re.finditer(r'<a href="([^"]+)">(.*?)</a>', s.group(2), re.S)]
        dv = sorted({h[5:]: t for h, t in sec.get('dv', []) if h.startswith('/dom/')}.items())
        jo = sorted({h[5:]: t for h, t in sec.get('avg', []) if h.startswith('/avg/jo/')}.items())
        prop = sorted({h.split('#')[0][6:] for h, t in sec.get('forarbete', []) if h.startswith('/prop/')})
        if dv or jo or prop:
            out['%d:%d%s' % (kk[0], kk[1], (' ' + kk[2]) if kk[2] else '')] = {'dv': dv, 'jo': jo, 'prop': prop}
    return dict(sorted(out.items(), key=lambda x: (int(x[0].split(':')[0]), int(re.match(r'\d+', x[0].split(':')[1]).group()), x[0])))

def check():
    for name in LAWS:
        d = json.load(open(os.path.join(ROOT, 'register-%s.json' % name), encoding='utf8'))
        assert d['source'].startswith('https://lagen.nu/') and re.fullmatch(r'\d{4}-\d\d-\d\d', d['checked'])
        assert len(d['paragraphs']) > 50, name
        for p, v in d['paragraphs'].items():
            assert re.fullmatch(r'\d+:\d+( [a-z])?', p), p
            assert all(len(x) == 2 for x in v['dv'] + v['jo']) and isinstance(v['prop'], list), p
    print('OK: källregistren finns och har rätt form')

if __name__ == '__main__':
    if '--check' in sys.argv:
        check(); sys.exit(0)
    os.makedirs(ROOT, exist_ok=True)
    for name, (sfs, title, chapters) in LAWS.items():
        local = os.environ.get('KALL_' + name.upper())
        page = open(local, encoding='utf8', errors='replace').read() if local else fetch(sfs)
        par = build(page, chapters)
        data = {'law': title, 'source': 'https://lagen.nu/' + sfs, 'checked': datetime.date.today().isoformat(), 'paragraphs': par}
        json.dump(data, open(os.path.join(ROOT, 'register-%s.json' % name), 'w', encoding='utf8'), ensure_ascii=False, indent=0, separators=(',', ':'))
        n = lambda f: len({x[0] if f != 'prop' else x for v in par.values() for x in v[f]})
        print('%s: %d paragrafer, %d rättsfall, %d JO-beslut, %d propositioner' % (title, len(par), n('dv'), n('jo'), n('prop')))
