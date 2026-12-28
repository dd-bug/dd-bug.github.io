# Instalar

Leva uns minutos: baixar, copiar uma pasta e reiniciar o KOReader. Você precisa do KOReader já instalado no aparelho.

## 1. Baixe o plugin

~ download, zip, versão

Abra a [versão mais recente](https://github.com/dd-bug/konnotation.koplugin/releases/latest) e baixe o arquivo **konnotation.koplugin.zip**.

> Baixe por esse link, e não pelo botão verde **Code** do GitHub. O arquivo de lá tem outra pasta, e o KOReader não a encontra.

## 2. Copie a pasta

~ kindle, kobo, pocketbook, android, pasta escondida, oculta, cabo usb

Descompacte o arquivo no computador. Ligue o aparelho pelo cabo e copie a pasta **konnotation.koplugin** inteira para a pasta **plugins** do KOReader:

| Aparelho | Onde copiar |
|---|---|
| **Kindle** | koreader/plugins/ |
| **Kobo** | .adds/koreader/plugins/ |
| **PocketBook** | applications/koreader/plugins/ |
| **Android** | koreader/plugins/ |

> No Kobo, a pasta **.adds** fica escondida. No Windows, ligue **Exibir › Itens ocultos**. No Mac, aperte **Command + Shift + ponto**.

## 3. Confira antes de desligar o cabo

~ não aparece, pasta dentro da outra, duplicada

Abra a pasta que você copiou. Está certo se os arquivos **main.lua** e **_meta.lua** aparecem logo de cara:

- **Certo:** koreader/plugins/konnotation.koplugin/main.lua
- **Errado:** koreader/plugins/konnotation.koplugin/konnotation.koplugin/main.lua

Ficou uma pasta dentro da outra? Alguns programas fazem isso ao descompactar. Copie só a de dentro.

## 4. Reinicie o KOReader

Reinicie, e a [configuração rápida](primeira-vez) aparece em seguida, na lista de livros ou no livro aberto.

> Deu certo se, com um livro aberto, a aba do marca-texto aparece no menu do KOReader. Não apareceu? Volte ao passo 3.

## Atualizar

~ versão nova, update

@ Menu do plugin › Configuração e ajuda › Procurar atualização

Ligue o Wi-Fi, abra **Configuração e ajuda** e toque em **Procurar atualização**. Se houver versão nova, você vê o que mudou e escolhe se quer instalar. Depois, reinicie o KOReader.

Seus presets, destaques e ajustes ficam como estão. Se a atualização falhar no meio, você continua com a versão que tinha.

> Não precisa apagar nada antes de atualizar.

![O menu Configuração e ajuda](menu-ajuda)

## Remover

~ desinstalar, excluir, tirar o plugin

! Apague só a pasta do **plugin**. A pasta **koreader/konnotation/** tem o nome parecido, mas guarda os seus presets, os seus pacotes e o lugar das figurinhas.

Apague a pasta **konnotation.koplugin**, que fica em **koreader/plugins/**, e reinicie o KOReader.

- **Continuam no livro:** os destaques e as notas, que são do próprio KOReader.
- **Deixam de aparecer:** os disfarces, os rótulos e as imagens das figurinhas.
- **Se você voltar um dia:** com a pasta **koreader/konnotation/** no lugar, tudo reaparece.

Quer só começar de novo, sem remover? Veja [Mexa à vontade](seguranca).
