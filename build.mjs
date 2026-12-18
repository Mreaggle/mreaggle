// Gera o site em dist/. Uso: node build.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { OBRAS, SALAS, SITUACOES, PAGES } from './src/obras.mjs';
import { BANCADA } from './src/bancada.mjs';
import { VIDEOS } from './src/videos.mjs';
import { pagina, aguia, PARES } from './src/layout.mjs';
import { paredes, esc, EPOCAS, ORDENS } from './public/js/ficha.js';
import { T, usar } from './public/js/textos.js';
import * as EN from './src/en/obras.mjs';
import * as BEN from './src/en/bancada.mjs';
import { ic } from './public/js/icones.js';

const raiz = path.dirname(new URL(import.meta.url).pathname), dist = path.join(raiz, 'dist');
const ler = (f) => fs.readFileSync(path.join(raiz, f), 'utf8');
const gravar = (f, s) => { const p = path.join(dist, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };

// Datas e estrelas: busca no GitHub e, se não der, usa a última cópia salva.
const copia = path.join(raiz, 'src/github.json');
let gh = JSON.parse(fs.readFileSync(copia, 'utf8'));
try {
  const r = await fetch('https://api.github.com/users/mreaggle/repos?per_page=100', { headers: { 'user-agent': 'site-build', ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) } });
  if (!r.ok) throw new Error(`GitHub ${r.status}`);
  for (const x of await r.json()) gh[x.name] = { push: x.pushed_at, criado: x.created_at, estrelas: x.stargazers_count };
  if (process.argv.includes('--salvar')) fs.writeFileSync(copia, `${JSON.stringify(gh, null, 1)}\n`);
} catch (e) { console.warn(`Sem dados novos do GitHub (${e.message}); usando a cópia.`); }
const obras = OBRAS.map((o) => ({ ...o, ...(o.repo ? gh[o.repo] : {}) })).sort((a, b) => b.peso - a.peso);

fs.rmSync(dist, { recursive: true, force: true });
fs.cpSync(path.join(raiz, 'public'), dist, { recursive: true });

// Inglês: a mesma ficha com os textos trocados. O build para se faltar tradução.
const exige = (v, o) => { if (!v) throw new Error(`Falta tradução: ${o}`); return v; };
const obrasEn = obras.map((o) => {
  const e = exige(EN.OBRAS[o.id], o.id);
  return { ...o, t: e.t || o.t, d: exige(e.d, `${o.id}.d`), txt: exige(e.txt, `${o.id}.txt`), tec: o.tec.map((x) => EN.TECNICAS[x] || x),
    links: o.links.map(([l, u]) => [exige(EN.LINKS[l], `link ${l}`), u === '/canal/' ? '/en/channel/' : u]),
    ...(o.videos ? { videos: o.videos.map(([v, t], i) => [v, e.videos?.[i] || t]) } : {}),
    ...(o.scratch ? { scratch: o.scratch.map(([n], i) => [n, ...e.scratch[i]]) } : {}),
    ...(o.lista ? { lista: o.lista.map(([t, u], i) => [t, u, exige(e.lista[i], `${o.id}.lista`)]) } : {}) };
});
const DADOS = {
  pt: { OBRAS: obras, SALAS, SITUACOES, VIDEOS },
  en: { OBRAS: obrasEn, SALAS: SALAS.map((s) => ({ id: s.id, n: EN.SALAS[s.id][0], d: EN.SALAS[s.id][1] })), SITUACOES: EN.SITUACOES, VIDEOS: Object.fromEntries(Object.entries(VIDEOS).map(([a, l]) => [a, l.map(([t, v, d]) => [t, v.replace('.', ','), d])])) },
};
gravar('js/dados.js', `export const DADOS=${JSON.stringify(DADOS)};\n`);

// Versão nos endereços de CSS e JS, para o navegador não misturar publicações.
const h = crypto.createHash('sha1'); for (const f of ['css/site.css', 'js/app.js', 'js/player.js', 'js/ficha.js', 'js/icones.js', 'js/textos.js', 'js/dados.js']) h.update(fs.readFileSync(path.join(dist, f)));
const v = h.digest('hex').slice(0, 8);
for (const f of ['app', 'player', 'ficha']) { const p = path.join(dist, `js/${f}.js`); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/from '(\.\/[a-z]+\.js)'/g, `from '$1?v=${v}'`)); }

const sel = (nome, rotulo, ops) => `<label class="campo"><span>${rotulo}</span><select name="${nome}">${ops.map(([a, b]) => `<option value="${esc(a)}">${esc(b)}</option>`).join('')}</select></label>`;
const anos = Math.max(...obras.map((o) => o.ano)) - Math.min(...obras.map((o) => o.ano));

