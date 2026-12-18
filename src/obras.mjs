// Catálogo da galeria. Cada obra segue a mesma ficha; `repo` liga a ficha ao GitHub
// para o build atualizar data do último commit e estrelas.
export const SALAS = [
  { id: 'fliperama', n: 'Fliperama', d: 'Jogos, e ferramentas para quem joga.' },
  { id: 'pista', n: 'Pista', d: 'Jumpstyle, shuffle e a música que toca junto.' },
  { id: 'praca', n: 'Tribuna', d: 'Política, com fonte e sem cadastro.' },
  { id: 'templo', n: 'Templo', d: 'Religiões comparadas, e uma que mora no GitHub.' },
  { id: 'projecao', n: 'Cinema', d: 'Canais de vídeo. Um deles só existe em backup.' },
  { id: 'deposito', n: 'Depósito', d: 'Blogs de 2010, trabalho de faculdade e experimentos.' },
];

export const SITUACOES = {
  ar: 'No ar',
  codigo: 'Só código',
  privado: 'Repositório privado',
  memoria: 'Memória',
};

const gh = (r) => `https://github.com/Mreaggle/${r}`;
const site = (r) => `https://mreaggle.com/${r}/`;
const yt = (id) => `https://www.youtube.com/watch?v=${id}`;

