// As páginas da wiki, na ordem do menu, com o nome em cada idioma.
// Uma página existe quando há textos/<idioma>/<id>.md. As marcadas com `soon: true` aparecem apagadas, sem link.

export const LANGS = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français', it: 'Italiano' };

export const GROUPS = [
  { name: { pt: 'Comece aqui', en: 'Start here', es: 'Empieza aquí', fr: 'Pour commencer', it: 'Inizia da qui' }, pages: [
    { id: 'inicio', name: { pt: 'Início', en: 'Home', es: 'Inicio', fr: 'Accueil', it: 'Home' } },
    { id: 'instalar', name: { pt: 'Instalar', en: 'Install', es: 'Instalar', fr: 'Installer', it: 'Installare' } },
    { id: 'primeira-vez', name: { pt: 'Configuração rápida', en: 'Quick setup', es: 'Configuración rápida', fr: 'Configuration rapide', it: 'Configurazione rapida' } },
    { id: 'nomes', name: { pt: 'As palavras do plugin', en: 'The plugin’s words', es: 'Las palabras del plugin', fr: 'Les mots du plugin', it: 'Le parole del plugin' } },
  ] },
  { name: { pt: 'Ao ler', en: 'While reading', es: 'Al leer', fr: 'Pendant la lecture', it: 'Durante la lettura' }, pages: [
    { id: 'marcar', name: { pt: 'Marcar um trecho', en: 'Highlight a passage', es: 'Destacar un pasaje', fr: 'Surligner un passage', it: 'Evidenziare un passaggio' } },
    { id: 'corrigir', name: { pt: 'Corrigir um destaque', en: 'Fix a highlight', es: 'Corregir un destacado', fr: 'Corriger un surlignage', it: 'Correggere un’evidenziazione' } },
    { id: 'notas', name: { pt: 'Notas e emojis', en: 'Notes and emojis', es: 'Notas y emojis', fr: 'Notes et émojis', it: 'Note ed emoji' } },
    { id: 'figurinhas', name: { pt: 'Figurinhas', en: 'Stickers', es: 'Stickers', fr: 'Stickers', it: 'Sticker' } },
    { id: 'palavras', name: { pt: 'Palavras com significado', en: 'Words with their meaning', es: 'Palabras con significado', fr: 'Mots et définitions', it: 'Parole con significato' } },
  ] },
  { name: { pt: 'Do seu jeito', en: 'Make it yours', es: 'A tu manera', fr: 'À votre façon', it: 'A modo tuo' }, pages: [
    { id: 'presets', name: { pt: 'Presets', en: 'Presets', es: 'Presets', fr: 'Presets', it: 'Preset' } },
    { id: 'disfarces', name: { pt: 'Disfarces e símbolos', en: 'Masks and symbols', es: 'Máscaras y símbolos', fr: 'Masques et symboles', it: 'Maschere e simboli' } },
    { id: 'margem', name: { pt: 'Margem do livro', en: 'Book margin', es: 'Margen del libro', fr: 'Marge du livre', it: 'Margine del libro' } },
    { id: 'cores', name: { pt: 'Cores e acessibilidade', en: 'Colors and accessibility', es: 'Colores y accesibilidad', fr: 'Couleurs et accessibilité', it: 'Colori e accessibilità' } },
    { id: 'menu', name: { pt: 'O menu, item por item', en: 'The menu, item by item', es: 'El menú, punto por punto', fr: 'Le menu, point par point', it: 'Il menu, voce per voce' } },
  ] },
  { name: { pt: 'Com outros plugins', en: 'With other plugins', es: 'Con otros plugins', fr: 'Avec d’autres plugins', it: 'Con altri plugin' }, pages: [
    { id: 'compativel', name: { pt: 'Plugins testados', en: 'Tested plugins', es: 'Plugins probados', fr: 'Plugins testés', it: 'Plugin provati' } },
    { id: 'listas', name: { pt: 'ZenOS e Annotations Viewer', en: 'ZenOS and Annotations Viewer', es: 'ZenOS y Annotations Viewer', fr: 'ZenOS et Annotations Viewer', it: 'ZenOS e Annotations Viewer' } },
    { id: 'floatdict', name: { pt: 'FloatDict', en: 'FloatDict', es: 'FloatDict', fr: 'FloatDict', it: 'FloatDict' } },
    { id: 'bookorbit', name: { pt: 'BookOrbit', en: 'BookOrbit', es: 'BookOrbit', fr: 'BookOrbit', it: 'BookOrbit' } },
  ] },
  { name: { pt: 'Ajuda', en: 'Help', es: 'Ayuda', fr: 'Aide', it: 'Aiuto' }, pages: [
    { id: 'seguranca', name: { pt: 'Mexa à vontade', en: 'Change it freely', es: 'Cámbialo a tu gusto', fr: 'Changez à votre guise', it: 'Cambia liberamente' } },
    { id: 'perguntas', name: { pt: 'Perguntas e problemas', en: 'Questions and problems', es: 'Preguntas y problemas', fr: 'Questions et problèmes', it: 'Domande e problemi' } },
  ] },
];

