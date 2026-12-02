/* Ask GFA: website assistant widget. Talks to the ask-gfa Cloudflare Worker (CHAT_URL).
   Visitors' messages are kept only in this browser tab while it is open. */
(function () {
  var CHAT_URL = (window.GFA_CHAT && window.GFA_CHAT.url) || '';
  var es = document.documentElement.lang === 'es';
  var T = es ? {
    open: 'Preguntas', title: 'Pregúntele a GFA', sub: 'Asistente de IA del sitio web',
    note: 'Soy un asistente de IA, no un abogado. Puedo ayudarle a encontrar información en este sitio, pero no doy asesoría legal. No comparta detalles confidenciales de su caso aquí; este chat no crea una relación abogado-cliente.',
    ph: 'Escriba su pregunta', send: 'Enviar', close: 'Cerrar', think: 'Pensando...',
    chips: ['¿Cuánto cuesta una consulta?', '¿Qué casos aceptan?', '¿Cómo empiezo?']
  } : {
    open: 'Ask GFA', title: 'Ask GFA', sub: 'Website assistant (AI)',
    note: 'I am an AI assistant, not a lawyer. I can help you find information on this website, but I cannot give legal advice. Please do not share confidential details of your case here; this chat does not create an attorney-client relationship.',
    ph: 'Type your question', send: 'Send', close: 'Close', think: 'Thinking...',
    chips: ['How much does a criminal case cost?', 'Can I carry my handgun in Oklahoma?', 'How do I get body camera video?', 'What kinds of cases do you take?']
  };
  var msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem('gfaChat') || '[]'); } catch (e) {}

  var css = '#gfa-chat-btn{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:900;display:flex;align-items:center;gap:8px;padding:12px 18px;border-radius:99px;border:1px solid #c9a54b;background:#14301b;color:#f3e7c2;font:700 15px/1 Inter,system-ui,sans-serif;box-shadow:0 10px 28px rgba(0,0,0,.35);cursor:pointer}'
    + '#gfa-chat-btn svg{width:18px;height:18px}#gfa-chat-btn:hover{background:#1c3b22}'
    + '@media(max-width:1000px){#gfa-chat-btn{bottom:calc(74px + env(safe-area-inset-bottom,0px));padding:11px 15px}}'
    + '#gfa-chat{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:max(18px,env(safe-area-inset-bottom,0px));z-index:950;width:min(390px,calc(100vw - 24px));height:min(600px,calc(100vh - 40px));display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#fbf8f0;color:#1d2a1b;box-shadow:0 24px 60px rgba(0,0,0,.45);font:15px/1.45 Inter,system-ui,sans-serif}'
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
      return '<a href="' + u + '"' + (u.indexOf('mailto:') === 0 ? '' : '') + '>' + t + '</a>';
    }).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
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
  function open() { box.hidden = false; btn.hidden = true; render(); setTimeout(function () { ta.focus(); }, 50); }
  function close() { box.hidden = true; btn.hidden = false; btn.focus(); }
  btn.onclick = open;
  box.querySelector('.gx').onclick = close;
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) close(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); ask(ta.value); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); ask(ta.value); } });
})();
