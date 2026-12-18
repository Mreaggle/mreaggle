import { ic } from '../public/js/icones.js';
import { REDES } from './obras.mjs';
import { T } from '../public/js/textos.js';
import fs from 'node:fs'; import crypto from 'node:crypto';

// Versão das imagens de marca: muda quando elas mudam, e aí Discord, WhatsApp e navegador buscam de novo.
const img = new URL('../public/img/', import.meta.url);
export const vi = ['og.png', 'og-en.png', 'cabeca.webp', 'icone-32.png', 'icone-180.png', 'icone-512.png'].reduce((h, f) => h.update(fs.readFileSync(new URL(f, img))), crypto.createHash('sha1')).digest('hex').slice(0, 8);

// Textos da moldura. A ordem das rotas casa as páginas nos dois idiomas.
export const PARES = [['/', '/en/'], ['/sobre/', '/en/about/'], ['/canal/', '/en/channel/']];
const F = {
  pt: { aguia: 'Logo Mreaggle Software: uma águia de boné azul, óculos escuros e corrente de ouro', pular: 'Pular para o conteúdo', principal: 'Principal', galeria: 'Galeria', sobre: 'Sobre', luz: 'Apagar as luzes', redes: 'Redes', minhas: 'Minhas redes', pessoais: 'Redes pessoais', feito: 'Feito por <a href="https://instagram.com/mreaggle" target="_blank" rel="me noopener">Kauan Dias</a>', player: 'Player do Organizefy', escolhendo: 'Escolhendo um disco', detalhes: 'Detalhes da música', outra: 'EN', outraNome: 'English version', og: 'og.png', locale: 'pt_BR' },
  en: { aguia: 'Mreaggle Software logo: an eagle with a blue cap, sunglasses and a gold chain', pular: 'Skip to content', principal: 'Main', galeria: 'Gallery', sobre: 'About', luz: 'Turn off the lights', redes: 'Social', minhas: 'My social profiles', pessoais: 'Personal profiles', feito: 'Made by <a href="https://instagram.com/mreaggle" target="_blank" rel="me noopener">Kauan Dias</a>', player: 'Organizefy player', escolhendo: 'Picking a record', detalhes: 'Track details', outra: 'PT', outraNome: 'Versão em português', og: 'og-en.png', locale: 'en_US' },
};

const L_EYE = '537.7,345 566.7,345 566.7,337.3 574,337.3 574,345 587.3,345 587.3,337.3 605,337.3 605,345.7 613.3,345.7 613.3,353.3 621.7,353.3 621.7,361.7 630,361.7 637.3,362.3 637.3,369.3 652.7,369.3 652.7,387.3 560.7,387.3 560.7,379.3 553.3,379.3 553.3,370.7 537.7,370.7';
const R_EYE = '713.3,370.7 738.7,370.7 738.7,370 765,367 788.3,362.3 804,355 804,378.3 796.7,378.3 796.7,387.3 789.3,387.3 789.3,395 778.3,395 778.3,387.3 721.7,387.3 721.7,379.3 713.3,379.3';

// A águia em camadas: busto (balança na batida), letreiro (fixo), pupilas, brasa e fumaça.
export const aguia = () => `<svg class="aguia" id="aguia" viewBox="0 40 1254 1096" role="img" aria-label="${F[T.id].aguia}">
<defs><clipPath id="cBusto"><rect x="0" y="40" width="1254" height="696"/></clipPath><clipPath id="cLetra"><rect x="0" y="735" width="1254" height="401"/></clipPath><clipPath id="cE"><polygon points="${L_EYE}"/></clipPath><clipPath id="cD"><polygon points="${R_EYE}"/></clipPath></defs>
<image class="fumaca" href="/img/aguia-fumaca.webp" x="256" y="130" width="104" height="396"/>
<g class="busto"><image href="/img/aguia-base.webp" x="0" y="40" width="1254" height="1096" clip-path="url(#cBusto)"/>
<g clip-path="url(#cE)"><g class="pupila"><path d="M566.7 330h55v31h-8v16h-40v-8h-6.300z" fill="#000"/><rect x="574.500" y="345.500" width="12" height="16" fill="#fff"/></g></g>
<g clip-path="url(#cD)"><g class="pupila"><path d="M739 350h40v28h-8v9h-24v-9h-8z" fill="#000"/><rect x="746" y="368" width="8" height="8" fill="#fff"/></g></g>
<rect class="brasa" x="512" y="606" width="16" height="16" fill="#ffe14a"/></g>
<image href="/img/aguia-base.webp" x="0" y="40" width="1254" height="1096" clip-path="url(#cLetra)"/>
</svg>`;

const redes = (cls) => `<ul class="${cls}">${REDES.map(([n, u, i]) => `<li><a href="${u}" target="_blank" rel="me noopener" title="${n}">${ic(i)}<span>${n}</span></a></li>`).join('')}</ul>`;

