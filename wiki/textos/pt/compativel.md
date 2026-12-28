# Plugins testados

O KOnnotation Suite funciona sozinho e convive com outros plugins. Aqui estão os que já foram testados com ele, com a versão de cada um.

> Seu plugin não está na lista? Isso só quer dizer que ele ainda não foi testado, não que dá problema.

## Os que trabalham junto

~ versão, compatível, funciona com, koreader, zen

O KOnnotation Suite se encaixa nestes. Toque em **Como funciona** para ver os detalhes.

| Com | Versão testada | O que acontece |
|---|---|---|
| **[KOReader](https://github.com/koreader/koreader)** | 2026.07 | Tudo o que está nesta wiki |
| **[ZenOS](https://github.com/xZenLabs/zen-os)** | 4.4.2 | Usa os ícones, a barra de seleção e a lista de anotações do Zen. [Como funciona](listas) |
| **[Annotations Viewer](https://github.com/xblain/annotationsviewer.koplugin)** | 0.6 | Mostra categoria, rótulo, disfarce e figurinha, e busca por rótulo. [Como funciona](listas) |
| **[FloatDict](https://github.com/imanubdesigner/FloatDict.koplugin)** | 6.4.1 | Os botões Highlight e Save combinam com o painel e com as palavras guardadas. [Como funciona](floatdict) |
| **[BookOrbit](https://github.com/bookorbit/bookorbit)** | dezembro de 2026 | As figurinhas voltam depois da sincronização. Testado com o código do plugin dele, ainda não com um servidor de verdade. [Como funciona](bookorbit) |
| **[Pencil](https://github.com/mysticknits/pencil.koplugin)** | 14 de dezembro de 2026 | O trecho destacado com a caneta ganha a categoria e o rótulo certos. A borracha apaga o destaque com a figurinha |
| **[Ink Away](https://github.com/EmirErtorer/ink-away.koplugin)** | 4.8.0 | O trecho destacado com a caneta ganha a categoria e o rótulo certos. A nota à mão fica na ficha, em **Mais › Handwritten note** |
| **[Tomedown](https://github.com/imanubdesigner/tomedown.koplugin)** | 3.5.0-beta.3 | O arquivo exportado leva categoria, rótulo, nota e figurinha. Para o nome sair, deixe ligada a opção de cor do Tomedown |
| **[Aleph](https://github.com/lara-2-ko/aleph.koplugin)** | 1.5.18 | O botão Highlight dele abre o painel, e as bolinhas de cor marcam direto |
| **[Appearance](https://github.com/Euphoriyy/appearance.koplugin)** | 1.10.0 | As cores ficam iguais nos dois, também quando você muda em um deles |
| **[Seekquel](https://github.com/sabristratos/seekquel-koreader-plugin)** | 25 de dezembro de 2026 | O nome do rótulo vai junto. A categoria ainda não vai, e a figurinha aparece como texto. Testado sem uma conta conectada |

## Os que convivem sem conflito

~ conflito, problema com plugin, lado a lado

Estes fazem outras coisas, e nenhum atrapalhou o outro:

| Plugin | Versão testada |
|---|---|
| [AirPlaneMode](https://github.com/kodermike/airplanemode.koplugin) | 2.0.1 |
| [Book Nook Charms](https://github.com/KitanaCode/booknookcharms.koplugin) | 1.1.0 |
| [Bookends](https://github.com/AndyHazz/bookends.koplugin) | 6.0.1 |
| [Bookshelf](https://github.com/AndyHazz/bookshelf.koplugin) | 7.0.2 |
| [Incognito](https://github.com/Craftwork2720/incognito.koplugin) | 1.3 |
| [KOPencil](https://github.com/yanllsama/kopencil.koplugin) | 1.03 |
| [Ligature](https://github.com/Pixxel123/ligature.koplugin) | 1.0.3 |
| [Meguru](https://github.com/Craftwork2720/meguru) | 1.10.1 |
| [Murdoku](https://github.com/ratherDashing/murdoku.koplugin) | 1.3.0 |
| [OrbitShelf](https://github.com/BrownTigerz/orbitshelf.koplugin) | 2.2.17 |
| [Reading Log](https://github.com/stevenzamora1/reading-log) | 1.5.3 |
| [Reading style](https://github.com/omer-faruq/readingstyle.koplugin) | 1.2.0 |
| [SimpleUI](https://github.com/doctorhetfield-cmd/simpleui.koplugin) | 3.2.1 |
| [Vocábulo](https://github.com/beater-studios/vocabulo_game.koplugin) | 1.3.0 |
| [ZenFM](https://github.com/xZenLabs/zen-fm) | 1.2.2 |
| [ZenPM](https://github.com/xZenLabs/zen-pm) | 1.8.0 |

## Como foi o teste

~ emulador, kindle, testado, data

Os testes são de dezembro de 2026, com a versão 0.11.0 do KOnnotation Suite, no emulador do KOReader. Pencil e Ink Away foram testados sem uma caneta de verdade.

O teste marca um trecho, escolhe categoria e rótulo, escreve uma nota, cola uma figurinha, muda o tamanho da letra, vai à biblioteca e abre o livro de novo. Ele cobre o que o KOnnotation Suite faz, não todos os recursos dos outros plugins.

Os plugins da segunda lista passaram por ele um de cada vez. Depois, foram ligados juntos, em grupos.

## Se a sua versão for outra

~ versão nova, atualizei, rótulos sumiram, versão diferente

@ Menu do plugin › Configuração e ajuda › Verificar Annotations Viewer e Zen

Quase sempre continua funcionando. Se um plugin mudar demais, só a parte que depende dele se desliga. Seus destaques e notas não são afetados.

- **ZenOS:** os rótulos saem da lista do Zen, e o resto continua.
- **Annotations Viewer:** um aviso conta que a versão é nova. Você pode esperar uma atualização ou tocar em **Ligar mesmo assim** e reiniciar o KOReader.
- **FloatDict:** a integração entra em pausa, com um aviso. Veja [FloatDict](floatdict).

Para ver o que está ligado, abra **Configuração e ajuda** e toque em **Verificar Annotations Viewer e Zen**.

## Algo não combinou?

~ desligar plugin, descobrir qual plugin, relatar, bug

Para descobrir de onde vem, um passo de cada vez:

1. Reinicie o KOReader.
2. No gerenciador de plugins do KOReader, desligue o outro plugin e reinicie. O problema sumiu? É a combinação dos dois.
3. Ligue de novo e [conte aqui](https://github.com/dd-bug/konnotation.koplugin/issues) os nomes e as versões dos dois plugins.

> Desligar um plugin não apaga seus destaques. Usou algum que não está na lista e deu certo? Conte também: ele pode entrar aqui.
