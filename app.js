/* Linha Dev — app */
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const toast = t => { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3200); };

/* ---------- estado ---------- */
let s = { v: 2, d: {}, ex: {}, ts: 0 };
try {
  const l2 = JSON.parse(localStorage.getItem('linhadev2') || 'null');
  const l1 = JSON.parse(localStorage.getItem('linhadev') || 'null');
  if (l2) s = l2; else if (l1 && l1.d) s.d = l1.d;
} catch (e) {}
s.d = s.d || {}; s.ex = s.ex || {};
let ref = null, writing = Promise.resolve(), saveT = null, lastSaved = '';
const syncMsg = t => { $('sync').textContent = t; };
function save() {
  s.ts = Date.now();
  try { localStorage.setItem('linhadev2', JSON.stringify(s)); } catch (e) {}
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    if (!ref) return;
    const body = JSON.stringify(s);
    if (body === lastSaved) return;
    if (body.length > 240000) { syncMsg('Código grande demais para salvar na conta'); return; }
    writing = writing.then(() => ref.set(JSON.parse(body))).then(() => { lastSaved = body; syncMsg('Salvo na sua conta'); })
      .catch(e => syncMsg(e && e.code === 'quota_exceeded' ? 'Espaço da conta cheio' : 'Salvo neste navegador'));
  }, 1500);
}
(async () => {
  if (!window.claude || !claude.use) return;
  try {
    const [user, db] = await Promise.all([claude.use('user'), claude.use('db')]);
    const id = user && await user.id();
    if (!db || !id) return;
    ref = db.collection('data/users/' + id).doc('linhadev');
    syncMsg('Sincronizando…');
    const snap = await ref.get();
    if (snap.exists) {
      const r = snap.data();
      if (r && r.ts > s.ts) { s = JSON.parse(JSON.stringify(r)); s.d = s.d || {}; s.ex = s.ex || {}; renderLinha(); if (view === 'praticar') openEx(cur, true); }
      else save();
      lastSaved = JSON.stringify(r);
    } else save();
    syncMsg('Salvo na sua conta');
  } catch (e) { syncMsg('Salvo neste navegador'); }
})();

