// Gera o site em dist/. Uso: node build.mjs
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
import { OBRAS, SALAS, SITUACOES, PAGES } from './src/obras.mjs';
import { BANCADA } from './src/bancada.mjs';
import { VIDEOS } from './src/videos.mjs';
import { pagina, aguia } from './src/layout.mjs';
import { paredes, esc, EPOCAS, ORDENS, GRUPOS } from './public/js/ficha.js';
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
gravar('js/dados.js', `export const OBRAS=${JSON.stringify(obras)};\nexport const SALAS=${JSON.stringify(SALAS)};\nexport const SITUACOES=${JSON.stringify(SITUACOES)};\nexport const VIDEOS=${JSON.stringify(VIDEOS)};\n`);

// Versão nos endereços de CSS e JS, para o navegador não misturar publicações.
const h = crypto.createHash('sha1'); for (const f of ['css/site.css', 'js/app.js', 'js/player.js', 'js/ficha.js', 'js/icones.js', 'js/dados.js']) h.update(fs.readFileSync(path.join(dist, f)));
const v = h.digest('hex').slice(0, 8);
for (const f of ['app', 'player', 'ficha']) { const p = path.join(dist, `js/${f}.js`); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/from '(\.\/[a-z]+\.js)'/g, `from '$1?v=${v}'`)); }

