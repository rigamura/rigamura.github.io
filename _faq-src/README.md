# _faq-src/ — fonte do FAQ do Slime Story

**Fonte única** da página de Ajuda e perguntas frequentes (pt-BR, en, es). As páginas publicadas em `../slime-story/faq/` (`index.html`, `en.html`, `es.html`) são GERADAS daqui.

**Nunca editar os três HTML à mão.** Foi assim que a fonte ficou para trás em 2026-12-12 (13 perguntas só existiam no HTML) e quase foram apagadas do site na geração seguinte. Em 2026-12-17 a fonte foi reconstruída a partir do site e veio morar neste repositório, ao lado das páginas.

## Arquivos
- `faq-data.json`: o conteúdo, uma pergunta por linha. Campos: `s` (seção), `t` (`q` pergunta, `d` dica), `qp/ap` pt-BR, `qe/ae` en, `qs/as` es.
- `build.js`: gera as três páginas. `node build.js` (nesta pasta). Recusa gerar se faltar espanhol ou se a seção não estiver em `SECTIONS`/`ORDER`.
- `icons.json` + `make-icons.ps1`: ícones (só os que a HUD do jogo mostra; ícone novo precisa da aprovação do David). O script lê as artes do repositório do jogo e grava em `../slime-story/faq/img/`.

## Como atualizar
1. Editar `faq-data.json`. Pergunta nova precisa dos TRÊS idiomas (espanhol latino com "tú", termos do `es.json` do jogo, números 3,100 / 2.25x).
2. `node build.js` e conferir o `git diff` das páginas.
3. Commit e push com a conta do estúdio (`rigamura`; conferir com `gh auth status`). O Pages publica a `main` em ~1 minuto.
4. Atualizar a resposta no Notion, banco "Guia do Jogador / Player Guide (FAQ)" (só pt e en).

**Mudança que ainda não pode ir ao ar** (depende de um build que não saiu): fazer numa branch (JSON + páginas geradas juntos) e juntar na `main` na hora de publicar.

## Formato das respostas no JSON
- `\n` separa blocos. Texto corrido longo é dividido sozinho em parágrafos de ~2 frases.
- Linha que começa com `- ` vira item de lista; se o item tem um nome curto antes de `: `, o nome sai em negrito (e com ícone, se o nome estiver em `icons.json`).
- Seção nova: número novo em `SECTIONS` (nome nos 3 idiomas) e a posição em `ORDER` (Criaturas é a 13, mas aparece depois da Torre).

## Pendências
- Respostas com status "Rascunho" no Notion: o David revisa depois.
- Tirar o `noindex` das páginas no lançamento oficial.
- No ar desde 2026-12-17: viajante do Restaurante com 20% de chance de receita. O jogo só usa 20% no build seguinte ao 0.1.41.
