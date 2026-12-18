// Textos da interface nos dois idiomas. `T` sempre aponta para o idioma em uso.
const TXT = {
  pt: {
    lang: 'pt-BR', home: '/', sobre: '/sobre/', canal: '/canal/',
    ano: 'Ano', sala: 'Sala', tecnica: 'Técnica', situacao: 'Situação', mexida: 'Última mexida', estrelas: 'Estrelas',
    epocas: { a: '2010 a 2013', b: '2014 a 2019', c: '2020 a 2025', d: '2026 em diante' },
    ordens: { curadoria: 'Curadoria', novas: 'Mais novas', antigas: 'Mais antigas', mexidas: 'Mexidas há pouco', az: 'De A a Z' },
    grupos: { sala: 'Sala', ano: 'Ano', tec: 'Técnica', sit: 'Situação', nada: 'Sem grupo' },
    verLista: 'Ver a lista', verTelas: 'Ver as telas', vazia: 'Parede vazia', nenhuma: 'Nenhuma obra combina com esses filtros.', limparFiltros: 'Limpar filtros',
    obras: (n) => `${n} obras`, deObras: (a, b) => `${a} de ${b} obras`, vistas: (a, b) => `${a} de ${b} vistas`, todasVistas: (n) => `Você viu as ${n} obras. A águia aprova.`,
    fechar: 'Fechar', tela: 'Tela', video: 'Vídeo do YouTube', views: 'views', ate: (v, a) => `${v} visualizações até ${a}`,
    apagou: 'Luzes apagadas. Leve a lanterna.', acendeu: 'Luzes acesas', redes: 'Fora da galeria',
    semAcervo: 'O acervo não abriu', tarde: 'Tente de novo mais tarde', aleaOn: 'Aleatório ligado', aleaOff: 'Aleatório desligado', repOn: 'Repetindo esta faixa', repOff: 'Repetição desligada',
    tocandoAgora: 'Ver o que está tocando', pausar: 'Pausar', tocar: 'Tocar', somOn: 'Som ligado', somLigar: 'Ligar o som', somDesligar: 'Desligar o som',
    naoComecou: 'Não começou? Toque no player do Spotify ou pule a faixa.', semSpotify: 'O Spotify não respondeu. Seguimos sem som.', previa: 'Sem login no Spotify, toca uma prévia de 30 segundos.',
    capaDe: 'Capa de', curtida: 'Está nas minhas curtidas', posicao: 'Posição da faixa', aleatorio: 'Aleatório', anterior: 'Anterior', proxima: 'Próxima', repetir: 'Repetir faixa',
    abrirOrg: 'Abrir o Organizefy', abrirSpotify: 'Abrir no Spotify', stories: 'Card para stories', maisDe: 'Mais de',
    lancamento: 'Lançamento', duracao: 'Duração', genero: 'Gênero', subgenero: 'Subgênero', humor: 'Humor', playlists: 'Playlists', nasPlaylists: 'Nas playlists', seguir: 'A seguir',
    desenhando: 'Desenhando o card', cardDe: 'Card de', compartilhar: 'Compartilhar', baixar: 'Baixar imagem', achei: 'Achei em mreaggle.com', semShare: 'Não deu para compartilhar. Baixe a imagem.',
  },
  en: {
    lang: 'en', home: '/en/', sobre: '/en/about/', canal: '/en/channel/',
    ano: 'Year', sala: 'Room', tecnica: 'Medium', situacao: 'Status', mexida: 'Last touched', estrelas: 'Stars',
    epocas: { a: '2010 to 2013', b: '2014 to 2019', c: '2020 to 2025', d: '2026 onwards' },
    ordens: { curadoria: 'Curated', novas: 'Newest', antigas: 'Oldest', mexidas: 'Recently touched', az: 'A to Z' },
    grupos: { sala: 'Room', ano: 'Year', tec: 'Medium', sit: 'Status', nada: 'No grouping' },
    verLista: 'See the list', verTelas: 'See the screens', vazia: 'Empty wall', nenhuma: 'No works match these filters.', limparFiltros: 'Clear filters',
    obras: (n) => `${n} works`, deObras: (a, b) => `${a} of ${b} works`, vistas: (a, b) => `${a} of ${b} seen`, todasVistas: (n) => `You have seen all ${n} works. The eagle approves.`,
    fechar: 'Close', tela: 'Screen', video: 'YouTube video', views: 'views', ate: (v, a) => `${v} views by ${a}`,
    apagou: 'Lights out. Take the flashlight.', acendeu: 'Lights on', redes: 'Outside the gallery',
    semAcervo: 'The collection did not load', tarde: 'Try again later', aleaOn: 'Shuffle on', aleaOff: 'Shuffle off', repOn: 'Repeating this track', repOff: 'Repeat off',
    tocandoAgora: 'See what is playing', pausar: 'Pause', tocar: 'Play', somOn: 'Sound on', somLigar: 'Turn sound on', somDesligar: 'Turn sound off',
    naoComecou: 'Not playing? Tap the Spotify player or skip the track.', semSpotify: 'Spotify did not answer. Carrying on without sound.', previa: 'Without a Spotify login you get a 30-second preview.',
    capaDe: 'Cover of', curtida: 'One of my liked songs', posicao: 'Track position', aleatorio: 'Shuffle', anterior: 'Previous', proxima: 'Next', repetir: 'Repeat track',
    abrirOrg: 'Open Organizefy', abrirSpotify: 'Open in Spotify', stories: 'Story card', maisDe: 'More from',
    lancamento: 'Released', duracao: 'Length', genero: 'Genre', subgenero: 'Subgenre', humor: 'Mood', playlists: 'Playlists', nasPlaylists: 'In these playlists', seguir: 'Up next',
    desenhando: 'Drawing the card', cardDe: 'Card for', compartilhar: 'Share', baixar: 'Download image', achei: 'Found it at mreaggle.com', semShare: 'Sharing failed. Download the image instead.',
  },
};
export const T = {};
export const usar = (l) => Object.assign(T, TXT[l], { id: l });
usar(typeof document !== 'undefined' && document.documentElement.lang === 'en' ? 'en' : 'pt');