/* ---------- linha ---------- */
const isDone = i => { const x = s.d[i]; return !!(x && x.c && x.c.filter(Boolean).length === 3); };
const exOk = i => !!(s.ex[i] && s.ex[i].ok);
function streak() {
  const set = new Set(Object.values(s.d).map(x => x.at).filter(Boolean));
  const d = new Date(); if (!set.has(fmt(d))) d.setDate(d.getDate() - 1);
  let n = 0; for (let k = 0; k < 60; k++) { if (set.has(fmt(d))) n++; else if (d.getDay() !== 0) break; d.setDate(d.getDate() - 1); }
  return n;
}
let open = 0;
function renderLinha() {
  const done = D.map((_, i) => isDone(i + 1));
  const total = done.filter(Boolean).length, pct = Math.round(total / 24 * 100), nx = done.indexOf(false) + 1;
  const exn = D.filter((_, i) => exOk(i + 1)).length, st = streak();
  $('panel').innerHTML = `<div class="pct">${pct}<small>%</small></div>
  <div class="meters"><div class="bar" role="img" aria-label="${total} de 24 estações">${W.map((w, k) => `<i style="width:${done.slice(k * 6, k * 6 + 6).filter(Boolean).length / 24 * 100}%;background:var(${w.c})"></i>`).join('')}</div>
  <div class="stats"><span><b>${total}</b> de 24 estações</span><span>Exercícios: <b>${exn}</b>/24</span><span>Sequência: <b>${st}</b> dia${st === 1 ? '' : 's'}</span></div></div>
  <div class="next">${nx ? `<p>Próxima estação: Dia ${nx}, ${D[nx - 1][0]}</p><div><button type="button" class="ghost" data-go="${nx}">Ver o dia</button><button type="button" data-pr="${nx}">Praticar</button></div>` : '<p>Linha completa. Seu app está no ar.</p>'}</div>`;
  let h = '';
  W.forEach((w, k) => {
    const wd = done.slice(k * 6, k * 6 + 6).every(Boolean);
    h += `<li class="week" style="--c:var(${w.c})">${w.n} <span>${w.s}</span>${wd ? `<b class="badge" style="background:var(${w.c})">${w.b}</b>` : ''}</li>`;
    for (let j = 0; j < 6; j++) {
      const i = k * 6 + j + 1, d = D[i - 1], x = s.d[i] || { c: [0, 0, 0] }, cnt = x.c.filter(Boolean).length;
      h += `<li class="st ${done[i - 1] ? 'done' : ''} ${i === nx ? 'cur' : ''}" style="--c:var(${w.c})"><span class="dot"></span>
      <details data-i="${i}" ${open === i ? 'open' : ''}><summary><span class="n">Dia ${i}</span><span class="t">${d[0]}</span><span class="p">${exOk(i) ? '<span class="exok">exercício ok</span>' : ''}<span>${cnt}/3</span></span></summary>
      <div class="body"><p><span class="k">Objetivo</span>${d[1]}</p>
      <p><span class="k">Teoria · 20–30 min</span><a href="${d[3]}" target="_blank" rel="noopener">${d[2]}</a></p>
      <p><span class="k">Prática · 40–90 min</span>${d[4]}</p>
      <p><button type="button" data-pr="${i}">${EX[i].quiz ? 'Fazer o quiz' : 'Praticar no editor'}: ${esc(EX[i].t)}</button></p>
      ${d[5].map((c, q) => `<label class="chk"><input type="checkbox" data-i="${i}" data-q="${q}" ${x.c[q] ? 'checked' : ''}>${c}</label>`).join('')}</div></details></li>`;
    }
    h += k < 3 ? `<li class="rest">Domingo: baldeação. Descanse ou reponha atrasos.</li>` : `<li class="rest">Domingo e dias 29–30: folga para atrasos e polimento.</li>`;
  });
  h += `<li class="end ${total === 24 ? 'won' : ''}"><span class="dot"></span>Terminal: Minha Estante no ar</li>`;
  $('line').innerHTML = h;
}
$('line').addEventListener('change', e => {
  const t = e.target; if (t.type !== 'checkbox') return;
  const i = +t.dataset.i, q = +t.dataset.q, was = isDone(i);
  const x = s.d[i] = s.d[i] || { c: [0, 0, 0] }; x.c[q] = t.checked ? 1 : 0;
  const now = isDone(i);
  if (now && !x.at) x.at = fmt(new Date());
  if (!now) delete x.at;
  if (now && !was) {
    const wk = Math.ceil(i / 6), wd = D.slice((wk - 1) * 6, wk * 6).every((_, j) => isDone((wk - 1) * 6 + j + 1));
    $('msg').textContent = i === 24 ? 'Linha completa! Você saiu do zero e publicou um app full stack.' : wd ? `${W[wk - 1].n} concluída: ${W[wk - 1].b}!` : F[i % F.length];
    open = 0;
  }
  renderLinha(); save();
});
$('line').addEventListener('toggle', e => { const d = e.target; if (d.tagName !== 'DETAILS') return; if (d.open) open = +d.dataset.i; else if (open === +d.dataset.i) open = 0; }, true);
document.addEventListener('click', e => {
  const p = e.target.closest('[data-pr]'); if (p) { location.hash = 'praticar-' + p.dataset.pr; return; }
  const g = e.target.closest('[data-go]');
  if (g) { open = +g.dataset.go; renderLinha(); const el = document.querySelector(`details[data-i="${open}"]`); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});
let armed = false;
$('reset').addEventListener('click', e => {
  if (!armed) { armed = true; e.target.textContent = 'Toque de novo para zerar o checklist'; setTimeout(() => { armed = false; e.target.textContent = 'Zerar progresso'; }, 4000); return; }
  s.d = {}; armed = false; e.target.textContent = 'Zerar progresso'; $('msg').textContent = 'Checklist zerado. Seus códigos continuam salvos.'; renderLinha(); save();
});

/* ---------- rotas ---------- */
let view = 'linha', cur = 1;
function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^praticar(?:-(\d+|livre))?$/);
  view = m ? 'praticar' : 'linha';
  $('v-linha').hidden = view !== 'linha'; $('v-praticar').hidden = view !== 'praticar';
  document.querySelectorAll('.seg a').forEach(a => { if (a.dataset.v === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (view === 'praticar') {
    let id = m[1] ? (m[1] === 'livre' ? 'livre' : +m[1]) : (s.last || (D.findIndex((_, i) => !isDone(i + 1)) + 1 || 1));
    if (!EX[id]) id = 1;
    if (id !== cur || !openEx.did) openEx(id);
    window.scrollTo(0, 0);
  } else renderLinha();
}
addEventListener('hashchange', route);

/* ---------- praticar ---------- */
const ORDER = [...D.map((_, i) => i + 1), 'livre'];
$('exsel').innerHTML = W.map((w, k) => `<optgroup label="${w.n}">${[1, 2, 3, 4, 5, 6].map(j => { const i = k * 6 + j; return `<option value="${i}">Dia ${i} · ${esc(EX[i].t)}</option>`; }).join('')}</optgroup>`).join('') + '<option value="livre">Playground livre</option>';
$('exsel').addEventListener('change', e => { location.hash = 'praticar-' + e.target.value; });
$('prev').addEventListener('click', () => { const k = ORDER.indexOf(cur); location.hash = 'praticar-' + ORDER[(k - 1 + ORDER.length) % ORDER.length]; });
$('next').addEventListener('click', () => { const k = ORDER.indexOf(cur); location.hash = 'praticar-' + ORDER[(k + 1) % ORDER.length]; });

const ex = () => EX[cur];
const color = id => id === 'livre' ? 'var(--ink)' : `var(${W[Math.ceil(id / 6) - 1].c})`;
function st(id) {
  const e = EX[id];
  if (!s.ex[id]) s.ex[id] = e.quiz ? { a: [], m: [] } : { html: e.html || '', css: e.css || '', js: e.js || '', m: [] };
  return s.ex[id];
}
let file = 'html', lastTests = null, logs = [], frame = null, runT = null, testT = null;

function openEx(id, keep) {
  openEx.did = true; cur = id; s.last = id; const e = ex(), x = st(id);
  $('exsel').value = String(id);
  document.querySelector('.pwrap').style.setProperty('--c', color(id));
  renderTask();
  const quiz = !!e.quiz;
  $('ide').hidden = quiz; $('runbar').hidden = quiz; $('out').hidden = quiz; $('quiz').hidden = !quiz;
  $('macts').querySelector('[data-k=explain]').hidden = quiz;
  $('macts').querySelector('[data-k=review]').textContent = quiz ? 'Revisar minhas respostas' : 'Revisar meu código';
  renderMentor();
  if (quiz) { renderQuiz(); return; }
  if (!keep || !e.files.includes(file)) file = e.files[0];
  $('ftabs').innerHTML = e.files.map(f => `<button type="button" role="tab" data-f="${f}" aria-selected="${f === file}">${f === 'html' ? 'index.html' : f === 'css' ? 'style.css' : 'script.js'}</button>`).join('') + '<span class="fill"></span>';
  loadFile();
  lastTests = null; renderTests();
  const onlyJs = e.files.length === 1 && e.files[0] === 'js';
  showOut(onlyJs ? 'cons' : 'prev');
  run(false);
}
function renderTask() {
  const e = ex(), x = st(cur), d = cur === 'livre' ? null : D[cur - 1];
  const stat = x.ok ? '<span class="status ok">Concluído</span>' : (x.best ? `<span class="status">${esc(x.best)} testes</span>` : '');
  $('task').innerHTML = `${stat}<span class="k">${d ? `Dia ${cur} · ${esc(d[0])}` : 'Livre'}</span><h2>${esc(e.t)}</h2><p>${esc(e.intro)}</p>
  ${e.req && e.req.length ? `<ul class="req">${e.req.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : ''}
  ${d ? `<p style="margin-top:10px;font-size:14px"><a href="${d[3]}" target="_blank" rel="noopener">Teoria: ${esc(d[2])}</a></p>` : ''}`;
}
/* editor */
const ta = $('ta'), gut = $('gut');
function loadFile() {
  ta.value = st(cur)[file] || ''; updGut(); ta.scrollTop = 0;
  document.querySelectorAll('#ftabs [data-f]').forEach(b => b.setAttribute('aria-selected', b.dataset.f === file));
}
function updGut() { const n = ta.value.split('\n').length; if (updGut.n !== n) { updGut.n = n; gut.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n'); } gut.scrollTop = ta.scrollTop; }
$('ftabs').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; file = b.dataset.f; loadFile(); ta.focus(); });
ta.addEventListener('scroll', () => { gut.scrollTop = ta.scrollTop; });
ta.addEventListener('input', () => {
  st(cur)[file] = ta.value; updGut(); save();
  if (!ex().files.includes('js')) { clearTimeout(runT); runT = setTimeout(() => run(true), 700); }
  else $('runmsg').textContent = 'Alterado: execute para ver';
});
function insert(t) {
  ta.focus();
  if (!document.execCommand('insertText', false, t)) { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); }
}
ta.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run(true); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); toast('Salvo'); return; }
  if (e.key === 'Tab' && !e.altKey) {
    e.preventDefault();
    if (e.shiftKey) {
      const v = ta.value, p = ta.selectionStart, ls = v.lastIndexOf('\n', p - 1) + 1;
      const sp = v.slice(ls, ls + 2).match(/^ {1,2}/);
      if (sp) { ta.setSelectionRange(ls, ls + sp[0].length); insert(''); }
    } else insert('  ');
    return;
  }
  if (e.key === 'Enter' && !e.shiftKey) {
    const v = ta.value, p = ta.selectionStart, ls = v.lastIndexOf('\n', p - 1) + 1, line = v.slice(ls, p);
    let ind = line.match(/^\s*/)[0];
    const before = line.trimEnd(), after = v.slice(p, v.indexOf('\n', p) < 0 ? v.length : v.indexOf('\n', p)).trim();
    const opens = /[{[(]$/.test(before) || (/<([a-z][\w-]*)[^>]*>$/i.test(before) && !/<\/[^>]*>$/.test(before) && !/\/>$/.test(before) && !/<(br|img|input|meta|link|hr)\b/i.test(before.slice(before.lastIndexOf('<'))));
    e.preventDefault();
    if (opens && /^[}\])]|^<\//.test(after)) { insert('\n' + ind + '  \n' + ind); const q = ta.selectionStart - ind.length - 1; ta.setSelectionRange(q, q); }
    else insert('\n' + ind + (opens ? '  ' : ''));
  }
});
$('sym').innerHTML = ['Tab', '<', '>', '/', '=', '"', "'", '{', '}', '(', ')', '[', ']', ';', ':', '.', ',', '`', '$', '!', '&', '|', '+', '-', '*'].map(c => `<button type="button" data-s="${esc(c)}">${esc(c)}</button>`).join('');
$('sym').addEventListener('pointerdown', e => { const b = e.target.closest('[data-s]'); if (!b) return; e.preventDefault(); const c = b.dataset.s; insert(c === 'Tab' ? '  ' : c); });

/* saída */
const WIDTHS = [['Auto', 0], ['360', 360], ['768', 768], ['1024', 1024]];
let pw = 0;
$('widths').innerHTML = WIDTHS.map(([l, w]) => `<button type="button" data-w="${w}" aria-pressed="${w === pw}">${l}</button>`).join('');
$('widths').addEventListener('click', e => { const b = e.target.closest('[data-w]'); if (!b) return; pw = +b.dataset.w; $('widths').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.w === pw)); if (frame) frame.style.width = pw ? pw + 'px' : '100%'; showOut('prev'); run(true); });
document.querySelector('.otabs').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b) showOut(b.dataset.o); });
function showOut(o) {
  document.querySelectorAll('.otabs [data-o]').forEach(b => b.setAttribute('aria-selected', b.dataset.o === o));
  $('o-prev').hidden = o !== 'prev'; $('o-cons').hidden = o !== 'cons'; $('o-tests').hidden = o !== 'tests';
}
function run(user) {
  const e = ex(); if (e.quiz) return;
  logs = []; renderLogs();
  clearTimeout(testT);
  const box = $('o-prev'); box.innerHTML = '';
  frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-scripts allow-modals');
  frame.title = 'Prévia do seu código';
  frame.style.width = pw ? pw + 'px' : '100%';
  frame.srcdoc = buildDoc(e, st(cur), !!e.test);
  box.append(frame);
  $('runmsg').textContent = e.test ? 'Rodando testes…' : 'Executado';
  if (e.test) testT = setTimeout(() => { lastTests = { r: [[false, 'Os testes não responderam. Procure um laço infinito ou um erro de sintaxe no console.']] }; renderTests(); $('runmsg').textContent = 'Sem resposta dos testes'; }, 6000);
  run.user = user;
}
$('run').addEventListener('click', () => run(true));
$('restore').addEventListener('click', e => {
  const b = e.currentTarget;
  if (!b.dataset.arm) { b.dataset.arm = 1; b.textContent = 'Toque de novo: apaga seu código'; setTimeout(() => { delete b.dataset.arm; b.textContent = 'Restaurar código inicial'; }, 4000); return; }
  delete b.dataset.arm; b.textContent = 'Restaurar código inicial';
  const x = st(cur), E0 = ex(); x.html = E0.html || ''; x.css = E0.css || ''; x.js = E0.js || ''; x.ok = false; delete x.best; save(); loadFile(); renderTask(); run(true);
});
addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow || !e.data || !e.data.__ld) return;
  const m = e.data;
  if (m.t === 'log') { logs.push([m.k, String(m.m).slice(0, 2000)]); if (logs.length > 200) logs.shift(); renderLogs(); }
  if (m.t === 'tests') { clearTimeout(testT); lastTests = { r: m.r }; onTests(); }
});
function renderLogs() {
  $('ccnt').textContent = logs.length;
  $('o-cons').innerHTML = logs.length ? logs.map(([k, t]) => `<div class="log ${k}">${esc(t)}</div>`).join('') : '<p class="empty">Nada no console ainda. Use console.log() e execute.</p>';
}
function renderTests() {
  const r = lastTests && lastTests.r;
  if (!r) { $('tcnt').textContent = ex().test ? '–' : 'sem testes'; $('o-tests').innerHTML = `<p class="empty">${ex().test ? 'Execute para rodar os testes automáticos.' : 'Este espaço não tem testes. Use o mentor para revisar.'}</p>`; return; }
  const n = r.filter(x => x[0]).length;
  $('tcnt').textContent = n + '/' + r.length;
  $('o-tests').innerHTML = `<p class="tsum">${n === r.length ? 'Tudo certo!' : `${n} de ${r.length} passaram`}</p>` + r.map(([ok, t]) => `<div class="tr ${ok ? 'ok' : 'no'}"><b>${ok ? '✓' : '✗'}</b><span>${esc(t)}</span></div>`).join('');
}
function onTests() {
  renderTests();
  const r = lastTests.r, n = r.filter(x => x[0]).length, all = n === r.length && r.length > 0, x = st(cur), was = !!x.ok;
  $('runmsg').textContent = all ? 'Todos os testes passaram' : `${n}/${r.length} testes`;
  x.best = n + '/' + r.length;
  if (all) x.ok = true;
  if (all && !was) { toast('Exercício concluído! ' + F[(typeof cur === 'number' ? cur : 0) % F.length]); showOut('tests'); }
  else if (run.user && !all) showOut('tests');
  renderTask(); save();
}