const sel = (nome, rotulo, ops) => `<label class="campo"><span>${rotulo}</span><select name="${nome}">${ops.map(([a, b]) => `<option value="${esc(a)}">${esc(b)}</option>`).join('')}</select></label>`;
const tecs = [...new Set(obras.flatMap((o) => o.tec))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
const anos = Math.max(...obras.map((o) => o.ano)) - Math.min(...obras.map((o) => o.ano));
const home = `<section class="abre"><div class="miolo">
<button class="aguia-caixa" id="aguiaCaixa" aria-label="Cutucar a águia">${aguia}<img class="joia" src="/img/aguia-joinha.webp" width="720" height="703" alt="" loading="lazy"></button>
<div><h1>${anos} anos de internet na mesma parede</h1>
<p class="lide">Sou Kauan Dias, o Mreaggle. Aqui estão os jogos, mapas, museus e remixes que eu fiz, e o que consegui salvar de um canal que o YouTube apagou.</p>
<nav class="planta" id="planta" aria-label="Planta da galeria">${SALAS.map((s) => `<a class="p-${s.id}" href="#sala-${s.id}">${s.n}<small data-conta="${s.id}">${obras.filter((o) => o.sala === s.id).length} obras</small></a>`).join('')}</nav></div></div></section>
<form class="ajustes" id="ajustes" role="search" aria-label="Filtrar e organizar as obras"><div class="miolo">
<label class="busca">${ic('search')}<span class="sr">Buscar</span><input type="search" name="q" placeholder="Buscar obra" autocomplete="off" enterkeyhint="search"></label>
<div class="opcoes" id="opcoes">
${sel('grupo', 'Agrupar por', Object.entries(GRUPOS))}${sel('ordem', 'Ordenar por', Object.entries(ORDENS).map(([k, x]) => [k, x[0]]))}
${sel('sit', 'Situação', [['', 'Todas'], ...Object.entries(SITUACOES)])}${sel('tec', 'Técnica', [['', 'Todas'], ...tecs.map((t) => [t, t])])}
${sel('epoca', 'Época', [['', 'Todas'], ...EPOCAS.map((e) => [e[0], e[1]])])}${sel('sala', 'Sala', [['', 'Todas'], ...SALAS.map((s) => [s.id, s.n])])}
<div class="vistas" role="group" aria-label="Modo de ver"><button type="button" data-ver="parede" aria-pressed="true" title="Parede">${ic('parede')}<span>Parede</span></button><button type="button" data-ver="lista" aria-pressed="false" title="Catálogo">${ic('lista')}<span>Catálogo</span></button></div>
<div class="conta"><output id="quantas">${obras.length} obras</output><button type="button" id="limpa" hidden>Limpar</button><button type="button" class="pronto" id="pronto">Ver as obras</button></div></div>
<button type="button" class="abre-aj" id="abreAj" aria-expanded="false" aria-controls="opcoes">${ic('filtro')}<span>Organizar</span></button>
<button type="button" class="surpresa" id="surpresa" title="Abrir uma obra ao acaso">${ic('dado')}<span>Sortear</span></button>
</div></form>
<div id="paredes">${paredes(obras, { grupo: 'sala', ordem: 'curadoria', ver: 'parede' }, { SALAS, SITUACOES })}</div>`;

const bancada = BANCADA.map(([g, l]) => `<section class="gancho"><h3>${g}</h3><ul>${l.map(([n, d]) => `<li><button data-onde="${esc(d)}" aria-pressed="${n === 'Cloudflare'}">${esc(n)}</button></li>`).join('')}</ul></section>`).join('');

gravar('index.html', pagina({ rota: '/', v, titulo: 'Mreaggle: a galeria de Kauan Dias', desc: `${obras.length} projetos de Kauan Dias, o Mreaggle: jogos, mapas, museus de jumpstyle, remixes de funk e o que sobrou de um canal de 2010.`, main: home }));
gravar('sobre/index.html', pagina({ rota: '/sobre/', v, titulo: 'Quem é Mreaggle?', desc: 'A história de Kauan Dias, o Mreaggle, contada por uma IA, um livro, um currículo, arquivos antigos e por ele mesmo.', main: ler('src/sobre.html').replace('{{BANCADA}}', bancada) }));
gravar('canal/index.html', pagina({ rota: '/canal/', v, titulo: 'Mreaggle Multimídia, o canal perdido', desc: 'O primeiro canal de Mreaggle no YouTube, removido, remontado a partir de duas cópias: 2012 e 2013.', main: ler('src/canal.html') }));
gravar('404.html', pagina({ rota: '/404.html', v, titulo: 'Essa sala não existe', desc: 'Página não encontrada.', main: `<div class="perdido"><div class="miolo"><img src="/img/aguia-joinha.webp" width="720" height="703" alt=""><h1>Essa sala não existe</h1><p>O endereço mudou ou nunca esteve aqui.</p><p style="margin-top:18px"><a class="ir" href="/">Ir para a galeria</a></p></div></div>` })
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta name="robots" content="noindex">\n<script>(function(){var p=${JSON.stringify(PAGES)},f={'jumpstylebrasil':'https://jumpstyle.com.br/','jun':'https://jumpstyle.com.br/JUN/','jumpstyleunitednations':'https://jumpstyle.com.br/JUN/','stl':'https://jumpstyle.com.br/STL/','shuffle-timeline':'https://jumpstyle.com.br/STL/'},s=location.pathname.split('/'),k=(s[1]||'').toLowerCase();for(var i=0;i<p.length;i++)if(p[i].toLowerCase()===k&&p[i]!==s[1]){s[1]=p[i];location.replace(s.join('/')+(s.length<3?'/':'')+location.search+location.hash);return}if(f[k])location.replace(f[k])})()</script>`));
gravar('CNAME', 'mreaggle.com\n'); gravar('.nojekyll', '');
gravar('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: https://mreaggle.com/sitemap.xml\nSitemap: https://mreaggle.com/religiomundi/sitemap.xml\nSitemap: https://mreaggle.com/aesthesia/sitemap-index.xml\n`);
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', '/sobre/', '/canal/', ...PAGES.map((p) => `/${p}/`)].map((u) => `<url><loc>https://mreaggle.com${u}</loc></url>`).join('\n')}\n</urlset>\n`);
gravar('manifest.webmanifest', JSON.stringify({ name: 'Mreaggle', short_name: 'Mreaggle', lang: 'pt-BR', start_url: '/', display: 'standalone', background_color: '#ffc400', theme_color: '#ffc400', icons: [192, 512].map((s) => ({ src: `/img/icone-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any maskable' })) }));
console.log(`dist/ pronto: ${obras.length} obras, versão ${v}`);