const H = {
  pt: {
    titulo: 'Mreaggle: a galeria de Kauan Dias', desc: `${obras.length} projetos de Kauan Dias, o Mreaggle: jogos, mapas, museus de jumpstyle, remixes de funk e o que sobrou de um canal de 2010.`,
    h1: `${anos} anos de internet na mesma parede`, lide: 'Sou Kauan Dias, o Mreaggle. Aqui estão os jogos, mapas, museus e remixes que eu fiz, e o que consegui salvar de um canal que o YouTube apagou.',
    cutucar: 'Cutucar a águia', planta: 'Planta da galeria', filtrar: 'Filtrar e organizar as obras', buscar: 'Buscar', buscarObra: 'Buscar obra', agrupar: 'Agrupar por', ordenar: 'Ordenar por', epoca: 'Época', todas: 'Todas', modo: 'Modo de ver', parede: 'Parede', catalogo: 'Catálogo', limpar: 'Limpar', ver: 'Ver as obras', organizar: 'Organizar', acaso: 'Abrir uma obra ao acaso', sortear: 'Sortear',
    sobre: ['src/sobre.html', 'Quem é Mreaggle?', 'A história de Kauan Dias, o Mreaggle: canal perdido, poops, jumpstyle, segurança e muita gambiarra.'],
    canal: ['src/canal.html', 'Mreaggle Multimídia, o canal perdido', 'O primeiro canal de Mreaggle no YouTube, removido, remontado a partir de duas cópias: 2012 e 2013.'],
  },
  en: {
    titulo: 'Mreaggle: the gallery of Kauan Dias', desc: `${obras.length} projects by Kauan Dias, known as Mreaggle: games, maps, jumpstyle museums, Brazilian funk remixes and what is left of a channel from 2010.`,
    h1: `${anos} years of internet on a single wall`, lide: 'I’m Kauan Dias, also known as Mreaggle. Here are the games, maps, museums and remixes I made, and what I managed to save from a channel YouTube deleted.',
    cutucar: 'Poke the eagle', planta: 'Gallery floor plan', filtrar: 'Filter and organize the works', buscar: 'Search', buscarObra: 'Search works', agrupar: 'Group by', ordenar: 'Sort by', epoca: 'Era', todas: 'All', modo: 'View', parede: 'Wall', catalogo: 'Catalog', limpar: 'Clear', ver: 'See the works', organizar: 'Organize', acaso: 'Open a random work', sortear: 'Surprise me',
    sobre: ['src/en/about.html', 'Who is Mreaggle?', 'The story of Kauan Dias, known as Mreaggle: a lost channel, poops, jumpstyle, security and plenty of duct tape.'],
    canal: ['src/en/channel.html', 'Mreaggle Multimídia, the lost channel', 'Mreaggle’s first YouTube channel, removed, pieced back together from two copies: 2012 and 2013.'],
  },
};
for (const l of ['pt', 'en']) {
  usar(l); const x = H[l], D = DADOS[l];
  const tecs = [...new Set(D.OBRAS.flatMap((o) => o.tec))].sort((a, b) => a.localeCompare(b, T.lang));
  const home = `<section class="abre"><div class="miolo">
<button class="aguia-caixa" id="aguiaCaixa" aria-label="${x.cutucar}">${aguia()}<img class="joia" src="/img/aguia-joinha.webp" width="720" height="703" alt="" loading="lazy"></button>
<div><h1>${x.h1}</h1>
<p class="lide">${x.lide}</p>
<nav class="planta" id="planta" aria-label="${x.planta}">${D.SALAS.map((s) => `<a class="p-${s.id}" href="#sala-${s.id}">${s.n}<small data-conta="${s.id}">${T.obras(D.OBRAS.filter((o) => o.sala === s.id).length)}</small></a>`).join('')}</nav></div></div></section>
<form class="ajustes" id="ajustes" role="search" aria-label="${x.filtrar}"><div class="miolo">
<label class="busca">${ic('search')}<span class="sr">${x.buscar}</span><input type="search" name="q" placeholder="${x.buscarObra}" autocomplete="off" enterkeyhint="search"></label>
<div class="opcoes" id="opcoes">
${sel('grupo', x.agrupar, Object.entries(T.grupos))}${sel('ordem', x.ordenar, Object.keys(ORDENS).map((k) => [k, T.ordens[k]]))}
${sel('sit', T.situacao, [['', x.todas], ...Object.entries(D.SITUACOES)])}${sel('tec', T.tecnica, [['', x.todas], ...tecs.map((t) => [t, t])])}
${sel('epoca', x.epoca, [['', x.todas], ...EPOCAS.map((e) => [e[0], T.epocas[e[0]]])])}${sel('sala', T.sala, [['', x.todas], ...D.SALAS.map((s) => [s.id, s.n])])}
<div class="vistas" role="group" aria-label="${x.modo}"><button type="button" data-ver="parede" aria-pressed="true" title="${x.parede}">${ic('parede')}<span>${x.parede}</span></button><button type="button" data-ver="lista" aria-pressed="false" title="${x.catalogo}">${ic('lista')}<span>${x.catalogo}</span></button></div>
<div class="conta"><output id="quantas">${T.obras(obras.length)}</output><button type="button" id="limpa" hidden>${x.limpar}</button><button type="button" class="pronto" id="pronto">${x.ver}</button></div></div>
<button type="button" class="abre-aj" id="abreAj" aria-expanded="false" aria-controls="opcoes">${ic('filtro')}<span>${x.organizar}</span></button>
<button type="button" class="surpresa" id="surpresa" title="${x.acaso}">${ic('dado')}<span>${x.sortear}</span></button>
</div></form>
<div id="paredes">${paredes(D.OBRAS, { grupo: 'sala', ordem: 'curadoria', ver: 'parede' }, D)}</div>`;
  const en = l === 'en';
  const bancada = BANCADA.map(([g, ls]) => `<section class="gancho"><h3>${en ? exige(BEN.GRUPOS[g], g) : g}</h3><ul>${ls.map(([n, d]) => `<li><button data-onde="${esc(en ? exige(BEN.ONDE[n], n) : d)}" aria-pressed="${n === 'Cloudflare'}">${esc(en ? BEN.NOMES[n] || n : n)}</button></li>`).join('')}</ul></section>`).join('');
  const grava = (rota, o) => gravar(`${rota.slice(1)}index.html`, pagina({ rota, v, ...o }));
  grava(T.home, { titulo: x.titulo, desc: x.desc, main: home });
  for (const k of ['sobre', 'canal']) grava(T[k], { titulo: x[k][1], desc: x[k][2], main: ler(x[k][0]).replace('{{BANCADA}}', bancada) });
}
usar('pt');

