// Gera a pagina inicial do site (rigamurastudios.com) nos 3 idiomas a partir de um unico molde.
// Uso (na raiz do repositorio): node tools/build.js
// Saida: index.html (pt-BR), en/index.html, es/index.html. Estilo e script: assets/site.css e assets/site.js.
// Para mudar texto: editar STR abaixo e rodar de novo. Para liberar o site no Google: INDEXABLE = true.
const fs = require('fs');
const path = require('path');

const INDEXABLE = false;          // false = <meta robots noindex> (jogo ainda nao lancado, trailers nao listados)
const PLAY_URL = '';              // quando o jogo estiver publico: 'https://play.google.com/store/apps/details?id=com.rigamurastudios.slimestory'
const SITE = 'https://rigamurastudios.com';
const EMAIL = 'rigamurastudios@gmail.com';

const LANGS = {
  'pt-BR': { dir: '', html: 'pt-BR', name: 'Português', short: 'PT', video: 'xvmNNQ6_eec', legal: '', faq: '' },
  'en':    { dir: 'en/', html: 'en', name: 'English', short: 'EN', video: 'E8lvjYxuw5M', legal: '-en', faq: 'en.html' },
  'es':    { dir: 'es/', html: 'es', name: 'Español', short: 'ES', video: 'C4zpZ9JP4OA', legal: '-es', faq: 'es.html' },
};

