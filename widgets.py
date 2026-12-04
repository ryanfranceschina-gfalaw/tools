"""Embeddable widgets other websites can place in an iframe.

/widgets/gun-bills/   newest firearm bills (Texas 90th Legislature by default; ?j=US or ?j=MD)
/widgets/carry-laws/  pick a state, see its carry rules from the Gun Travel Guide data
/widgets/gun-travel/  the full Gun Travel Guide (map, route, carry rules) with GFA LAW branding;
                      reports its height to the host page so the embed code can size the frame

Both pages are noindex, have no advertising content and link back to the full tools.
Built from the same data files as the tools, so they update whenever the site is rebuilt.
"""
import json, os, re, html

SITE = 'https://www.gfalaw.us'

CSS = '''
:root{--bg:#fbf8f0;--fg:#1d2a1b;--dim:#5d6657;--line:#e3d9bf;--gold:#9a7a26;--pro:#1f6b3a;--anti:#9b2c22;--card:#fff}
@media (prefers-color-scheme:dark){:root{--bg:#0f1a12;--fg:#efe9d8;--dim:#b3b9a8;--line:#2c3a2c;--gold:#d8b45a;--pro:#6fcf8f;--anti:#f08a7e;--card:#16241a}}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 -apple-system,Segoe UI,Roboto,Inter,Arial,sans-serif}
.w{padding:14px 16px 10px;max-width:760px;margin:0 auto}
h1{font:700 18px/1.25 Georgia,"Times New Roman",serif;margin:0 0 2px}
.sub{color:var(--dim);font-size:13px;margin:0 0 10px}
a{color:var(--gold)}
.ft{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid var(--line);margin-top:10px;padding-top:8px;font-size:12.5px;color:var(--dim)}
.ft a{font-weight:700;text-decoration:none}
/* GFA LAW branding: green bar with the seal on top, firm credit at the bottom */
.gb{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 14px;background:linear-gradient(90deg,#0f2416,#1c3b22);border-bottom:3px solid #c9a54b}
.gb a{display:flex;align-items:center;gap:10px;text-decoration:none;color:#f3e7c2;min-width:0}
.gb img{width:36px;height:36px;flex:none;border-radius:50%}
.gb b{display:block;font:700 17px/1 Georgia,"Times New Roman",serif;letter-spacing:.02em;color:#fff}
.gb i{display:block;font:600 10px/1.3 -apple-system,Segoe UI,Arial,sans-serif;font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:#d8b45a;margin-top:3px}
.gb .ft2{font:700 10.5px/1 -apple-system,Segoe UI,Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#14301b;background:#d8b45a;padding:5px 9px;border-radius:99px;white-space:nowrap}
.w{background:radial-gradient(70% 60% at 100% 100%,rgba(201,165,75,.10),transparent 70%)}
.gc{display:flex;align-items:center;justify-content:center;gap:8px;padding:8px 14px 10px;font-size:11.5px;color:var(--dim);text-align:center}
.gc img{width:18px;height:18px;border-radius:50%}
.gc a{color:inherit;font-weight:700;text-decoration:none}
@media(max-width:360px){.gb .ft2{display:none}}
'''

BRAND_TOP = ('<div class="gb"><a href="%s/" target="_blank" rel="noopener" aria-label="GFA LAW, PLLC website">'
             '<img src="%s/assets/img/seal-300.png" alt="GFA LAW seal" width="36" height="36">'
             '<span><b>GFA LAW</b><i>Attorneys-at-Law, PLLC</i></span></a><span class="ft2">Free tool</span></div>') % (SITE, SITE)
BRAND_BOTTOM = ('<div class="gc"><img src="%s/assets/img/seal-300.png" alt="" width="18" height="18">'
                '<span>Provided free by <a href="%s/" target="_blank" rel="noopener">GFA LAW, PLLC</a> &middot; Temple, Texas &middot; gfalaw.us</span></div>') % (SITE, SITE)