gravar('404.html', pagina({ rota: '/404.html', v, titulo: 'Essa sala não existe', desc: 'Página não encontrada.', main: `<div class="perdido"><div class="miolo"><img src="/img/aguia-joinha.webp" width="720" height="703" alt=""><h1>Essa sala não existe</h1><p>O endereço mudou ou nunca esteve aqui.</p><p style="margin-top:18px"><a class="ir" href="/">Ir para a galeria</a> <a class="ir leve" href="/en/" lang="en">English gallery</a></p></div></div>` })
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<script>(function(){var p=${JSON.stringify(PAGES)},f={'jumpstylebrasil':'https://jumpstyle.com.br/','jun':'https://jumpstyle.com.br/JUN/','jumpstyleunitednations':'https://jumpstyle.com.br/JUN/','stl':'https://jumpstyle.com.br/STL/','shuffle-timeline':'https://jumpstyle.com.br/STL/'},s=location.pathname.split('/'),k=(s[1]||'').toLowerCase();for(var i=0;i<p.length;i++)if(p[i].toLowerCase()===k&&p[i]!==s[1]){s[1]=p[i];location.replace(s.join('/')+(s.length<3?'/':'')+location.search+location.hash);return}if(f[k])location.replace(f[k])})()</script>`));
gravar('CNAME', 'mreaggle.com\n'); gravar('.nojekyll', '');
gravar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: https://mreaggle.com/sitemap.xml\nSitemap: https://mreaggle.com/religiomundi/sitemap.xml\nSitemap: https://mreaggle.com/aesthesia/sitemap-index.xml\n`);
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...PARES.flat(), ...PAGES.map((p) => `/${p}/`)].map((u) => `<url><loc>https://mreaggle.com${u}</loc></url>`).join('\n')}\n</urlset>\n`);
gravar('manifest.webmanifest', JSON.stringify({ name: 'Mreaggle', short_name: 'Mreaggle', lang: 'pt-BR', start_url: '/', display: 'standalone', background_color: '#ffc400', theme_color: '#ffc400', icons: [192, 512].map((s) => ({ src: `/img/icone-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any maskable' })) }));
console.log(`dist/ pronto: ${obras.length} obras, versão ${v}`);
