// O que mudou em cada versão do plugin, nos cinco idiomas. A mais nova vem primeiro: é ela que aparece na página inicial.
// Versão nova: copiar o primeiro bloco, trocar `versao` e escrever nos cinco. Nada mais precisa mudar.
//   titulo: a manchete · resumo: três novidades curtas, para a página inicial · grupos: a página "O que mudou"
// **assim** fica em negrito; [assim](margem) leva à página da wiki com esse nome.
export const VERSOES = [
  {
    versao: '0.11.0',
    pt: {
      titulo: 'A margem só muda se você quiser',
      resumo: [['Texto no lugar', 'Nada de a página mudar no meio da leitura.'], ['Figurinhas que viram', 'De lado ou de cabeça para baixo, do jeito que couber.'], ['Notas que se salvam', 'Tocou fora da janela? Já está guardado.']],
      grupos: [
        ['Margem do livro', ['A margem só muda quando você escolhe. Antes, ela podia mudar no meio da leitura, e o texto saía do lugar.', 'Ela anda junto com a do KOReader: se você mudar por lá, o plugin acompanha, em vez de pôr a dele por cima.', 'Tudo fica num lugar só: **Margem do livro**, no menu do plugin. [Ver como funciona](margem)']],
        ['Figurinhas e emojis', ['Deslize o dedo para passar a página da janela.', 'A figurinha vira de lado e de cabeça para baixo. [Ver figurinhas](figurinhas)']],
        ['Notas', ['Tocar fora da nota salva sozinho. Antes, o que você escreveu podia se perder. [Ver notas](notas)']],
        ['Consertos', ['A pontuação colada na palavra não se perde mais quando você encurta o trecho com as setas.', 'O risquinho perto da barra de progresso sumiu.']],
      ],
      nota: 'Precisa fazer alguma coisa? Não. Seus destaques, notas e presets continuam como estavam.',
    },
    en: {
      titulo: 'The margin only changes if you want it to',
      resumo: [['Text stays put', 'The page no longer shifts while you read.'], ['Stickers that flip', 'Sideways or upside down, whichever way they fit.'], ['Notes that save themselves', 'Tapped outside the window? It’s already saved.']],
      grupos: [
        ['Book margin', ['The margin only changes when you choose. Before, it could change while you were reading, and the text moved.', 'It stays in sync with KOReader: if you change it there, the plugin follows, instead of putting its own on top.', 'Everything is in one place: **Book margin**, in the plugin’s menu. [See how it works](margem)']],
        ['Stickers and emojis', ['Swipe to turn the page of the window.', 'Stickers flip sideways and upside down. [See stickers](figurinhas)']],
        ['Notes', ['Tapping outside the note saves it. Before, what you wrote could be lost. [See notes](notas)']],
        ['Fixes', ['Punctuation attached to a word is no longer lost when you shorten a passage with the arrows.', 'The small line near the progress bar is gone.']],
      ],
      nota: 'Do you need to do anything? No. Your highlights, notes and presets stay as they were.',
    },
    es: {
      titulo: 'El margen solo cambia si tú quieres',
      resumo: [['El texto en su sitio', 'La página ya no cambia en plena lectura.'], ['Stickers que se voltean', 'De lado o cabeza abajo, como mejor quepan.'], ['Notas que se guardan solas', '¿Tocaste fuera de la ventana? Ya está guardado.']],
      grupos: [
        ['Margen del libro', ['El margen solo cambia cuando tú lo eliges. Antes podía cambiar en plena lectura, y el texto se movía.', 'Va a la par con el de KOReader: si lo cambias allí, el plugin lo sigue, en vez de poner el suyo encima.', 'Todo está en un solo lugar: **Margen del libro**, en el menú del plugin. [Ver cómo funciona](margem)']],
        ['Stickers y emojis', ['Desliza el dedo para pasar la página de la ventana.', 'El sticker se voltea de lado y cabeza abajo. [Ver stickers](figurinhas)']],
        ['Notas', ['Tocar fuera de la nota la guarda sola. Antes, lo que habías escrito podía perderse. [Ver notas](notas)']],
        ['Arreglos', ['La puntuación pegada a la palabra ya no se pierde al acortar el pasaje con las flechas.', 'Desapareció la rayita junto a la barra de progreso.']],
      ],
      nota: '¿Tienes que hacer algo? No. Tus destacados, notas y presets siguen como estaban.',
    },
    fr: {
      titulo: 'La marge ne change que si vous le voulez',
      resumo: [['Le texte reste en place', 'La page ne change plus en pleine lecture.'], ['Stickers qui se retournent', 'Sur le côté ou tête en bas, selon la place.'], ['Notes qui s’enregistrent', 'Vous avez touché à côté ? C’est déjà enregistré.']],
      grupos: [
        ['Marge du livre', ['La marge ne change que lorsque vous le choisissez. Avant, elle pouvait changer en pleine lecture, et le texte se déplaçait.', 'Elle reste accordée à celle de KOReader : si vous la changez là-bas, le plugin suit, au lieu d’imposer la sienne.', 'Tout est au même endroit : **Marge du livre**, dans le menu du plugin. [Voir comment ça marche](margem)']],
        ['Stickers et émojis', ['Faites glisser le doigt pour changer de page dans la fenêtre.', 'Le sticker se retourne sur le côté et tête en bas. [Voir les stickers](figurinhas)']],
        ['Notes', ['Toucher à côté de la note l’enregistre. Avant, ce que vous aviez écrit pouvait se perdre. [Voir les notes](notas)']],
        ['Corrections', ['La ponctuation collée au mot ne se perd plus quand vous raccourcissez le passage avec les flèches.', 'Le petit trait près de la barre de progression a disparu.']],
      ],
      nota: 'Avez-vous quelque chose à faire ? Non. Vos surlignages, notes et presets restent comme ils étaient.',
    },
    it: {
      titulo: 'Il margine cambia solo se lo vuoi tu',
      resumo: [['Il testo resta al suo posto', 'La pagina non cambia più mentre leggi.'], ['Sticker che si girano', 'Di lato o a testa in giù, come ci stanno meglio.'], ['Note che si salvano da sole', 'Hai toccato fuori dalla finestra? È già salvato.']],
      grupos: [
        ['Margine del libro', ['Il margine cambia solo quando lo scegli tu. Prima poteva cambiare durante la lettura, e il testo si spostava.', 'Resta allineato a quello di KOReader: se lo cambi lì, il plugin lo segue, invece di sovrapporre il suo.', 'Tutto è in un posto solo: **Margine del libro**, nel menu del plugin. [Vedi come funziona](margem)']],
        ['Sticker ed emoji', ['Scorri con il dito per cambiare pagina nella finestra.', 'Lo sticker si gira di lato e a testa in giù. [Vedi gli sticker](figurinhas)']],
        ['Note', ['Toccare fuori dalla nota la salva da sola. Prima, quello che avevi scritto poteva andare perso. [Vedi le note](notas)']],
        ['Correzioni', ['La punteggiatura attaccata alla parola non si perde più quando accorci il passaggio con le frecce.', 'La lineetta vicino alla barra di avanzamento è sparita.']],
      ],
      nota: 'Devi fare qualcosa? No. Le tue evidenziazioni, note e preset restano come prima.',
    },
  },
  {
    versao: '0.10.0',
    pt: { titulo: 'Temas, palavras e mais idiomas', grupos: [['', ['**Temas de cores:** nove combinações prontas, sem mudar categorias nem rótulos. [Ver cores](cores)', '**Palavras com significado:** a palavra fica marcada, e o significado abre com um toque. [Ver palavras](palavras)', '**Cinco idiomas:** chegaram espanhol, francês e italiano.']]] },
    en: { titulo: 'Themes, words and more languages', grupos: [['', ['**Color themes:** nine ready-made combinations, without changing categories or labels. [See colors](cores)', '**Words with their meaning:** the word stays marked, and the meaning opens with a tap. [See words](palavras)', '**Five languages:** Spanish, French and Italian arrived.']]] },
    es: { titulo: 'Temas, palabras y más idiomas', grupos: [['', ['**Temas de colores:** nueve combinaciones listas, sin cambiar categorías ni etiquetas. [Ver colores](cores)', '**Palabras con significado:** la palabra queda marcada, y el significado se abre con un toque. [Ver palabras](palavras)', '**Cinco idiomas:** llegaron el español, el francés y el italiano.']]] },
    fr: { titulo: 'Des thèmes, des mots et plus de langues', grupos: [['', ['**Thèmes de couleurs :** neuf combinaisons toutes prêtes, sans changer les catégories ni les étiquettes. [Voir les couleurs](cores)', '**Mots et définitions :** le mot reste marqué, et la définition s’ouvre d’un toucher. [Voir les mots](palavras)', '**Cinq langues :** l’espagnol, le français et l’italien sont arrivés.']]] },
    it: { titulo: 'Temi, parole e più lingue', grupos: [['', ['**Temi di colori:** nove combinazioni pronte, senza cambiare categorie né etichette. [Vedi i colori](cores)', '**Parole con significato:** la parola resta segnata, e il significato si apre con un tocco. [Vedi le parole](palavras)', '**Cinque lingue:** sono arrivati spagnolo, francese e italiano.']]] },
  },
];