export function pagina({ rota, titulo, desc, main, v, classe = '' }) {
  const url = `https://mreaggle.com${rota}`, f = F[T.id];
  const par = PARES.find((p) => p.includes(rota)), outro = par ? par[T.id === 'pt' ? 1 : 0] : '/en/';
  const alternos = par ? `\n<link rel="alternate" hreflang="pt-BR" href="https://mreaggle.com${par[0]}"><link rel="alternate" hreflang="en" href="https://mreaggle.com${par[1]}"><link rel="alternate" hreflang="x-default" href="https://mreaggle.com${par[0]}">` : '';
  const nav = (h, t) => `<a href="${h}"${h === rota ? ' aria-current="page"' : ''}>${t}</a>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: 'Kauan Crema Dias', alternateName: 'Mreaggle', url: 'https://mreaggle.com/', image: `https://mreaggle.com/img/icone-512.png?v=${vi}`, sameAs: REDES.map((r) => r[1]) };
  return `<!DOCTYPE html>
<html lang="${T.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">${alternos}
<meta name="theme-color" content="#ffc400">
<meta property="og:type" content="website"><meta property="og:locale" content="${f.locale}"><meta property="og:site_name" content="Mreaggle">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://mreaggle.com/img/${f.og}?v=${vi}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icone-32.png?v=${vi}" sizes="32x32"><link rel="apple-touch-icon" href="/img/icone-180.png?v=${vi}"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/jersey-10.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/ahn.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${v}">
<script>try{if(localStorage.getItem('luz')==='0')document.documentElement.classList.add('apagada')}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-930BMPYP28"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-930BMPYP28')</script>
</head>
<body>
<a class="pular" href="#conteudo">${f.pular}</a>
<header class="topo">
<a class="marca" href="${T.home}"><img src="/img/cabeca.webp?v=${vi}" width="44" height="44" alt=""><span class="nome">Mreaggle</span></a>
<nav aria-label="${f.principal}">${nav(T.home, f.galeria)}${nav(T.sobre, f.sobre)}</nav>
<div class="topo-b"><a class="bt idioma" id="idioma" href="${outro}" hreflang="${T.id === 'pt' ? 'en' : 'pt-BR'}" lang="${T.id === 'pt' ? 'en' : 'pt-BR'}" title="${f.outraNome}" aria-label="${f.outraNome}">${f.outra}</a><button id="luz" class="bt" aria-pressed="false" title="${f.luz} (L)"><span class="sr">${f.luz}</span>${ic('lampada')}</button><button id="abreRedes" class="bt so-cel" title="${f.redes}"><span class="sr">${f.minhas}</span><b aria-hidden="true">@</b></button></div>
</header>
<aside class="lateral" aria-label="${f.pessoais}">${redes('redes')}</aside>
<main id="conteudo" class="${classe}" tabindex="-1">${main}</main>
<footer class="pe"><div class="miolo"><p>${f.feito}</p>${redes('redes-pe')}</div></footer>
<div class="escuro" aria-hidden="true"></div>
<section class="player" id="player" aria-label="${f.player}" data-vazio>
<div class="som" id="som" hidden><div id="spotify"></div><button class="bt" id="somFecha" aria-label="${T.somDesligar}">${ic('close')}</button></div>
<div class="pl-mini"><span id="plMini"></span></div>
<div class="pl">
<button class="pl-faixa" id="plFaixa" aria-label="${T.tocandoAgora}"><img id="plCapa" src="/img/icone-180.png?v=${vi}" width="52" height="52" alt=""><span><b id="plTitulo">${f.escolhendo}</b><small id="plArtista">Organizefy</small></span></button>
<div class="pl-meio"><div class="pl-ctl">
<button class="bt" id="plShuffle" aria-pressed="true" aria-label="${T.aleatorio}">${ic('shuffle')}</button>
<button class="bt" id="plPrev" aria-label="${T.anterior}">${ic('prev')}</button>
<button class="bt toca" id="plPlay" aria-label="${T.pausar}">${ic('pause')}</button>
<button class="bt" id="plNext" aria-label="${T.proxima}">${ic('next')}</button>
<button class="bt" id="plRepeat" aria-pressed="false" aria-label="${T.repetir}">${ic('repeat')}</button></div>
<div class="pl-barra"><span id="plCur">0:00</span><input type="range" id="plSeek" min="0" max="1000" value="0" aria-label="${T.posicao}"><span id="plDur">0:00</span></div></div>
<div class="pl-dir">
<button class="liga" id="plSom" aria-pressed="false">${ic('mudo')}<span>${T.somLigar}</span></button>
<button class="bt" id="plInfo" aria-label="${f.detalhes}">${ic('info')}</button>
<button class="bt" id="plShare" aria-label="${T.stories}">${ic('share')}</button>
<a class="bt" id="plOpen" href="https://mreaggle.com/organizefy/" target="_blank" rel="noopener" aria-label="${T.abrirSpotify}">${ic('spotify')}</a>
<a class="org" href="https://mreaggle.com/organizefy/" target="_blank" rel="noopener">Organizefy${ic('external')}</a></div>
</div></section>
<dialog id="folha"><div class="folha-in" id="folhaIn"></div></dialog>
<div class="aviso" id="aviso" role="status" hidden></div>
<script type="module" src="/js/app.js?v=${v}"></script>
</body></html>`;
}
