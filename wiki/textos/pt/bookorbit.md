# BookOrbit

O [BookOrbit](https://github.com/bookorbit/bookorbit) é uma biblioteca que você mesmo hospeda. O plugin dele leva seus destaques e notas de um aparelho para outro.

## O que sincroniza

Os destaques do KOnnotation Suite são os do próprio KOReader, então vão como qualquer outro. Os emojis fazem parte da nota e vão junto.

As imagens das figurinhas não vão. No lugar, a nota leva uma linha curta com o nome dela, e o plugin transforma essa linha em figurinha de novo.

## O que você encontra ao voltar

| O que aconteceu | O que você vê |
|---|---|
| Você tirou o plugin, continuou lendo e instalou de novo | Cada figurinha no lugar exato. Os destaques novos ganham categoria e rótulo |
| Você apagou o livro e o BookOrbit trouxe de volta | Figurinhas no lugar, cada destaque na sua cor e o preset daquele livro |
| Você abriu o livro em outro aparelho | As figurinhas aparecem na margem, ao lado do trecho. Leve para onde quiser |

## Antes de remover o plugin

~ desinstalar, trocar de aparelho, sincronizar

! Mantenha a pasta **koreader/konnotation/**. É nela que fica o lugar exato das figurinhas, que o BookOrbit não leva.

Sem o plugin, a linha da figurinha aparece como texto na nota. Deixe ali: se você apagar, a figurinha vai junto.

## Bom saber

- As figurinhas dos seus pacotes precisam do pacote no outro aparelho, com o mesmo nome. Copie a pasta dele também.
- O BookOrbit não conhece o marrom e devolve amarelo. O plugin faz voltar a ser marrom. Para trocar um marrom por amarelo de verdade, faça no aparelho, e não no site.

> Testado com o código do plugin do BookOrbit, ainda não com um servidor de verdade. Encontrou algo diferente? [Conte aqui](https://github.com/dd-bug/konnotation.koplugin/issues).