export const OBRAS = [
  {
    id: 'deolane', t: 'Deolane San Paolo', ano: 2026, sala: 'fliperama', sit: 'ar', peso: 100, repo: 'DeolaneSanPaolo',
    tec: ['TypeScript', 'Svelte', 'Vite'], capa: 'deolane', foco: '50% 30%', cor: '#1b2c7a',
    d: 'Jogo de investigação geográfica com cara de DOS: siga pistas por 30 cidades atrás da T.C.C.',
    txt: 'Uma aventura no molde dos jogos de detetive de 1991. Você entra para a Agência Federal, interroga testemunhas, cruza pistas no computador, emite o mandado e tenta chegar ao esconderijo antes de domingo, 17h. Passagem para a cidade errada custa tempo. São 14 casos até o confronto final, com pixel art, trilha e efeitos próprios. Roda no navegador, no computador ou no celular deitado.',
    links: [['Jogar', site('DeolaneSanPaolo')], ['Código', gh('DeolaneSanPaolo')]],
  },
  {
    id: 'stonefish', t: 'Stonefish', ano: 2026, sala: 'fliperama', sit: 'privado', peso: 96, repo: 'stonefish', secreto: true,
    tec: ['C++', 'Python', 'Windows'], capa: 'stonefish', extras: ['stonefish-overlay', 'stonefish-letal', 'stonefish-lab'], cor: '#1d3a2c',
    d: 'O Stockfish do Hearthstone: acha o letal, sugere a próxima jogada e acompanha seu deck.',
    txt: 'Assistente de estratégia para Hearthstone no Windows. Um overlay em tempo real mostra a próxima jogada em passos, calcula o letal, acompanha combos e probabilidades de compra e ajuda no mulligan. Depois da partida dá para rever cada decisão e comparar com a sugestão do motor. No laboratório você testa outra linha a partir da mesma mesa. O repositório é privado, então aqui ficam só a história e as telas.',
    links: [],
  },
  {
    id: 'organizefy', t: 'Organizefy', ano: 2026, sala: 'pista', sit: 'ar', peso: 94, repo: 'organizefy',
    tec: ['JavaScript', 'Python'], capa: 'organizefy', extras: ['organizefy-numeros'], cor: '#0f6b35',
    d: 'Meu acervo de música inteiro num app: 99 playlists, busca, filtros e estatísticas.',
    txt: 'Juntei o que eu ouvia no Spotify, em três contas do YouTube, num HD antigo e em arquivos da web. Deu 3.744 músicas únicas, classificadas por gênero, subgênero, humor e BPM. O que sumiu das plataformas continua catalogado. O player no rodapé deste site puxa as faixas daqui.',
    links: [['Abrir', site('organizefy')], ['Código', gh('organizefy')]],
  },
  {
    id: 'jumpstyle-brasil', t: 'Jumpstyle Brasil', ano: 2016, sala: 'pista', sit: 'ar', peso: 98, repo: 'jumpstylebrasil',
    tec: ['HTML', 'JavaScript', 'Node.js'], capa: 'jumpstylebrasil', cor: '#0a7a35',
    d: 'A casa da comunidade brasileira de jumpstyle: história, passos, músicas e onde encontrar gente.',
    txt: 'Fundei a comunidade em 2016 para trazer a dança de volta ao Brasil. O site, de 2026, reúne tudo num lugar só: como começar a dançar, a história do movimento, um roteiro de treino, as músicas e os links dos grupos. Tem área própria para a Fireborn Squad, a equipe dos jumpers mais engajados do país.',
    links: [['Visitar', 'https://jumpstyle.com.br/'], ['Instagram', 'https://instagram.com/jumpstylebrasil'], ['Código', gh('jumpstylebrasil')]],
  },
  {
    id: 'jun', t: 'Jumpstyle United Nations', ano: 2024, sala: 'pista', sit: 'ar', peso: 92, repo: 'JumpstyleUnitedNations',
    tec: ['JavaScript', 'Markdown'], capa: 'jun', cor: '#12306e',
    d: 'Museu online do jumpstyle no mundo, com linha do tempo, países e fontes para cada registro.',
    txt: 'Um arquivo aberto e mantido pela comunidade sobre a dança, a música, as pessoas, os encontros e as ligas de jumpstyle. A linha do tempo passa de 600 registros, de 1991 até hoje, e cada um aponta para a fonte. Qualquer pessoa pode contribuir pelo GitHub.',
    links: [['Visitar o museu', 'https://jumpstyle.com.br/JUN/'], ['Código', gh('JumpstyleUnitedNations')]],
  },
  {
    id: 'shuffle-timeline', t: 'Shuffle Timeline', ano: 2026, sala: 'pista', sit: 'ar', peso: 70, repo: 'shuffle-timeline',
    tec: ['JavaScript', 'Node.js'], capa: 'stl', cor: '#3c0f36',
    d: 'A história do shuffle em 14 capítulos, extraída de uma arte de 8K e ligada às fontes.',
    txt: 'A Shuffle Timeline nasceu como uma imagem gigante, feita pelos shufflers Gaara e LuVa. Transformei a arte em site: 97 registros datados, com link para a evidência quando ela existe e aviso quando a leitura ainda é incerta.',
    links: [['Visitar', 'https://jumpstyle.com.br/STL/'], ['Código', gh('shuffle-timeline')]],
  },
  {
    id: 'never-dies', t: 'Jumpstyle Never Dies', ano: 2024, sala: 'pista', sit: 'ar', peso: 80,
    tec: ['Música', 'Videoclipe'], capa: 'neverdies', cor: '#8f1d12',
    d: 'Música e clipe do DJ D-Stroyer, com conceito meu, gravados num encontro nacional.',
    txt: 'A ideia da música e do clipe é minha, a produção é do DJ D-Stroyer. Gravamos no Ibirapuera, em fevereiro de 2024, durante um encontro nacional, com a Fireborn Squad em peso. Virou o hino do jumpstyle por aqui.',
    videos: [['AxL1BJcTx00', 'Videoclipe oficial']],
    links: [['Ver o clipe', yt('AxL1BJcTx00')], ['Ouvir no Spotify', 'https://open.spotify.com/track/3S25Le5JUlceVQ1VcmvERC']],
  },
  {
    id: 'soundcloud', t: 'Mreaggle no SoundCloud', ano: 2017, sala: 'pista', sit: 'ar', peso: 58,
    tec: ['FL Studio', 'Hardstyle'], capa: 'soundcloud', cor: '#07420c',
    d: 'Meus hardstyles, do “Rawzao” ao “Hardnejo D-Stroyer”, em 66 faixas.',
    txt: 'Arquivo das músicas que produzo desde 2017, entre hardstyle, rawstyle e piada interna. Tem “Blogoslawieni Raw”, “Barulhinho Do Amor” e “Possibly The Best”.',
    links: [['Ouvir', 'https://soundcloud.com/mreaggle']],
  },
  {
    id: 'religio-mundi', t: 'Religio Mundi', ano: 2026, sala: 'templo', sit: 'ar', peso: 95, repo: 'religiomundi',
    tec: ['TypeScript', 'React', 'D3.js', 'Python'], capa: 'religio', extras: ['religio-abertura'], cor: '#2b2410',
    d: 'Atlas de 482 tradições religiosas em linha do tempo, mapa, árvore e constelação.',
    txt: 'Arraste o tempo da pré-história até hoje e veja quais tradições existiam, onde e o que tinham em comum. São 482 tradições comparadas por 44 funções, o que dá 21.208 relações para examinar. As incertas vêm marcadas como incertas.',
    links: [['Explorar', site('religiomundi')], ['Código', gh('religiomundi')]],
  },
  {
    id: 'aesthesia', t: 'Aesthesia', ano: 2026, sala: 'templo', sit: 'ar', peso: 75, repo: 'aesthesia',
    tec: ['Astro', 'TypeScript', 'MDX'], capa: 'aesthesia', extras: ['aesthesia-panteao'], cor: '#23366b',
    d: 'A morada da Tradição Aestésica: livros sagrados, ritos, hinos e o panteão completo.',
    txt: '“Antes que o mundo pudesse ser amado, temido ou chorado, ele precisou ser sentido.” O site guarda os cinco primeiros livros do Aesthesiad, os ritos, a cronologia e a iconografia das divindades. O cânone está em inglês, com interface e resumos em português.',
    links: [['Entrar', site('aesthesia')], ['Código', gh('aesthesia')]],
  },
  {
    id: 'brasil-politico', t: 'Brasil Político 2026', ano: 2026, sala: 'praca', sit: 'ar', peso: 90, repo: 'brasil-politico',
    tec: ['TypeScript', 'React'], capa: 'brasil', cor: '#0d3a44',
    d: 'Responda e veja onde você cai no mapa político, ao lado de seis candidatos.',
    txt: 'São 428 proposições sobre economia, direitos, Estado e política externa. Cada resposta move o seu ponto no mapa; com 30 você gera um card para compartilhar. Traz também pesquisas eleitorais com instituto, data e margem de erro. Não pede cadastro. É uma exploração de ideias, não uma recomendação de voto.',
    links: [['Abrir o mapa', site('brasil-politico')], ['Código', gh('brasil-politico')]],
  },
  {
    id: 'fato-ou-papo', t: 'Fato ou Papo', ano: 2026, sala: 'praca', sit: 'ar', peso: 86, repo: 'fatooupapo',
    tec: ['TypeScript', 'React'], capa: 'fato', extras: ['fato-acervo'], cor: '#3a1230',
    d: 'Checagem de debates do YouTube, afirmação por afirmação, com as fontes do lado.',
    txt: 'Cada debate vira um relatório: a fala, o minuto do vídeo, a conclusão e os documentos usados para chegar nela. Dá para ler a transcrição, comparar debatedores e gerar um card de cada checagem.',
    links: [['Consultar', site('fatooupapo')], ['Código', gh('fatooupapo')]],
  },
  {
    id: 'quem-mentiu', t: 'Quem mentiu?', ano: 2026, sala: 'praca', sit: 'ar', peso: 72, repo: 'quemmentiu',
    tec: ['JavaScript'], capa: 'quem', cor: '#16181d',
    d: 'As checagens dos debates presidenciais da Globo e da Band num feed só.',
    txt: 'Reúne o que g1, Lupa, Estadão Verifica, Aos Fatos e outros veículos apuraram sobre os dois debates do segundo turno de 2026. Filtre por candidato, veredito ou tema e abra a fonte original.',
    links: [['Abrir o feed', site('quemmentiu')], ['Código', gh('quemmentiu')]],
  },
  {
    id: 'delicious', t: 'DeLiciouSS', ano: 2026, sala: 'fliperama', sit: 'codigo', peso: 78, repo: 'DeLiciouSS',
    tec: ['PowerShell', 'DirectX', 'ReShade'], capa: 'delicious', foco: '0% 50%', cor: '#5c0f1c',
    d: 'DLSS 5 em placa AMD, até em jogo que nunca viu DirectX 12.',
    txt: 'Um instalador e painel de controle que liga DLSS, ReShade, dgVoodoo2 e FidelityFX em jogos antigos. Testei primeiro no GTA San Andreas clássico, numa Radeon RX 7600. É alfa: funciona, muda a imagem de verdade e ainda é lento.',
    links: [['Baixar', 'https://github.com/Mreaggle/DeLiciouSS/releases/latest'], ['Código', gh('DeLiciouSS')]],
  },
  {
    id: 'cronotreta', t: 'CRONOTRETA', ano: 2026, sala: 'fliperama', sit: 'codigo', peso: 76, repo: 'CRONOTRETA',
    tec: ['Python', 'FastAPI', 'Ollama'], capa: 'cronotreta', cor: '#2a1745',
    d: 'Bote deuses, filósofos e cientistas para discutir o tema que você quiser.',
    txt: 'Você escolhe o assunto e a mesa; as figuras debatem em voz alta, sem fim. As falas saem do Ollama e as vozes do eSpeak NG, tudo na sua máquina, sem nuvem. A interface é DOS com fantasia sombria.',
    links: [['Código', gh('CRONOTRETA')]],
  },
  {
    id: 'a15', t: 'A15 em jogo', ano: 2026, sala: 'fliperama', sit: 'codigo', peso: 62, repo: 'tablet-a15',
    tec: ['HTML', 'Android'], capa: 'a15', cor: '#2a2752',
    d: 'Guia e aplicativos para dar vida nova a um tablet Android de 7 polegadas.',
    txt: 'Jogos que funcionam sem internet, ícones grandes e fáceis de reconhecer e um tutorial para instalar tudo num tablet fraquinho com Android 9. Quem quiser ir além encontra o guia de troca de firmware.',
    links: [['Baixar', 'https://github.com/Mreaggle/tablet-a15/releases/latest'], ['Código', gh('tablet-a15')]],
  },
  {
    id: 'draft-champion', t: 'Draft Champion', ano: 2026, sala: 'fliperama', sit: 'codigo', peso: 45, repo: 'draft-champion',
    tec: ['TypeScript', 'React'], capa: 'draft', cor: '#132440',
    d: 'Simulador de escolhas e banimentos de League of Legends com vantagem ao vivo.',
    txt: 'Monte os dois times e a barra no topo calcula quem sai na frente, somando a força de cada campeão, as sinergias e os confrontos. Ainda é um protótipo.',
    links: [['Código', gh('draft-champion')]],
  },
  {
    id: 'scratch', t: 'Jogos no Scratch', ano: 2012, sala: 'fliperama', sit: 'ar', peso: 74,
    tec: ['Scratch'], capa: 'scratch', cor: '#b35a00',
    d: 'Meus primeiros jogos publicados, feitos em fevereiro de 2012. Dá para jogar aqui mesmo.',
    txt: 'Quatro jogos em dois dias: tiro ao alvo, um unicórnio, um gato atrás de uma bola e uma guerra na favela, remix de outro projeto. A descrição de um deles diz “jogo de ótima qualidade”. Escolha um e jogue.',
    scratch: [[2331336, 'Catch The Ball', 'Setas movimentam o gato'], [2331437, 'Tiro ao alvo', 'Acerte com o mouse'], [2333317, 'Guerra na favela', 'W sobe, S desce, espaço atira'], [2331325, 'Kill the fantasy', '“Jogo de ótima qualidade”']],
    links: [['Perfil no Scratch', 'https://scratch.mit.edu/users/mreaggle/']],
  },
  {
    id: 'poops', t: 'Mreaggle, o canal de poops', ano: 2014, sala: 'projecao', sit: 'ar', peso: 82,
    tec: ['Vídeo', 'YTPBR'], capa: 'poops', cor: '#6b4a1f',
    d: 'YouTube Poop brasileiro: remixes de meme, TV aberta e muito bodybuilder.',
    txt: 'A segunda vida do apelido. “Eu, tu, nóis bodybuilder” passou de 630 mil visualizações e “Daft Funk” de 200 mil. Como avisa a descrição do canal, poop não é a mesma coisa que edição dorgas.',
    videos: [['QoH-nqzELNY', 'Eu, tu, nóis bodybuilder'], ['KFrcdBY0E0U', 'Trapézio Streisand'], ['I35aEVN0IVU', 'Cocô astronomia']],
    links: [['Ver o canal', 'https://www.youtube.com/@Mreaggle']],
  },
  {
    id: 'alt', t: 'Mreaggle’s Alt', ano: 2015, sala: 'projecao', sit: 'ar', peso: 45,
    tec: ['Vídeo', 'YTPBR'], capa: 'alt', cor: '#3a1d7a',
    d: 'O canal B: vídeos menos elaborados, piadas internas e Hearthstone.',
    txt: 'Para onde ia o que não cabia no canal de poops. “League of Favela” passou de 47 mil visualizações e “Bloody Stream” de 18 mil. As partidas de Hearthstone de 2016 estão lá, dez anos antes do Stonefish.',
    links: [['Ver o canal', 'https://www.youtube.com/@MreagglesAlt']],
    videos: [['do0rKLLcyl0', 'League of Favela'], ['2ah0K3qrzCs', 'Bloody Stream'], ['jFAbCp66QX4', 'We Are Number One em hardstyle']],
  },
  {
    id: 'frteam', t: 'Funk Remix Team', ano: 2016, sala: 'projecao', sit: 'ar', peso: 77,
    tec: ['Remix', 'Funk'], capa: 'frteam', cor: '#303a46',
    d: 'Sucessos gringos em versão funk. O remix de Gotye chegou a 1 milhão de plays.',
    txt: 'Canal de remixes que toquei com o Videosdful, também conhecido como Tr0sle. Gotye, ZHU, Tove Lo e até o Vitas passaram pelo tamborzão.',
    videos: [['jeik49ZwcXw', 'Somebody That I Used To Know'], ['urv2PQ968IY', '7th Element'], ['gI-LMAoXMBQ', 'Faded']],
    links: [['Ver o canal', 'https://www.youtube.com/@frteam4024']],
  },
  {
    id: 'mreaggle-fbs', t: 'Mreaggle FBS', ano: 2016, sala: 'projecao', sit: 'ar', peso: 79,
    tec: ['Vídeo', 'Jumpstyle'], capa: 'mreagglefbs', cor: '#20544f',
    d: 'Meu canal de jumpstyle: tutoriais, campeonatos, encontros e a ida à TV Globo.',
    txt: 'Começou como registro da minha evolução e virou arquivo da cena. Tem as batalhas em ligas de 2017 e 2018, o primeiro encontro nacional em São Paulo, a viagem ao Chile e um tutorial completo para quem quer começar.',
    videos: [['X4MajOncy_k', 'Tutorial completo de jumpstyle'], ['Me1ai6JBvmo', 'Jumpstyle Brasil no Mais Você'], ['PVBPboYrygQ', 'Primeiro encontro nacional, 2017']],
    links: [['Ver o canal', 'https://www.youtube.com/@MreaggleJumpstyle']],
  },
  {
    id: 'multimidia', t: 'Mreaggle Multimídia', ano: 2010, sala: 'projecao', sit: 'memoria', peso: 88,
    tec: ['Vídeo', 'Arquivo'], capa: 'canal', cor: '#7a0d14',
    d: 'Meu primeiro canal, removido do YouTube. Sobraram duas fotografias dele: 2012 e 2013.',
    txt: 'Tutoriais, animações no Pivot, gameplays em PC velho e mais de 1,3 milhão de visualizações. O canal caiu e os vídeos foram junto. Recuperei a página em dois momentos, um no Wayback Machine e outro num backup do meu HD, e montei uma sala só para isso.',
    links: [['Entrar na sala', '/canal/'], ['Wayback Machine', 'https://web.archive.org/web/20120821224806/http://www.youtube.com/user/mreaggle']],
  },
  {
    id: 'trollaffs', t: 'Trollaffs', ano: 2011, sala: 'deposito', sit: 'memoria', peso: 68,
    tec: ['Blogger', 'Tirinhas'], capa: 'trollaffs', foco: '50% 0%', cor: '#7c1010',
    d: '“O troll te persegue!!!” Um blog de rage comics com 132 posts e cheiro de Orkut.',
    txt: 'De julho de 2011 a julho de 2012, tirinhas feitas no Paint, Trollface no cabeçalho e o aviso “se odiou o blog aperte F13”. Continua no ar do jeito que ficou.',
    links: [['Visitar', 'https://trollaffs.blogspot.com/']],
  },
  {
    id: 'blogs', t: 'Os outros blogs', ano: 2010, sala: 'deposito', sit: 'memoria', peso: 50,
    tec: ['Blogger'], capa: 'blogs', cor: '#1b50b0',
    d: 'Futebol de anime, dicas de Transformice, frases geniais. Cada assunto ganhava um endereço.',
    txt: 'Entre 2010 e 2013 eu abria um blog para cada ideia. Estes ainda abrem:',
    lista: [
      ['Super Onzinho', 'https://superonzinho.blogspot.com/', '2010, fã-clube do anime'],
      ['Mice x Dicas 2.0', 'https://radio-peecrazzy.blogspot.com/', '2011, dicas de Transformice'],
      ['This is My Life', 'https://meumunodeideias.blogspot.com/', '2011, “frases feitas por uma mente com ideias geniais!”'],
      ['Jogos Scratch', 'https://jogoscratch.blogspot.com/', '2012, vitrine dos meus jogos'],
      ['TransforBlogBR', 'https://transfor-blogbr.blogspot.com/', '2013, notícias de Transformice'],
      ['Just Jogue LoL', 'https://justjoguelol.blogspot.com/', '2013, League of Legends'],
      ['Capas Personalizadas :D', 'https://capascustomize.blogspot.com/', '2013, capas para o Facebook'],
      ['Fairy Tail Fan Center', 'https://fairytailfancenter.blogspot.com/', '2013, mais anime'],
    ],
    links: [],
  },
  {
    id: 'devsecops', t: 'DevSecOps', ano: 2024, sala: 'deposito', sit: 'codigo', peso: 48, repo: 'DevSecOps',
    tec: ['JavaScript', 'CircleCI', 'Docker', 'AWS'], capa: 'devsecops', cor: '#14402c',
    d: 'Esteira de publicação que caça segredos, falhas no código e na imagem antes de subir.',
    txt: 'Resposta a um desafio técnico: automatizar a entrega de aplicações com segurança em cada etapa. A esteira no CircleCI roda testes, procura credenciais vazadas, analisa código e contêiner e só então publica na AWS.',
    links: [['Código', gh('DevSecOps')]],
  },
  {
    id: 'robbie', t: 'Robbie', ano: 2024, sala: 'deposito', sit: 'codigo', peso: 40, repo: 'Robbie',
    tec: ['Lua', 'Roblox'], capa: 'robbie', cor: '#0f5a2c',
    d: 'Script que leva um cenário do Roblox e suas animações para estudo no Studio.',
    txt: 'Experimento em Lua sobre como um jogo do Roblox é montado por dentro. Salva o cenário localmente e lista as animações usadas, com uma janelinha para copiar os identificadores. Publicado só para fins educacionais.',
    links: [['Código', gh('Robbie')]],
  },
  {
    id: 'lfa', t: 'Máquina de Vendas', ano: 2020, sala: 'deposito', sit: 'codigo', peso: 35, repo: 'LFA',
    tec: ['Java'], capa: 'lfa', cor: '#5a1114',
    d: 'Uma máquina de refrigerante feita com autômatos. Trabalho do 6º semestre.',
    txt: 'Exercícios da disciplina de Linguagens Formais e Autômatos, do curso de Ciência da Computação. Foi o primeiro repositório da minha conta no GitHub.',
    links: [['Código', gh('LFA')]],
  },
];

export const REDES = [
  ['Instagram', 'https://instagram.com/mreaggle', 'instagram'],
  ['TikTok', 'https://www.tiktok.com/@mreaggle', 'tiktok'],
  ['Spotify', 'https://open.spotify.com/playlist/2PU7WY4N0spFjrhv8BKKvC', 'spotify'],
  ['SoundCloud', 'https://soundcloud.com/mreaggle', 'soundcloud'],
  ['GitHub', 'https://github.com/Mreaggle', 'github'],
  ['LinkedIn', 'https://www.linkedin.com/in/kauandias', 'linkedin'],
  ['Linktree', 'https://linktr.ee/mreaggle', 'linktree'],
];

// Repositórios com Pages, para o 404 corrigir maiúsculas e endereços antigos.
export const PAGES = ['organizefy', 'DeolaneSanPaolo', 'religiomundi', 'aesthesia', 'brasil-politico', 'fatooupapo', 'quemmentiu'];
