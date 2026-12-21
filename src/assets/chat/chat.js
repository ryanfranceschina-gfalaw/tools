/* Ask GFA: website assistant widget. Talks to the ask-gfa Cloudflare Worker (CHAT_URL).
   Visitors' messages are kept only in this browser tab while it is open.

   The "Do I have a case?" check is a fixed set of buttons that runs entirely in the browser:
   no AI, nothing typed, nothing sent anywhere. It never says whether someone has a case. It
   sorts matters into: not a matter the firm handles, usually not a lawsuit on its own (with the
   guide that explains why), or the right next step (criminal intake or Written Legal Review),
   with deadline warnings. Wording follows /resources/do-i-have-a-case and the
   /resources/what-happens-if guides (verified December 2026). Fees match /criminal and /civil. */
(function () {
  var CHAT_URL = (window.GFA_CHAT && window.GFA_CHAT.url) || '';
  var es = document.documentElement.lang === 'es';
  var T = es ? {
    open: 'Preguntas', title: 'Pregúntele a GFA', sub: 'Asistente de IA del sitio web',
    note: 'Soy un asistente de IA, no un abogado. Puedo ayudarle a encontrar información en este sitio, pero no doy asesoría legal. No comparta detalles confidenciales de su caso aquí; este chat no crea una relación abogado-cliente.',
    ph: 'Escriba su pregunta', send: 'Enviar', close: 'Cerrar', think: 'Pensando...',
    check: '¿Tengo un caso?',
    chips: ['¿Cuánto cuesta una consulta?', '¿Qué casos aceptan?', '¿Cómo empiezo?']
  } : {
    open: 'Ask GFA', title: 'Ask GFA', sub: 'Website assistant (AI)',
    note: 'I am an AI assistant, not a lawyer. I can help you find information on this website, but I cannot give legal advice. Please do not share confidential details of your case here; this chat does not create an attorney-client relationship.',
    ph: 'Type your question', send: 'Send', close: 'Close', think: 'Thinking...',
    check: 'Do I have a case?',
    chips: ['How much does a criminal case cost?', 'What happens if I missed my court date?', 'Can I carry my handgun in Oklahoma?', 'How do I get body camera video?']
  };
  var msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem('gfaChat') || '[]'); } catch (e) {}

  var css = '#gfa-chat-btn{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:8px;padding:12px 18px;border-radius:99px;border:1px solid #c9a54b;background:#14301b;color:#f3e7c2;font:700 15px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer}'
    + '#gfa-chat-btn svg{width:18px;height:18px}#gfa-chat-btn:hover{background:#1c3b22}'
    + '@media(max-width:1000px){#gfa-chat-btn{bottom:calc(74px + env(safe-area-inset-bottom,0px));padding:11px 15px}}'
    + '#gfa-chat{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:950;width:min(400px,calc(100vw - 24px));height:min(620px,calc(100vh - 40px));display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#fbf8f0;color:#1d2a1b;box-shadow:0 24px 60px rgba(0,0,0,.45);font:15px/1.45 Inter,system-ui,sans-serif}'
    + '#gfa-chat[hidden]{display:none}'
    + '@media(max-width:520px){#gfa-chat{right:0;left:0;bottom:0;width:100%;height:100%;border-radius:0}}'
    + '#gfa-chat .gh{display:flex;align-items:center;gap:10px;padding:11px 14px;background:linear-gradient(90deg,#0f2416,#1c3b22);border-bottom:3px solid #c9a54b;color:#fff}'
    + '#gfa-chat .gh img{width:34px;height:34px;border-radius:50%}#gfa-chat .gh b{display:block;font:700 17px/1.1 Georgia,serif}#gfa-chat .gh span{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#d8b45a;margin-top:3px}'
    + '#gfa-chat .gx{margin-left:auto;background:none;border:0;color:#f3e7c2;font-size:26px;line-height:1;cursor:pointer;padding:2px 6px}'
    + '#gfa-chat .gl{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}'
    + '#gfa-chat .gn{font-size:12.5px;color:#5d6657;background:#f1ead6;border:1px solid #e3d9bf;border-radius:10px;padding:9px 11px}'
    + '#gfa-chat .gm{max-width:88%;padding:9px 12px;border-radius:14px;white-space:pre-wrap;word-wrap:break-word}'
    + '#gfa-chat .gu{align-self:flex-end;background:#14301b;color:#f3e7c2;border-bottom-right-radius:4px}'
    + '#gfa-chat .ga{align-self:flex-start;background:#fff;border:1px solid #e3d9bf;border-bottom-left-radius:4px}'
    + '#gfa-chat .ga a{color:#8a6d1f;font-weight:600}'
    + '#gfa-chat .gc{display:flex;flex-wrap:wrap;gap:6px}#gfa-chat .gc button{font:600 13px Inter,system-ui,sans-serif;border:1px solid #c9a54b;background:#fff;color:#14301b;border-radius:99px;padding:6px 10px;cursor:pointer;text-align:left}'
    + '#gfa-chat .gc button.gk,#gfa-chat button.gk{background:#14301b;color:#f3e7c2;border:1px solid #14301b;font:700 13px Inter,system-ui,sans-serif;border-radius:99px;padding:7px 12px;cursor:pointer}'
    + '#gfa-chat .gq{align-self:stretch;background:#fff;border:1px solid #e3d9bf;border-left:4px solid #c9a54b;border-radius:12px;padding:11px 12px}'
    + '#gfa-chat .gq p{margin:0 0 9px;font-weight:700}#gfa-chat .gq .gs{margin:0 0 9px;font-weight:400;font-size:13.5px;color:#3c4637}'
    + '#gfa-chat .go{display:block;width:100%;text-align:left;margin:6px 0 0;font:600 13.5px/1.35 Inter,system-ui,sans-serif;border:1px solid #d6caa8;background:#fbf8f0;color:#14301b;border-radius:10px;padding:9px 11px;cursor:pointer}'
    + '#gfa-chat .go:hover,#gfa-chat .go:focus-visible{border-color:#c9a54b;background:#f3ead0}'
    + '#gfa-chat .gr{align-self:stretch;background:#fff;border:1px solid #e3d9bf;border-top:4px solid #14301b;border-radius:12px;padding:12px}'
    + '#gfa-chat .gr h3{margin:0 0 6px;font:700 16px/1.25 Georgia,serif;color:#14301b}#gfa-chat .gr p{margin:0 0 8px;font-size:14px}'
    + '#gfa-chat .gr .gw{background:#fbeee0;border:1px solid #e9c9a0;border-radius:8px;padding:7px 9px;font-size:13.5px}'
    + '#gfa-chat .gr .gb{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}'
    + '#gfa-chat .gr .gb a{display:inline-block;text-decoration:none;font:700 13px Inter,system-ui,sans-serif;border-radius:99px;padding:8px 12px;border:1px solid #c9a54b;color:#14301b;background:#fff}'
    + '#gfa-chat .gr .gb a.p{background:#c9a54b;border-color:#c9a54b}'
    + '#gfa-chat .gr .gf{font-size:12px;color:#5d6657;margin:8px 0 0}#gfa-chat .gr .gf a{color:#8a6d1f;font-weight:600}'
    + '#gfa-chat .gz{display:flex;gap:6px;margin-top:8px}#gfa-chat .gz button{font:600 12.5px Inter,system-ui,sans-serif;border:0;background:none;color:#8a6d1f;text-decoration:underline;cursor:pointer;padding:2px 4px}'
    + '#gfa-chat form{display:flex;gap:8px;padding:10px;border-top:1px solid #e3d9bf;background:#fff}'
    + '#gfa-chat textarea{flex:1;resize:none;font:inherit;border:1px solid #d6caa8;border-radius:10px;padding:9px 10px;min-height:42px;max-height:110px;color:#1d2a1b;background:#fff}'
    + '#gfa-chat form button{border:0;border-radius:10px;background:#c9a54b;color:#14301b;font:700 14px Inter,system-ui,sans-serif;padding:0 14px;cursor:pointer}'
    + '#gfa-chat form button:disabled{opacity:.5;cursor:default}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var btn = document.createElement('button');
  btn.id = 'gfa-chat-btn'; btn.type = 'button'; btn.setAttribute('aria-haspopup', 'dialog');
  btn.innerHTML = icon + '<span>' + T.open + '</span>';
  var box = document.createElement('div');
  box.id = 'gfa-chat'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', T.title);
  box.innerHTML = '<div class="gh"><img src="/assets/img/seal-300.png" alt=""><div><b>' + T.title + '</b><span>' + T.sub + '</span></div><button type="button" class="gx" aria-label="' + T.close + '">&times;</button></div>'
    + '<div class="gl" aria-live="polite"></div>'
    + '<form><label class="vh" for="gfa-q">' + T.ph + '</label><textarea id="gfa-q" rows="1" maxlength="1200" placeholder="' + T.ph + '"></textarea><button type="submit">' + T.send + '</button></form>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var list = box.querySelector('.gl'), form = box.querySelector('form'), ta = box.querySelector('textarea'), sendBtn = form.querySelector('button');

  function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
  function fmt(s) {
    // only links to gfalaw.us (or site-relative) become clickable
    return esc(s).replace(/\[([^\]]+)\]\(((?:https:\/\/(?:www\.)?gfalaw\.us)?\/[^\s)]*|mailto:[^\s)]+)\)/g, function (m, t, u) {
      return '<a href="' + u + '">' + t + '</a>';
    }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\s*\[\[CHECK\]\]\s*/g, '\n<button type="button" class="gk">' + T.check + '</button>\n').replace(/\n+$/, '');
  }
  function add(role, text) {
    var d = document.createElement('div');
    d.className = 'gm ' + (role === 'user' ? 'gu' : 'ga');
    if (role === 'user') d.textContent = text; else d.innerHTML = fmt(text);
    list.appendChild(d); list.scrollTop = list.scrollHeight; return d;
  }
  function render() {
    list.innerHTML = '<div class="gn">' + T.note + '</div>';
    msgs.forEach(function (m) { add(m.role, m.content); });
    if (!msgs.length) {
      var c = document.createElement('div'); c.className = 'gc';
      var k = document.createElement('button'); k.type = 'button'; k.className = 'gk'; k.textContent = T.check; c.appendChild(k);
      T.chips.forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { ask(q); }; c.appendChild(b); });
      list.appendChild(c);
    }
  }
  function save() { try { sessionStorage.setItem('gfaChat', JSON.stringify(msgs.slice(-12))); } catch (e) {} }
  function ask(q) {
    q = (q || '').trim(); if (!q || sendBtn.disabled) return;
    var chips = list.querySelector('.gc'); if (chips) chips.remove();
    msgs.push({ role: 'user', content: q }); add('user', q); save();
    ta.value = ''; sendBtn.disabled = true;
    var wait = add('assistant', T.think);
    if (!CHAT_URL) { wait.innerHTML = fmt('The assistant is not connected yet. Please email info@gfalaw.us.'); sendBtn.disabled = false; return; }
    fetch(CHAT_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: msgs.slice(-12) }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { var a = d.reply || 'Sorry, something went wrong. Please email info@gfalaw.us.'; wait.innerHTML = fmt(a); msgs.push({ role: 'assistant', content: a }); save(); })
      .catch(function () { wait.innerHTML = fmt('Sorry, I could not connect. Please try again, or email info@gfalaw.us.'); })
      .then(function () { sendBtn.disabled = false; list.scrollTop = list.scrollHeight; ta.focus(); });
  }

  /* ---------- "Do I have a case?" check ---------- */
  var W = '/resources/what-happens-if/';
  var FEES = 'GFA LAW is private, paid defense counsel; its attorneys are not court-appointed. Criminal cases start with a $350 consultation with an attorney, and defense starts at $4,350 for misdemeanors and $7,850 for felonies, each including the $350 consultation, which is applied to your fee when you hire the firm (check, cash or Zelle; cards and payment plans cost more; posted fees honored for engagements signed through February 28, 2027).';
  var REVIEW = 'The next step is a $350 Written Legal Review: an attorney studies what you send and answers in writing. If the firm cannot take your matter, the fee is refunded in full. Paying for a review does not mean the firm has agreed to take your case.';
  var C = {};  // answers for this run only; never stored or sent
  var Q = {
    start: { q: 'What is this about?', s: 'Pick the closest one. Please do not type names or details; this check runs only in your browser.', o: [
      ['I was arrested or charged with a crime', 'place', { t: 'crim' }],
      ['Someone I care about was arrested or charged', 'place', { t: 'crim', other: 1 }],
      ['Police or a government official violated my rights', 'place', { t: 'civ' }],
      ['I was punished for filming, speaking out or protesting', 'place', { t: 'speech' }],
      ['My gun was taken, or I lost my right to have one', 'place', { t: 'gun' }],
      ['A government agency, school or public records problem', 'place', { t: 'gov' }],
      ['A problem at work', 'place', { t: 'emp' }],
      ['Divorce or custody, immigration, bankruptcy, a car wreck, or a private landlord', 'R:notfit'],
      ['Something else', 'place', { t: 'other' }]] },
    place: { q: 'Where did it happen, or where is the case?', o: [
      ['Texas', 'topic', { st: 'TX' }], ['Maryland', 'topic', { st: 'MD' }], ['Another state', 'R:elsewhere']] },
    crim: { q: 'Is the person in jail right now, or is there a court date in the next 7 days?', o: [
      ['Yes', 'crimFee', { urgent: 1 }], ['No, or I am not sure', 'crimFee']] },
    crimFee: { q: 'Which of these fits?', s: FEES, o: [
      ['That works. Show me the next step.', 'R:crim'],
      ['I need a free or court-appointed lawyer', 'R:appointed'],
      ['I am not sure yet', 'R:crimInfo']] },
    civ: { q: 'Which is closest to what happened?', o: [
      ['An officer or jailer used force and I was hurt', 'when'],
      ['I was arrested or jailed', 'civCase'],
      ['Police searched my home, car or phone without a warrant or my consent', 'when'],
      ['Police took my property and will not give it back', 'when'],
      ['No one read me my rights', 'R:miranda'],
      ['The officer was rude, cursed at me or threatened me', 'rude'],
      ['I got a ticket or a charge I think is unfair', 'crim'],
      ['Something else a government official did', 'when']] },
    rude: { q: 'Did the officer also do something, such as use force, arrest or cite you, search you, or take your property?', o: [
      ['Yes', 'when'], ['No, it was what the officer said', 'R:rude']] },
    civCase: { q: 'Where does the criminal case stand?', o: [
      ['It is still pending', 'when', { pending: 1 }],
      ['Dismissed, no-billed or never filed', 'when', { dropped: 1 }],
      ['I was found not guilty', 'when'],
      ['I pleaded guilty or no contest, or was convicted', 'R:heck'],
      ['I am not sure', 'when']] },
    gun: { q: 'Which fits best?', o: [
      ['Police seized my gun and I want it back', 'gunCase'],
      ['A protective order was issued against me', 'R:po'],
      ['A conviction bars me and I want my federal gun rights restored', 'R:ffrr'],
      ['My License to Carry or a gun purchase was denied', 'when']] },
    gunCase: { q: 'Is a criminal case still pending against you?', o: [
      ['Yes', 'crim'], ['No, or I am not sure', 'when', { gunback: 1 }]] }
  };
  function whenQ() {
    return C.st === 'MD'
      ? { q: 'When did it happen?', o: [['Within the last year', 'R:review', { w: 'soon' }], ['1 to 3 years ago', 'R:review', { w: 'mid' }], ['More than 3 years ago', 'R:old'], ['I am not sure', 'R:review', { w: 'unsure' }]] }
      : { q: 'When did it happen?', o: [['Within the last 6 months', 'R:review', { w: 'soon' }], ['6 months to 2 years ago', 'R:review', { w: 'mid' }], ['More than 2 years ago', 'R:old'], ['I am not sure', 'R:review', { w: 'unsure' }]] };
  }
  function L(t, h, p) { return [t, h, p]; }
  function deadline() {
    var md = C.st === 'MD';
    if (C.w === 'soon') return md ? 'Claims against Maryland local governments and the State generally require written notice within one year. Do not wait.' : 'Some claims against Texas governments require written notice within six months, and some cities require it sooner. Do not wait.';
    if (C.w === 'mid') return md ? 'Federal civil rights claims in Maryland generally must be filed within three years, and some notice deadlines are only one year. Do not wait.' : 'Federal civil rights claims in Texas generally must be filed within two years. Do not wait.';
    return 'Deadlines can be short, so find the exact date and do not wait.';
  }
  function R(k) {
    var md = C.st === 'MD', stn = md ? 'Maryland' : 'Texas';
    switch (k) {
      case 'notfit': return { h: 'GFA LAW usually refers these matters out', p: ['GFA LAW focuses on civil rights, constitutional, firearm and criminal defense matters. For this kind of matter, we would rather point you to help than charge for a review we cannot help with.', 'If a police officer or other government official was involved, start over and choose that instead.'], b: [L('Where to find the right help', '/not-a-fit', 1)] };
      case 'elsewhere': return { h: 'GFA LAW handles Texas and limited Maryland matters', p: ['For a matter in another state, the state or local bar association there usually runs a lawyer referral service.', 'One exception: federal firearm rights restoration under 18 U.S.C. 925(c) is a national Department of Justice program.'], b: [L('Where to find the right help', '/not-a-fit', 1), L('Federal firearm rights restoration', '/tools/restore-my-rights')] };
      case 'crim': return { h: 'Next step: the criminal intake', w: C.urgent ? 'This is time-sensitive. Submit the intake today, then email info@gfalaw.us with the court and the date. The firm cannot promise to meet before a hearing.' : '', p: [(C.other ? 'You can fill out the intake on their behalf. ' : '') + 'Fill out the detailed criminal intake, then pay the $350 consultation fee and the firm will schedule the consultation, in Temple or by video.' + (md ? ' Maryland matters are handled by Ryan Franceschina, who is licensed in Maryland.' : '')], b: [L('See fees and start the intake', '/criminal', 1), L('Look up the charge', '/resources/texas-criminal-charges')] };
      case 'appointed': return { h: 'Asking for a free lawyer', w: C.urgent ? 'If someone is in jail or has court this week, ask the court or the magistrate about a court-appointed lawyer right away.' : '', p: ['If you cannot afford a lawyer in a criminal case, ask the court or the magistrate about a court-appointed attorney. GFA LAW attorneys are private counsel and are not court-appointed.', 'GFA LAW also has a separate application for free (pro bono) help. It keeps a limited number of pro bono places and cannot review every request or promise a response.'], b: [L('Pro bono application', '/civil#free', 1)] };
      case 'crimInfo': return { h: 'Learn more first', p: ['Read how criminal consultations and fees work, and look up the charge in our free guides: what the State must prove, the penalties and common defenses.'], b: [L('Criminal defense fees', '/criminal', 1), L('Texas criminal charges', '/resources/texas-criminal-charges')] };
      case 'miranda': return { h: 'Usually not a lawsuit on its own', p: ['Not being read your rights is not a basis for a civil rights lawsuit by itself, and it does not get the case dismissed. The remedy is in the criminal case: statements from questioning while in custody may be kept out of evidence.', 'If something more happened, such as force, an arrest without a legal basis, or a search, start over and choose that.'], b: [L('Read: no Miranda warnings', W + 'police-did-not-read-me-my-rights', 1), L('Criminal defense consultation', '/criminal')] };
      case 'rude': return { h: 'Usually not a lawsuit on its own', p: ['Under federal law in Texas, an officer\'s insults, profanity or threats, standing alone, usually do not support a civil rights claim. You can file a written complaint with the officer\'s department.', 'If the officer took action against you because of something you said or recorded, start over and choose "punished for filming, speaking out or protesting."'], b: [L('Read: a rude or abusive officer', W + 'an-officer-was-rude-or-cursed-at-me', 1), L('Get the body camera video', '/tools/texas-public-records-request')] };
      case 'heck': return { h: 'A conviction changes the picture', p: ['A guilty plea or conviction usually blocks a civil rights claim that would mean the conviction was invalid, unless it is first reversed, expunged or otherwise set aside. Claims that would not undermine the conviction may still be possible.', 'A Written Legal Review can tell you whether any claim remains. ' + REVIEW], b: [L('Start a Written Legal Review', '/civil', 1), L('Read: dropped charges and lawsuits', W + 'charges-were-dropped-can-i-sue')] };
      case 'po': return { h: 'Protective orders and your guns', p: ['While you are subject to a qualifying protective order, federal and Texas law can bar you from having a firearm, and possessing one can be a crime. If a hearing is scheduled, that hearing is the time to contest the order.', REVIEW], b: [L('Read: protective orders and guns', W + 'a-protective-order-was-issued-against-me', 1), L('Start a Written Legal Review', '/civil')] };
      case 'ffrr': return { h: 'Federal firearm rights restoration', p: ['The Department of Justice accepts applications to restore federal firearm rights under 18 U.S.C. 925(c). Screening is free and there is no consultation fee. Start with four screening questions; if you can continue, they take you to the secure application.'], b: [L('Go to Restore My Rights', '/tools/restore-my-rights', 1)] };
      case 'old': return { h: 'The deadline may have passed', w: 'The general ' + (md ? 'three-year' : 'two-year') + ' deadline for most federal civil rights claims in ' + stn + ' may have passed.', p: ['Some claims start later, and exceptions sometimes apply, for example when a related criminal case ended later. You can still request a review and the firm will look at the dates. ' + REVIEW], b: [L('Start a Written Legal Review', '/civil', 1), L('Read: deadlines to sue', W + 'i-waited-too-long-to-sue')] };
      case 'review':
        var p = ['This is the kind of matter GFA LAW reviews. ' + REVIEW];
        if (C.pending) p.push('Your criminal case is still pending. Talk to a lawyer before you accept any plea, because a plea can end a civil claim.');
        if (C.t === 'emp') p.push('Agency filing deadlines for workplace claims can be short. Have the date of the most recent action against you ready.');
        var b = [L('Start a Written Legal Review', '/civil', 1)];
        if (C.dropped) b.push(L('Read: dropped charges', W + 'charges-were-dropped-can-i-sue'));
        else if (C.gunback) b.push(L('Read: getting a seized gun back', '/resources/know-your-rights/getting-a-seized-gun-back-in-texas'));
        else if (C.t === 'other') b.push(L('Matters we refer out', '/not-a-fit'));
        else b.push(L('Read: deadlines to sue', W + 'i-waited-too-long-to-sue'));
        return { h: 'Next step: a Written Legal Review', w: C.t === 'gov' || C.t === 'emp' || C.t === 'other' ? '' : deadline(), p: p, b: b };
    }
  }
  function card(cls) { var d = document.createElement('div'); d.className = cls; list.appendChild(d); return d; }
  function step(key) {
    if (key.indexOf('R:') === 0) return result(key.slice(2));
    if (key === 'topic') key = { crim: 'crim', civ: 'civ', speech: 'when', gun: 'gun', gov: 'R:review', emp: 'R:review', other: 'R:review' }[C.t];
    if (key.indexOf('R:') === 0) return result(key.slice(2));
    var n = key === 'when' ? whenQ() : Q[key];
    var d = card('gq');
    d.innerHTML = '<p>' + esc(n.q) + '</p>' + (n.s ? '<div class="gs">' + esc(n.s) + '</div>' : '');
    n.o.forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'go'; b.textContent = o[0];
      b.onclick = function () {
        if (o[2]) for (var x in o[2]) C[x] = o[2][x];
        d.querySelectorAll('.go').forEach(function (z) { z.disabled = true; z.style.opacity = z === b ? '1' : '.45'; });
        add('user', o[0]); step(o[1]);
      };
      d.appendChild(b);
    });
    list.scrollTop = list.scrollHeight;
    var f = d.querySelector('.go'); if (f) f.focus({ preventScroll: true });
  }
  function result(k) {
    var r = R(k), d = card('gr');
    var h = '<h3>' + esc(r.h) + '</h3>' + (r.w ? '<p class="gw">' + esc(r.w) + '</p>' : '') + r.p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
    h += '<div class="gb">' + r.b.map(function (x) { return '<a href="' + x[1] + '"' + (x[2] ? ' class="p"' : '') + '>' + esc(x[0]) + '</a>'; }).join('') + '</div>';
    h += '<p class="gf">General information, not legal advice. This check does not mean you do or do not have a case; only a lawyer who reviews your facts can tell you that. <a href="/resources/do-i-have-a-case">What a lawyer looks at</a></p>';
    h += '<div class="gz"><button type="button" data-a="again">Start over</button><button type="button" data-a="ask">Ask a question instead</button></div>';
    d.innerHTML = h;
    d.querySelector('[data-a="again"]').onclick = startCheck;
    d.querySelector('[data-a="ask"]').onclick = function () { ta.focus(); };
    list.scrollTop = list.scrollHeight;
  }
  function startCheck() {
    if (box.hidden) open();
    var chips = list.querySelector('.gc'); if (chips) chips.remove();
    C = {};
    add('user', T.check);
    if (es) add('assistant', 'Esta revisión rápida está disponible solo en inglés por ahora. También puede escribir su pregunta en español.');
    step('start');
  }
  list.addEventListener('click', function (e) { var k = e.target.closest && e.target.closest('.gk'); if (k) { e.preventDefault(); startCheck(); } });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-gfa-check]');
    if (a) { e.preventDefault(); startCheck(); }
  });

  function open() { box.hidden = false; btn.hidden = true; render(); setTimeout(function () { ta.focus(); }, 50); }
  function close() { box.hidden = true; btn.hidden = false; btn.focus(); }
  btn.onclick = open;
  box.querySelector('.gx').onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(ta.value); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(ta.value); } });
})();
