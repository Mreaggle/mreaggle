// Versão em inglês das fichas. A chave é o `id` da obra em src/obras.mjs.
export const SALAS = {
  fliperama: ['Arcade', 'Games, and tools for people who play them.'],
  pista: ['Dance floor', 'Jumpstyle, shuffle and the music that goes with them.'],
  praca: ['Tribune', 'Politics, with sources and no sign-up.'],
  templo: ['Temple', 'Religions compared, and one that lives on GitHub.'],
  projecao: ['Cinema', 'Video channels. One of them survives only as a backup.'],
  deposito: ['Storage', 'My first website, blogs from 2010, college work and experiments.'],
};
export const SITUACOES = { ar: 'Live', codigo: 'Code only', privado: 'Private repository', memoria: 'Memory' };
export const TECNICAS = { Música: 'Music', Videoclipe: 'Music video', Vídeo: 'Video', Arquivo: 'Archive', Tirinhas: 'Rage comics' };
export const LINKS = {
  Jogar: 'Play', Código: 'Code', Abrir: 'Open', Visitar: 'Visit', Instagram: 'Instagram', 'Visitar o museu': 'Visit the museum', 'Ver o clipe': 'Watch the video',
  'Ouvir no Spotify': 'Listen on Spotify', Ouvir: 'Listen', Explorar: 'Explore', Entrar: 'Enter', 'Abrir o mapa': 'Open the map', Consultar: 'Browse', 'Abrir o feed': 'Open the feed',
  Baixar: 'Download', 'Perfil no Scratch': 'Scratch profile', 'Ver o canal': 'Watch the channel', 'Entrar na sala': 'Enter the room', 'Wayback Machine': 'Wayback Machine',
};
export const OBRAS = {
  deolane: {
    d: 'A geography detective game with a DOS face: follow clues through 30 cities on the trail of the T.C.C.',
    txt: 'An adventure in the mould of the detective games of 1991. You join the Federal Agency, question witnesses, cross-check clues on the computer, issue the warrant and try to reach the hideout before Sunday, 5 p.m. A ticket to the wrong city costs time. There are 14 cases before the final showdown, with original pixel art, soundtrack and effects. Runs in the browser, on a computer or on a phone held sideways.',
  },
  stonefish: {
    d: 'The Stockfish of Hearthstone: finds lethal, suggests the next play and keeps track of your deck.',
    txt: 'A strategy assistant for Hearthstone on Windows. A real-time overlay shows the next play step by step, calculates lethal, tracks combos and draw odds, and helps with the mulligan. After the match you can review each decision and compare it with what the engine suggested. In the lab you can try another line from the same board. The repository is private, so only the story and the screens are here.',
  },
  organizefy: {
    d: 'My whole music collection in one app: 99 playlists, search, filters and stats.',
    txt: 'I gathered what I listened to on Spotify, on three YouTube accounts, on an old hard drive and in files around the web. It came to 3,744 unique tracks, sorted by genre, subgenre, mood and BPM. What vanished from the platforms is still cataloged. The player at the bottom of this site pulls its tracks from here.',
  },
  'jumpstyle-brasil': {
    d: 'The home of the Brazilian jumpstyle community: history, steps, music and where to find people.',
    txt: 'I founded the community in 2016 to bring the dance back to Brazil. The site, from 2026, puts everything in one place: how to start dancing, the history of the movement, a training plan, the music and the group links. It has its own area for the Fireborn Squad, the team of the most committed jumpers in the country.',
  },
  jun: {
    d: 'An online museum of jumpstyle around the world, with a timeline, countries and sources for every record.',
    txt: 'An open, community-maintained archive about the dance, the music, the people, the meetings and the leagues of jumpstyle. The timeline has more than 600 records, from 1991 to today, and each one points to its source. Anyone can contribute on GitHub.',
  },
  'shuffle-timeline': {
    d: 'The history of shuffle in 14 chapters, extracted from an 8K artwork and linked to its sources.',
    txt: 'Shuffle Timeline was born as a gigantic image made by the shufflers Gaara and LuVa. I turned the artwork into a site: 97 dated records, with a link to the evidence when it exists and a warning when the reading is still uncertain.',
  },
  'never-dies': {
    d: 'A track and music video by DJ D-Stroyer, from my concept, shot at a national meeting.',
    txt: 'The idea for the song and the video is mine, the production is by DJ D-Stroyer. We shot it at Ibirapuera park in São Paulo, in February 2024, during a national meeting, with the Fireborn Squad there in force. It became the jumpstyle anthem around here.',
    videos: ['Official music video'],
  },
  soundcloud: {
    t: 'Mreaggle on SoundCloud',
    d: 'My hardstyle tracks, from “Rawzao” to “Hardnejo D-Stroyer”, 66 of them.',
    txt: 'An archive of the music I have been producing since 2017, somewhere between hardstyle, rawstyle and inside jokes. It has “Blogoslawieni Raw”, “Barulhinho Do Amor” and “Possibly The Best”.',
  },
  'religio-mundi': {
    d: 'An atlas of 482 religious traditions as a timeline, map, tree and constellation.',
    txt: 'Drag time from prehistory to today and see which traditions existed, where, and what they had in common. There are 482 traditions compared across 44 functions, which makes 21,208 relations to examine. The uncertain ones are marked as uncertain.',
  },
  aesthesia: {
    d: 'The home of the Aesthesic Tradition: sacred books, rites, hymns and the full pantheon.',
    txt: '“Before the world could be loved, feared or mourned, it had to be felt.” The site holds the first five books of the Aesthesiad, the rites, the chronology and the iconography of the deities. The canon is in English, with the interface and summaries in Portuguese.',
  },
  'brasil-politico': {
    d: 'Answer and see where you land on the Brazilian political map, next to six candidates.',
    txt: 'It has 428 statements about the economy, rights, the State and foreign policy. Each answer moves your dot on the map; after 30 you can make a card to share. It also brings election polls with pollster, date and margin of error. No sign-up. It is an exploration of ideas, not voting advice.',
  },
  'fato-ou-papo': {
    d: 'Fact-checking of YouTube debates, claim by claim, with the sources alongside.',
    txt: 'Each debate becomes a report: the quote, the minute in the video, the conclusion and the documents used to reach it. You can read the transcript, compare debaters and make a card for each check.',
  },
  'quem-mentiu': {
    t: 'Quem mentiu? (Who lied?)',
    d: 'The fact-checks of the Globo and Band presidential debates in a single feed.',
    txt: 'It brings together what g1, Lupa, Estadão Verifica, Aos Fatos and other outlets found about the two debates of the 2026 runoff. Filter by candidate, verdict or topic and open the original source.',
  },
  delicious: {
    d: 'DLSS 5 on an AMD card, even in games that never met DirectX 12.',
    txt: 'An installer and control panel that plugs DLSS, ReShade, dgVoodoo2 and FidelityFX into old games. I first tested it on the original GTA San Andreas, on a Radeon RX 7600. It is an alpha: it works, it really changes the image and it is still slow.',
  },
  cronotreta: {
    d: 'Put gods, philosophers and scientists to argue about any topic you like.',
    txt: 'You pick the subject and the table; the figures debate out loud, endlessly. The lines come from Ollama and the voices from eSpeak NG, all on your own machine, no cloud. The interface is DOS with dark fantasy.',
  },
  a15: {
    t: 'A15 em jogo (A15 in play)',
    d: 'A guide and apps that give a 7-inch Android tablet a new life.',
    txt: 'Games that work offline, big icons that are easy to recognise and a tutorial to install it all on a weak tablet running Android 9. If you want to go further, there is a guide to swapping the firmware.',
  },
  'draft-champion': {
    d: 'A League of Legends pick and ban simulator with a live advantage bar.',
    txt: 'Build both teams and the bar at the top works out who comes out ahead, adding up the strength of each champion, the synergies and the matchups. Still a prototype.',
  },
  scratch: {
    t: 'Scratch games',
    d: 'My first published games, made in February 2012. You can play them right here.',
    txt: 'Four games in two days: target practice, a unicorn, a cat chasing a ball and a favela war, remixed from another project. One of them describes itself as a “top quality game”. Pick one and play.',
    scratch: [['Catch The Ball', 'Arrow keys move the cat'], ['Target practice', 'Hit it with the mouse'], ['Favela war', 'W goes up, S goes down, space shoots'], ['Kill the fantasy', '“Top quality game”']],
  },
  poops: {
    t: 'Mreaggle, the poop channel',
    d: 'Brazilian YouTube Poop: meme remixes, broadcast TV and a lot of bodybuilding.',
    txt: 'The nickname’s second life. “Eu, tu, nóis bodybuilder” passed 630,000 views and “Daft Funk” 200,000. YouTube Poop is the art of chopping up someone else’s video until it becomes a joke or a song.',
  },
  frteam: {
    d: 'Foreign hits as Brazilian funk. The Gotye remix reached 1 million plays.',
    txt: 'A remix channel I ran with Videosdful, also known as Tr0sle. Gotye, ZHU, Tove Lo and even Vitas went through the funk drum.',
  },
  alt: {
    d: 'The B channel: less polished videos, inside jokes and Hearthstone.',
    txt: 'Where things went when they did not fit the poop channel. “League of Favela” passed 47,000 views and “Bloody Stream” 18,000. The Hearthstone matches from 2016 are there, ten years before Stonefish.',
    videos: ['League of Favela', 'Bloody Stream', 'We Are Number One in hardstyle'],
  },
  'mreaggle-fbs': {
    d: 'My jumpstyle channel: tutorials, competitions, meetings and the trip to national TV.',
    txt: 'It started as a record of my progress and became an archive of the scene. It has the league battles of 2017 and 2018, the first national meeting in São Paulo, the trip to Chile and a full tutorial for beginners.',
    videos: ['Full jumpstyle tutorial', 'Jumpstyle Brasil on Mais Você', 'First national meeting, 2017'],
  },
  multimidia: {
    d: 'My first channel, removed from YouTube. Two snapshots are left: 2012 and 2013.',
    txt: 'Tutorials, Pivot animations, gameplay on an old PC and more than 1.3 million views. The channel went down and took the videos with it. I recovered the page at two moments, one from the Wayback Machine and another from a backup on my hard drive, and built a room just for it.',
  },
  englishbeast: {
    d: 'A free English course I put together at the age of 10. The oldest work in the gallery.',
    txt: 'It had lessons on Orkut, the social network Brazil lived on back then, and tips from Teacher Kauan. The community opened in March 2010, when the teacher was 10 years old. The site claimed to be a school in Harlem with more than 500,000 students; the community had two members. To sign up you had to swear you were at least 10. I barely made it.',
  },
  trollaffs: {
    d: '“The troll is after you!!!” A rage comics blog with 132 posts and the smell of 2011.',
    txt: 'From July 2011 to July 2012: comics made in Paint, Trollface in the header and the warning “if you hated the blog, press F13”. Still online exactly as I left it.',
  },
  blogs: {
    t: 'The other blogs',
    d: 'Anime football, Transformice tips, brilliant quotes. Every subject got its own address.',
    txt: 'Between 2010 and 2013 I opened a blog for every idea. These ones still load:',
    lista: ['2010, anime fan club', '2011, Transformice tips', '2011, “quotes made by a mind with brilliant ideas!”', '2012, a showcase for my games', '2013, Transformice news', '2013, League of Legends', '2013, Facebook covers', '2013, more anime'],
  },
  devsecops: {
    d: 'A release pipeline that hunts for secrets and flaws in code and images before shipping.',
    txt: 'My answer to a technical challenge: automate application delivery with security at every step. The CircleCI pipeline runs tests, looks for leaked credentials, scans code and containers, and only then publishes to AWS.',
  },
  robbie: {
    d: 'A script that takes a Roblox map and its animations to Studio for study.',
    txt: 'A Lua experiment about how a Roblox game is put together on the inside. It saves the map locally and lists the animations in use, with a small window to copy their identifiers. Published for educational purposes only.',
  },
  lfa: {
    t: 'Vending Machine',
    d: 'A soda machine built with automata. Sixth-semester college work.',
    txt: 'Exercises from the Formal Languages and Automata course of my Computer Science degree. It was the first repository on my GitHub account.',
  },
};
