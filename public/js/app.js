import { ic } from './icones.js';
import { esc, paredes, links, filtrar } from './ficha.js';
import { DADOS } from './dados.js';
import { T, usar } from './textos.js';
import * as player from './player.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
let OBRAS, SALAS, SITUACOES, VIDEOS, D, porId, lista;
function idioma(l) { usar(l); ({ OBRAS, SALAS, SITUACOES, VIDEOS } = DADOS[l]); D = { SALAS, SITUACOES }; porId = Object.fromEntries(OBRAS.map((o) => [o.id, o])); lista = OBRAS.slice(); }
idioma(T.id);
const guarda = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* modo privado */ } return null; };
const calmo = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- aviso e folha ---------- */
function avisa(m) { const a = $('#aviso'); a.textContent = m; a.hidden = false; clearTimeout(avisa.t); avisa.t = setTimeout(() => { a.hidden = true; }, 3400); }

const dlg = $('#folha');
function folha(html, { tipo = '', troca = false, url } = {}) {
  const caixa = $('#folhaIn'), aberta = dlg.open;
  caixa.dataset.tipo = tipo;
  caixa.innerHTML = `<div class="fecha"><button data-fecha aria-label="${T.fechar}">${ic('close')}</button></div>${html}`;
  if (!aberta) { dlg.showModal(); history.pushState({ folha: tipo }, '', url || location.href); } else if (url) history.replaceState({ folha: tipo }, '', url);
  if (!troca) dlg.scrollTop = 0;
  // avisos precisam ficar dentro do diálogo para aparecer por cima dele
  dlg.append($('#aviso'));
}
function fechaJa() { if (!dlg.open) return; dlg.close(); $('#folhaIn').innerHTML = ''; document.body.append($('#aviso')); }
function fecha() { if (history.state?.folha !== undefined) history.back(); else { fechaJa(); limpaUrl(); } }
function limpaUrl() { const u = new URL(location.href); if (u.searchParams.has('obra')) { u.searchParams.delete('obra'); history.replaceState(null, '', u); } }
dlg.addEventListener('cancel', (e) => { e.preventDefault(); fecha(); });
dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-fecha]')) fecha(); });

/* ---------- ficha da obra ---------- */
const vistas = new Set(JSON.parse(guarda('vistas') || '[]'));
const quando = (s) => (s ? new Date(s).toLocaleDateString(T.lang, { day: 'numeric', month: 'long', year: 'numeric' }) : '');
const video = (id) => `<iframe class="video" src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${T.video}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;

function abreObra(id) {
  const o = porId[id]; if (!o) return;
  const i = lista.findIndex((x) => x.id === id), base = i < 0 ? OBRAS : lista, k = i < 0 ? OBRAS.indexOf(o) : i;
  const ant = base[(k - 1 + base.length) % base.length], prox = base[(k + 1) % base.length];
  const telas = [o.capa, ...(o.extras || [])];
  const ficha = [[T.ano, o.ano], [T.sala, SALAS.find((s) => s.id === o.sala).n], [T.tecnica, o.tec.join(', ')], [T.situacao, SITUACOES[o.sit]], [T.mexida, o.secreto ? '' : quando(o.push)], [T.estrelas, !o.secreto && o.estrelas > 1 ? o.estrelas : '']].filter(([, v]) => v);
  const u = new URL(location.href); u.searchParams.set('obra', id);
  folha(`<article style="--cor:${o.cor}"><div class="f-capa"><img id="fImg" src="/obras/${o.capa}.webp" width="960" height="720" alt="${esc(o.t)}">${telas.length > 1 ? `<div class="f-tiras">${telas.map((t, n) => `<button data-tela="${t}" aria-pressed="${n === 0}" aria-label="${T.tela} ${n + 1}"><img src="/obras/${t}-480.webp" width="92" height="69" alt=""></button>`).join('')}</div>` : ''}</div>