def page(title, body, script):
    body = BRAND_TOP + body + BRAND_BOTTOM
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            '<meta name="robots" content="noindex"><title>%s</title><style>%s</style></head><body>%s<script>%s</script></body></html>') % (
            html.escape(title), CSS, body, script)

def gun_bills(src, out, lean_map, excl, bill_tab):
    p = os.path.join(src, 'data', 'gun-bills.json')
    D = json.load(open(p)) if os.path.exists(p) else {'bills': []}
    rows = []
    for b in D.get('bills', []):
        if b['id'] in excl: continue
        tab = bill_tab(b)
        if tab == 'TX25': continue
        rows.append({'j': tab, 'n': b['number'], 't': b['title'], 's': b.get('status', ''), 'l': lean_map.get(b['id'], b.get('lean', '')),
                     'f': (b.get('filed') or b.get('lastActionDate') or '')[:10], 'u': SITE + '/resources/gun-bill-tracker/' + b['id']})
    rows.sort(key=lambda r: r['f'], reverse=True)
    css = ('.b{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:9px 12px;margin:0 0 8px;display:block;text-decoration:none;color:inherit}'
           '.b:hover{border-color:var(--gold)}.bh{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12.5px;color:var(--dim)}'
           '.bn{font-weight:700;color:var(--fg)}.lean{font-weight:700;font-size:11.5px;text-transform:uppercase;letter-spacing:.06em;padding:1px 7px;border-radius:99px;border:1px solid currentColor}'
           '.pro{color:var(--pro)}.anti{color:var(--anti)}.neutral,.unsorted{color:var(--dim)}.bt{margin:3px 0 0;font-size:14.5px}'
           '.tabs{display:flex;gap:6px;margin:0 0 10px;flex-wrap:wrap}.tabs button{font:600 13px inherit;font-family:inherit;padding:5px 10px;border-radius:99px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer}'
           '.tabs button[aria-pressed=true]{border-color:var(--gold);color:var(--gold)}')
    body = ('<style>%s</style><div class="w"><h1 id="h">New Texas Gun Bills</h1><p class="sub" id="s">Newest firearm bills filed for the 2027 Texas session</p>'
            '<div class="tabs" role="group" aria-label="Legislature"><button type="button" data-j="TX">Texas</button><button type="button" data-j="US">Congress</button><button type="button" data-j="MD">Maryland</button></div>'
            '<div id="list"></div><div class="ft"><span>Sorted pro-gun or anti-gun. No commentary.</span>'
            '<a href="%s/resources/gun-bill-tracker" target="_blank" rel="noopener">Texas Gun Bill Tracker by GFA LAW, PLLC</a></div></div>') % (css, SITE)
    js = ('var B=%s;var LB={pro:"Pro-gun",anti:"Anti-gun",neutral:"Neutral","":"Not yet sorted"};'
          'var H={TX:["New Texas Gun Bills","Newest firearm bills filed for the 2027 Texas session"],US:["New Federal Gun Bills","Newest firearm bills in the 119th Congress"],MD:["New Maryland Gun Bills","Newest firearm bills in the Maryland General Assembly"]};'
          'var q=new URLSearchParams(location.search),j=(q.get("j")||"TX").toUpperCase(),n=Math.min(25,Math.max(3,parseInt(q.get("n")||"8",10)||8));if(!H[j])j="TX";'
          'function e(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}'
          'function fd(s){if(!s)return"";var p=s.split("-");return +p[1]+"/"+ +p[2]+"/"+p[0]}'
          'function draw(){document.getElementById("h").textContent=H[j][0];document.getElementById("s").textContent=H[j][1];'
          'document.querySelectorAll(".tabs button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.j===j)});'
          'var r=B.filter(function(x){return x.j===j}).slice(0,n);'
          'document.getElementById("list").innerHTML=r.length?r.map(function(x){var c=x.l||"unsorted";return \'<a class="b" target="_blank" rel="noopener" href="\'+x.u+\'"><div class="bh"><span class="bn">\'+e(x.n)+\'</span><span class="lean \'+c+\'">\'+LB[x.l||""]+\'</span><span>\'+e(x.s)+(x.f?" &middot; "+fd(x.f):"")+\'</span></div><p class="bt">\'+e(x.t)+\'</p></a>\'}).join(""):"<p>No bills yet.</p>"}'
          'document.querySelectorAll(".tabs button").forEach(function(b){b.onclick=function(){j=b.dataset.j;draw()}});'
          'if(q.get("tabs")==="0")document.querySelector(".tabs").hidden=true;draw();') % json.dumps(rows, separators=(',', ':'))
    d = os.path.join(out, 'widgets', 'gun-bills'); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page('Gun Bill Tracker widget | GFA LAW, PLLC', body, js))

