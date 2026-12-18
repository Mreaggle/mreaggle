import { ic } from '../public/js/icones.js';
import { REDES } from './obras.mjs';

const L_EYE = '537.7,345 566.7,345 566.7,337.3 574,337.3 574,345 587.3,345 587.3,337.3 605,337.3 605,345.7 613.3,345.7 613.3,353.3 621.7,353.3 621.7,361.7 630,361.7 637.3,362.3 637.3,369.3 652.7,369.3 652.7,387.3 560.7,387.3 560.7,379.3 553.3,379.3 553.3,370.7 537.7,370.7';
const R_EYE = '713.3,370.7 738.7,370.7 738.7,370 765,367 788.3,362.3 804,355 804,378.3 796.7,378.3 796.7,387.3 789.3,387.3 789.3,395 778.3,395 778.3,387.3 721.7,387.3 721.7,379.3 713.3,379.3';

// A águia em camadas: busto (balança na batida), letreiro (fixo), pupilas, brasa e fumaça.
export const aguia = `<svg class="aguia" id="aguia" viewBox="0 40 1254 1096" role="img" aria-label="Logo Mreaggle Software: uma águia de boné azul, óculos escuros e corrente de ouro">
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
  const url = `https://mreaggle.com${rota}`;
  const nav = (h, t) => `<a href="${h}"${h === rota ? ' aria-current="page"' : ''}>${t}</a>`;
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: 'Kauan Crema Dias', alternateName: 'Mreaggle', url: 'https://mreaggle.com/', image: 'https://mreaggle.com/img/icone-512.png', sameAs: REDES.map((r) => r[1]) };
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#ffc400">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Mreaggle">
<meta property="og:title" content="${titulo}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}">
<meta property="og:image" content="https://mreaggle.com/img/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/icone-32.png" sizes="32x32"><link rel="apple-touch-icon" href="/img/icone-180.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/fonts/jersey-10.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/ahn.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css?v=${v}">
<script>try{if(localStorage.getItem('luz')==='0')document.documentElement.classList.add('apagada')}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-930BMPYP28"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-930BMPYP28')</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<header class="topo">
<a class="marca" href="/"><img src="/img/cabeca.webp" width="44" height="44" alt=""><span>Mreaggle</span></a>
<nav aria-label="Principal">${nav('/', 'Galeria')}${nav('/sobre/', 'Sobre')}${nav('/canal/', 'Canal')}</nav>
<div class="topo-b"><button id="luz" class="bt" aria-pressed="false" title="Apagar as luzes (L)"><span class="sr">Apagar as luzes</span>${ic('lampada')}</button><button id="abreRedes" class="bt so-cel" title="Redes"><span class="sr">Minhas redes</span><b aria-hidden="true">@</b></button></div>
</header>
<aside class="lateral" aria-label="Redes pessoais">${redes('redes')}</aside>
<main id="conteudo" class="${classe}" tabindex="-1">${main}</main>
<footer class="pe"><div class="miolo"><p>Feito por Kauan Dias. O <a href="https://github.com/Mreaggle/mreaggle" target="_blank" rel="noopener">código deste site</a> é aberto.</p>${redes('redes-pe')}</div></footer>
<div class="escuro" aria-hidden="true"></div>
<section class="player" id="player" aria-label="Player do Organizefy" data-vazio>
<div class="som" id="som" hidden><div id="spotify"></div><button class="bt" id="somFecha" aria-label="Desligar o som">${ic('close')}</button></div>
<div class="pl-mini"><span id="plMini"></span></div>
<div class="pl">
<button class="pl-faixa" id="plFaixa" aria-label="Ver o que está tocando"><img id="plCapa" src="/img/icone-180.png" width="52" height="52" alt=""><span><b id="plTitulo">Escolhendo um disco</b><small id="plArtista">Organizefy</small></span></button>
<div class="pl-meio"><div class="pl-ctl">
<button class="bt" id="plShuffle" aria-pressed="true" aria-label="Aleatório">${ic('shuffle')}</button>
<button class="bt" id="plPrev" aria-label="Anterior">${ic('prev')}</button>
<button class="bt toca" id="plPlay" aria-label="Pausar">${ic('pause')}</button>
<button class="bt" id="plNext" aria-label="Próxima">${ic('next')}</button>
<button class="bt" id="plRepeat" aria-pressed="false" aria-label="Repetir faixa">${ic('repeat')}</button></div>
<div class="pl-barra"><span id="plCur">0:00</span><input type="range" id="plSeek" min="0" max="1000" value="0" aria-label="Posição da faixa"><span id="plDur">0:00</span></div></div>
<div class="pl-dir">
<button class="liga" id="plSom" aria-pressed="false">${ic('mudo')}<span>Ligar o som</span></button>
<button class="bt" id="plInfo" aria-label="Detalhes da música">${ic('info')}</button>
<button class="bt" id="plShare" aria-label="Card para stories">${ic('share')}</button>
<a class="bt" id="plOpen" href="https://mreaggle.com/organizefy/" target="_blank" rel="noopener" aria-label="Abrir no Spotify">${ic('spotify')}</a>
<a class="org" href="https://mreaggle.com/organizefy/" target="_blank" rel="noopener">Organizefy${ic('external')}</a></div>
</div></section>
<dialog id="folha"><div class="folha-in" id="folhaIn"></div></dialog>
<div class="aviso" id="aviso" role="status" hidden></div>
<script type="module" src="/js/app.js?v=${v}"></script>
</body></html>`;
}
