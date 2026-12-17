// Gera as páginas do FAQ (pt-BR, en e es) a partir de faq-data.json. Uso (nesta pasta): node build.js
// Saída: ../slime-story/faq/index.html (pt-BR), en.html e es.html, que é o que o GitHub Pages publica.
// NUNCA editar esses três HTML à mão: a mudança se perde na próxima geração. Ver README.md desta pasta.
const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'faq-data.json'), 'utf8'));

const SECTIONS = {
  1: ['Começando', 'Getting started', 'Primeros pasos'],
  2: ['Fazenda e moedas', 'Farm and currencies', 'Granja y monedas'],
  3: ['Caldeirão', 'Cauldron', 'Caldero'],
  4: ['Universidade', 'University', 'Universidad'],
  5: ['Itens e Guarda-roupa', 'Items and Wardrobe', 'Objetos y Armario'],
  6: ['Loja e anúncios', 'Store and ads', 'Tienda y anuncios'],
  7: ['Amigos e Placar', 'Friends and Ranking', 'Amigos y Clasificación'],
  8: ['Minijogos', 'Mini games', 'Minijuegos'],
  9: ['Torre Infinita', 'Infinite Tower', 'Torre Infinita'],
  10: ['Temporadas e Álbum', 'Seasons and Album', 'Temporadas y Álbum'],
  11: ['Conta e ajuda', 'Account and help', 'Cuenta y ayuda'],
  12: ['Suporte e problemas', 'Support and problems', 'Soporte y problemas'],
  13: ['Criaturas', 'Creatures', 'Criaturas'],
};

// Ordem das seções na página (o número é só o id da âncora #sN; seção nova entra aqui e em SECTIONS).
const ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 10, 11, 12];
for (const e of data) if (!ORDER.includes(e.s) || !SECTIONS[e.s]) throw new Error('seção ' + e.s + ' fora de ORDER/SECTIONS: ' + e.qp);

const T = {
  pt: {
    lang: 'pt-BR', file: 'index.html', idx: 0,
    title: 'Ajuda e perguntas frequentes — Slime Story: Farm & Craft',
    h1: 'Ajuda e perguntas frequentes',
    intro: 'Respostas rápidas sobre o jogo. Não achou o que procura? No jogo, abra Configurações > Suporte.',
    search: 'Buscar pergunta...', empty: 'Nenhuma pergunta encontrada.', tip: 'Dica', foot: 'Slime Story: Farm & Craft — Rigamura Studios',
  },
  en: {
    lang: 'en', file: 'en.html', idx: 1,
    title: 'Help and FAQ — Slime Story: Farm & Craft',
    h1: 'Help and FAQ',
    intro: 'Quick answers about the game. Can\'t find what you need? In the game, open Settings > Support.',
    search: 'Search questions...', empty: 'No questions found.', tip: 'Tip', foot: 'Slime Story: Farm & Craft — Rigamura Studios',
  },
  es: {
    lang: 'es', file: 'es.html', idx: 2,
    title: 'Ayuda y preguntas frecuentes — Slime Story: Farm & Craft',
    h1: 'Ayuda y preguntas frecuentes',
    intro: 'Respuestas rápidas sobre el juego. ¿No encuentras lo que buscas? En el juego, abre Ajustes > Soporte.',
    search: 'Buscar pregunta...', empty: 'No se encontró ninguna pregunta.', tip: 'Consejo', foot: 'Slime Story: Farm & Craft — Rigamura Studios',
  },
};