def carry_laws(src, out):
    S = json.load(open(os.path.join(src, 'assets', 'travel', 'states.json')))
    st = {}
    for c, d in S['states'].items():
        pc = d.get('pc') or {}
        st[c] = {'n': d['n'], 'pc': pc.get('t', ''), 'h': d.get('ht', ''), 'v': d.get('vt', ''), 'i': d.get('it', ''),
                 'd': d.get('v', ''), 'u': SITE + '/resources/gun-travel-guide/' + re.sub(r'[^a-z]+', '-', d['n'].lower()).strip('-')}
    opts = ''.join('<option value="%s">%s</option>' % (c, html.escape(v['n'])) for c, v in sorted(st.items(), key=lambda x: x[1]['n']))
    css = ('label{font-weight:700;font-size:13px;display:block;margin:0 0 4px}select{font:inherit;padding:7px 10px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--fg);width:100%;max-width:320px}'
           '.r{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 13px;margin:12px 0 0}.r h2{font:700 16px Georgia,serif;margin:0 0 6px}'
           '.r dt{font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.07em;color:var(--gold);margin:8px 0 1px}.r dd{margin:0}')
    body = ('<style>%s</style><div class="w"><h1>Carry Laws by State</h1><p class="sub">Handgun carry rules for travelers, from the GFA LAW Gun Travel Guide</p>'
            '<label for="st">Choose a state</label><select id="st">%s</select><div class="r" id="r" aria-live="polite"></div>'
            '<div class="ft"><span>General information, not legal advice. Laws change.</span><a href="%s/resources/gun-travel-guide" target="_blank" rel="noopener">Plan a route with the Gun Travel Guide by GFA LAW, PLLC</a></div></div>') % (css, opts, SITE)
    js = ('var S=%s;function e(s){var d=document.createElement("div");d.textContent=s;return d.innerHTML}'
          'var sel=document.getElementById("st"),q=new URLSearchParams(location.search),c=(q.get("state")||"TX").toUpperCase();if(!S[c])c="TX";sel.value=c;'
          'function fd(s){if(!s)return"";var p=s.split("-");return +p[1]+"/"+ +p[2]+"/"+p[0]}'
          'function draw(){var d=S[sel.value],h="<h2>"+e(d.n)+"</h2><dl>";'
          '[["Carry without a permit",d.pc||"No general permitless carry. Concealed carry needs a permit or license this state honors; open carry and vehicle rules vary, so see the full rules below."],["Out-of-state permits",d.h],["In a vehicle",d.v],["Telling an officer",d.i]].forEach(function(x){if(x[1])h+="<dt>"+x[0]+"</dt><dd>"+e(x[1])+"</dd>"});'
          'h+="</dl><p style=\\"margin:10px 0 0;font-size:13px\\"><a target=\\"_blank\\" rel=\\"noopener\\" href=\\""+d.u+"\\">Full "+e(d.n)+" rules, places you cannot carry and sources</a>"+(d.d?" &middot; reviewed "+fd(d.d):"")+"</p>";'
          'document.getElementById("r").innerHTML=h}sel.onchange=draw;draw();') % json.dumps(st, separators=(',', ':'))
    d = os.path.join(out, 'widgets', 'carry-laws'); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page('Carry Laws by State widget | GFA LAW, PLLC', body, js))