const STR = {
  'pt-BR': {
    title: 'Slime Story: Farm & Craft | Rigamura Studios',
    desc: 'Plante, colha e crie poções com seu slime numa clareira mágica e aconchegante. Um jogo da Rigamura Studios para Android.',
    navGame: 'O jogo', navGallery: 'Imagens', navStudio: 'Estúdio', navHelp: 'Ajuda',
    kicker: 'Um jogo de fazenda aconchegante para Android',
    tagline: 'Plante, colha e crie poções com seu slime numa clareira mágica.',
    watch: 'Ver o trailer', soon: 'Em breve na Google Play', get: 'Baixar na Google Play',
    trailerTitle: 'Conheça a clareira', trailerPlay: 'Assistir ao trailer',
    gameTitle: 'Uma fazenda tranquila, cheia de coisas para descobrir',
    gameLead: 'Uma clareira mágica no meio da floresta, um caldeirão borbulhando e um slime mago cheio de vontade de cuidar de tudo. Feito para relaxar alguns minutos por vez.',
    feats: [
      ['seeds', 'Plante e colha', 'Semeie os canteiros em volta do caldeirão, regue e colha arrastando o dedo. Seu slime continua cuidando da fazenda enquanto você está fora.'],
      ['cauldron', 'Poções, pratos e itens', 'Use o Caldeirão para transmutar materiais, cozinhar receitas e preparar poções. Descubra receitas novas e fabrique acessórios raros.'],
      ['wardrobe', 'Vista seu slime', 'Centenas de chapéus, asas, cajados, mantos e cores para montar o visual que é a sua cara, do fofo ao lendário.'],
      ['minigames', 'Minijogos', 'Memória, Chuva do Céu, Combina Três, Estoura Bolhas e o Restaurante Mágico da Clareira, para quando der vontade de algo mais agitado.'],
      ['tower', 'Torre Infinita', 'Suba andar por andar, escolha a jogada certa a cada turno e enfrente rivais e Guardiões cada vez mais fortes.'],
      ['friends', 'Amigos', 'Troque presentes, visite a fazenda dos amigos e receba os slimes deles passeando pela sua clareira.'],
      ['world', 'Um mundo vivo', 'Dia e noite acompanham o relógio de verdade. Tem chuva, trovoada, vaga-lumes e temporadas que mudam a clareira ao longo do ano.'],
      ['creatures', 'Criaturas da floresta', 'Cem bichinhos visitam a sua clareira, de dia, de noite e na chuva. Descubra cada um, ofereça o prato favorito, faça amizade e escolha uma companheira para andar com o seu slime.'],
      ['packs', 'Pacotinhos de figurinhas', 'Ganhe pacotinhos jogando, rasgue com o dedo e colecione as figurinhas das criaturas e da história. As repetidas viram pontos para escolher a que falta.'],
      ['album', 'Uma história para descobrir', 'Encontre fragmentos de memória e monte, página por página, o Álbum com a história do slime.'],
    ],
    galleryTitle: 'Imagens do jogo',
    shots: ['Plante, colha e veja sua fazenda crescer', 'Vista seu slime do seu jeito', 'Crie poções, pratos e itens raros', 'Minijogos para qualquer hora', 'Suba a Torre Infinita, andar por andar', 'Um cantinho para relaxar', 'Receba a visita dos amigos', 'Descubra a história, memória por memória', 'Descubra 100 criaturas da floresta', 'Abra pacotinhos e complete a coleção'],
    close: 'Fechar', prev: 'Anterior', next: 'Próxima',
    paceTitle: 'Sem pressa e sem pressão', paceText: 'Jogue no seu ritmo. Sempre tem uma colheita esperando na volta.', paceCta: 'Comece a sua história.',
    studioTitle: 'Rigamura Studios',
    studioText: 'Somos um estúdio independente de jogos do Brasil. Slime Story: Farm & Craft é o nosso primeiro jogo, e é só o começo.',
    contact: 'Fale com a gente',
    fHelp: 'Ajuda e perguntas frequentes', fTerms: 'Termos de Uso', fPrivacy: 'Política de Privacidade', fDelete: 'Excluir meus dados',
    rights: 'Todos os direitos reservados.', playMark: 'Google Play é uma marca da Google LLC.',
  },
  'en': {
    title: 'Slime Story: Farm & Craft | Rigamura Studios',
    desc: 'Plant, harvest and brew potions with your slime in a cozy magical clearing. A game by Rigamura Studios for Android.',
    navGame: 'The game', navGallery: 'Screenshots', navStudio: 'Studio', navHelp: 'Help',
    kicker: 'A cozy farm game for Android',
    tagline: 'Plant, harvest and brew potions with your slime in a magical clearing.',
    watch: 'Watch the trailer', soon: 'Coming soon to Google Play', get: 'Get it on Google Play',
    trailerTitle: 'Meet the clearing', trailerPlay: 'Watch the trailer',
    gameTitle: 'A peaceful farm, full of things to discover',
    gameLead: 'A magical clearing deep in the forest, a bubbling cauldron and a little wizard slime ready to take care of it all. Made to be enjoyed a few minutes at a time.',
    feats: [
      ['seeds', 'Plant and harvest', 'Sow the plots around the cauldron, water them and harvest with a swipe of your finger. Your slime keeps tending the farm while you are away.'],
      ['cauldron', 'Potions, dishes and items', 'Use the Cauldron to transmute materials, cook recipes and brew potions. Discover new recipes and craft rare accessories.'],
      ['wardrobe', 'Dress up your slime', 'Hundreds of hats, wings, staffs, cloaks and colors to create a look that is all yours, from cute to legendary.'],
      ['minigames', 'Mini games', 'Memory, Sky Catch, Match Three, Bubble Pop and the Magic Restaurant of the Clearing, for when you feel like something livelier.'],
      ['tower', 'Infinite Tower', 'Climb floor by floor, pick the right move each turn and face stronger and stronger rivals and Guardians.'],
      ['friends', 'Friends', 'Trade gifts, visit your friends\' farms and watch their slimes stroll through your clearing.'],
      ['world', 'A living world', 'Day and night follow the real clock. There is rain, thunder, fireflies and seasons that change the clearing throughout the year.'],
      ['creatures', 'Forest creatures', 'A hundred little animals visit your clearing by day, by night and in the rain. Discover each one, offer its favorite dish, make friends and pick a companion to walk with your slime.'],
      ['packs', 'Sticker packs', 'Earn packs as you play, tear them open with your finger and collect stickers of the creatures and the story. Duplicates turn into points to pick the one you are missing.'],
      ['album', 'A story to uncover', 'Find memory fragments and piece together, page by page, the Album that tells the slime\'s story.'],
    ],
    galleryTitle: 'Screenshots',
    shots: ['Plant, harvest and watch your farm grow', 'Dress up your slime your way', 'Brew potions, cook and craft rare items', 'Mini games for any time', 'Climb the Infinite Tower, floor by floor', 'A cozy corner to unwind', 'Welcome your friends for a visit', 'Uncover the story, memory by memory', 'Discover 100 forest creatures', 'Open packs and complete your collection'],
    close: 'Close', prev: 'Previous', next: 'Next',
    paceTitle: 'No rush and no pressure', paceText: 'Play at your own pace. There is always a harvest waiting when you come back.', paceCta: 'Start your story.',
    studioTitle: 'Rigamura Studios',
    studioText: 'We are an independent game studio from Brazil. Slime Story: Farm & Craft is our first game, and it is just the beginning.',
    contact: 'Get in touch',
    fHelp: 'Help and FAQ', fTerms: 'Terms of Use', fPrivacy: 'Privacy Policy', fDelete: 'Delete my data',
    rights: 'All rights reserved.', playMark: 'Google Play is a trademark of Google LLC.',
  },
  'es': {
    title: 'Slime Story: Farm & Craft | Rigamura Studios',
    desc: 'Planta, cosecha y crea pociones con tu slime en un claro mágico y acogedor. Un juego de Rigamura Studios para Android.',
    navGame: 'El juego', navGallery: 'Imágenes', navStudio: 'Estudio', navHelp: 'Ayuda',
    kicker: 'Un juego de granja acogedor para Android',
    tagline: 'Planta, cosecha y crea pociones con tu slime en un claro mágico.',
    watch: 'Ver el tráiler', soon: 'Próximamente en Google Play', get: 'Descargar en Google Play',
    trailerTitle: 'Conoce el claro', trailerPlay: 'Ver el tráiler',
    gameTitle: 'Una granja tranquila, llena de cosas por descubrir',
    gameLead: 'Un claro mágico en medio del bosque, un caldero burbujeante y un slime mago con muchas ganas de cuidarlo todo. Hecho para relajarte unos minutos a la vez.',
    feats: [
      ['seeds', 'Planta y cosecha', 'Siembra las parcelas alrededor del caldero, riégalas y cosecha deslizando el dedo. Tu slime sigue cuidando la granja mientras no estás.'],
      ['cauldron', 'Pociones, platos y objetos', 'Usa el Caldero para transmutar materiales, cocinar recetas y preparar pociones. Descubre recetas nuevas y fabrica accesorios raros.'],
      ['wardrobe', 'Viste a tu slime', 'Cientos de sombreros, alas, báculos, mantos y colores para armar un look a tu gusto, de lo tierno a lo legendario.'],
      ['minigames', 'Minijuegos', 'Memoria, Lluvia del Cielo, Combina Tres, Revienta Burbujas y el Restaurante Mágico del Claro, para cuando quieras algo más movido.'],
      ['tower', 'Torre Infinita', 'Sube piso por piso, elige la jugada correcta en cada turno y enfréntate a rivales y Guardianes cada vez más fuertes.'],
      ['friends', 'Amigos', 'Intercambia regalos, visita las granjas de tus amigos y recibe a sus slimes paseando por tu claro.'],
      ['world', 'Un mundo vivo', 'El día y la noche siguen el reloj real. Hay lluvia, truenos, luciérnagas y temporadas que cambian el claro a lo largo del año.'],
      ['creatures', 'Criaturas del bosque', 'Cien animalitos visitan tu claro de día, de noche y bajo la lluvia. Descubre a cada uno, ofrécele su plato favorito, hazte su amigo y elige una compañera para pasear con tu slime.'],
      ['packs', 'Sobres de pegatinas', 'Gana sobres jugando, rásgalos con el dedo y colecciona las pegatinas de las criaturas y de la historia. Las repetidas se convierten en puntos para elegir la que te falta.'],
      ['album', 'Una historia por descubrir', 'Encuentra fragmentos de memoria y arma, página por página, el Álbum con la historia del slime.'],
    ],
    galleryTitle: 'Imágenes del juego',
    shots: ['Planta, cosecha y mira crecer tu granja', 'Viste a tu slime a tu manera', 'Crea pociones, platos y objetos raros', 'Minijuegos para cualquier momento', 'Sube la Torre Infinita, piso a piso', 'Un rinconcito para relajarte', 'Recibe la visita de tus amigos', 'Descubre la historia, recuerdo a recuerdo', 'Descubre 100 criaturas del bosque', 'Abre sobres y completa tu colección'],
    close: 'Cerrar', prev: 'Anterior', next: 'Siguiente',
    paceTitle: 'Sin prisa y sin presión', paceText: 'Juega a tu ritmo. Siempre hay una cosecha esperándote al volver.', paceCta: 'Comienza tu historia.',
    studioTitle: 'Rigamura Studios',
    studioText: 'Somos un estudio independiente de videojuegos de Brasil. Slime Story: Farm & Craft es nuestro primer juego, y es solo el comienzo.',
    contact: 'Escríbenos',
    fHelp: 'Ayuda y preguntas frecuentes', fTerms: 'Términos de Uso', fPrivacy: 'Política de Privacidad', fDelete: 'Eliminar mis datos',
    rights: 'Todos los derechos reservados.', playMark: 'Google Play es una marca de Google LLC.',
  },
};