<div class="f-corpo"><h2>${esc(o.t)}</h2><dl class="f-ficha">${ficha.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl><p>${esc(o.txt)}</p>
${o.links.length ? `<div class="acoes">${links(o)}</div>` : ''}
${o.scratch ? `<div class="escolhe">${o.scratch.map(([n, t]) => `<button data-scratch="${n}">${esc(t)}</button>`).join('')}</div><div id="fPalco"></div>` : ''}
${o.videos ? `<div class="fitas">${o.videos.map(([v, t]) => `<button class="yt" data-yt="${v}"><img src="https://i.ytimg.com/vi/${v}/mqdefault.jpg" width="320" height="180" alt=""><span>${esc(t)}</span></button>`).join('')}</div>` : ''}
${o.lista ? `<ul class="f-lista">${o.lista.map(([t, h, d]) => `<li><a href="${h}" target="_blank" rel="noopener"><b>${esc(t)}</b><span>${esc(d)}</span></a></li>`).join('')}</ul>` : ''}
<div class="f-nav"><button data-abrir="${ant.id}">${ic('volta')}${esc(ant.t)}</button><button data-abrir="${prox.id}">${esc(prox.t)}</button></div></div></article>`, { tipo: 'obra', url: u });
  if (!vistas.has(id)) {
    vistas.add(id); guarda('vistas', JSON.stringify([...vistas])); marca();
    if (vistas.size === OBRAS.length) setTimeout(() => { avisa(T.todasVistas(OBRAS.length)); pulo(); }, 700);
  }
}
function marca() {
  $$('[data-id]').forEach((e) => e.classList.toggle('vista', vistas.has(e.dataset.id)));
  $$('[data-conta]').forEach((e) => { const s = OBRAS.filter((o) => o.sala === e.dataset.conta), v = s.filter((o) => vistas.has(o.id)).length; e.textContent = v ? T.vistas(v, s.length) : T.obras(s.length); });
}

/* ---------- galeria ---------- */
const PADRAO = { q: '', sala: '', sit: '', tec: '', epoca: '', ordem: 'curadoria', grupo: 'sala', ver: 'parede' };
let F = { ...PADRAO };
function galeria() {
  const alvo = $('#paredes'); if (!alvo) return;
  const p = new URLSearchParams(location.search);
  F = { ...PADRAO }; for (const k in PADRAO) if (p.has(k)) F[k] = p.get(k);
  const form = $('#ajustes');
  const poe = () => { for (const k in F) { const e = form.elements[k]; if (e && e.tagName) { e.value = F[k]; e.classList?.toggle('ativo', F[k] !== PADRAO[k]); } } $$('[data-ver]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ver === F.ver)); };
  const desenha = (rola) => {
    poe(); lista = filtrar(OBRAS, F);
    alvo.innerHTML = paredes(OBRAS, F, D); marca();
    lista = $$('[data-id]', alvo).map((e) => porId[e.dataset.id]);
    const n = lista.length; $('#quantas').textContent = n === OBRAS.length ? T.obras(n) : T.deObras(n, OBRAS.length);
    const mexeu = Object.keys(PADRAO).some((k) => k !== 'ver' && F[k] !== PADRAO[k]);
    $('#limpa').hidden = !mexeu; $('#abreAj').classList.toggle('ativo', mexeu);
    const u = new URL(location.href); for (const k in PADRAO) { if (F[k] === PADRAO[k]) u.searchParams.delete(k); else u.searchParams.set(k, F[k]); }
    history.replaceState(history.state, '', u);
    if (rola) { const y = form.getBoundingClientRect(); if (y.top <= 61) scrollTo({ top: alvo.getBoundingClientRect().top + scrollY - $('.topo').offsetHeight - y.height, behavior: 'instant' }); }
  };
  let t;
  form.addEventListener('input', (e) => { if (e.target.name !== 'q') return; clearTimeout(t); t = setTimeout(() => { F.q = e.target.value; desenha(true); }, 140); });
  form.addEventListener('change', (e) => { if (e.target.name && e.target.name !== 'q') { F[e.target.name] = e.target.value; desenha(true); } });
  form.addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); });
  $$('[data-ver]', form).forEach((b) => b.addEventListener('click', () => { F.ver = b.dataset.ver; desenha(true); }));
  const gaveta = (a) => { document.body.classList.toggle('aj-aberto', a); $('#abreAj').setAttribute('aria-expanded', a); };
  $('#abreAj').addEventListener('click', () => gaveta(!document.body.classList.contains('aj-aberto')));
  $('#pronto').addEventListener('click', () => { gaveta(false); $('#abreAj').focus(); });
  form.addEventListener('keydown', (e) => { if (e.key === 'Escape') gaveta(false); });
  galeria.limpa = () => { F = { ...PADRAO, ver: F.ver }; form.elements.q.value = ''; desenha(true); };
  $('#limpa').addEventListener('click', galeria.limpa);
  $('#surpresa').addEventListener('click', () => { const r = OBRAS.filter((o) => !vistas.has(o.id)); const de = r.length ? r : OBRAS; abreObra(de[Math.floor(Math.random() * de.length)].id); });
  $('#planta').addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    F = { ...PADRAO, ver: F.ver }; desenha(); $(a.getAttribute('href')).scrollIntoView({ behavior: calmo.matches ? 'auto' : 'smooth' });
  });
  const ag = $('#aguiaCaixa'); ag.addEventListener('click', () => { pulo(); toque(); });
  const simples = Object.keys(PADRAO).every((k) => F[k] === PADRAO[k]);
  if (simples) { poe(); marca(); lista = $$('[data-id]', alvo).map((e) => porId[e.dataset.id]); } else desenha();
}
let som; function toque() { som ||= new Audio('/img/sting.mp3'); som.currentTime = 0; som.volume = 0.6; som.play().catch(() => {}); }
function pulo() { const a = $('#aguiaCaixa'); if (!a) return; a.classList.add('pulo'); clearTimeout(pulo.t); pulo.t = setTimeout(() => a.classList.remove('pulo'), 1900); }

/* ---------- sobre ---------- */
function sobre() {
  const s = $('.sobre'); if (!s) return;
  $('.vozes').addEventListener('click', (e) => {
    const b = e.target.closest('[data-voz]'); if (!b) return; const v = b.dataset.voz;
    $$('[data-voz]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    if (v === 'todas') delete s.dataset.so; else { s.dataset.so = v; $(`[data-v="${v}"]`)?.scrollIntoView({ block: 'center', behavior: calmo.matches ? 'auto' : 'smooth' }); }
  });
  const peca = $('#peca');
  $('.painel').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('.painel button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    peca.innerHTML = `<b>${esc(b.textContent)}</b><span>${esc(b.dataset.onde)}</span>`;
  });
}

/* ---------- canal ---------- */
function canal() {
  if (!$('#tv')) return; const tudo = [...VIDEOS[2012].map((v) => [2012, ...v]), ...VIDEOS[2013].map((v) => [2013, ...v])];
  const cores = ['#0b3fae', '#b00d17', '#0a6b4b', '#6b1a34', '#7a4b00', '#3a1d7a']; let n = 0;
  for (const f of ['2012', '2013']) $(`[data-fase="${f}"]`).innerHTML = tudo.map((v, i) => (v[0] === +f ? `<li><button data-ch="${i}">${esc(v[1])}<span>${esc(v[2])} ${T.views}</span></button></li>` : '')).join('');
  const liga = (i) => {
    n = (i + tudo.length) % tudo.length; const [ano, t, v, d] = tudo[n], tela = $('#tela');
    tela.style.setProperty('--fundo', cores[n % cores.length]);
    tela.innerHTML = `<span class="ch">CH ${String(n + 1).padStart(2, '0')}</span><b>${esc(t)}</b><small>${esc(T.ate(v, ano))}</small>${d ? `<small>${esc(d)}</small>` : ''}`;
    tela.classList.remove('chia'); void tela.offsetWidth; tela.classList.add('chia');
    $$('[data-ch]').forEach((b) => b.setAttribute('aria-current', +b.dataset.ch === n));
  };
  $('#chMais').addEventListener('click', () => liga(n + 1)); $('#chMenos').addEventListener('click', () => liga(n - 1));
  $('.canal').addEventListener('click', (e) => { const b = e.target.closest('[data-ch]'); if (b) { liga(+b.dataset.ch); $('#tv').scrollIntoView({ block: 'center', behavior: calmo.matches ? 'auto' : 'smooth' }); } });
  liga(10);
}

/* ---------- páginas sem recarregar, para a música não parar ---------- */
const monta = () => { document.body.classList.remove('aj-aberto'); galeria(); sobre(); canal(); olhos(); player.repinta(); const o = new URLSearchParams(location.search).get('obra'); if (o && porId[o] && !dlg.open) { history.replaceState(null, '', limpo()); abreObra(o); } };
const limpo = () => { const u = new URL(location.href); u.searchParams.delete('obra'); return u; };
let rota = location.pathname;
const ROTAS = ['/', '/sobre/', '/canal/', '/en/', '/en/about/', '/en/channel/'];
// Troca de idioma: atualiza o que fica fora do <main> sem parar a música.
function veste(doc) {
  raiz.lang = doc.documentElement.lang; idioma(raiz.lang === 'en' ? 'en' : 'pt');
  for (const s of ['.pular', '.marca', '.topo nav', '.lateral', '.pe p', '#idioma']) $(s).replaceWith($(s, doc).cloneNode(true));
  $$('body [id]', doc).forEach((n) => { const e = document.getElementById(n.id); if (!e || e.closest('main')) return; for (const a of ['aria-label', 'title']) if (n.hasAttribute(a)) e.setAttribute(a, n.getAttribute(a)); const x = $('.sr', e), y = $('.sr', n); if (x && y) x.textContent = y.textContent; });
}
async function vai(url, empurra = true) {
  const u = new URL(url, location.href);
  let doc;
  try { const r = await fetch(u.pathname); if (!r.ok) throw new Error(r.status); doc = new DOMParser().parseFromString(await r.text(), 'text/html'); } catch (e) { location.href = u; return; }
  fechaJa();
  if (empurra) history.pushState(null, '', u);
  rota = u.pathname;
  if (doc.documentElement.lang !== raiz.lang) veste(doc);
  for (const s of ['link[rel=canonical]', 'meta[name=description]']) $(s)?.replaceWith($(s, doc));
  $('#idioma').href = $('#idioma', doc).getAttribute('href');
  const novo = $('#conteudo', doc); $('#conteudo').replaceWith(novo); document.title = doc.title;
  $$('.topo nav a').forEach((a) => (a.getAttribute('href') === rota ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  if (empurra) scrollTo({ top: 0, behavior: 'instant' });
  novo.focus({ preventScroll: true }); monta();
}
document.addEventListener('click', (e) => {
  const ab = e.target.closest('[data-abrir]'); if (ab) { abreObra(ab.dataset.abrir); return; }
  const yt = e.target.closest('[data-yt]'); if (yt) { const c = document.createElement('div'); c.innerHTML = video(yt.dataset.yt).replace('?rel=0', '?rel=0&autoplay=1'); yt.parentElement.prepend(c); c.style.gridColumn = '1/-1'; yt.parentElement.querySelectorAll('iframe').forEach((f) => { if (!c.contains(f)) f.parentElement.remove(); }); return; }
  const tl = e.target.closest('[data-tela]'); if (tl) { $('#fImg').src = `/obras/${tl.dataset.tela}.webp`; $$('[data-tela]').forEach((b) => b.setAttribute('aria-pressed', b === tl)); return; }
  const sc = e.target.closest('[data-scratch]'); if (sc) { $$('[data-scratch]').forEach((b) => b.setAttribute('aria-pressed', b === sc)); const j = porId.scratch.scratch.find((x) => x[0] === +sc.dataset.scratch); $('#fPalco').innerHTML = `<p style="margin-bottom:10px">${esc(j[2])}</p><iframe class="video s" src="https://scratch.mit.edu/projects/${j[0]}/embed" title="${esc(j[1])}" allowfullscreen></iframe>`; return; }
  if (e.target.closest('[data-limpar]')) { galeria.limpa(); return; }
  const a = e.target.closest('a[href]');
  if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button || a.origin !== location.origin || !ROTAS.includes(a.pathname) || a.hash) return;
  e.preventDefault(); if (dlg.open) { fechaJa(); limpaUrl(); }
  const u = new URL(a.href); if (a.id === 'idioma' && $('#paredes')) { u.search = location.search; u.searchParams.delete('tec'); }
  vai(u);
});
addEventListener('popstate', () => {
  if (location.pathname !== rota) { vai(location.href, false); return; }
  if (history.state?.folha === undefined) fechaJa();
  else { const o = new URLSearchParams(location.search).get('obra'); if (o && !dlg.open) { history.replaceState(null, '', limpo()); abreObra(o); } }
});

/* ---------- luz, olhos e teclado ---------- */
const raiz = document.documentElement, bLuz = $('#luz');
function luz(apaga) { raiz.classList.toggle('apagada', apaga); bLuz.setAttribute('aria-pressed', apaga); guarda('luz', apaga ? '0' : '1'); }
bLuz.setAttribute('aria-pressed', raiz.classList.contains('apagada'));
bLuz.addEventListener('click', () => { const a = !raiz.classList.contains('apagada'); luz(a); avisa(a ? T.apagou : T.acendeu); });
$('#abreRedes').addEventListener('click', () => folha(`<div class="f-corpo"><h2>${T.redes}</h2>${$('.lateral').innerHTML}</div>`, { tipo: 'redes' }));

const fino = matchMedia('(pointer:fine)');
let pupilas = [], quadro = 0, mx = 0, my = 0;
function olhos() { pupilas = $$('.pupila'); }
addEventListener('pointermove', (e) => {
  mx = e.clientX; my = e.clientY; if (quadro) return;
  quadro = requestAnimationFrame(() => {
    quadro = 0;
    if (fino.matches) { raiz.style.setProperty('--mx', `${mx}px`); raiz.style.setProperty('--my', `${my - 60}px`); }
    if (!pupilas.length) return;
    const r = $('#aguia').getBoundingClientRect(); if (r.bottom < 0) return;
    const dx = (mx - (r.left + r.width * 0.52)) / innerWidth, dy = (my - (r.top + r.height * 0.3)) / innerHeight;
    const passo = (v, m) => Math.max(-m, Math.min(m, Math.round(v * m * 2.4))) * 7.83;
    pupilas.forEach((p) => p.setAttribute('transform', `translate(${passo(dx, 2) } ${passo(dy, 1)})`));
  });
}, { passive: true });
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input,select,textarea') || dlg.open) return;
  if (e.key === '/' && $('#ajustes')) { e.preventDefault(); $('#ajustes').elements.q.focus(); }
  if (e.key === 'l' || e.key === 'L') bLuz.click();
});

monta();
(window.requestIdleCallback || ((f) => setTimeout(f, 400)))(() => player.iniciar({ folha, avisa }));