def gun_travel(src, out):
    """The whole Gun Travel Guide, framed with GFA LAW branding, for other websites."""
    import hashlib
    pg = open(os.path.join(src, 'pages', 'gun-travel-guide.html'), encoding='utf-8').read()
    a = pg.index('<section class="sec tight gt"><div class="wrap">')
    b = pg.index('<div class="gt-seo">')
    tool = pg[a:b] + ('<p class="sm gtw-upd">Data reviewed <span id="gtUpd">weekly</span> against official state sources. '
                      '<a href="%s/resources/gun-travel-guide" target="_blank" rel="noopener">Open the full guide, FAQs and sources</a></p></div></section>') % SITE
    ver = hashlib.md5(open(os.path.join(src, 'assets', 'site.css'), 'rb').read() + open(os.path.join(src, 'assets', 'travel', 'travel.js'), 'rb').read()).hexdigest()[:8]
    css = ('body{background:var(--bg);margin:0}.gb{position:relative;z-index:2}.gtw-head{padding:16px 18px 4px;max-width:1180px;margin:0 auto}'
           '.gtw-head h1{margin:0;font:700 clamp(22px,3vw,30px)/1.2 var(--serif)}.gtw-head p{margin:4px 0 0;color:var(--dim);font-size:15px}'
           '.gt.sec{padding-top:14px}.gtw-upd{margin:18px 0 0;color:var(--dim)}.gc{color:var(--dim)}.gc a{color:inherit}'
           + CSS.split('/* GFA LAW branding')[1].split('\n', 1)[1].replace('.w{background', '.x{background'))
    js = ('window.GT_SHARE_BASE="%s/resources/gun-travel-guide/";'
          '(function(){var last=0;function tell(){var h=Math.ceil(document.documentElement.scrollHeight);if(Math.abs(h-last)>4&&window.parent!==window){last=h;'
          'window.parent.postMessage({gfaWidget:"gun-travel",height:h},"*")}}'
          'window.addEventListener("load",tell);window.addEventListener("resize",tell);'
          'if(window.ResizeObserver)new ResizeObserver(tell).observe(document.body);setInterval(tell,1500)})();') % SITE
    doc = ('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
           '<meta name="robots" content="noindex"><base target="_blank"><title>Gun Travel Guide | GFA LAW, PLLC</title>'
           '<link rel="stylesheet" href="../../assets/site.css?v=%s"><style>%s</style></head><body>%s'
           '<div class="gtw-head"><h1><img src="../../assets/img/seal-300.png" alt="" width="40" height="40" style="display:inline-block;width:40px;height:40px;vertical-align:-9px;margin-right:10px;border-radius:50%%">Gun Travel Guide <span style="font:600 14px var(--sans);color:var(--gold2)">by GFA LAW</span></h1><p>Pick your license and your route to see the carry, vehicle and magazine laws in every state you cross.</p></div>'
           '%s%s<script>%s</script><script src="../../assets/travel/travel.js?v=%s" defer></script></body></html>') % (ver, css, BRAND_TOP, tool, BRAND_BOTTOM, js, ver)
    d = os.path.join(out, 'widgets', 'gun-travel'); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(doc)

def build(src, out, bill_tab):
    cp = os.path.join(src, 'data', 'gun-bills-curated.json')
    CU = json.load(open(cp)) if os.path.exists(cp) else {}
    gun_bills(src, out, CU.get('lean', {}), set(CU.get('exclude', [])), bill_tab)
    carry_laws(src, out)
    gun_travel(src, out)
