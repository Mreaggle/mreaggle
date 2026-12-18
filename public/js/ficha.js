// Moldes usados tanto no build (Node) quanto no navegador.
import { ic } from './icones.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const coll = new Intl.Collator('pt-BR', { numeric: true, sensitivity: 'base' });

export const EPOCAS = [
  ['a', '2010 a 2013', 2010, 2013],
  ['b', '2014 a 2019', 2014, 2019],
  ['c', '2020 a 2025', 2020, 2025],
  ['d', '2026 em diante', 2026, 9999],
];

export const ORDENS = {
  curadoria: ['Curadoria', (a, b) => b.peso - a.peso],
  novas: ['Mais novas', (a, b) => b.ano - a.ano || String(b.criado || '').localeCompare(a.criado || '') || b.peso - a.peso],
  antigas: ['Mais antigas', (a, b) => a.ano - b.ano || String(a.criado || '').localeCompare(b.criado || '') || b.peso - a.peso],
  mexidas: ['Mexidas há pouco', (a, b) => String(b.push || '').localeCompare(a.push || '') || b.ano - a.ano],
  az: ['De A a Z', (a, b) => coll.compare(a.t, b.t)],
};

export const GRUPOS = { sala: 'Sala', ano: 'Ano', tec: 'Técnica', sit: 'Situação', nada: 'Sem grupo' };

export function filtrar(obras, f) {
  const q = norm(f.q).trim().split(/\s+/).filter(Boolean);
  const ep = EPOCAS.find((e) => e[0] === f.epoca);
  return obras.filter((o) => {
    if (f.sala && o.sala !== f.sala) return false;
    if (f.sit && o.sit !== f.sit) return false;
    if (f.tec && !o.tec.includes(f.tec)) return false;
    if (ep && (o.ano < ep[2] || o.ano > ep[3])) return false;
    if (q.length) { const alvo = norm(`${o.t} ${o.d} ${o.txt} ${o.tec.join(' ')} ${o.ano}`); if (!q.every((w) => alvo.includes(w))) return false; }
    return true;
  });
}

export function agrupar(obras, f, { SALAS, SITUACOES }) {
  const lista = obras.slice().sort(ORDENS[f.ordem]?.[1] || ORDENS.curadoria[1]);
  const por = (fn) => { const m = new Map(); lista.forEach((o) => { const k = fn(o); if (!m.has(k)) m.set(k, []); m.get(k).push(o); }); return m; };
  if (f.grupo === 'sala') { const m = por((o) => o.sala); return SALAS.filter((s) => m.has(s.id)).map((s) => ({ id: s.id, n: s.n, d: s.d, obras: m.get(s.id) })); }
  if (f.grupo === 'sit') { const m = por((o) => o.sit); return Object.keys(SITUACOES).filter((k) => m.has(k)).map((k) => ({ id: k, n: SITUACOES[k], obras: m.get(k) })); }
  if (f.grupo === 'ano') { const dir = f.ordem === 'antigas' ? 1 : -1; return [...por((o) => o.ano)].sort((a, b) => dir * (a[0] - b[0])).map(([k, v]) => ({ id: `a${k}`, n: String(k), obras: v })); }
  if (f.grupo === 'tec') return [...por((o) => o.tec[0])].sort((a, b) => b[1].length - a[1].length || coll.compare(a[0], b[0])).map(([k, v]) => ({ id: `t-${norm(k).replace(/[^a-z0-9]+/g, '-')}`, n: k, obras: v }));
  return [{ id: 'tudo', n: '', obras: lista }];
}

const fora = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '');
export const links = (o) => o.links.map(([l, u], i) => `<a class="${i === 0 && l !== 'Código' ? 'ir' : 'ir leve'}" href="${esc(u)}"${fora(u)}>${esc(l)}${fora(u) ? ic('external') : ''}</a>`).join('');

