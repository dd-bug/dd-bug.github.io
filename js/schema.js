// As regras fixas do formato de preset (format 1) do KOnnotation Suite.
// Mesmos valores do plugin (konnotation/preset.lua e konnotation/palette.lua).

export const FORMAT = 1;

// Limites de tamanho, contados em caracteres (um "ç" conta 1).
export const LIMITS = {
  typeName: 10,      // nome da categoria: as 4 abas cabem lado a lado
  explanation: 270,  // texto da categoria
  label: 10,         // nome do rótulo: 10 pílulas cabem em 2 linhas
  support: 100,      // texto do rótulo
  author: 40,        // apelido de quem criou ou adaptou
  tag: 3,            // etiqueta na margem
  text: 2000,        // qualquer texto
  id: 64,
  types: 4,
  labels: 10,
};

// Slot = estilo que o livro guarda. O disfarce "nativo" é o que o KOReader faz sozinho.
export const SLOTS = [
  { slot: 1, native: 'highlighter' },
  { slot: 2, native: 'underline' },
  { slot: 3, native: 'strike' },
  { slot: 4, native: 'invert' },
];

export const MASKS = [
  'highlighter', 'sidebar', 'underline', 'thin', 'thick', 'double', 'wavy', 'zigzag',
  'dashed', 'dotted', 'strike', 'outline', 'frame', 'stripes', 'stripes2', 'dots', 'waves',
  'diagonal', 'grid', 'crosshatch', 'invert', 'none',
];

// Disfarces que só existem no plugin 0.9.45 ou mais novo (adaptados do FloatDict, licença MIT).
// Um plugin mais antigo recusa o preset inteiro.
export const NEW_MASKS = [
  'thin', 'thick', 'frame', 'stripes', 'stripes2', 'dots', 'waves', 'diagonal', 'grid', 'crosshatch',
];

// Ícones que o plugin aceita (na margem e no preset).
export const ICONS = [
  'warning',
  'spoiler',
  'heart',
  'heartbreak',
  'laugh',
  'star',
  'sparkle',
  'gem',
  'key',
  'bolt',
  'fire',
  'flag',
  'pin',
  'place',
  'person',
  'footprints',
  'swords',
  'puzzle',
  'search',
  'question',
  'lightbulb',
  'eye',
  'quotes',
  'asterisk',
];

// Ícones só de preset (nunca aparecem para escolher, nem na margem):
// o brilho de um preset de dd-bug (Noto Emoji, em negrito).
export const PRESET_ICONS = ['ddbug_sparkle'];
export const validPresetIcon = (name) => ICONS.includes(name) || PRESET_ICONS.includes(name);

// Ícones que a página oferece para escolher, nesta ordem: os mesmos 24 do plugin.
// (O "bookmark" saiu do plugin na 0.9.56; ao abrir um preset antigo, ele é tirado: veja cleanPreset.)
export const ICON_CHOICES = ICONS;

// As 10 cores, sempre nesta ordem.
export const COLORS = [
  { key: 'red', hex: '#FF7A7A' },
  { key: 'orange', hex: '#FFB57D' },
  { key: 'lilac', hex: '#C59CFF' },
  { key: 'yellow', hex: '#FCE762' },
  { key: 'green', hex: '#88FF77' },
  { key: 'pink', hex: '#FFA1D9' },
  { key: 'blue', hex: '#86B9F7' },
  { key: 'turquoise', hex: '#00FFEE' },
  { key: 'brown', hex: '#DEC1A3' },
  { key: 'gray', hex: '#CCCCCC' }, // aproximação do cinza do KOReader
];

export const COLOR_ORDER = Object.fromEntries(COLORS.map((c, i) => [c.key, i]));
export const COLOR_HEX = Object.fromEntries(COLORS.map((c) => [c.key, c.hex]));

export const nativeMask = (slot) => (SLOTS[slot - 1] || {}).native;

// Ícone de margem aceito pelo plugin: um da lista, ou um ícone da própria pessoa
// ("my:nome.svg" ou "file:/caminho/nome.svg"). A página só oferece os da lista.
export function validMarginIcon(name) {
  if (typeof name !== 'string') return false;
  if (ICONS.includes(name)) return true;
  let m = name.match(/^my:(.+)$/);
  if (m) return /^[^/\\]+\.(svg|png)$/i.test(m[1]) && !m[1].includes('..');
  m = name.match(/^file:(\/.+)$/);
  return !!m && /\.(svg|png)$/i.test(m[1]) && !m[1].includes('/../');
}

export const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;
export const LANG_RE = /^[A-Za-z]{2}$/;

// Quantidade de caracteres (pontos de código), como o plugin conta.
export const charCount = (s) => [...s].length;
export const byteCount = (s) => new TextEncoder().encode(s).length;

