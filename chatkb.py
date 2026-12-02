"""Builds /assets/chat/kb.json: the only material the Ask GFA assistant may answer from.

One entry per public, indexable page (title, URL, description, headings and the opening
text), plus FIRM facts. The Cloudflare Worker in chat-worker/ fetches this file, so the
assistant updates itself whenever the site is rebuilt.
"""
import html, json, os, re

SITE = 'https://www.gfalaw.us'
SKIP = ('/widgets/', '/embeds/', '/a7', '/study-portal', '/snowflake', '/games', '/chat-test')

def _text(s):
    s = re.sub(r'<(script|style|svg|nav|header|footer)[^>]*>.*?</\1>', ' ', s, flags=re.S | re.I)
    s = re.sub(r'<[^>]+>', ' ', s)
    return re.sub(r'\s+', ' ', html.unescape(s)).strip()

def build(out, firm):
    pages = []
    for d, _, fs in os.walk(out):
        if 'index.html' not in fs: continue
        rel = '/' + os.path.relpath(d, out).replace(os.sep, '/')
        path = '/' if rel == '/.' else rel + '/'
        if any(path.startswith(p) for p in SKIP): continue
        s = open(os.path.join(d, 'index.html'), encoding='utf-8', errors='ignore').read()
        if 'name="robots" content="noindex"' in s or 'http-equiv="refresh"' in s: continue
        m = re.search(r'<main[^>]*>(.*)</main>', s, re.S)
        if not m: continue
        main = m.group(1)
        title = html.unescape(re.sub(r'\s*\|.*$', '', (re.search(r'<title>(.*?)</title>', s, re.S) or [None, ''])[1])).strip()
        desc = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', s) or [None, ''])[1])
        heads = [_text(h) for h in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', main, re.S)][:14]
        body = _text(main)
        n = 500 if path.startswith('/resources/gun-bill-tracker/') and path.count('/') > 4 else 2200
        pages.append({'u': SITE + path, 't': title, 'd': desc, 'h': heads, 'x': body[:n]})
    pages.sort(key=lambda p: p['u'])
    os.makedirs(os.path.join(out, 'assets', 'chat'), exist_ok=True)
    json.dump({'firm': firm, 'pages': pages}, open(os.path.join(out, 'assets', 'chat', 'kb.json'), 'w', encoding='utf-8'),
              ensure_ascii=False, separators=(',', ':'))
    return len(pages)