export function card(o, i, n, S) {
  // Larguras: completa as linhas de 3 colunas (g3) e de 2 colunas (g2) sem deixar buraco.
  const grandes = (3 - (n % 3)) % 3;
  const g3 = (i === 0 && grandes > 0) || (i === 3 && grandes === 2);
  const g2 = i === 0 && n % 2 === 1;
  return `<article class="obra${g3 ? ' g3' : ''}${g2 ? ' g2' : ''}" data-id="${o.id}" style="--cor:${o.cor}${o.foco ? `;--foco:${o.foco}` : ''}">
<button class="quadro" data-abrir="${o.id}" tabindex="-1" aria-hidden="true"><img src="/obras/${o.capa}-480.webp" srcset="/obras/${o.capa}-480.webp 480w, /obras/${o.capa}.webp 960w" sizes="${g3 ? '(min-width:1080px) 820px, ' : ''}${g2 ? '(min-width:700px) 92vw, ' : ''}(max-width:700px) 92vw, 46vw" width="960" height="720" alt="" loading="lazy" decoding="async"></button>
<div class="placa"><h3><button data-abrir="${o.id}">${esc(o.t)}</button></h3>
<dl><div><dt>Ano</dt><dd>${o.ano}</dd></div><div><dt>Situação</dt><dd>${esc(S[o.sit])}</dd></div><div class="larga"><dt>Técnica</dt><dd>${esc(o.tec.join(', '))}</dd></div></dl>
<p>${esc(o.d)}</p>
<div class="acoes">${o.links.length ? links({ links: o.links.length > 2 ? [o.links[0], o.links[o.links.length - 1]] : o.links }) : `<button class="ir" data-abrir="${o.id}">${o.lista ? 'Ver a lista' : 'Ver as telas'}</button>`}</div></div></article>`;
}

export function linha(o, S, salas) {
  return `<li class="linha" data-id="${o.id}"><button class="mini" data-abrir="${o.id}" tabindex="-1" aria-hidden="true"><img src="/obras/${o.capa}-480.webp" width="96" height="72" alt="" loading="lazy"></button><h3><button data-abrir="${o.id}">${esc(o.t)}</button></h3><span class="l-ano">${o.ano}</span><span class="l-sala">${esc(salas.find((s) => s.id === o.sala).n)}</span><span class="l-tec">${esc(o.tec.join(', '))}</span><span class="l-sit">${esc(S[o.sit])}</span>${o.links[0] ? `<a class="l-ir" href="${esc(o.links[0][1])}"${fora(o.links[0][1])} aria-label="${esc(o.links[0][0])}: ${esc(o.t)}">${ic('external')}</a>` : '<span></span>'}</li>`;
}

export function paredes(obras, f, D) {
  const grupos = agrupar(filtrar(obras, f), f, D);
  if (!grupos.length || !grupos[0].obras.length) return '<section class="parede p-vazia"><div class="miolo"><h2>Parede vazia</h2><p>Nenhuma obra combina com esses filtros.</p><button class="ir" data-limpar>Limpar filtros</button></div></section>';
  const tintas = D.SALAS.map((s) => s.id);
  return grupos.map((g, i) => {
    const tinta = f.grupo === 'sala' ? g.id : f.grupo === 'nada' ? 'praca' : tintas[i % tintas.length];
    return `<section class="parede p-${tinta}" id="sala-${g.id}" data-grupo="${g.id}"><div class="miolo">${g.n ? `<header class="texto-parede"><h2>${esc(g.n)}</h2>${g.d ? `<p>${esc(g.d)}</p>` : ''}</header>` : ''}${f.ver === 'lista'
      ? `<ol class="catalogo">${g.obras.map((o) => linha(o, D.SITUACOES, D.SALAS)).join('')}</ol>`
      : `<div class="quadros">${g.obras.map((o, k) => card(o, k, g.obras.length, D.SITUACOES)).join('')}</div>`}</div></section>`;
  }).join('');
}