/* quiz */
function renderQuiz(checked) {
  const e = ex(), x = st(cur);
  $('quiz').innerHTML = e.quiz.map((q, i) => `<div class="qq"><p>${i + 1}. ${esc(q.q)}</p>${q.o.map((o, j) => {
    const sel = x.a[i] === j, cls = checked && sel ? (j === q.a ? 'right' : 'wrong') : (checked && j === q.a ? 'right' : '');
    return `<label class="${cls}"><input type="radio" name="q${i}" value="${j}" ${sel ? 'checked' : ''}>${esc(o)}</label>`; }).join('')}
    ${checked ? `<p class="x">${esc(q.x)}</p>` : ''}</div>`).join('') + `<div class="runbar"><button type="button" id="qcheck">Corrigir</button><span>${checked ? `${e.quiz.filter((q, i) => x.a[i] === q.a).length} de ${e.quiz.length} certas` : ''}</span></div>`;
}
$('quiz').addEventListener('change', e => { if (e.target.type !== 'radio') return; const x = st(cur); x.a[+e.target.name.slice(1)] = +e.target.value; save(); });
$('quiz').addEventListener('click', e => {
  if (e.target.id !== 'qcheck') return;
  const E0 = ex(), x = st(cur), n = E0.quiz.filter((q, i) => x.a[i] === q.a).length, was = x.ok;
  x.best = n + '/' + E0.quiz.length; if (n === E0.quiz.length) x.ok = true;
  renderQuiz(true); renderTask(); save();
  if (x.ok && !was) toast('Quiz gabaritado! ' + F[cur % F.length]);
});