const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function page(code) {
  const L = LANGS[code], T = STR[code];
  const url = `${SITE}/${L.dir}`;
  const legal = f => `/slime-story/legal/${f}${L.legal}.html`;
  const faq = `/slime-story/faq/${L.faq}`;
  const alternates = Object.keys(LANGS).map(c => `<link rel="alternate" hreflang="${LANGS[c].html}" href="${SITE}/${LANGS[c].dir}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${SITE}/en/">`;
  const langLinks = Object.keys(LANGS).map(c =>
    `<a href="/${LANGS[c].dir}" data-lang="${c}" lang="${LANGS[c].html}"${c === code ? ' aria-current="true"' : ''} title="${LANGS[c].name}">${LANGS[c].short}</a>`).join('');
  const store = PLAY_URL
    ? `<a class="btn btn-store" href="${PLAY_URL}" rel="noopener">${esc(T.get)}</a>`
    : `<span class="pill">${esc(T.soon)}</span>`;
  const feats = T.feats.map(f => `      <li class="feat"><img class="feat-ico" src="/assets/img/feat/${f[0]}.webp" width="72" height="72" alt="" loading="lazy"><h3>${esc(f[1])}</h3><p>${esc(f[2])}</p></li>`).join('\n');
  const shots = T.shots.map((cap, i) => {
    const n = i + 1;
    return `      <li><button class="shot" type="button" data-full="/assets/shots/${code}/${n}.webp" data-cap="${esc(cap)}">` +
      `<img src="/assets/shots/${code}/${n}_s.webp" width="720" height="405" loading="lazy" alt="${esc(cap)}"><span>${esc(cap)}</span></button></li>`;
  }).join('\n');

  return `<!doctype html>
<html lang="${L.html}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${INDEXABLE ? '' : '<meta name="robots" content="noindex, nofollow">\n'}<title>${esc(T.title)}</title>
<meta name="description" content="${esc(T.desc)}">
<link rel="canonical" href="${url}">
${alternates}
<meta property="og:type" content="website">
<meta property="og:title" content="Slime Story: Farm &amp; Craft">
<meta property="og:description" content="${esc(T.desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/img/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3b2466">
<link rel="icon" href="/assets/img/studio-192.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/studio-192.png">
<link rel="preload" href="/assets/fonts/LilitaOne-Regular.ttf" as="font" type="font/ttf" crossorigin>
<link rel="preload" href="/assets/img/sky-poster.webp" as="image" type="image/webp">
<link rel="stylesheet" href="/assets/site.css">
${code === 'pt-BR' ? `<script>
// Primeira visita na raiz: manda para o idioma do navegador. Quem escolhe um idioma nos botoes fica nele.
(function(){try{var c=localStorage.getItem('lang');var n=(navigator.language||'').toLowerCase();
var w=c||(n.indexOf('pt')===0?'pt-BR':n.indexOf('es')===0?'es':'en');
if(w==='en')location.replace('/en/'+location.hash);else if(w==='es')location.replace('/es/'+location.hash);}catch(e){}})();
</script>
` : ''}</head>
<body>
<header class="top" id="top">
  <a class="brand" href="/${L.dir}"><img src="/assets/img/studio.webp" width="40" height="40" alt=""><span>Rigamura Studios</span></a>
  <nav class="nav" aria-label="${esc(T.navGame)}">
    <a href="#game">${esc(T.navGame)}</a>
    <a href="#gallery">${esc(T.navGallery)}</a>
    <a href="#studio">${esc(T.navStudio)}</a>
    <a href="${faq}">${esc(T.navHelp)}</a>
  </nav>
  <div class="langs" role="group" aria-label="Language">${langLinks}</div>
</header>

<main>
<section class="hero">
  <div class="hero-bg" aria-hidden="true"><video class="sky-video" autoplay muted loop playsinline preload="auto" poster="/assets/img/sky-poster.webp" tabindex="-1"><source src="/assets/video/sky.webm" type="video/webm"><source src="/assets/video/sky.mp4" type="video/mp4"></video></div>
  <div class="hero-in">
    <p class="kicker">${esc(T.kicker)}</p>
    <h1><img class="logo" src="/assets/img/logo.webp" width="900" height="365" alt="Slime Story: Farm &amp; Craft"></h1>
    <p class="tagline">${esc(T.tagline)}</p>
    <div class="cta">
      <a class="btn btn-main" href="#trailer"><span aria-hidden="true">▶</span> ${esc(T.watch)}</a>
      ${store}
    </div>
  </div>
</section>

<section class="band band-trailer" id="trailer">
  <div class="wrap">
    <h2>${esc(T.trailerTitle)}</h2>
    <div class="video">
      <button class="video-btn" type="button" data-video="${L.video}" aria-label="${esc(T.trailerPlay)}">
        <img src="/assets/img/poster.webp" width="1280" height="720" alt="">
        <span class="play" aria-hidden="true"></span>
      </button>
    </div>
  </div>
</section>

<section class="band" id="game">
  <div class="wrap">
    <h2>${esc(T.gameTitle)}</h2>
    <p class="lead">${esc(T.gameLead)}</p>
    <ul class="feats">
${feats}
    </ul>
  </div>
</section>

<section class="band band-alt" id="gallery">
  <div class="wrap">
    <h2>${esc(T.galleryTitle)}</h2>
    <ul class="shots">
${shots}
    </ul>
  </div>
</section>

<section class="band band-pace">
  <div class="wrap">
    <h2>${esc(T.paceTitle)}</h2>
    <p class="lead">${esc(T.paceText)}</p>
    <p class="pace-cta">${esc(T.paceCta)}</p>
    <div class="cta">${store}</div>
  </div>
</section>

<section class="band" id="studio">
  <div class="wrap studio">
    <img src="/assets/img/studio.webp" width="140" height="140" alt="" loading="lazy">
    <div>
      <h2>${esc(T.studioTitle)}</h2>
      <p>${esc(T.studioText)}</p>
      <p><a class="btn btn-ghost" href="mailto:${EMAIL}">${esc(T.contact)}: ${EMAIL}</a></p>
    </div>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap">
    <nav aria-label="Links">
      <a href="${faq}">${esc(T.fHelp)}</a>
      <a href="${legal('terms')}">${esc(T.fTerms)}</a>
      <a href="${legal('privacy')}">${esc(T.fPrivacy)}</a>
      <a href="${legal('delete-my-data')}">${esc(T.fDelete)}</a>
    </nav>
    <p>© 2026 Rigamura Studios. ${esc(T.rights)} ${esc(T.playMark)}</p>
  </div>
</footer>

<dialog class="lightbox" id="lightbox" aria-label="${esc(T.galleryTitle)}">
  <button class="lb-close" type="button" aria-label="${esc(T.close)}">×</button>
  <button class="lb-nav lb-prev" type="button" aria-label="${esc(T.prev)}">‹</button>
  <figure><img alt=""><figcaption></figcaption></figure>
  <button class="lb-nav lb-next" type="button" aria-label="${esc(T.next)}">›</button>
</dialog>
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

const root = path.join(__dirname, '..');
for (const code of Object.keys(LANGS)) {
  const out = path.join(root, LANGS[code].dir, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(code));
  console.log('ok', path.relative(root, out));
}
