// Player do rodapé. As faixas vêm direto do acervo publicado em /organizefy/.
// Sem som ele só simula a reprodução, como no Organizefy; com som, usa o player oficial do Spotify.
import { ic } from './icones.js';
import { esc } from './ficha.js';

const BASE = '/organizefy/';
const $ = (s, r = document) => r.querySelector(s);
const enc = encodeURIComponent;
const nf = new Intl.NumberFormat('pt-BR');
const mmss = (s) => { if (s == null || Number.isNaN(s)) return '0:00'; s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const MES = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
const data = (r) => { if (!r) return ''; const [y, m, d] = r.split('-'); return !m || (m === '01' && d === '01') ? y : `${+d} ${MES[+m - 1]} ${y}`; };
const embaralha = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const primeiro = (a) => String(a || '').split(/, | & | feat\. | ft\. /i)[0].trim();

let T = [], PL = [], ordem = [], fila = [], qi = 0;
let tocando = true, passou = 0, antes = 0, repete = false, aleatorio = true;
let folha, avisa;
// som de verdade
let ctl = null, som = false, carregandoApi = null, durSom = 0, posSom = 0, trocou = false, respondeu = false;

const cur = () => T[fila[qi]];
const capa = (t) => (t.i ? BASE + t.i : BASE + 'assets/blank.svg');
const dur = (t) => (som && durSom ? durSom : t.d || 210);
const spotify = (t) => `https://open.spotify.com/track/${t.sp}`;
const artistaUrl = (t) => `${BASE}#/a/${enc(primeiro(t.a))}`;

export async function iniciar(opts) {
  ({ folha, avisa } = opts);
  let j;
  try { const r = await fetch(`${BASE}data/acervo.json`); if (!r.ok) throw new Error(r.status); j = await r.json(); } catch (e) {
    $('#plTitulo').textContent = 'O acervo não abriu'; $('#plArtista').textContent = 'Tente de novo mais tarde';
    document.querySelectorAll('.pl button').forEach((b) => { b.disabled = true; });
    return;
  }
  T = j.tracks; PL = j.playlists;
  T.forEach((t, i) => { t.id = i; t.pl = []; });
  PL.forEach((p) => new Set(p.t).forEach((i) => T[i].pl.push(p)));
  ordem = T.filter((t) => t.sp).map((t) => t.id);
  if (!ordem.length) ordem = T.map((t) => t.id);
  fila = embaralha(ordem); qi = 0; antes = performance.now();
  $('#player').removeAttribute('data-vazio');
  ligarBotoes(); pinta(true);
  setInterval(tique, 250);
}

function tique() {
  const agora = performance.now(), dt = (agora - antes) / 1000; antes = agora;
  if (!tocando) return;
  if (!som) { passou += dt; if (passou >= dur(cur())) { if (repete) passou = 0; else { pula(1); return; } } }
  barra();
}

function pula(n) {
  if (n < 0 && passou > 4) { busca(0); return; }
  qi = (qi + n + fila.length) % fila.length; passou = 0; durSom = 0; pinta(true);
  if (som) carregarSom();
}
function escolhe(id) { const k = fila.indexOf(id); if (k >= 0) qi = k; else { qi += 1; fila.splice(qi, 0, id); } passou = 0; durSom = 0; tocando = true; pinta(true); if (som) carregarSom(); }
function alterna() { tocando = !tocando; antes = performance.now(); if (som && ctl) (tocando ? ctl.resume() : ctl.pause()); pinta(); }
function busca(f) { passou = dur(cur()) * f; if (som && ctl) ctl.seek(Math.floor(passou)); barra(); }
function embaralhar() {
  aleatorio = !aleatorio; const c = fila[qi];
  if (aleatorio) { fila = [c, ...embaralha(ordem.filter((x) => x !== c))]; qi = 0; } else { fila = ordem.slice(); qi = Math.max(0, fila.indexOf(c)); }
  pinta(); avisa(aleatorio ? 'Aleatório ligado' : 'Aleatório desligado');
}
function repetir() { repete = !repete; pinta(); avisa(repete ? 'Repetindo esta faixa' : 'Repetição desligada'); }

function barra() {
  const t = cur(); if (!t) return; const d = dur(t), f = Math.min(1, passou / d);
  $('#plMini').style.width = `${f * 100}%`;
  for (const [s, c, u] of [['#plSeek', '#plCur', '#plDur'], ['#agSeek', '#agCur', '#agDur']]) {
    const r = $(s); if (!r) continue;
    if (!r.matches(':active')) { r.value = Math.round(f * 1000); r.style.setProperty('--f', `${f * 100}%`); }
    $(c).textContent = mmss(passou); $(u).textContent = mmss(d);
  }
}

function pinta(mudou) {
  const t = cur(); if (!t) return; const raiz = document.documentElement;
  $('#plCapa').src = capa(t); $('#plTitulo').textContent = t.t; $('#plArtista').textContent = t.a || '';
  $('#plFaixa').setAttribute('aria-label', `Ver o que está tocando: ${t.t}, ${t.a || ''}`);
  document.querySelectorAll('[data-pl=toca],#plPlay').forEach((b) => { b.innerHTML = ic(tocando ? 'pause' : 'play'); b.setAttribute('aria-label', tocando ? 'Pausar' : 'Tocar'); });
  document.querySelectorAll('[data-pl=shuffle],#plShuffle').forEach((b) => b.setAttribute('aria-pressed', aleatorio));
  document.querySelectorAll('[data-pl=repeat],#plRepeat').forEach((b) => b.setAttribute('aria-pressed', repete));
  document.querySelectorAll('[data-pl=som],#plSom').forEach((b) => { b.setAttribute('aria-pressed', som); b.innerHTML = `${ic(som ? 'som' : 'mudo')}<span>${som ? 'Som ligado' : 'Ligar o som'}</span>`; b.setAttribute('aria-label', som ? 'Desligar o som' : 'Ligar o som'); });
  $('#plOpen').href = t.sp ? spotify(t) : BASE;
  raiz.style.setProperty('--tom', t.c ? `color-mix(in srgb, ${t.c} 72%, #222838)` : '#39404f');
  // a águia balança no BPM da faixa
  let bpm = t.bpm || 120; while (bpm > 170) bpm /= 2; while (bpm < 70) bpm *= 2;
  raiz.style.setProperty('--batida', `${(60 / bpm).toFixed(3)}s`);
  raiz.classList.toggle('tocando', tocando);
  const b = $('#bpm'); if (b) b.textContent = t.bpm ? `${Math.round(t.bpm)} BPM` : '';
  if (mudou && $('#folha').open && $('#folhaIn').dataset.tipo === 'agora') agora(true);
  barra();
}
export const repinta = () => { if (T.length) pinta(); };

/* ---------- som: Spotify iFrame API ---------- */
function api() {
  carregandoApi ||= new Promise((ok, erro) => {
    window.onSpotifyIframeApiReady = ok;
    const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true; s.onerror = () => { carregandoApi = null; erro(new Error('spotify')); };
    document.head.append(s);
  });
  return carregandoApi;
}
async function carregarSom() {
  const uri = `spotify:track:${cur().sp}`; durSom = 0; posSom = 0; trocou = true; respondeu = false;
  const vigia = setTimeout(() => { if (som && !respondeu) avisa('Não começou? Toque no player do Spotify ou pule a faixa.'); }, 6000);
  if (ctl) { ctl.loadUri(uri); if (tocando) ctl.play(); return; }
  try {
    const A = await api();
    A.createController($('#spotify'), { uri, width: '100%', height: 80, theme: 'dark' }, (c) => {
      ctl = c;
      c.addListener('ready', () => { if (som && tocando) c.play(); });
      c.addListener('playback_update', ({ data: e }) => {
        if (!som) return;
        const pos = e.position / 1000, d = e.duration / 1000;
        if (d) durSom = d;
        if (!e.isPaused && !e.isBuffering && pos > 0) { respondeu = true; trocou = false; if (!tocando) { tocando = true; pinta(); } }
        const acabou = !trocou && e.isPaused && durSom && (posSom > durSom - 1.6 || pos >= durSom - 0.3);
        if (acabou) { trocou = true; if (repete) { c.seek(0); c.resume(); trocou = false; posSom = 0; } else pula(1); return; }
        if (e.isPaused && !trocou && !e.isBuffering && tocando && pos > 0) { tocando = false; pinta(); }
        posSom = pos; if (!trocou) passou = pos; barra();
      });
    });
  } catch (e) { clearTimeout(vigia); desligar(); avisa('O Spotify não respondeu. Seguimos sem som.'); }
}
function ligar() { som = true; tocando = true; passou = 0; $('#som').hidden = false; pinta(); carregarSom(); avisa('Sem login no Spotify, toca uma prévia de 30 segundos.'); }
function desligar() { som = false; durSom = 0; $('#som').hidden = true; if (ctl) ctl.pause(); antes = performance.now(); pinta(); }
const alternaSom = () => (som ? desligar() : ligar());

/* ---------- folhas ---------- */
function agora(troca) {
  const t = cur();
  const prox = Array.from({ length: 5 }, (_, k) => T[fila[(qi + 1 + k) % fila.length]]);
  folha(`<div class="agora"><div class="agora-in"><div class="topo-a"><img class="arte" src="${esc(t.b || capa(t))}" width="360" height="360" alt="Capa de ${esc(t.al || t.t)}"><div><h2>${esc(t.t)}</h2><p class="quem">${esc(t.a || '')}</p>${t.al ? `<p class="quem">${esc(t.al)}</p>` : ''}${t.lk ? '<p class="lk">Está nas minhas curtidas</p>' : ''}</div></div>
<div class="pl-barra"><span id="agCur">0:00</span><input type="range" id="agSeek" min="0" max="1000" value="0" aria-label="Posição da faixa"><span id="agDur">0:00</span></div>
<div class="pl-ctl"><button class="bt" data-pl="shuffle" aria-label="Aleatório">${ic('shuffle')}</button><button class="bt" data-pl="prev" aria-label="Anterior">${ic('prev')}</button><button class="bt toca" data-pl="toca">${ic('pause')}</button><button class="bt" data-pl="next" aria-label="Próxima">${ic('next')}</button><button class="bt" data-pl="repeat" aria-label="Repetir faixa">${ic('repeat')}</button></div>
<div class="linha-ac"><button class="ir" data-pl="som"></button><a class="ir leve" href="${BASE}" target="_blank" rel="noopener">Abrir o Organizefy${ic('external')}</a><a class="ir leve" href="${spotify(t)}" target="_blank" rel="noopener">${ic('spotify')}Abrir no Spotify</a><button class="ir leve" data-pl="stories">${ic('share')}Card para stories</button><a class="ir leve" href="${artistaUrl(t)}" target="_blank" rel="noopener">Mais de ${esc(primeiro(t.a))}${ic('external')}</a></div>
<dl class="fatos">${[['Lançamento', data(t.r)], ['Duração', mmss(t.d)], ['BPM', t.bpm ? Math.round(t.bpm) : ''], ['Gênero', t.g], ['Subgênero', t.s], ['Humor', t.h], ['Playlists', nf.format(t.pl.length)]].filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${t.pl.length ? `<div><h3>Nas playlists</h3><div class="linha-ac" style="margin-top:12px">${t.pl.slice(0, 6).map((p) => `<a class="ir leve" href="${BASE}#/p/${esc(p.id)}" target="_blank" rel="noopener">${esc(p.n)}</a>`).join('')}</div></div>` : ''}
<div><h3>A seguir</h3><ul class="fila" style="margin-top:8px">${prox.map((u) => `<li><button data-faixa="${u.id}"><img src="${esc(capa(u))}" width="44" height="44" alt="" loading="lazy"><span><b>${esc(u.t)}</b><small>${esc(u.a || '')}</small></span></button></li>`).join('')}</ul></div>
</div></div>`, { tipo: 'agora', troca });
  pinta();
}

const carregaImg = (src, cors) => new Promise((ok, no) => { const im = new Image(); if (cors) im.crossOrigin = 'anonymous'; im.onload = () => ok(im); im.onerror = no; im.src = src; });
function quebra(c, texto, w, max) {
  const out = []; let l = '';
  for (const p of String(texto).split(/\s+/)) { const x = l ? `${l} ${p}` : p; if (c.measureText(x).width <= w) l = x; else { if (l) out.push(l); l = p; } }
  if (l) out.push(l);
  if (out.length > max) { out.length = max; let u = out[max - 1]; while (u && c.measureText(`${u}…`).width > w) u = u.slice(0, -1); out[max - 1] = `${u}…`; }
  return out;
}
async function stories() {
  const t = cur();
  folha('<div class="agora stories"><div class="agora-in"><h2>Desenhando o card</h2></div></div>', { tipo: 'stories', troca: $('#folha').open });
  await document.fonts.load('80px "Jersey 10"');
  const W = 1080, H = 1920, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  let im = null; for (const [s, k] of [[t.b, true], [capa(t), false]]) { if (!s) continue; try { im = await carregaImg(s, k); break; } catch (e) { /* tenta a próxima */ } }
  c.fillStyle = t.c || '#1a5ae0'; c.fillRect(0, 0, W, H);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(12,14,21,.05)'); g.addColorStop(1, 'rgba(12,14,21,.88)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const x = 110, w = W - 220;
  c.fillStyle = '#fff'; c.fillRect(x - 24, 260, w + 48, w + 48); if (im) { const q = Math.min(im.width, im.height); c.drawImage(im, (im.width - q) / 2, (im.height - q) / 2, q, q, x, 284, w, w); }
  let y = 284 + w + 150; c.fillStyle = '#fff'; c.font = '800 74px "Atkinson Next",sans-serif';
  for (const l of quebra(c, t.t, w, 2)) { c.fillText(l, x, y); y += 84; }
  c.font = '500 44px "Atkinson Next",sans-serif'; c.fillStyle = 'rgba(255,255,255,.85)'; for (const l of quebra(c, t.a || '', w, 1)) { c.fillText(l, x, y); y += 60; }
  c.font = '400 40px "Atkinson Next",sans-serif'; c.fillText([t.s || t.g, t.r && t.r.slice(0, 4), t.bpm && `${Math.round(t.bpm)} BPM`].filter(Boolean).join(', '), x, y + 8);
  try { const ag = await carregaImg('/img/cabeca.webp'); c.imageSmoothingEnabled = false; c.drawImage(ag, x - 10, H - 290, 170, 170); } catch (e) { /* sem águia */ }
  c.fillStyle = '#ffc400'; c.font = '400 108px "Jersey 10"'; c.fillText('mreaggle.com', x + 185, H - 185);
  const blob = await new Promise((r) => cv.toBlob(r, 'image/png')); const url = URL.createObjectURL(blob);
  const nome = `mreaggle-${(t.t || 'musica').normalize('NFKD').replace(/[^\w]+/g, '-').toLowerCase().slice(0, 40)}.png`;
  const arq = new File([blob], nome, { type: 'image/png' }); const da = navigator.canShare?.({ files: [arq] });
  folha(`<div class="agora stories"><div class="agora-in"><img src="${url}" width="1080" height="1920" alt="Card de ${esc(t.t)}"><div class="linha-ac" style="justify-content:center">${da ? `<button class="ir" id="mandaCard">${ic('share')}Compartilhar</button>` : ''}<a class="ir${da ? ' leve' : ''}" href="${url}" download="${nome}">${ic('download')}Baixar imagem</a></div></div></div>`, { tipo: 'stories', troca: true });
  $('#mandaCard')?.addEventListener('click', async () => { try { await navigator.share({ files: [arq], text: `${t.t}, ${t.a}. Achei em mreaggle.com` }); } catch (e) { if (e.name !== 'AbortError') avisa('Não deu para compartilhar. Baixe a imagem.'); } });
}

function ligarBotoes() {
  const acao = { shuffle: embaralhar, prev: () => pula(-1), toca: alterna, next: () => pula(1), repeat: repetir, som: alternaSom, stories };
  const ids = { plShuffle: 'shuffle', plPrev: 'prev', plPlay: 'toca', plNext: 'next', plRepeat: 'repeat', plSom: 'som', somFecha: 'som', plShare: 'stories' };
  for (const [id, a] of Object.entries(ids)) $(`#${id}`).addEventListener('click', acao[a]);
  $('#plFaixa').addEventListener('click', () => agora()); $('#plInfo').addEventListener('click', () => agora());
  $('#folha').addEventListener('click', (e) => { const b = e.target.closest('[data-pl],[data-faixa]'); if (!b) return; if (b.dataset.faixa) escolhe(+b.dataset.faixa); else acao[b.dataset.pl]?.(); });
  document.addEventListener('input', (e) => { if (e.target.matches('#plSeek,#agSeek')) { e.target.style.setProperty('--f', `${e.target.value / 10}%`); passou = dur(cur()) * e.target.value / 1000; } });
  document.addEventListener('change', (e) => { if (e.target.matches('#plSeek,#agSeek')) busca(e.target.value / 1000); });
}
