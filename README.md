# Criador de presets e de figurinhas do KOnnotation Suite

Página para criar e editar presets e pacotes de figurinhas do **KOnnotation Suite**, um plugin para o
leitor de e-books KOReader. As duas partes ficam no menu do topo: **Criar um preset** e **Criar figurinhas**.
Funciona só no navegador: não tem servidor e não envia nada para a internet.

Endereço: **https://dd-bug.github.io/#/presets** e **https://dd-bug.github.io/#/figurinhas**. A página inicial do site é `https://dd-bug.github.io/`.

## O que a página faz

- Começa de um preset em branco (as 4 categorias do KOReader, com as 10 cores), de um dos quatro que vêm
  com o plugin, ou de um arquivo `.json`. Na tela, o preset em branco e o Vanilla+ são uma opção só
  ("Começar em branco · Vanilla+"), porque têm o mesmo conteúdo.
- Pergunta em que idioma a pessoa escreve (a lista de idiomas do KOReader) e grava o código de 2 letras.
- Edita o preset, as categorias (até 4) e os rótulos (até 10 por categoria, um por cor).
- O preset tem um nome só, igual em todos os idiomas (plugin 0.9.53). Ao salvar, o mesmo nome vai
  para todos os idiomas do preset. Um preset antigo com nomes diferentes fica como veio até a pessoa mudar o nome.
- Nome em branco (de preset, categoria ou rótulo) vai com o nome de exemplo: o nome curto do disfarce (categoria),
  a cor (rótulo) ou "Meu preset". O da categoria muda junto quando o disfarce muda. Categoria e rótulo vão com o par
  da lista nos dois idiomas, por exemplo `{ "en": "Wavy", "pt": "Ondulado" }` e `{ "en": "red", "pt": "vermelho" }`:
  assim o plugin sabe que pode acompanhar o disfarce e o tema de cores. Só conta o par exato: se faltar um idioma,
  entrar um terceiro ou mudar uma letra, é nome escolhido pela pessoa, que fica como ela escreveu. Por isso a página não
  oferece tradução para esses nomes. O par antigo `{ "en": "Highlight", "pt": "Marca-texto" }` também conta como de fábrica.
- Rótulo desativado (`"enabled": false`): fica fora do painel e da prévia, mas o arquivo guarda o nome e o texto, e a
  página mantém o campo ao abrir e salvar. Ele conta no limite de 10 rótulos por categoria (um por cor), e o nome continua
  obrigatório. A página ainda não tem botão para desativar; no plugin, é segurar a cor em *Categorias e rótulos*.
- Traduções para outros idiomas são uma etapa extra, opcional.
- Autoria (plugin 0.9.33): `author` é o apelido de quem criou, `feat` a lista de quem adaptou
  ("por dd-bug feat. fulana"). Ao abrir um preset que já tem `author`, ele fica travado e a pessoa
  só acrescenta o próprio apelido no fim de `feat`.
- Mostra a prévia do painel como no KOReader, colorida ou em cinza (e-ink).
- Confere as mesmas regras do plugin e diz o que arrumar.
- Salva o arquivo `.json` com o nome igual ao `id`.
- Guarda o rascunho no navegador, para não perder o trabalho.

Formato do plugin 0.9.30 em diante: ao abrir um preset, saem os campos que o plugin não usa mais
(`intro`, `hidden`, `intention`, `example`, `source`). A antiga frase-guia (`intention`) vira o texto
"Sobre a categoria" (`explanation`).
Desde o 0.9.56, cada rótulo tem um texto só (`support`): o lembrete (`hint`) sai ao abrir e, se o rótulo
não tinha texto, vira o texto dele. O ícone `bookmark` também saiu: na margem fica "nenhum" e, como
ícone do preset, sai. A página avisa nos dois casos.
Desde o 0.9.32, o disfarce de cada categoria fica em `mask`; um `drawing` antigo vira `mask` ao abrir.
Desde o 0.9.45 há 10 disfarces novos (`thin`, `thick`, `frame`, `stripes`, `stripes2`, `dots`, `waves`,
`diagonal`, `grid`, `crosshatch`); a página lembra, embaixo do disfarce, que o preset pede esse plugin.
As decisões estão também no repositório do plugin, em `docs/criador-de-presets.md`.

## Figurinhas (plugin 0.9.48)

A aba **Figurinhas** (`#/figurinhas`) monta um pacote de figurinhas, ou edita um `.zip` que já existe.

1. Recebe imagens (PNG, WebP, SVG ou JPG) ou um `.zip` de figurinhas.
2. Prepara cada imagem: recorta a sobra, deixa 480 px no lado maior e grava em PNG de até 150 KB.
   Pode tirar o fundo branco (só o de fora da figura) e pôr uma borda branca. Cada imagem pode ser
   diferente do resto, com antes e depois. Um PNG que já está bom fica com os mesmos bytes.
3. Sugere o nome de cada figurinha a partir do arquivo (minúsculas, sem acento, hífen, até 40) e avisa
   nome repetido, comparando como o plugin. Há também um "nome na tela" opcional (`labels`).
4. Mostra como fica no livro: na margem, nos tamanhos P, M e G (1, 2 e 3 linhas), em cinza ou colorida.
5. Pede o nome do pacote, o nome da pasta, a capa e a ordem. Não tem tradução: cada nome é um texto
   só, que vale para todos os idiomas. Um pacote aberto que já tem vários idiomas fica com eles.