export const PAGES = GROUPS.flatMap((g) => g.pages);

// presets, figurinhas, biblioteca e wiki: os nomes do menu, os mesmos dos cartões do início (criador/js/inicio/textos.js).
export const UI = {
  pt: { where: 'Onde fica', play: 'Ver em movimento', stop: 'Parar', menu: 'Todos os temas', places: 'Lugares do site', presets: 'Criar um preset', figurinhas: 'Criar figurinhas', biblioteca: 'Baixar figurinhas', wiki: 'Aprender a usar', soon: 'em breve', language: 'Idioma', dark: 'Modo escuro', light: 'Modo claro', zoom: 'Ver a tela maior', close: 'Fechar', prev: 'Anterior', next: 'Próxima', missing: 'Esta página ainda não existe neste idioma. Aqui está em inglês.', gone: 'Não encontrei esta página.' },
  en: { where: 'Where to find it', play: 'See it in motion', stop: 'Stop', menu: 'All topics', places: 'Places on this site', presets: 'Make a preset', figurinhas: 'Make stickers', biblioteca: 'Get stickers', wiki: 'Learn to use it', soon: 'coming soon', language: 'Language', dark: 'Dark mode', light: 'Light mode', zoom: 'See the screen larger', close: 'Close', prev: 'Previous', next: 'Next', missing: '', gone: 'I could not find this page.' },
  es: { where: 'Dónde está', play: 'Ver en movimiento', stop: 'Parar', menu: 'Todos los temas', places: 'Lugares del sitio', presets: 'Crear un preset', figurinhas: 'Crear stickers', biblioteca: 'Descargar stickers', wiki: 'Aprender a usarlo', soon: 'pronto', language: 'Idioma', dark: 'Modo oscuro', light: 'Modo claro', zoom: 'Ver la pantalla más grande', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente', missing: 'Esta página todavía no existe en este idioma. Aquí está en inglés.', gone: 'No encontré esta página.' },
  fr: { where: 'Où le trouver', play: 'Voir en mouvement', stop: 'Arrêter', menu: 'Tous les sujets', places: 'Les pages du site', presets: 'Créer un preset', figurinhas: 'Créer des stickers', biblioteca: 'Télécharger des stickers', wiki: 'Apprendre à l’utiliser', soon: 'bientôt', language: 'Langue', dark: 'Mode sombre', light: 'Mode clair', zoom: 'Voir l’écran en plus grand', close: 'Fermer', prev: 'Précédente', next: 'Suivante', missing: 'Cette page n’existe pas encore dans cette langue. La voici en anglais.', gone: 'Page introuvable.' },
  it: { where: 'Dove si trova', play: 'Vedi in movimento', stop: 'Ferma', menu: 'Tutti gli argomenti', places: 'Le sezioni del sito', presets: 'Crea un preset', figurinhas: 'Crea sticker', biblioteca: 'Scarica sticker', wiki: 'Impara a usarlo', soon: 'in arrivo', language: 'Lingua', dark: 'Modalità scura', light: 'Modalità chiara', zoom: 'Vedi la schermata più grande', close: 'Chiudi', prev: 'Precedente', next: 'Successiva', missing: 'Questa pagina non esiste ancora in questa lingua. Eccola in inglese.', gone: 'Pagina non trovata.' },
};

// O aviso no alto de cada página, para quando a wiki mostrar uma versão que ainda não saiu: `{ pt: '…', en: '…', es: '…', fr: '…', it: '…' }`. Sem aviso: `null`.
export const NOTICE = null;
