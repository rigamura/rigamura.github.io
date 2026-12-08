# rigamura.github.io

Site da Rigamura Studios, servido em https://rigamurastudios.com (dominio proprio; o endereco rigamura.github.io redireciona).

Cada jogo tem a sua pasta:

- `slime-story/legal/`: termos, privacidade e exclusao de dados do Slime Story: Farm & Craft (pt, en, es). Rascunhos: o texto ainda sera revisado.
- `slime-story/faq/`: ajuda do jogo (pt, en, es).
- `slime-story/friend/`: pagina do link de convite de amigo (o jogo abre direto por ele no Android).

`.well-known/assetlinks.json` fica na raiz e vale para o dominio inteiro: um jogo novo entra como mais um item na lista.

As pastas `legal/`, `faq/` e `friend/` da raiz so redirecionam para `slime-story/` (enderecos antigos, usados por builds ja instalados).

## Pagina inicial (site do estudio)

`index.html` (pt-BR), `en/index.html` e `es/index.html` sao GERADOS por `node tools/build.js` (textos, links dos trailers e opcoes no topo do arquivo). Nao editar os HTML a mao.
Estilo e script em `assets/site.css` e `assets/site.js`; imagens em `assets/img` e `assets/shots/<idioma>`. Sem cookies, sem rastreio e sem nada carregado de terceiros (o YouTube so carrega quando a pessoa toca no trailer).

- Liberar no Google: `INDEXABLE = true` em `tools/build.js` (hoje as paginas saem com `noindex`).
- Jogo publicado: preencher `PLAY_URL` (o selo "Em breve" vira o botao da Google Play).