6. Autoria: apelido de quem fez (vazio vira `"author": "unknown"`) e link, em opções avançadas.
   A licença é sempre **CC BY 4.0**. Num pacote que já tem autoria, ela fica travada (com a licença e
   o link que vieram) e a pessoa só acrescenta o próprio apelido em `feat`.
7. Entrega o `.zip`: uma pasta com o nome do pacote, as imagens e o `pack.json`, sem subpastas. Para
   instalar, basta copiar o `.zip` para `koreader/konnotation/figurinhas/` e abrir a janela de
   figurinhas: o KOReader descompacta e apaga o `.zip`, sem reiniciar.

## Biblioteca de figurinhas

A aba **Biblioteca** (`#/biblioteca`) tem os pacotes prontos para baixar: capa, nome, descrição, tags (que filtram a lista),
autoria, licença e o `.zip`. Na entrada das **Figurinhas**, um convite leva até ela. A descrição e as tags ficam só no site.
Os arquivos ficam em `figurinhas/` (veja o `README.md` de lá). Sem pacotes, a aba e o convite não aparecem.

### Ao editar um pacote

Ao editar um pacote, a página avisa antes de mudar o nome da pasta ou de uma figurinha, e antes de
baixar um pacote em que falta alguma figurinha que estava nele: as notas procuram por esses nomes.

## Como publicar no GitHub Pages

1. No GitHub, abra o repositório **dd-bug.github.io**.
2. Clique em **Settings** (Configurações). Em **General**, lá embaixo, na parte **Danger Zone**,
   clique em **Change visibility** e escolha **Public**. (O GitHub Pages gratuito só publica
   repositórios públicos.)
3. Junte as mudanças no branch `main` (aceitando o pull request, por exemplo).
4. Ainda em **Settings**, clique em **Pages**, no menu da esquerda.
5. Em **Build and deployment**, na opção **Source**, escolha **Deploy from a branch**.
6. Em **Branch**, escolha **main** e a pasta **/ (root)**. Clique em **Save**.
7. Espere um ou dois minutos e abra **https://dd-bug.github.io/**.

Toda vez que algo novo entrar no `main`, a página se atualiza sozinha em poucos minutos.

## Organização do código

| Arquivo | Para que serve |
|---|---|
| `index.html` | A página |
| `css/app.css` | O visual |
| `js/schema.js` | As regras fixas do formato (cores, disfarces, ícones, idiomas, limites) |
| `js/validate.js` | A conferência, com as mesmas regras do plugin |
| `js/model.js` | Ler e mudar o preset sem perder nada do arquivo |
| `js/storage.js` | Rascunhos no navegador (já guarda vários: base da futura biblioteca) |
| `js/i18n.js` | Textos da página em português e inglês |
| `js/views/` | As telas: início, editor e prévia; `stickers.js` e os `sticker*.js` são as figurinhas |
| `js/stickers/` | Figurinhas: regras do plugin (`pack.js`), imagens (`image.js`), `.zip` (`zip.js`), estado e textos |
| `presets/` | Os quatro presets que vêm com o plugin |
| `figurinhas/` | A biblioteca: os pacotes prontos, a descrição de cada um, a lista e as miniaturas |
| `tests/` | Testes: `node tests/presets.test.mjs`, `node tests/stickers.test.mjs` e `node tests/packs.test.mjs` |

Para testar no computador, rode `python3 -m http.server` nesta pasta e abra `http://localhost:8000`.

## Para depois

A estrutura já deixa espaço para: biblioteca de presets (lista, duplicar, apagar, comparar),
compartilhar por link, galeria da comunidade e importar e exportar vários de uma vez.

## Créditos

A ideia de associar um significado a cada cor, e os tons suaves, vieram do patch "customize highlight colors", de ImSoRight ([KOReader.patches](https://github.com/ImSoRight/KOReader.patches), licença AGPL-3.0). Os nomes que o patch dá às cores também inspiraram os rótulos do KS special.

Ícones da margem e símbolo do KOnnotation Suite (topo e aba): [Phosphor Icons](https://phosphoricons.com) (licença MIT, veja `icons/LICENSE-phosphor.txt`). Os da margem são da versão de traço grosso; a bandeira e o símbolo são da versão cheia. Os outros ícones da página e os da margem Laugh e Swords: [Lucide](https://lucide.dev) (licença ISC, veja `icons/LICENSE-lucide.txt`). O ícone do KS special, o brilho, é o Sparkles do [Noto Emoji](https://github.com/google/fonts/tree/main/ofl/notoemoji), do Google, em negrito (licença OFL 1.1, veja `icons/LICENSE-noto-emoji.txt`). Ele vale só como ícone de preset: não aparece para escolher nem nos símbolos da margem. A letra da prévia do painel e das etiquetas da margem é a [Noto Sans](https://github.com/notofonts/latin-greek-cyrillic), a mesma do plugin (licença OFL 1.1, veja `fonts/LICENSE-noto-sans.txt`). Dez disfarces são adaptados dos estilos do [FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin) (licença MIT). Para gerar os ícones de novo: `node tools/build-icons.cjs` (veja o começo do arquivo).
