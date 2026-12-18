import { ic } from '../public/js/icones.js';
import { REDES } from './obras.mjs';
import { T } from '../public/js/textos.js';

// Textos da moldura. A ordem das rotas casa as páginas nos dois idiomas.
export const PARES = [['/', '/en/'], ['/sobre/', '/en/about/'], ['/canal/', '/en/channel/']];
const F = {
  pt: { aguia: 'Logo Mreaggle Software: uma águia de boné azul, óculos escuros e corrente de ouro', pular: 'Pular para o conteúdo', principal: 'Principal', galeria: 'Galeria', sobre: 'Sobre', luz: 'Apagar as luzes', redes: 'Redes', minhas: 'Minhas redes', pessoais: 'Redes pessoais', feito: 'Feito por Kauan Dias. O <a href="https://github.com/Mreaggle/mreaggle" target="_blank" rel="noopener">código deste site</a> é aberto.', player: 'Player do Organizefy', escolhendo: 'Escolhendo um disco', detalhes: 'Detalhes da música', outra: 'EN', outraNome: 'English version', og: 'og.png', locale: 'pt_BR' },
  en: { aguia: 'Mreaggle Software logo: an eagle with a blue cap, sunglasses and a gold chain', pular: 'Skip to content', principal: 'Main', galeria: 'Gallery', sobre: 'About', luz: 'Turn off the lights', redes: 'Social', minhas: 'My social profiles', pessoais: 'Personal profiles', feito: 'Made by Kauan Dias. The <a href="https://github.com/Mreaggle/mreaggle" target="_blank" rel="noopener">code for this site</a> is open.', player: 'Organizefy player', escolhendo: 'Picking a record', detalhes: 'Track details', outra: 'PT', outraNome: 'Versão em português', og: 'og-en.png', locale: 'en_US' },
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
  const ld = { '@context': 'https://schema.org', '@type': 'Person', name: 'Kauan Crema Dias', alternateName: 'Mreaggle', url: 'https://mreaggle.com/', image: 'https://mreaggle.com/img/icone-512.png', sameAs: REDES.map((r) => r[1]) };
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
<meta property="og:image" content="https://mreaggle.com/img/${f.og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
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
<a class="pular" href="#conteudo">${f.pular}</a>
<header class="topo">
<a class="marca" href="${T.home}"><img src="/img/cabeca.webp" width="44" height="44" alt=""><svg class="nome" viewBox="1.6 -69.9 431.7 88.7" aria-hidden="true"><path d="M18.7-39.2L18.9-39.2C24.6-26.7 29.8-13.7 31.5 0L42 0C43.6-13.6 48.6-26.5 54.6-38.7L54.8-38.7L57.2-7.8L51.6-7.8L51.6 0L82.6 0L82.6-7.8L78.2-7.8L73.6-60.5L79.2-60.5L79.2-68.3L56.3-68.3L42.7-36.7L30.3-68.3L6.3-68.3L6.3-60.5L11.3-60.5L5.9-7.8L1.6-7.8L1.6 0L21.3 0L21.3-7.8L15.5-7.8M88.6-39.1L91.8-40.4L91.8-6L88.4-6L88.4 0L115 0L115-6L110.1-6L110.1-30.3C112.1-33.4 114.9-34 116.7-34C119.6-33.8 122.2-32.8 124.8-31.8L130.8-48.7L125.3-50.6L124.1-48.6C121.3-50 119.7-50.6 116.7-50.6C112-50.6 110.1-42.2 108.9-38.8L108.7-38.8L108.7-50.6L88.6-45.2M149.9-26.5C149.3-29.2 148.2-31.8 148.2-35.7C148.2-39.9 149.8-43 153.7-43C159.1-43 161.4-35.7 162.8-31.4M177.7-15.6C174.7-11.9 170.2-10.3 165.5-10.3C159.3-10.3 155.2-13.4 152.9-19.1L181.3-29.5C177.8-41.7 170.3-50.6 156.8-50.6C142.7-50.6 132.2-38.9 132.2-25C132.2-9.1 141.5 1.5 156.6 1.5C167.7 1.5 175.7-3.8 181.5-11.5M216.4-16.3C216.4-12.5 215.5-9 210.9-9C206-9 204.9-13.4 204.9-17.3C204.9-22.4 208.5-25.9 213.5-25.9L216.4-25.9M217.8 0L237.9 0L237.9-6L234.7-6L234.7-34C234.7-45.8 227.3-50.6 216.1-50.6C212-50.6 207.7-49.9 204-48.3L204.9-51L198.9-53L192.5-35.6L198.7-33.3C201.4-36.8 204-41 209.8-41C214.2-41 216.4-38.5 216.4-34.4L216.4-31.9L202.7-31.9C193.8-31.9 186.6-25.3 186.6-13.7C186.6-4.4 193.4 1.5 202.5 1.5C208.2 1.5 212.6-1.2 216.7-4.7M265.8-44.3C273.3-44.3 276.4-29.2 276.4-23.8C276.4-19 274.9-17.1 271.2-17.1C263.7-17.1 260.6-32.2 260.6-37.6C260.6-42.4 262.1-44.3 265.8-44.3M268.7 2C272.2 4.2 274.8 5.7 274.8 10.3C274.8 12.8 273.5 14 271 14C268.2 14 266.9 11.3 266.9 8.8C266.9 6.4 267.4 4 268.7 2M290.9-58C289.7-58.1 288.4-58.3 287.2-58.3C281.8-58.3 280-56.8 278.8-53.1L277.6-49.3C274.8-49.7 271.9-50.6 266.6-50.6C255.7-50.6 244.3-44.4 244.3-30C244.3-19.5 252.9-13.6 261.5-12.3L261.5-12.1C255.3-9.8 249-7.8 242.4-6.8L249.1-0.3C253.3-0.9 256.8-0.5 262.5 0L262.5 0.2C258.2 0.7 252.8 3.9 252.8 8.8C252.8 16.9 261.8 18.8 270.6 18.8C276.6 18.8 291.1 16.2 291.1 5.3C291.1-5.9 274.4-7.7 266.1-8.6L266.1-8.8C278.2-11.9 292.7-15 292.7-30.8C292.7-42.5 283.3-45.6 283.3-47.6C283.3-48.7 283.9-49.8 285.1-49.8C286.9-49.8 287.5-49 288.7-47.8M319.5-44.3C327-44.3 330.1-29.2 330.1-23.8C330.1-19 328.6-17.1 324.9-17.1C317.4-17.1 314.3-32.2 314.3-37.6C314.3-42.4 315.8-44.3 319.5-44.3M322.4 2C325.9 4.2 328.5 5.7 328.5 10.3C328.5 12.8 327.2 14 324.7 14C321.9 14 320.6 11.3 320.6 8.8C320.6 6.4 321.1 4 322.4 2M344.6-58C343.4-58.1 342.1-58.3 340.9-58.3C335.5-58.3 333.7-56.8 332.5-53.1L331.3-49.3C328.5-49.7 325.6-50.6 320.3-50.6C309.4-50.6 298-44.4 298-30C298-19.5 306.6-13.6 315.2-12.3L315.2-12.1C309-9.8 302.7-7.8 296.1-6.8L302.8-0.3C307-0.9 310.5-0.5 316.2 0L316.2 0.2C311.9 0.7 306.5 3.9 306.5 8.8C306.5 16.9 315.5 18.8 324.3 18.8C330.3 18.8 344.8 16.2 344.8 5.3C344.8-5.9 328.1-7.7 319.8-8.6L319.8-8.8C331.9-11.9 346.4-15 346.4-30.8C346.4-42.5 337-45.6 337-47.6C337-48.7 337.6-49.8 338.8-49.8C340.6-49.8 341.2-49 342.4-47.8M377.7 0L377.7-6L374.2-6L374.2-62.5L377.7-63.7L377.7-69.9L352.5-61.5L352.5-55.7L355.9-56.8L355.9-6L352.3-6L352.3 0M401.7-26.5C401.1-29.2 400-31.8 400-35.7C400-39.9 401.6-43 405.5-43C410.9-43 413.2-35.7 414.6-31.4M429.5-15.6C426.5-11.9 422-10.3 417.3-10.3C411.1-10.3 407-13.4 404.7-19.1L433.1-29.5C429.6-41.7 422.1-50.6 408.6-50.6C394.5-50.6 384-38.9 384-25C384-9.1 393.3 1.5 408.4 1.5C419.5 1.5 427.5-3.8 433.3-11.5"/></svg><span class="sr">Mreaggle</span></a>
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
<button class="pl-faixa" id="plFaixa" aria-label="${T.tocandoAgora}"><img id="plCapa" src="/img/icone-180.png" width="52" height="52" alt=""><span><b id="plTitulo">${f.escolhendo}</b><small id="plArtista">Organizefy</small></span></button>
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