/* ---------- mentor ---------- */
let sampleP = null, busy = null;
const getSample = () => sampleP || (sampleP = (window.claude && claude.use ? claude.use('sample') : Promise.resolve(null)).catch(() => null));
function md(t) {
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
  let out = '', list = null;
  const close = () => { if (list) { out += `</${list}>`; list = null; } };
  String(t).split('```').forEach((part, i) => {
    if (i % 2) { close(); const nl = part.indexOf('\n'); const body = nl >= 0 && /^[\w+-]*$/.test(part.slice(0, nl).trim()) ? part.slice(nl + 1) : part; out += `<pre><code>${esc(body.replace(/\n$/, ''))}</code></pre>`; return; }
    part.split('\n').forEach(line => {
      let m;
      if ((m = line.match(/^\s*#{1,4}\s+(.*)/))) { close(); out += `<h4>${inline(m[1])}</h4>`; }
      else if ((m = line.match(/^\s*[-*]\s+(.*)/))) { if (list !== 'ul') { close(); out += '<ul>'; list = 'ul'; } out += `<li>${inline(m[1])}</li>`; }
      else if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== 'ol') { close(); out += '<ol>'; list = 'ol'; } out += `<li>${inline(m[1])}</li>`; }
      else if (line.trim()) { close(); out += `<p>${inline(line)}</p>`; }
    });
  });
  close(); return out;
}
function renderMentor() {
  const m = st(cur).m || [];
  $('mlog').innerHTML = m.map(x => x.r === 'user' ? `<div class="bub me">${esc(x.label || x.t)}</div>` : `<div class="bub">${md(x.t)}</div>`).join('');
  $('mlog').scrollTop = $('mlog').scrollHeight;
}
const TASK = {
  review: ['Revisar meu código', 'Revise como um mentor sênior. Use as seções: **Veredito** (1 frase), **O que está bom** (até 3 itens), **Corrigir** (problemas reais, com a linha e o porquê), **Melhorar** (boas práticas, nomes, acessibilidade, segurança), **Próximo passo** (1 ação). Mostre no máximo um trecho curto (até 6 linhas) por problema.'],
  hint: ['Me dá uma dica', 'Dê UMA dica curta (até 3 frases) para eu avançar no primeiro teste que está falhando ou no próximo requisito. Não escreva o código da solução.'],
  explain: ['Explicar o erro', 'Explique em linguagem simples o primeiro erro do console ou o primeiro teste que falha: o que significa, por que aconteceu e como investigar. Até 6 frases.'],
  challenge: ['Desafio extra', 'Crie UM desafio extra (20–30 min) sobre o mesmo tema, um pouco mais difícil que o exercício. Formato: **Desafio**, **Requisitos** (3 a 5 itens), **Dica de ouro**. Não dê a solução. Diga que posso fazer no Playground livre.']
};
function context() {
  const e = ex(), x = st(cur), d = cur === 'livre' ? null : D[cur - 1];
  let c = `Exercício: ${d ? `Dia ${cur} (${d[0]}) — ` : ''}${e.t}\nEnunciado: ${e.intro}\n`;
  if (e.req && e.req.length) c += 'Requisitos:\n' + e.req.map(r => '- ' + r).join('\n') + '\n';
  if (e.quiz) {
    c += '\nQuiz e respostas do aluno:\n' + e.quiz.map((q, i) => `${i + 1}. ${q.q}\n   Resposta do aluno: ${x.a[i] != null ? q.o[x.a[i]] : '(sem resposta)'}\n   Correta: ${q.o[q.a]}`).join('\n');
    return c;
  }
  const r = lastTests && lastTests.r;
  c += '\nTestes automáticos (última execução): ' + (e.test ? (r ? '\n' + r.map(([ok, t]) => (ok ? '✓ ' : '✗ ') + t).join('\n') : 'ainda não executados') : 'não há testes neste espaço') + '\n';
  if (e.mock) c += 'Observação: na prévia, ' + (e.mock === 'api' ? 'o fetch da Open Library é simulado.' : 'o cliente supabase é simulado (mesmos métodos do supabase-js, retorno { data, error }).') + '\n';
  c += '\nConsole (últimas linhas):\n' + (logs.length ? logs.slice(-15).map(([k, t]) => `[${k}] ${t}`).join('\n') : '(vazio)') + '\n';
  for (const f of e.files) { const lang = f === 'js' ? 'javascript' : f; const code = (x[f] || '').split('\n').map((l, i) => String(i + 1).padStart(3) + '| ' + l).join('\n'); c += `\nArquivo ${f === 'html' ? 'index.html' : f === 'css' ? 'style.css' : 'script.js'} (com números de linha):\n\`\`\`${lang}\n${code}\n\`\`\`\n`; }
  return c;
}
const RULES = 'Você é o mentor de programação do Pedro dentro do app Linha Dev, um plano de 30 dias em que ele aprende do zero HTML, CSS, Git, JavaScript e Supabase. Responda em português do Brasil, direto e encorajador, em Markdown simples (negrito, listas, `código` e blocos de código). Cite linhas quando ajudar. Não entregue a solução completa do exercício: use no máximo trechos curtos para ilustrar, a menos que ele peça a resposta explicitamente depois de tentar. Explique o porquê das coisas, sem jargão desnecessário. Não invente requisitos além dos listados.';
async function ask(kind, question) {
  if (busy) return;
  const sample = await getSample();
  if (!sample) { $('mnote').textContent = 'O mentor funciona quando o app é aberto pelo Claude. Aqui você ainda tem os testes automáticos.'; return; }
  const x = st(cur); x.m = x.m || [];
  const label = kind === 'ask' ? question : TASK[kind][0];
  const instr = kind === 'ask' ? 'Responda à minha pergunta: ' + question : TASK[kind][1];
  const hist = x.m.slice(-6).filter((_, i, a) => !(i === 0 && a[0].r !== 'user')).map(h => ({ role: h.r, content: h.r === 'user' ? (h.label || h.t) : h.t }));
  const msgs = [...hist, { role: 'user', content: `${RULES}\n\n--- CONTEXTO ATUAL ---\n${context()}\n--- PEDIDO ---\n${instr}` }];
  if (msgs[0].role !== 'user') msgs.shift();
  $('mlog').insertAdjacentHTML('beforeend', `<div class="bub me">${esc(label)}</div><div class="bub" id="live"><p>Pensando…</p></div>`);
  $('mlog').scrollTop = $('mlog').scrollHeight;
  busy = new AbortController(); setBusy(true);
  try {
    const res = await sample(msgs, { cache: false, signal: busy.signal, onText: ({ text }) => { const el = $('live'); if (el && text) { el.innerHTML = md(text); $('mlog').scrollTop = $('mlog').scrollHeight; } } });
    x.m.push({ r: 'user', t: label, label }, { r: 'assistant', t: res.text + (res.truncated ? '\n\n*(resposta cortada)*' : '') });
    if (x.m.length > 12) x.m = x.m.slice(-12);
    save();
  } catch (err) {
    const el = $('live');
    const msg = err && err.code === 'rate_limited' ? 'Muitos pedidos seguidos. Espere um minuto e tente de novo.' : err && err.code === 'not_granted' ? 'O mentor precisa da sua permissão. Toque em um botão do mentor e aceite o pedido.' : err && err.name === 'AbortError' ? 'Resposta interrompida.' : 'Não consegui responder agora. Tente de novo em instantes.';
    if (el) el.innerHTML = `<p>${esc(msg)}</p>`;
    if (err && err.code === 'not_granted') sampleP = null;
  } finally {
    const el = $('live'); if (el) el.removeAttribute('id');
    busy = null; setBusy(false);
  }
}
function setBusy(b) {
  $('macts').querySelectorAll('button').forEach(x => x.disabled = b);
  $('send').textContent = b ? 'Parar' : 'Enviar';
}
$('macts').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) ask(b.dataset.k); });
$('ask').addEventListener('submit', e => {
  e.preventDefault();
  if (busy) { busy.abort(); return; }
  const q = $('q').value.trim(); if (!q) return; $('q').value = ''; ask('ask', q);
});
$('q').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('ask').requestSubmit(); } });
$('mclear').addEventListener('click', () => { st(cur).m = []; save(); renderMentor(); });
getSample().then(sm => { if (!sm) $('mnote').textContent = 'O mentor funciona quando o app é aberto pelo Claude. Aqui você ainda tem os testes automáticos.'; });

/* ---------- início ---------- */
const h0 = new Date().getHours();
$('msg').textContent = h0 < 12 ? 'Bom dia. Uma estação por vez.' : h0 < 18 ? 'Boa tarde. Bora pra próxima estação.' : 'Boa noite. Ainda dá tempo de fechar o dia.';
renderLinha(); route();
}
