/* GFA LAW Gun Travel Guide. Data: /assets/travel/states.json (re-verified weekly); map shapes: /assets/travel/usmap.json (U.S. Census, us-atlas). */
(function () {
  'use strict';
  var root = document.getElementById('gtMap');
  if (!root) return;
  var $ = function (id) { return document.getElementById(id); };
  var SVGNS = 'http://www.w3.org/2000/svg';
  var LABEL = {
    permit: ['Your license works', 'permit'],
    pc: ['No permit needed', 'pc'],
    veh: ['Vehicle or open carry only', 'veh'],
    tr: ['Unloaded and locked', 'tr']
  };
  var RANK = { permit: 0, pc: 1, veh: 2, tr: 3 };
  /* Long-gun-only mode (handgun switched off): same four colors, different meaning. */
  var LLABEL = { permit: 'No permit needed', pc: 'No permit needed', veh: 'Rifle restrictions', tr: 'Permit or registration' };
  var LPILL = { permit: 'no permit needed', pc: 'no permit needed', veh: 'rifle restrictions', tr: 'permit or registration' };
  function longOnly() { return !gear.h; }
  function lab(k) { return longOnly() ? LLABEL[k] : LABEL[k][0]; }
  function pill(k) { return longOnly() ? LPILL[k] : PILL[k]; }
  var PILL = { permit: 'carry on your license', pc: 'no permit needed', veh: 'vehicle only', tr: 'unload and lock' };
  /* Small Northeast states get a labeled button beside the map. */
  var SMALL = ['VT', 'NH', 'MA', 'RI', 'CT', 'NJ', 'DE', 'MD', 'DC'];
  var NOLABEL = { VT: 1, NH: 1, MA: 1, RI: 1, CT: 1, NJ: 1, DE: 1, MD: 1, DC: 1 };
  var D, S, M, route = [], mode = 'drive', gear = { h: true, r: false, m: false }, night = {}, shapes = {}, boxes = {};
  var store = {
    get: function () { try { return JSON.parse(localStorage.getItem('gfa-travel') || '{}'); } catch (e) { return {}; } },
    set: function (o) { try { localStorage.setItem('gfa-travel', JSON.stringify(o)); } catch (e) {} }
  };
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fdate(iso) {
    if (!iso) return '';
    var p = iso.split('-'), m = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return m[+p[1] - 1] + ' ' + (+p[2]) + ', ' + p[0];
  }
  function el(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
  function you() { return { home: $('gtHome').value, lic: $('gtLic').value, age: +$('gtAge').value }; }

  /* What can this traveler do in state c? */
  function lstatus(c) {
    var d = S[c];
    if (d.lg) return { k: 'tr', why: d.lg };
    var base = d.lgt || 'No permit, license or registration is needed to possess or transport an ordinary rifle or shotgun. Transport it unloaded and cased; many states require that in a vehicle.';
    if (d.aw) return { k: 'veh', why: base + ' Restricted rifles: ' + d.aw };
    return { k: 'pc', why: base };
  }
  function status(c) {
    if (longOnly()) return lstatus(c);
    var d = S[c], u = you(), lic = u.lic !== 'none' ? u.lic : '', why = '';
    if (lic) {
      var ok = false, cond = '';
      if (c === lic) { ok = true; why = 'Your license was issued by ' + d.n + '.'; }
      else if (c === u.home && (c === 'MI' || c === 'WI' || c === 'CO' || c === 'PA')) { ok = false; why = d.n + ' residents need a ' + d.n + ' license to carry there.'; }
      else if (d.h === 'all') { ok = true; why = d.ht; }
      else if (Array.isArray(d.h) && d.h.indexOf(lic) > -1) {
        if (d.hr && lic !== u.home) { ok = false; why = d.n + ' honors a ' + S[lic].n + ' license only if you live in ' + S[lic].n + '.'; }
        else { ok = true; cond = d.hc && d.hc[lic] ? d.hc[lic] : ''; why = d.ht + (cond ? ' Limit for ' + S[lic].n + ': ' + cond + '.' : ''); }
      } else if (d.h === 'none' || Array.isArray(d.h)) { why = d.n + ' does not honor a ' + S[lic].n + ' license.'; }
      if (ok && u.age < 21 && c !== lic) { ok = false; why = 'Most states honor out-of-state licenses only for holders 21 and older.'; }
      if (ok) return { k: 'permit', why: why };
    }
    if (d.pc && u.age >= d.pc.a) return { k: 'pc', why: d.pc.t + (d.pc.w !== 'anyone' ? ' (Who it covers: ' + d.pc.w + '.)' : '') + (why ? ' ' + why : '') };
    if (d.veh === 'loaded') return { k: 'veh', why: (why ? why + ' ' : '') + (d.vt || 'A lawful possessor may keep a handgun in a private vehicle.') };
    if (d.veh === 'home' && lic && lic === u.home) return { k: 'veh', why: d.vt };
    if (c === u.home && !lic) return { k: 'tr', why: 'Your home state requires a license to carry a loaded handgun. ' + (d.vt || '') };
    return { k: 'tr', why: (why ? why + ' ' : '') + (/^Federal safe passage/.test(d.vt || '') ? d.vt : 'Without an honored license, rely on federal safe passage: unloaded, locked, out of reach, and keep moving.' + (d.vt ? ' ' + d.vt : '')) };
  }

  /* Short facts for the icon row: [label, value, level ok|warn|bad|info] */
  function facts(c, s) {
    var d = S[c], out = [];
    if (longOnly()) {
      out.push(['Carry', lab(s.k), s.k === 'tr' ? 'bad' : s.k === 'veh' ? 'warn' : 'ok']);
      out.push(['In the car', s.k === 'tr' ? 'Unload and lock' : 'Unloaded, cased', s.k === 'tr' ? 'bad' : 'ok']);
    } else {
    out.push(['Carry', LABEL[s.k][0], s.k === 'tr' ? 'bad' : s.k === 'veh' ? 'warn' : 'ok']);
    out.push(['In the car', d.veh === 'loaded' ? 'Loaded OK' : d.veh === 'home' ? 'Residents only' : 'Unload and lock', d.veh === 'loaded' ? 'ok' : d.veh === 'home' ? 'warn' : 'bad']);
    }
    var mg = d.mag ? ((d.mag.match(/over (\d+)/i) || [])[1] ? 'Over ' + d.mag.match(/over (\d+)/i)[1] + ' limited' : 'Limits apply') : 'No limit';
    if (/not in effect/i.test(d.mag || '')) mg = 'Pending law';
    out.push(['Magazines', mg, !d.mag || /not in effect/i.test(d.mag) ? 'ok' : gear.m ? 'bad' : 'warn']);
    out.push(['Rifles', d.aw ? 'Restrictions' : 'No AW ban', d.aw ? (gear.r ? 'bad' : 'warn') : 'ok']);
    var it = d.it || '', tell;
    if (/immediately|on contact|any contact|any official contact|right away|at any in-person/i.test(it)) tell = 'Tell right away';
    else if (d.inf || /asks|ask whether|on request|when asked|upon demand|on demand/i.test(it)) tell = 'If asked';
    else tell = 'No duty';
    out.push(['Tell police', tell, tell === 'Tell right away' ? 'warn' : 'ok']);
    return out;
  }
  var ICON = {
    'Carry': '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z"/>',
    'In the car': '<path d="M5 16h14M6 16l1.5-5h9L18 16M7.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM16.5 19a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>',
    'Magazines': '<path d="M9 3h6v4l-1 14h-4L9 7V3zM9 7h6"/>',
    'Rifles': '<path d="M3 14h12l3-3h3M7 14l-1 4M11 14v3"/>',
    'Tell police': '<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2 8 12.7 4 8.8l5.5-.8L12 3z"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[k] || '') + '</svg>'; }

  function bfs(a, b) {
    if (a === b) return [a];
    var prev = {}, q = [a], seen = {}; seen[a] = 1;
    while (q.length) {
      var x = q.shift();
      for (var i = 0; i < S[x].adj.length; i++) {
        var y = S[x].adj[i];
        if (seen[y]) continue;
        seen[y] = 1; prev[y] = x;
        if (y === b) { var p = [b]; while (p[0] !== a) p.unshift(prev[p[0]]); return p; }
        q.push(y);
      }
    }
    return null;
  }

  /* ---------- Map ---------- */
  function toggle(c) {
    var i = route.indexOf(c);
    if (i > -1) route.splice(i, 1); else route.push(c);
    refresh();
  }
  function buildMap() {
    var svg = el('svg', { viewBox: '0 0 985 610', class: 'gt-svg', role: 'group', 'aria-label': 'Map of the United States. Select a state to add it to your route.' });
    var gS = el('g', { class: 'gt-states' }), gL = el('g', { class: 'gt-labels', 'aria-hidden': 'true' });
    Object.keys(M).forEach(function (c) {
      if (!S[c]) return;
      var p = el('path', { d: M[c].d, class: 'st', tabindex: NOLABEL[c] ? '-1' : '0', role: 'button' });
      p.dataset.c = c;
      var t = el('title', {}); p.appendChild(t);
      p.addEventListener('click', function () { toggle(c); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(c); } });
      gS.appendChild(p); shapes[c] = p;
      if (!NOLABEL[c]) {
        var tx = el('text', { x: M[c].c[0], y: M[c].c[1] + 5, class: 'lb' }); tx.textContent = c; gL.appendChild(tx);
      }
    });
    svg.appendChild(gS);
    svg.appendChild(el('g', { class: 'gt-route', id: 'gtRouteLayer', 'aria-hidden': 'true' }));
    svg.appendChild(gL);
    var gB = el('g', { class: 'gt-small' });
    SMALL.forEach(function (c, i) {
      var y = 96 + i * 33, g = el('g', { class: 'sb', tabindex: '0', role: 'button' });
      g.dataset.c = c;
      g.appendChild(el('line', { x1: 937, y1: y + 12, x2: M[c].c[0], y2: M[c].c[1], class: 'ld' }));
      var r = el('rect', { x: 938, y: y, width: 42, height: 25, rx: 6 }); g.appendChild(r);
      var tx = el('text', { x: 959, y: y + 17, class: 'lb' }); tx.textContent = c; g.appendChild(tx);
      g.appendChild(el('title', {}));
      g.addEventListener('click', function () { toggle(c); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(c); } });
      gB.appendChild(g); boxes[c] = g;
    });
    svg.appendChild(gB);
    svg.appendChild(el('g', { class: 'gt-marks', id: 'gtMarkLayer', 'aria-hidden': 'true' }));
    root.innerHTML = ''; root.appendChild(svg);
  }
  function anchor(c) {
    if (boxes[c]) { var i = SMALL.indexOf(c); return [959, 96 + i * 33 + 12]; }
    return M[c].c;
  }
  function drawMap() {
    var u = you();
    Object.keys(shapes).forEach(function (c) {
      var s = status(c), i = route.indexOf(c), cls = 'st s-' + s.k + (i > -1 ? ' in' : '') + (c === u.home ? ' home' : '');
      shapes[c].setAttribute('class', cls);
      var albl = S[c].n + ': ' + lab(s.k) + (i > -1 ? ', stop ' + (i + 1) + ' on your route' : '');
      shapes[c].setAttribute('aria-label', albl); shapes[c].querySelector('title').textContent = albl;
      shapes[c].setAttribute('aria-pressed', i > -1 ? 'true' : 'false');
      if (boxes[c]) {
        boxes[c].setAttribute('class', 'sb s-' + s.k + (i > -1 ? ' in' : ''));
        boxes[c].setAttribute('aria-label', albl); boxes[c].querySelector('title').textContent = albl;
        boxes[c].setAttribute('aria-pressed', i > -1 ? 'true' : 'false');
      }
    });
    var L = $('gtRouteLayer'), K = $('gtMarkLayer'); L.innerHTML = ''; K.innerHTML = '';
    var pts = route.filter(function (c) { return M[c]; }).map(function (c) { return { c: c, p: anchor(c) }; });
    if (pts.length > 1) {
      var d = '';
      for (var k = 0; k < pts.length; k++) {
        var a = pts[k], far = k && (a.c === 'AK' || a.c === 'HI' || pts[k - 1].c === 'AK' || pts[k - 1].c === 'HI');
        d += (k === 0 || far ? 'M' : 'L') + a.p[0] + ' ' + (a.p[1] - (boxes[a.c] ? 0 : 22)) + ' ';
      }
      L.appendChild(el('path', { d: d, class: 'rl-shadow' }));
      L.appendChild(el('path', { d: d, class: 'rl' }));
    }
    pts.forEach(function (o, k) {
      var g = el('g', { class: 'rm' + (night[o.c] ? ' nt' : '') });
      var dy = boxes[o.c] ? 0 : 22, cx = boxes[o.c] ? o.p[0] - 34 : o.p[0];
      g.appendChild(el('circle', { cx: cx, cy: o.p[1] - dy, r: 12 }));
      var t = el('text', { x: cx, y: o.p[1] - dy + 4.5 }); t.textContent = k + 1; g.appendChild(t);
      K.appendChild(g);
    });
    $('gtChips').innerHTML = route.map(function (c, i) {
      return '<li><button type="button" data-c="' + c + '" title="Remove ' + esc(S[c].n) + '">' + (i + 1) + '. ' + c + ' <span aria-hidden="true">&times;</span></button></li>';
    }).join('');
  }

  /* ---------- Results ---------- */
  function rule(h, t) { return t ? '<div class="gt-r"><h4>' + h + '</h4><p>' + t + '</p></div>' : ''; }
  function card(c, i) {
    var d = S[c], s = status(c), u = you(), f = facts(c, s);
    var src = (d.src || []).map(function (x) { return x[1] ? '<a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>' : esc(x[0]); }).join(' &middot; ');
    var lic = d.h === 'all' ? 'Honors licenses from every state.' : d.h === 'none' ? 'Honors no out-of-state license.' :
      'Honors: ' + d.h.map(function (x) { return x + (d.hc && d.hc[x] ? '*' : ''); }).join(', ') + (d.hr ? '. Holder must live in the issuing state.' : '.') + (Object.keys(d.hc || {}).length ? ' *Limits apply.' : '');
    var checked = d.v ? '<span class="gt-ck ok">Checked ' + fdate(d.v) + '</span>' : '<span class="gt-ck">In this week&rsquo;s verification queue</span>';
    var row = '<ul class="gt-icons">' + f.map(function (x) { return '<li class="lv-' + x[2] + '">' + icon(x[0]) + '<span><small>' + x[0] + '</small>' + x[1] + '</span></li>'; }).join('') + '</ul>';
    var nightWarn = night[c] && (s.k === 'tr' || s.k === 'veh') ? '<p class="gt-alert">You plan to stay overnight here. Federal safe passage protects travelers passing through, and an overnight stop can fall outside it. Keep the firearm unloaded and locked, and check this state&rsquo;s rules before you stop, or plan your overnight somewhere else.</p>' : '';
    return '<article class="gt-card s-' + s.k + '" id="gt-c-' + c + '"><header><span class="gt-n">' + (i + 1) + '</span><h3>' + esc(d.n) + (c === u.home ? ' <small>home</small>' : '') + '</h3><span class="gt-badge">' + lab(s.k) + '</span></header>' +
      row +
      '<p class="gt-why">' + esc(s.why) + '</p>' + nightWarn +
      '<label class="gt-night"><input type="checkbox" data-night="' + c + '"' + (night[c] ? ' checked' : '') + '> I&rsquo;m staying overnight in ' + esc(d.n) + '</label>' +
      '<details><summary>Full rules for ' + esc(d.n) + '</summary>' +
      rule('Permitless carry', d.pc ? esc(d.pc.t) : 'Not available. A license is needed to carry a loaded handgun on your person.') +
      rule('Out-of-state licenses', esc(lic) + (d.ht ? ' ' + esc(d.ht) : '')) +
      rule('In a vehicle', esc(d.vt || (d.veh === 'loaded' ? 'A person who may lawfully possess a handgun may keep it in a private vehicle.' : ''))) +
      rule('Magazines', esc(d.mag || 'No statewide capacity limit.')) +
      rule('Rifles and shotguns: permits and transport', esc(d.lg || d.lgt || 'No permit, license or registration is needed to possess or transport an ordinary rifle or shotgun. Transport it unloaded and cased; many states require that in a vehicle.')) +
      rule('Rifles and assault-weapon laws', esc(d.aw || 'No statewide assault-weapon ban. Long guns travel under the same carry and vehicle rules; keep them unloaded when in doubt.')) +
      rule('Telling an officer', esc(d.it || (d.inf ? 'Required.' : 'No general duty to inform; answer truthfully if asked.'))) +
      rule('Stops and off-limits places', esc(d.pl || 'Schools, courthouses, government buildings, airports past security, and posted private property are commonly off limits. Federal rules below also apply.')) +
      rule('Also know', esc(d.x)) +
      '<p class="gt-src">' + checked + (src ? ' Sources: ' + src : '') + ' <a href="/resources/gun-travel-guide/' + d.n.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '">Open the ' + esc(d.n) + ' page</a></p></details></article>';
  }
  function summary() {
    var counts = { permit: 0, pc: 0, veh: 0, tr: 0 }, worst = 'permit', alerts = [];
    route.forEach(function (c) {
      var k = status(c).k; counts[k]++; if (RANK[k] > RANK[worst]) worst = k;
      var d = S[c];
      if (gear.m && d.mag && !/not in effect/i.test(d.mag)) alerts.push('<b>' + esc(d.n) + ':</b> magazine limit. ' + esc(d.mag));
      if (gear.r && d.aw) alerts.push('<b>' + esc(d.n) + ':</b> rifle restrictions. ' + esc(d.aw));
      if (night[c] && (k === 'tr' || k === 'veh')) alerts.push('<b>' + esc(d.n) + ':</b> overnight stop where you cannot carry. Federal safe passage may not cover it.');
    });
    if (longOnly()) {
      var lh = { permit: 'No permit needed for a rifle or shotgun on this route.', pc: 'No permit needed for a rifle or shotgun on this route.', veh: 'No permit needed, but some rifles are restricted on this route.', tr: 'At least one state on this route requires a permit or registration for long guns.' }[worst];
      var ls = { permit: 'Keep it unloaded and cased in the vehicle.', pc: 'Keep it unloaded and cased in the vehicle.', veh: 'Read the orange stops: rifles that fall under an assault-weapon law may be illegal to bring in at all.', tr: 'Without that state&rsquo;s permit, rely on federal safe passage: unloaded, locked, out of reach, and keep moving.' }[worst];
    }
    var head = longOnly() ? lh : { permit: 'You can carry on this whole route.', pc: 'You can carry on this whole route, partly without a permit.', veh: 'Mostly yes, but in at least one state the gun stays in the vehicle.', tr: 'At least one state on this route does not let you carry.' }[worst];
    var sub = mode !== 'drive' && worst === 'tr' ? 'Follow the steps above. Where you cannot carry, the firearm stays unloaded and locked in its case.' : longOnly() ? ls : { permit: 'Follow each state&rsquo;s rules on where you can carry.', pc: 'Check each state&rsquo;s age limit and off-limits places.', veh: 'Read the orange stops before you leave the car.', tr: 'Unload and lock the firearm, out of reach, before you cross into the red states.' }[worst];
    var pills = Object.keys(counts).filter(function (k) { return counts[k]; }).map(function (k) { return '<span class="gt-pill k-' + k + '"><i></i>' + counts[k] + ' ' + pill(k) + '</span>'; }).join('');
    var gl = [gear.h ? 'handgun' : '', gear.r ? 'rifle or shotgun' : '', gear.m ? 'magazines over 10 rounds' : ''].filter(Boolean);
    var gearTxt = '<p class="gt-gearnote">Checked for: ' + gl.join(', ') + '.' + (longOnly() ? ' Handgun carry rules are not shown.' : '') + '</p>';
    return '<div class="gt-sum s-' + worst + '"><div class="gt-sum-main"><p class="eyebrow">' + route.length + ' state' + (route.length > 1 ? 's' : '') + ' on your route</p><h2>' + head + '</h2><p>' + sub + '</p><div class="gt-pills">' + pills + '</div>' + gearTxt +
      (alerts.length ? '<ul class="gt-alerts">' + alerts.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul>' : '') +
      '</div><div class="gt-sum-act"><button type="button" class="btn sm" id="gtShare">Share this trip</button><button type="button" class="btn sm ghost" id="gtPrint">Print trip sheet</button><p class="sm" id="gtShareMsg" role="status"></p></div></div>';
  }
  /* Step-by-step plan for flying, Amtrak, bus and transit trips. */
  function step(t, b) { return '<li><b>' + t + '</b><span>' + b + '</span></li>'; }
  function destLine(c, s) {
    var d = S[c];
    if (longOnly()) return esc(s.why);
    if (d.arr) return esc(d.arr);
    var k = s.k;
    if (k === 'permit' || k === 'pc') return 'Once you leave the airport you may carry in ' + esc(d.n) + ': ' + esc(s.why);
    if (k === 'veh') return 'You may not carry on your person in ' + esc(d.n) + ', but ' + esc(s.why);
    return esc(d.n) + ' does not let you carry or keep the gun loaded. ' + esc(s.why);
  }
  function originLine(c, s) {
    var d = S[c], ok = s.k === 'permit' || s.k === 'pc';
    return (ok ? 'You may have it with you on the way to the airport or station in ' + esc(d.n) + '. ' : 'On the way there, follow ' + esc(d.n) + ' law: ' + esc(s.why) + ' ') + 'Before you walk into the terminal, unload it and lock it in its case: everything past airport security is off limits in every state.';
  }
  function plan() {
    if (mode === 'drive' || route.length < 1) return '';
    var a = route[0], b = route[route.length - 1], A = S[a], B = S[b], sa = status(a), sb = status(b), mids = route.slice(1, -1);
    var what = longOnly() ? 'rifle or shotgun' : (gear.r ? 'firearms' : 'handgun');
    var hard = sb.k === 'tr';
    var warn = hard ? '<p class="gt-alert"><b>Read this before you book.</b> ' + (B.arr && !longOnly() ? esc(B.n) + ' has its own rules for anyone who arrives with a firearm (see the landing step below). Follow them exactly, or do not bring the firearm.' : esc(B.n) + ' does not let you carry with your current license, and federal safe passage (18 U.S.C. 926A) protects only a trip that ends where you may lawfully have the gun. Arriving in ' + esc(B.n) + ' with a firearm you may not lawfully possess there can be a crime.') + ' If you are not sure you can lawfully have it there, leave it home or ship it to a licensed dealer.</p>' : '';
    var steps = '';
    if (mode === 'fly') {
      steps += step('Before you book', 'Pick a nonstop if you can. If you must connect, avoid airports in states that do not honor your license (New York and New Jersey airports have arrested travelers). If your bag is rerouted or you must reclaim it to change airlines or stay overnight, that state&rsquo;s law applies to you.' + (mids.length ? ' Your layovers: ' + mids.map(function (c) { return esc(S[c].n) + ' (' + lab(status(c).k).toLowerCase() + ')'; }).join(', ') + '.' : ''));
      steps += step('Getting to the ' + esc(A.n) + ' airport', originLine(a, sa));
      steps += step('Pack it', 'Unload the ' + what + '. Lock it in a hard-sided case that cannot be pulled open; only you keep the key or combination. Ammunition goes in a box made for ammunition (fiber, wood, plastic or metal) in checked baggage only; magazines, loaded or empty, must be boxed or inside the locked case. Check your airline&rsquo;s ammunition weight limit. Nothing gun-related in your carry-on.');
      steps += step('At the airline counter', 'Tell the agent you are checking a firearm before they tag the bag. Sign the declaration tag, which goes inside the case. Stay nearby in case TSA asks you to open it. Declare it every time you fly, including the trip home.');
      steps += step('When you land in ' + esc(B.n), 'Firearm cases often come to the baggage service office instead of the carousel. Claim it promptly and keep it locked until you are where you may lawfully open it. ' + destLine(b, sb));
      steps += step('While you are in ' + esc(B.n), 'Rental cars, hotels and stops follow ' + esc(B.n) + ' law. ' + (B.vt ? esc(B.vt) : '') + (B.pl ? ' Off limits: ' + esc(B.pl) : ''));
      steps += step('Flying home', 'Same steps in reverse: unloaded, locked hard-sided case, declared at the counter. Getting to the ' + esc(B.n) + ' airport follows ' + esc(B.n) + ' law.');
    } else if (mode === 'train') {
      steps += step('Reserve ahead', 'Call Amtrak at 1-800-USA-RAIL at least 6 hours before departure to reserve checked space for the firearm. Both stations must offer checked baggage and have a ticket office, you must ride the same train as the firearm, and firearms never ride Amtrak connecting buses.');
      steps += step('Getting to the station in ' + esc(A.n), originLine(a, sa).replace(' Before you walk into the terminal, unload it and lock it in its case: everything past airport security is off limits in every state.', ' Pack it unloaded and locked before you reach the station.'));
      steps += step('Pack it', 'Unloaded, in a locked hard-sided case no larger than 62 x 17 x 7 inches and 50 pounds; a small handgun case goes inside a checked suitcase. Ammunition in a proper ammunition box, up to 11 pounds total. Nothing in carry-on.');
      steps += step('At check-in', 'Arrive at least 30 minutes early, declare the firearm and sign Amtrak&rsquo;s declaration form.');
      steps += step('When you get off in ' + esc(B.n), destLine(b, sb));
    } else if (mode === 'bus') {
      steps += step('Firearms are not allowed', 'Greyhound and FlixBus do not carry firearms, ammunition or gun parts in carry-on or checked bags. Ship the firearm through a licensed dealer, or drive, fly or take Amtrak instead.');
    } else {
      steps += step('Check the transit agency', 'Local transit rules vary. Several states ban carry on public transit. Read the state cards below for ' + esc(B.n) + ' and the agency&rsquo;s own rules before you board.');
    }
    var title = { fly: 'How to fly with it', train: 'How to take it on Amtrak', bus: 'Bus travel', transit: 'Local transit' }[mode];
    return '<section class="gt-plan"><p class="eyebrow">' + esc(A.n) + (route.length > 1 ? ' to ' + esc(B.n) : '') + '</p><h2>' + title + '</h2>' + warn + '<ol class="gt-steps">' + steps + '</ol></section>';
  }
  function drawOut() {
    var o = $('gtOut');
    if (!route.length) {
      o.innerHTML = '<div class="gt-empty"><p class="eyebrow">How it works</p><ol><li>Tell us where you live, what license you hold and what you are carrying.</li><li>Choose where you start and where you are going, or tap states on the map in order.</li><li>Read each stop. Mark overnight stays, then share or print your trip sheet.</li></ol></div>';
      return;
    }
    o.innerHTML = plan() + summary() + '<div class="gt-cards">' + route.map(card).join('') + '</div>';
  }

  /* ---------- Modes and federal rules ---------- */
  var MODES = {
    drive: ['Driving', [
      ['Federal safe passage', 'Under 18 U.S.C. 926A, if you may lawfully have the firearm where your trip starts and where it ends, you may drive through other states with it <b>unloaded</b>, and with the firearm and ammunition <b>not readily accessible</b> from the passenger area. No trunk? Use a <b>locked container other than the glove box or console</b>. Courts read this narrowly: stopping overnight or for errands can lose the protection in strict states.'],
      ['Rest stops, gas, food and hotels', 'At each stop, the law of the state you are in applies. In a state that does not honor your license, leave the firearm unloaded and locked in the vehicle. Hotels may ban guns as private property; signs can carry legal force in some states (Texas 30.06 and 30.07, for example).'],
      ['Long guns', 'Rifles and shotguns follow the same rules. Many states require long guns in a vehicle to be unloaded. Short-barreled rifles and shotguns, machine guns and destructive devices need ATF approval (Form 5320.20) before crossing state lines (18 U.S.C. 922(a)(4)).']]],
    fly: ['Flying', [
      ['TSA rules', 'Firearms go in <b>checked baggage only</b>, <b>unloaded</b>, in a <b>locked hard-sided container</b>, and you must <b>declare</b> them at the airline counter each time. Only you keep the key or combination. A firearm with accessible ammunition counts as loaded for TSA penalties.'],
      ['Ammunition and magazines', 'Ammunition must be in a box made for ammunition (fiber, wood, plastic or metal) and is checked only. Magazines, loaded or empty, must be boxed or in the locked case. Each airline sets its own ammunition weight limits.'],
      ['Where you land matters', 'The law at your destination and any layover airport applies when you claim your bag. New York and New Jersey airports have arrested travelers who were legal at home. Pick the state you fly into as your starting point above, and plan the drive from there.']],
      ['TSA: Transporting Firearms and Ammunition', 'https://www.tsa.gov/travel/transporting-firearms-and-ammunition']],
    train: ['Amtrak', [
      ['Reserve ahead', 'Call 1-800-USA-RAIL at least 6 hours before departure. Firearms can travel only between stations that have checked-baggage service and a ticket office, and never on Amtrak connecting buses.'],
      ['Packing', 'Unloaded, in a locked hard-sided case no larger than 62 x 17 x 7 inches and 50 pounds; only you hold the key. Ammunition in its original box or a proper ammo box, up to 11 pounds total. Check in at least 30 minutes early and sign the declaration form. Nothing in carry-on.']],
      ['Amtrak: Firearms in Checked Baggage', 'https://www.amtrak.com/firearms-in-checked-baggage']],
    bus: ['Greyhound and FlixBus', [
      ['Not allowed', 'Greyhound and FlixBus do not allow firearms, ammunition, gun parts, gunpowder, or replicas, in carry-on <b>or</b> checked bags. Pepper spray and stun guns are also banned. Ship the firearm through a licensed dealer or pick another way to travel.']],
      ['Greyhound: Permitted and Prohibited Items', 'https://cdn-cf.cms.flixbus.com/drupal-assets/2023-01/Permitted%20and%20Prohibited%20Items%20List%20(JAN%202023)%20-%20Co-branded_GLI%20%20FBI.pdf']],
    transit: ['Local transit', [
      ['City by city', 'Subways, buses and light rail are run by local agencies. Some states ban carry on public transit (New York, New Jersey, Maryland, Illinois and California among them), while others let license holders or permitless carriers ride armed. Check the state cards above and the transit agency\'s rules before you board.'],
      ['Stations and airports', 'An airport train that runs past the security checkpoint is a secured area where firearms are banned everywhere (49 C.F.R. 1540.111).']]]
  };
  function drawMode() {
    var m = MODES[mode];
    $('gtMode').innerHTML = '<h2>' + m[0] + '</h2><div class="gt-mgrid">' + m[1].map(function (x) { return '<article class="lcard"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></article>'; }).join('') + '</div>' +
      (m[2] ? '<p class="sm">Source: <a href="' + m[2][1] + '" target="_blank" rel="noopener">' + m[2][0] + '</a></p>' : '');
  }
  var FED = [
    ['Who can travel armed', 'Federal law bars certain people from having guns anywhere, such as people convicted of felonies or domestic violence misdemeanors (18 U.S.C. 922(g)). A carry license does not change that.'],
    ['School zones', 'Within 1,000 feet of a K-12 school, federal law exempts only licenses issued by <b>that</b> state. Out-of-state license holders and permitless carriers should keep the firearm unloaded and in a locked container or locked rack while passing a school (18 U.S.C. 922(q)(2)(B)).'],
    ['National parks', 'You may carry in a national park if it is legal under the law of the state the park is in (54 U.S.C. 104906). Federal buildings in parks, like visitor centers, are still off limits.'],
    ['Federal buildings and post offices', 'Federal facilities ban firearms (18 U.S.C. 930), and Postal Service rules still bar firearms on postal property, including parking lots (39 C.F.R. 232.1). A federal court in Texas has permanently blocked enforcement of the post office ban against members of the Firearms Policy Coalition and the Second Amendment Foundation (FPC v. Bondi, N.D. Tex. 2025), and the government dropped its appeal. Everyone else should assume the ban still applies.'],
    ['Army Corps of Engineers land', 'Many lakes and campgrounds are Corps land, where loaded firearms are generally banned unless you have written permission or are hunting (36 C.F.R. 327.13).'],
    ['Crossing a border', 'Canada and Mexico strictly limit firearms. Bringing a gun or even ammunition into Mexico can mean prison. Do not drive across with one.']
  ];

  /* ---------- State, sharing, printing ---------- */
  function state() {
    return { h: $('gtHome').value, f: $('gtFrom').value, t: $('gtTo').value, l: $('gtLic').value, a: $('gtAge').value, r: route, m: mode, g: gear, n: Object.keys(night) };
  }
  function save() { store.set(state()); }
  function shareURL() {
    var s = state(), q = [];
    q.push('home=' + s.h, 'from=' + s.f, 'lic=' + s.l, 'age=' + s.a);
    if (s.t) q.push('to=' + s.t);
    if (route.length) q.push('r=' + route.join('-'));
    var g = (gear.h ? '' : 'x') + (gear.r ? 'r' : '') + (gear.m ? 'm' : ''); if (g) q.push('g=' + g);
    if (s.n.length) q.push('n=' + s.n.join('-'));
    if (mode !== 'drive') q.push('m=' + mode);
    return (window.GT_SHARE_BASE || location.origin + location.pathname) + '?' + q.join('&');
  }
  function share() {
    var url = shareURL(), msg = $('gtShareMsg');
    var done = function () { msg.textContent = 'Link copied. Anyone who opens it sees this same trip.'; };
    var fallback = function () { msg.innerHTML = 'Copy this link: <input class="gt-link" readonly value="' + esc(url) + '">'; var i = msg.querySelector('input'); i.focus(); i.select(); };
    if (navigator.share && window.matchMedia('(pointer:coarse)').matches) {
      navigator.share({ title: 'My gun travel route', text: 'Carry laws on my route, from the GFA LAW Gun Travel Guide', url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback); else fallback();
  }
  function firstSentence(t, max) {
    t = String(t || '').replace(/\s+/g, ' ').trim();
    var re = /[.!?](?=\s+[A-Z(]|$)/g, m, cut = -1;
    while ((m = re.exec(t))) { var w = t.slice(0, m.index).split(' ').pop(); if (!/^\(?([A-Z][a-z]?|[A-Z]\.[A-Z]|U\.S|No|Sec|Stat|Ann|Va|Pa|Md|Fla|Ga|Tex|Ky)$/.test(w)) { cut = m.index + 1; break; } }
    if (cut > 0) t = t.slice(0, cut);
    return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
  }
  function printSheet() {
    var old = $('gtPrintRoot'); if (old) old.remove();
    var u = you(), counts = { permit: 0, pc: 0, veh: 0, tr: 0 }, worst = 'permit', alerts = [];
    route.forEach(function (c) {
      var k = status(c).k, d = S[c]; counts[k]++; if (RANK[k] > RANK[worst]) worst = k;
      if (gear.m && d.mag && !/not in effect/i.test(d.mag)) alerts.push(d.n + ': ' + firstSentence(d.mag, 110));
      if (gear.r && d.aw) alerts.push(d.n + ': ' + firstSentence(d.aw, 110));
      if (night[c] && (k === 'tr' || k === 'veh')) alerts.push(d.n + ': overnight stop where you cannot carry; federal safe passage may not cover it.');
    });
    var head = longOnly() ? { permit: 'No permit needed for a rifle or shotgun on this route.', pc: 'No permit needed for a rifle or shotgun on this route.', veh: 'No permit needed, but some rifles are restricted on this route.', tr: 'At least one state on this route requires a permit or registration for long guns.' }[worst] : { permit: 'You can carry on this whole route.', pc: 'You can carry on this whole route, partly without a permit.', veh: 'Mostly yes, but in at least one state the gun stays in the vehicle.', tr: 'At least one state on this route does not let you carry.' }[worst];
    var modeName = { drive: 'Driving', fly: 'Flying', train: 'Amtrak', bus: 'Bus', transit: 'Local transit' }[mode];
    var carry = [gear.h ? 'Handgun' : '', gear.r ? 'rifle or shotgun' : '', gear.m ? 'magazines over 10 rounds' : ''].filter(Boolean).join(', ');
    var trip = S[route[0]].n + ' to ' + S[route[route.length - 1]].n;
    var mk = function (lv, txt) { return '<td class="tv lv-' + lv + '">' + esc(txt) + '</td>'; };
    var rows = route.map(function (c, i) {
      var d = S[c], st = status(c), f = facts(c, st);
      return '<tr><td class="tn">' + (i + 1) + '</td><td class="ts"><b>' + esc(d.n) + '</b>' + (c === u.home ? ' <small>home</small>' : '') + (night[c] ? ' <small class="pnt">overnight</small>' : '') + '</td>' +
        '<td><span class="pst k-' + st.k + '">' + lab(st.k) + '</span></td>' + mk(f[1][2], f[1][1]) + mk(f[2][2], f[2][1]) + mk(f[3][2], f[3][1]) + mk(f[4][2], f[4][1]) +
        '<td class="tk">' + esc(firstSentence(st.why, 150)) + '</td><td class="td8">' + (d.v ? d.v.slice(5).replace('-', '/') : '') + '</td></tr>';
    }).join('');
    var pills = Object.keys(counts).filter(function (k) { return counts[k]; }).map(function (k) { return '<span class="pp k-' + k + '"><i></i>' + counts[k] + ' ' + pill(k) + '</span>'; }).join('');
    var map = root.querySelector('svg').cloneNode(true); map.removeAttribute('id');
    map.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
    var html = '<div class="ps-sheet">' +
      '<header class="ps-head"><div><b>GFA LAW</b> <span>Gun Travel Trip Sheet</span></div><div>Printed ' + fdate(new Date().toISOString().slice(0, 10)) + '</div></header>' +
      '<p class="ps-trip"><b>' + esc(trip) + '</b> &middot; ' + modeName + ' &middot; Home: ' + esc(S[u.home].n) + ' &middot; License: ' + (u.lic === 'none' ? 'none' : esc(S[u.lic].n)) + ' &middot; Age: ' + (u.age >= 21 ? '21+' : '18 to 20') + ' &middot; Carrying: ' + carry + '</p>' +
      '<div class="ps-top"><div class="ps-map"></div><div class="ps-verdict s-' + worst + '"><h2>' + head + '</h2><div class="pps">' + pills + '</div>' +
      (alerts.length ? '<ul>' + alerts.slice(0, 5).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + (alerts.length > 5 ? '<li>' + (alerts.length - 5) + ' more: see the state pages.</li>' : '') + '</ul>' : '<p class="ok">No magazine, rifle or overnight conflicts for what you told us you are carrying.</p>') +
      (longOnly() ? '<div class="ps-key"><span><i class="k-pc"></i>No permit needed</span><span><i class="k-veh"></i>Rifle restrictions</span><span><i class="k-tr"></i>Permit or registration</span></div></div></div>' : '<div class="ps-key"><span><i class="k-permit"></i>Your license works</span><span><i class="k-pc"></i>No permit needed</span><span><i class="k-veh"></i>Vehicle only</span><span><i class="k-tr"></i>Unload and lock</span></div></div></div>') +
      (mode !== 'drive' ? '<div class="ps-plan">' + plan() + '</div>' : '') +
      '<table class="ps-tbl"><thead><tr><th>#</th><th>State</th><th>Carry</th><th>In the car</th><th>Magazines</th><th>Rifles</th><th>Tell police</th><th>What to know</th><th>Checked</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="ps-fed"><b>Federal rules on every route.</b> Safe passage (18 U.S.C. 926A) protects travel through a state only if you may lawfully have the gun where the trip starts and ends: unloaded, with gun and ammunition out of reach (locked case, not the glove box or console), and keep moving. Within 1,000 feet of a K-12 school, only a license from that state counts. No guns in federal buildings or past airport security.</div>' +
      '<footer class="ps-foot">General information, not legal advice. Laws change and cities add their own rules; confirm with each state&rsquo;s official sources before you go. Full rules and sources for every state: gfalaw.us/resources/gun-travel-guide. GFA LAW, PLLC &middot; Temple, Texas &middot; 254-405-1726 &middot; gfalaw.us</footer></div>';
    var r = document.createElement('div'); r.id = 'gtPrintRoot'; r.className = 'gt'; r.innerHTML = html;
    r.querySelector('.ps-map').appendChild(map);
    document.body.appendChild(r); document.documentElement.classList.add('gt-print');
    /* Fit to one Letter page: usable area about 7.7 x 10.2 inches at 96 px per inch. */
    var sheet = r.querySelector('.ps-sheet'); sheet.style.zoom = 1;
    var h = sheet.scrollHeight, maxH = 975;
    if (h > maxH) sheet.style.zoom = Math.max(0.55, maxH / h).toFixed(3);
    window.print();
  }
  window.addEventListener('afterprint', function () {
    document.documentElement.classList.remove('gt-print'); var r = $('gtPrintRoot'); if (r) r.remove();
  });
  function drawGear() {
    var lg = document.querySelectorAll('.gt-legend li');
    var LT = longOnly() ? ['No permit needed', 'No permit needed', 'Rifle restrictions apply', 'Permit or registration required'] : ['Your license works', 'No permit needed', 'Vehicle or open carry only', 'Unloaded and locked'];
    lg.forEach(function (li, i) { var ic = li.querySelector('i'); li.textContent = LT[i]; if (ic) li.insertBefore(ic, li.firstChild); li.hidden = longOnly() && i === 0; });
    document.querySelectorAll('.gt-gear [data-g]').forEach(function (b) { var on = !!gear[b.dataset.g]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  }
  function refresh() { drawMap(); drawOut(); drawGear(); save(); }
  function planRoute() {
    var a = $('gtFrom').value, b = $('gtTo').value;
    if (!b) return;
    if (mode !== 'drive') {
      route = a === b ? [a] : [a, b];
      $('gtHint').textContent = mode === 'fly' ? 'Your trip is where you fly from and where you land. Connecting through another state? Tap it on the map to add the layover.' : 'Your trip is where you board and where you get off. Tap any state where you will get off along the way.';
      night = {}; refresh(); return;
    }
    var r = bfs(a, b);
    if (!r) { route = a === b ? [a] : [a, b]; $('gtHint').textContent = 'Alaska and Hawaii are reached by air or sea: see the Fly tab. We added your start and destination.'; }
    else { route = r; $('gtHint').textContent = 'We drew the shortest route by state lines. Tap states to add or remove any your trip actually crosses.'; }
    night = {};
    refresh();
  }

  function init(data, map) {
    D = data; S = D.states; M = map;
    var codes = Object.keys(S).sort(function (a, b) { return S[a].n < S[b].n ? -1 : 1; });
    var opts = codes.map(function (c) { return '<option value="' + c + '">' + esc(S[c].n) + '</option>'; }).join('');
    $('gtHome').innerHTML = opts; $('gtFrom').innerHTML = opts; $('gtLic').innerHTML += opts; $('gtTo').innerHTML += opts;
    $('gtUpd').textContent = fdate(D.updated);
    buildMap();
    var p = store.get(), qs = {};
    try { new URLSearchParams(location.search).forEach(function (v, k) { qs[k] = v; }); } catch (e) {}
    var fromURL = !!(qs.r || qs.to || qs.home);
    if (fromURL) {
      p = { h: qs.home, f: qs.from, t: qs.to, l: qs.lic, a: qs.age, m: qs.m,
        r: qs.r ? qs.r.split('-') : null, g: { h: !/x/.test(qs.g || ''), r: /r/.test(qs.g || ''), m: /m/.test(qs.g || '') }, n: qs.n ? qs.n.split('-') : [] };
      ['h', 'f', 't', 'l'].forEach(function (k) { if (p[k]) p[k] = p[k].toUpperCase(); });
      if (p.l === 'NONE') p.l = 'none';
    }
    $('gtHome').value = p.h && S[p.h] ? p.h : 'TX';
    $('gtFrom').value = p.f && S[p.f] ? p.f : $('gtHome').value;
    $('gtLic').value = p.l && (p.l === 'none' || S[p.l]) ? p.l : 'TX';
    if (p.a === '18' || p.a === '21') $('gtAge').value = p.a;
    if (p.t && S[p.t]) $('gtTo').value = p.t;
    if (Array.isArray(p.r)) route = p.r.filter(function (c) { return S[c]; });
    if (p.m && MODES[p.m]) mode = p.m;
    if (p.g) gear = { h: p.g.h !== false, r: !!p.g.r, m: !!p.g.m };
    if (!gear.h && !gear.r) gear.r = true;
    (p.n || []).forEach(function (c) { if (S[c]) night[c] = 1; });
    if (fromURL && !route.length && p.t) { var keep = night; planRoute(); night = keep; }

    document.querySelectorAll('.gt-mode').forEach(function (b) {
      var on = b.dataset.m === mode; b.classList.toggle('on', on); b.setAttribute('aria-selected', on);
      b.addEventListener('click', function () {
        mode = b.dataset.m;
        document.querySelectorAll('.gt-mode').forEach(function (x) { var o = x === b; x.classList.toggle('on', o); x.setAttribute('aria-selected', o); });
        drawMode(); if ($('gtTo').value) planRoute(); else refresh();
      });
    });
    var lastHome = $('gtHome').value;
    $('gtHome').addEventListener('change', function () {
      if ($('gtFrom').value === lastHome) $('gtFrom').value = this.value;
      lastHome = this.value; refresh();
    });
    ['gtLic', 'gtAge'].forEach(function (id) { $(id).addEventListener('change', refresh); });
    ['gtFrom', 'gtTo'].forEach(function (id) {
      $(id).addEventListener('change', function () {
        planRoute();
        if (id === 'gtTo' && window.innerWidth < 900 && route.length) $('gtOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    document.querySelectorAll('.gt-gear [data-g]').forEach(function (b) {
      b.addEventListener('click', function () { var g = b.dataset.g; gear[g] = !gear[g]; if (!gear.h && !gear.r) { if (g === 'h') gear.r = true; else gear.h = true; } refresh(); });
    });
    $('gtChips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var c = b.dataset.c; route.splice(route.indexOf(c), 1); delete night[c]; refresh();
    });
    $('gtClear').addEventListener('click', function () { $('gtTo').value = ''; night = {}; route = []; refresh(); });
    $('gtOut').addEventListener('change', function (e) {
      var c = e.target.dataset && e.target.dataset.night; if (!c) return;
      if (e.target.checked) night[c] = 1; else delete night[c];
      var y = window.scrollY; refresh(); window.scrollTo(0, y);
    });
    $('gtOut').addEventListener('click', function (e) {
      if (e.target.id === 'gtShare') share();
      if (e.target.id === 'gtPrint') printSheet();
    });
    $('gtFed').innerHTML = '<div class="gt-mgrid">' + FED.map(function (x) { return '<article class="lcard"><h3>' + x[0] + '</h3><p>' + x[1] + '</p></article>'; }).join('') + '</div>';
    drawMode(); refresh();
  }

  /* State index search (works without the map data). */
  var q = $('gtStateQ');
  if (q) q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase(), n = 0;
    document.querySelectorAll('#gtStateList .gt-scard').forEach(function (a) {
      var hit = !v || a.dataset.n.indexOf(v) > -1 || a.dataset.c === v; a.hidden = !hit; if (hit) n++;
    });
    $('gtStateCount').textContent = v ? n + ' match' + (n === 1 ? '' : 'es') : '';
  });

  var ver = Date.now().toString().slice(0, 6);
  Promise.all([
    fetch('/assets/travel/states.json?v=' + ver).then(function (r) { return r.json(); }),
    fetch('/assets/travel/usmap.json?v=1').then(function (r) { return r.json(); })
  ]).then(function (x) { init(x[0], x[1]); }).catch(function () {
    $('gtOut').innerHTML = '<p>Sorry, the travel data did not load. Please refresh the page.</p>';
  });
})();