// Idiomas do menu do KOReader, com o código de 2 letras que vai no arquivo.
// Variantes do mesmo idioma (Português e Português do Brasil, por exemplo) usam o mesmo código.
export const LANGS = [
  ['English', 'en'], ['English (United Kingdom)', 'en'], ['Català', 'ca'], ['Čeština', 'cs'],
  ['Deutsch', 'de'], ['Esperanto', 'eo'], ['Español', 'es'], ['Euskara', 'eu'], ['Suomi', 'fi'],
  ['Français', 'fr'], ['Gaeilge', 'ga'], ['Galego', 'gl'], ['Hrvatski', 'hr'],
  ['Bahasa Indonesia', 'id'], ['Italiano', 'it'], ['Magyar', 'hu'], ['Lietuvių', 'lt'],
  ['Latviešu', 'lv'], ['Nederlands', 'nl'], ['Norsk bokmål', 'nb'], ['Polski', 'pl'],
  ['Português', 'pt'], ['Português do Brasil', 'pt'], ['Română', 'ro'], ['Română (Moldova)', 'ro'],
  ['Slovenčina', 'sk'], ['Slovenščina', 'sl'], ['Svenska', 'sv'], ['Türkçe', 'tr'],
  ['Tiếng Việt', 'vi'], ['عربى', 'ar'], ['Български', 'bg'], ['Ελληνικά', 'el'], ['فارسی', 'fa'],
  ['עִבְרִית', 'he'], ['हिन्दी', 'hi'], ['日本語', 'ja'], ['ქართული', 'ka'], ['한국어', 'ko'],
  ['Русский', 'ru'], ['Српски', 'sr'], ['Українська', 'uk'], ['简体中文', 'zh'], ['中文（台灣)', 'zh'],
].map(([name, code]) => ({ name, code }));

// Nome de um código: o primeiro da lista que usa esse código (ou o próprio código).
export function langLabel(code) {
  const c = String(code || '').toLowerCase();
  const l = LANGS.find((x) => x.code === c);
  return l ? l.name : c.toUpperCase();
}

// Posição na lista do idioma do navegador (pt-BR -> Português do Brasil, en-GB -> English (UK)...).
export function langIndexFor(tag) {
  const t = String(tag || '').toLowerCase();
  const exact = { 'pt-br': 'Português do Brasil', 'en-gb': 'English (United Kingdom)', 'ro-md': 'Română (Moldova)', 'zh-tw': '中文（台灣)', 'zh-hk': '中文（台灣)' }[t];
  if (exact) return LANGS.findIndex((l) => l.name === exact);
  const i = LANGS.findIndex((l) => l.code === t.slice(0, 2));
  return i < 0 ? 0 : i;
}

// Nomes de exemplo (placeholder). Só existem em português e inglês, como no plugin;
// nos outros idiomas vai o inglês.
const PH = {
  pt: {
    preset: 'Meu preset',
    styles: ['Marca-texto', 'Sublinhado', 'Riscado', 'Invertido'],
    colors: { red: 'vermelho', orange: 'laranja', lilac: 'roxo', yellow: 'amarelo', green: 'verde', pink: 'rosa', blue: 'azul', turquoise: 'turquesa', brown: 'marrom', gray: 'cinza' },
  },
  en: {
    preset: 'My preset',
    styles: ['Highlight', 'Underline', 'Strikeout', 'Invert'],
    colors: { red: 'red', orange: 'orange', lilac: 'purple', yellow: 'yellow', green: 'green', pink: 'pink', blue: 'blue', turquoise: 'turquoise', brown: 'brown', gray: 'gray' },
  },
};
const ph = (lang) => PH[lang] || PH.en;
export const phPresetName = (lang) => ph(lang).preset;
export const phLabelName = (color, lang) => ph(lang).colors[color] || color;

// O nome de exemplo de cada categoria é o nome curto do disfarce dela (inglês, português),
// igual ao do plugin. Ele acompanha o disfarce: se o disfarce muda, o nome muda junto.
// (Na escolha do disfarce continua o nome completo: veja maskName, em i18n.js.)
export const MASK_SHORT = {
  highlighter: ['Highlight', 'Realce'],
  sidebar: ['Side bar', 'Barra'],
  underline: ['Underline', 'Sublinhado'],
  thin: ['Thin line', 'Linha fina'],
  thick: ['Bold line', 'Grifo'],
  double: ['Parallel', 'Paralelas'],
  wavy: ['Wavy', 'Ondulado'],
  zigzag: ['Zigzag', 'Ziguezague'],
  dashed: ['Dashed', 'Tracejado'],
  dotted: ['Dotted', 'Pontilhado'],
  strike: ['Strikeout', 'Riscado'],
  outline: ['Outline', 'Contorno'],
  frame: ['Frame', 'Moldura'],
  stripes: ['Stripes', 'Listras'],
  stripes2: ['Veil', 'Véu'],
  dots: ['Dots', 'Pontinhos'],
  waves: ['Waves', 'Ondas'],
  diagonal: ['Diagonal', 'Diagonal'],
  grid: ['Grid', 'Grade'],
  crosshatch: ['Crosshatch', 'Trama'],
  invert: ['Invert', 'Invertido'],
  none: ['None', 'Nenhum'],
};
// Nome de exemplo da categoria, pelo disfarce. Nos outros idiomas vai o inglês.
export const phTypeName = (mask, lang) => (MASK_SHORT[mask] || [''])[lang === 'pt' ? 1 : 0];
// O par que vai para o arquivo quando a pessoa não muda o nome.
export const typePair = (mask) => ({ en: phTypeName(mask, 'en'), pt: phTypeName(mask, 'pt') });
export const labelPair = (color) => ({ en: phLabelName(color, 'en'), pt: phLabelName(color, 'pt') });
// Os nomes de exemplo antigos (pela posição). O par antigo do marca-texto
// ({ en: "Highlight", pt: "Marca-texto" }) também conta como nome de fábrica.
export const OLD_TYPE_NAMES = [...PH.pt.styles, ...PH.en.styles];
export const OLD_TYPE_PAIRS = [{ en: 'Highlight', pt: 'Marca-texto' }];

// A amostra dos disfarces: sempre a mesma cor (roxo), pra não variar com os rótulos.
export const SAMPLE_HEX = '#C59CFF';