// Linha de idiomas no topo: o atual sem link, os outros com link.
const LANGS = [['pt', 'Português'], ['en', 'English'], ['es', 'Español']];
const langLine = (code) => LANGS.map(([c, name]) => (c === code ? name : `<a href="${T[c].file}">${name}</a>`)).join(' · ');
const FIELDS = { pt: ['qp', 'ap'], en: ['qe', 'ae'], es: ['qs', 'as'] };
const missing = data.filter((e) => !e.qs || !e.as).length;
if (missing) throw new Error(missing + ' perguntas sem tradução para espanhol (qs/as) em faq-data.json');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Texto corrido longo vira parágrafos de ~2 frases (antes era um bloco só, difícil de ler).
// Só quebra antes de frase que começa com maiúscula ou aspas: "Nv. 12", "ex. o" e "3.100" não quebram.
const SENTENCE = /(?<=[.!?])\s+(?=["(]?[A-ZÁÀÂÃÉÊÍÓÔÕÚÇ])/;
function paragraphs(text) {
  const out = [];
  let cur = '';
  for (const s of text.split(SENTENCE)) {
    if (cur && cur.length >= 140) { out.push(cur); cur = s; }
    else cur = cur ? cur + ' ' + s : s;
  }
  if (cur) out.push(cur);
  if (out.length > 1 && out[out.length - 1].length < 40) { const last = out.pop(); out[out.length - 1] += ' ' + last; }   // não deixa uma frase solta no fim
  return out;
}

// Ícones do jogo (icons.json; as cópias pequenas ficam em img/, geradas por make-icons.ps1).
// Só ícones da HUD do jogo (icons.json). A 1ª versão (2026-11-29) usou artes sem uso e foi reprovada pelo David.
const ICONS_ENABLED = true;
const ICONS = ICONS_ENABLED ? JSON.parse(fs.readFileSync(path.join(__dirname, 'icons.json'), 'utf8')) : { icons: {}, sections: {} };
const ICON_OF_TERM = {};
for (const [name, def] of Object.entries(ICONS.icons)) for (const term of def.terms) ICON_OF_TERM[term] = name;
const sectionIcon = (n) => { const name = ICONS.sections[String(n)]; return name ? `<img class="sico" src="img/${name}.png" alt="">` : ''; };

// Resposta -> HTML. No JSON: "\n" separa blocos; linha que começa com "- " vira item de lista (o nome antes de ":" sai em negrito).
function formatAnswer(a) {
  let html = '';
  let list = [];
  const flush = () => { if (list.length) { html += '<ul>' + list.join('') + '</ul>'; list = []; } };
  for (const raw of String(a).split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('- ')) {
      const item = line.slice(2);
      const m = item.match(/^([^:]{1,32}):\s(.+)$/);
      const icon = m ? ICON_OF_TERM[m[1]] : null;   // tópico cujo nome tem ícone no jogo (icons.json): o ícone vem na frente
      const text = m ? `<strong>${esc(m[1])}:</strong> ${esc(m[2])}` : esc(item);
      list.push(icon ? `<li class="ico"><img src="img/${icon}.png" alt="" loading="lazy"><span>${text}</span></li>` : `<li>${text}</li>`);
    } else {
      flush();
      for (const p of paragraphs(line)) html += `<p>${esc(p)}</p>`;
    }
  }
  flush();
  return html;
}

function build(code) {
  const t = T[code];
  const idx = t.idx;
  const nums = [...new Set(data.map((e) => e.s))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  let nav = '', body = '';
  for (const n of nums) {
    const name = SECTIONS[n][idx];
    nav += `<a href="#s${n}">${esc(name)}</a>`;
    body += `<section id="s${n}"><h2>${sectionIcon(n)}${esc(name)}</h2>\n`;
    for (const e of data.filter((x) => x.s === n)) {
      const q = e[FIELDS[code][0]];
      const a = e[FIELDS[code][1]];
      const badge = e.t === 'd' ? ` <span class="tip">${t.tip}</span>` : '';
      body += `<details><summary>${esc(q)}${badge}</summary><div class="a">${formatAnswer(a)}</div></details>\n`;
    }
    body += '</section>\n';
  }

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(t.title)}</title>
<style>
  :root { color-scheme: light dark; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; max-width: 760px; margin: 0 auto; padding: 24px 20px 80px; line-height: 1.6; color: #222; background: #fdfaf3; }
  @media (prefers-color-scheme: dark) { body { background: #1b1812; color: #ece6d8; } a { color: #7fc8e8; } details { border-color: #444 !important; background: #241f16 !important; } input { background: #241f16 !important; color: #ece6d8 !important; border-color: #555 !important; } .nav a { background: #2a2418 !important; } }
  h1 { font-size: 1.7rem; margin: 0 0 4px; }
  h2 { font-size: 1.2rem; margin-top: 2em; border-bottom: 1px solid rgba(128,128,128,0.3); padding-bottom: 0.3em; }
  .lead { color: #777; margin: 0 0 16px; }
  .lang { text-align: right; font-size: 0.9rem; margin: 0 0 8px; }
  input { width: 100%; box-sizing: border-box; padding: 10px 12px; font-size: 1rem; border: 1px solid #ccc; border-radius: 8px; background: #fff; }
  .nav { display: flex; flex-wrap: wrap; gap: 8px; margin: 16px 0 0; }
  .nav a { text-decoration: none; background: #f3ead9; padding: 4px 10px; border-radius: 999px; font-size: 0.85rem; }
  details { border: 1px solid #e3d9c4; border-radius: 10px; padding: 0 14px; margin: 10px 0; background: #fff; }
  summary { cursor: pointer; padding: 12px 0; font-weight: 600; }
  .a { padding-bottom: 4px; }
  .a p { margin: 0 0 10px; }
  .a ul { margin: 0 0 10px; padding-left: 1.3em; }
  .a li { margin: 3px 0; }
  .a ul:has(li.ico) { list-style: none; padding-left: 0; }
  .a li.ico { display: flex; align-items: center; gap: 10px; margin: 6px 0; }
  .a li.ico img { width: 36px; height: 36px; flex: none; object-fit: contain; }
  .a ul:has(li.ico) li:not(.ico) { padding-left: 46px; margin: 6px 0; }
  h2 { display: flex; align-items: center; gap: 10px; }
  h2 .sico { width: 34px; height: 34px; object-fit: contain; }
  .tip { font-size: 0.7rem; font-weight: 600; background: #f0c24b; color: #4a3200; padding: 1px 7px; border-radius: 999px; margin-left: 6px; vertical-align: middle; }
  #empty { display: none; color: #777; margin-top: 24px; }
  footer { margin-top: 48px; font-size: 0.85rem; color: #888; }
</style>
</head>
<body>
<p class="lang">${langLine(code)}</p>
<h1>${esc(t.h1)}</h1>
<p class="lead">${esc(t.intro)}</p>
<input id="q" type="search" placeholder="${esc(t.search)}" autocomplete="off">
<div class="nav">${nav}</div>
${body}<p id="empty">${esc(t.empty)}</p>
<footer>${esc(t.foot)}</footer>
<script>
  var box = document.getElementById('q'), empty = document.getElementById('empty');
  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, ''); }
  box.addEventListener('input', function () {
    var term = norm(box.value.trim()), shown = 0;
    document.querySelectorAll('details').forEach(function (d) {
      var hit = term === '' || norm(d.textContent).indexOf(term) !== -1;
      d.style.display = hit ? '' : 'none';
      if (hit) shown++;
      if (term !== '') d.open = hit;
    });
    document.querySelectorAll('section').forEach(function (s) {
      var any = Array.prototype.some.call(s.querySelectorAll('details'), function (d) { return d.style.display !== 'none'; });
      s.style.display = any ? '' : 'none';
    });
    empty.style.display = shown === 0 ? 'block' : 'none';
  });
</script>
</body>
</html>
`;
}

module.exports = { formatAnswer };
if (require.main !== module) return;
const OUT = path.join(__dirname, '..', 'slime-story', 'faq');
fs.writeFileSync(path.join(OUT, 'index.html'), build('pt'));
fs.writeFileSync(path.join(OUT, 'en.html'), build('en'));
fs.writeFileSync(path.join(OUT, 'es.html'), build('es'));
console.log('ok: index.html (pt-BR), en.html (en) e es.html (es), ' + data.length + ' perguntas');
