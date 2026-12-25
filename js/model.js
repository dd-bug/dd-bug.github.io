// Ler e mudar um preset sem estragar nada do que já existe no arquivo.
// O preset é guardado como o próprio objeto do JSON: campos que a página não
// conhece ficam como estão. Só os campos que o plugin deixou de usar são
// tirados ao abrir: veja cleanPreset.

import {
  COLORS, COLOR_ORDER, FORMAT, SLOTS, nativeMask, phPresetName, phTypeName, phLabelName, MASK_SHORT, typePair, labelPair, OLD_TYPE_PAIRS,
} from './schema.js';

// ---------- textos por idioma ----------

// Texto de um idioma exato ('' se não houver). Texto simples conta como inglês.
export function textIn(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string') return lang === 'en' ? value : '';
  if (typeof value === 'object') return typeof value[lang] === 'string' ? value[lang] : '';
  return '';
}

// Texto como o plugin mostra: o idioma da pessoa; senão inglês; senão qualquer um.
export function textShown(value, lang) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value !== 'object') return '';
  if (value[lang]) return value[lang];
  if (value.en) return value.en;
  for (const k of Object.keys(value)) if (value[k]) return value[k];
  return '';
}

// Idiomas que um texto tem (com algo escrito).
export function langsOf(value) {
  if (typeof value === 'string') return value ? ['en'] : [];
  if (value && typeof value === 'object') return Object.keys(value).filter((k) => value[k]);
  return [];
}

// Muda o texto de um idioma dentro de obj[field]. Texto vazio apaga aquele idioma.
// Campo opcional que fica sem nenhum texto some do arquivo.
export function setText(obj, field, lang, text, { required = false } = {}) {
  let v = obj[field];
  if (typeof v === 'string') v = v ? { en: v } : {};
  if (!v || typeof v !== 'object') v = {};
  if (text) v[lang] = text;
  else delete v[lang];
  if (Object.keys(v).length === 0 && !required) delete obj[field];
  else obj[field] = v;
}

// ---------- preset ----------

// Em branco, como no plugin: as 4 categorias com os estilos do KOReader e,
// em cada uma, as 10 cores. Os nomes ficam vazios: o que aparece é o nome de
// exemplo (placeholder), e é ele que vai para o arquivo se a pessoa não escrever outro.
export function blankPreset(lang) {
  return {
    format: FORMAT,
    id: slugify(phPresetName(lang)),
    name: {},
    types: SLOTS.map(({ slot, native }) => ({
      slot, tab: slot, enabled: true, name: {}, mask: native, margin: { kind: 'none' },
      labels: COLORS.map((c) => ({ color: c.key, label: {} })),
    })),
  };
}

// Campos que o plugin não usa mais (0.9.30). Tira do preset e devolve o que tirou.
// A antiga frase-guia ("intention") vira o texto "Sobre a categoria" ("explanation")
// nos idiomas em que ainda não há texto.
export function cleanPreset(preset) {
  const gone = new Set();
  const notes = new Set();
  const drop = (o, f) => { if (o && Object.prototype.hasOwnProperty.call(o, f)) { delete o[f]; gone.add(f); } };
  if (!preset || typeof preset !== 'object') return [];
  drop(preset, 'intro');
  drop(preset, 'hidden');
  for (const t of Array.isArray(preset.types) ? preset.types : []) {
    if (!t || typeof t !== 'object') continue;
    if (t.intention != null) {
      const from = typeof t.intention === 'string' ? { en: t.intention } : t.intention;
      if (from && typeof from === 'object') {
        for (const [lang, txt] of Object.entries(from)) {
          if (typeof txt === 'string' && txt && !textIn(t.explanation, lang)) setText(t, 'explanation', lang, txt);
        }
      }
    }
    drop(t, 'intention');
    // 0.9.32: o disfarce mudou de "drawing" para "mask" (no mesmo lugar do arquivo).
    if (Object.prototype.hasOwnProperty.call(t, 'drawing')) {
      const val = t.drawing;
      const entries = Object.entries(t).filter(([k]) => k !== 'mask').map(([k, v]) => (k === 'drawing' ? ['mask', t.mask ?? val] : [k, v]));
      for (const k of Object.keys(t)) delete t[k];
      for (const [k, v] of entries) t[k] = v;
      gone.add('drawing');
    }
    for (const l of Array.isArray(t.labels) ? t.labels : []) {
      drop(l, 'example'); drop(l, 'source');
      // 0.9.56: cada rótulo tem um texto só (support). Sem support, o lembrete (hint) vira o texto,
      // no mesmo lugar do arquivo; com os dois, fica só o support.
      if (l && typeof l === 'object' && Object.prototype.hasOwnProperty.call(l, 'hint')) {
        const moved = langsOf(l.support).length === 0 && langsOf(l.hint).length > 0;
        const entries = Object.entries(l).filter(([k]) => k !== 'support' || !moved)
          .flatMap(([k, v]) => (k !== 'hint' ? [[k, v]] : moved ? [['support', v]] : []));
        for (const k of Object.keys(l)) delete l[k];
        for (const [k, v] of entries) l[k] = v;
        gone.add('hint');
        if (moved) notes.add('hintMoved');
      }
    }
    // 0.9.56: o ícone "bookmark" saiu do plugin. Na margem fica "nenhum".
    if (t.margin && typeof t.margin === 'object' && t.margin.icon === 'bookmark') { t.margin = { kind: 'none' }; notes.add('bookmarkGone'); }
  }
  if (preset.icon === 'bookmark') { delete preset.icon; notes.add('bookmarkGone'); }
  // Os avisos (notes) vão junto, com um "+" na frente: não são campos tirados.
  return [...gone, ...[...notes].map((n) => '+' + n)];
}

// ---------- autoria ----------
// "author": apelido de quem criou. "feat": apelidos de quem adaptou depois.

export function featList(p) {
  const f = typeof p.feat === 'string' ? [p.feat] : Array.isArray(p.feat) ? p.feat : [];
  return f.filter((x) => typeof x === 'string').map((x) => x.trim()).filter(Boolean);
}
export const authorOf = (p) => (typeof p.author === 'string' ? p.author.trim() : '');

// Como o plugin mostra: "dd-bug feat. fulana, @ciclano". Sem author e com feat: "unknown feat. ...".
export function creditOf(p) {
  const a = authorOf(p);
  const feat = featList(p);
  if (!feat.length) return a;
  return `${a || 'unknown'} feat. ${feat.join(', ')}`;
}

// Grava author e feat logo depois do nome (como nos presets do plugin). Vazio sai do arquivo.
export function setAuthorship(p, author, feat) {
  const entries = Object.entries(p).filter(([k]) => k !== 'author' && k !== 'feat');
  const at = entries.findIndex(([k]) => k === 'name');
  const add = [];
  if (author) add.push(['author', author]);
  if (feat && feat.length) add.push(['feat', feat]);
  entries.splice(at < 0 ? entries.length : at + 1, 0, ...add);
  for (const k of Object.keys(p)) delete p[k];
  for (const [k, v] of entries) p[k] = v;
}

// ---------- nomes de exemplo ----------

// Nome que aparece (e que vai pro arquivo) no idioma em que a pessoa escreve:
// o escrito, ou o de exemplo.
// O preset tem um nome só, igual em todos os idiomas (as categorias e os rótulos continuam com tradução).
// Num preset antigo com nomes diferentes, aparece o do idioma; os outros ficam até a pessoa mudar o nome.
export const presetName = (p, lang) => textShown(p.name, lang) || phPresetName(lang);

// Muda o nome do preset em todos os idiomas dele.
export function setPresetName(p, lang, text) {
  const langs = new Set([...allLangs(p), lang]);
  p.name = {};
  if (text) for (const l of langs) p.name[l] = text;
}

// Nome que a pessoa não mudou: em branco, ou o par de fábrica exato (inglês e português),
// de qualquer disfarce para a categoria, ou da cor dele para o rótulo. É assim que o plugin reconhece:
// se faltar um dos dois, entrar outro idioma ou mudar uma letra, é nome escolhido pela pessoa.
const isBlank = (value) => langsOf(value).length === 0;
// name(idioma): o nome de fábrica. Espanhol, francês e italiano podem faltar; se vierem, têm de ser os de fábrica.
const EXTRA = ['es', 'fr', 'it'];
const fitsPair = (value, pair, name) => isBlank(value) || (!!value && typeof value === 'object'
  && value.en === pair.en && value.pt === pair.pt
  && langsOf(value).every((l) => l === 'en' || l === 'pt' || (EXTRA.includes(l) && !!name && value[l] === name(l))));
export const typeNameIsDefault = (t) => Object.keys(MASK_SHORT).some((m) => fitsPair(t.name, typePair(m), (l) => phTypeName(m, l)))
  || OLD_TYPE_PAIRS.some((pair) => fitsPair(t.name, pair));
export const labelNameIsDefault = (l) => fitsPair(l.label, labelPair(l.color), (lang) => phLabelName(l.color, lang));
// O nome de fábrica de agora: o par, e os outros idiomas que o texto já tinha.
const factory = (old, pair, name) => ({ ...pair, ...Object.fromEntries(EXTRA.filter((l) => langsOf(old).includes(l)).map((l) => [l, name(l)])) });

export const typeName = (t, lang) => (typeNameIsDefault(t) ? '' : textIn(t.name, lang)) || phTypeName(maskOf(t), lang);
export const labelName = (l, lang) => (labelNameIsDefault(l) ? '' : textIn(l.label, lang)) || phLabelName(l.color, lang);

// Cópia para salvar. Nome que a pessoa não mudou vai como o par da lista, nos dois idiomas
// (o da categoria, pelo disfarce de agora): assim o plugin sabe que pode acompanhar o disfarce e
// o tema de cores. Nome escrito pela pessoa fica como está; em branco no idioma dela, recebe o de exemplo.
export function withDefaults(preset, lang) {
  const p = JSON.parse(JSON.stringify(preset));
  const fill = (o, f, ph) => { if (!textIn(o[f], lang)) setText(o, f, lang, ph, { required: true }); };
  // nome do preset: um só; o idioma que ainda não tem nome recebe o mesmo
  const name = presetName(p, lang);
  for (const l of new Set([...allLangs(p), lang])) if (!textIn(p.name, l)) setText(p, 'name', l, name, { required: true });
  for (const t of Array.isArray(p.types) ? p.types : []) {
    if (!t || typeof t !== 'object') continue;
    if (typeNameIsDefault(t)) t.name = factory(t.name, typePair(maskOf(t)), (x) => phTypeName(maskOf(t), x));
    else fill(t, 'name', phTypeName(maskOf(t), lang));
    for (const l of Array.isArray(t.labels) ? t.labels : []) {
      if (!l || typeof l !== 'object') continue;
      if (labelNameIsDefault(l)) l.label = factory(l.label, labelPair(l.color), (x) => phLabelName(l.color, x));
      else fill(l, 'label', phLabelName(l.color, lang));
    }
  }
  return p;
}

// ---------- idiomas ----------

// Cada texto do preset: { owner, field } (na ordem em que aparecem na página).
export function textSlots(preset) {
  const out = [{ owner: preset, field: 'name' }, { owner: preset, field: 'description' }];
  for (const t of typesByTab(preset)) {
    out.push({ owner: t, field: 'name', type: t }, { owner: t, field: 'explanation', type: t });
    for (const l of labelsByColor(t)) out.push({ owner: l, field: 'label', type: t, label: l }, { owner: l, field: 'support', type: t, label: l });
  }
  return out;
}

// Passa os textos de um idioma para outro (onde o outro ainda não tem texto).
export function moveLang(preset, from, to) {
  for (const { owner, field } of textSlots(preset)) {
    const txt = textIn(owner[field], from);
    if (!txt) continue;
    if (!textIn(owner[field], to)) setText(owner, field, to, txt);
    setText(owner, field, from, '', { required: field === 'name' || field === 'label' });
  }
}

// Tira todos os textos de um idioma (uma tradução).
export function removeLang(preset, lang) {
  for (const { owner, field } of textSlots(preset)) {
    if (textIn(owner[field], lang)) setText(owner, field, lang, '', { required: field === 'name' || field === 'label' });
  }
}

// Transforma texto em id: "Meu preset de ficção" -> "meu-preset-de-ficcao".
export function slugify(s) {
  return (s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^[-_]+|-+$/g, '').replace(/-{2,}/g, '-')
    .slice(0, 64) || 'preset';
}

// O arquivo, do jeito que vai ser salvo.
export function toJSON(preset) {
  return JSON.stringify(preset, null, 2) + '\n';
}

// ---------- categorias ----------

export const tabOf = (t) => (t.tab == null ? t.slot : t.tab);
export const isEnabled = (t) => t.enabled !== false;
export const maskOf = (t) => t.mask || nativeMask(t.slot);

// Categorias na ordem das abas do painel.
export function typesByTab(preset) {
  const list = Array.isArray(preset.types) ? preset.types.filter((t) => t && typeof t === 'object') : [];
  return list.slice().sort((a, b) => tabOf(a) - tabOf(b) || a.slot - b.slot);
}

export function freeSlots(preset) {
  const used = new Set((preset.types || []).map((t) => t.slot));
  return SLOTS.map((s) => s.slot).filter((s) => !used.has(s));
}

export function addType(preset) {
  const slot = freeSlots(preset)[0];
  if (!slot) return null;
  const usedTabs = new Set(preset.types.map(tabOf));
  const tab = [1, 2, 3, 4].find((n) => !usedTabs.has(n));
  const t = { slot, tab, enabled: true, name: {}, mask: nativeMask(slot), margin: { kind: 'none' }, labels: [] };
  preset.types.push(t);
  return t;
}

export function removeType(preset, t) {
  preset.types = preset.types.filter((x) => x !== t);
}

// Troca a posição da aba com a vizinha (dir = -1 esquerda, +1 direita).
export function moveTab(preset, t, dir) {
  const order = typesByTab(preset);
  const i = order.indexOf(t);
  const other = order[i + dir];
  if (!other) return;
  const a = tabOf(t), b = tabOf(other);
  t.tab = b; other.tab = a;
}

// Muda o estilo guardado. Mantém a aparência: grava o disfarce que valia antes.
export function changeSlot(t, slot) {
  if (!t.mask) t.mask = nativeMask(t.slot);
  t.slot = slot;
}

// ---------- rótulos ----------

export function labelFor(t, color) {
  return (Array.isArray(t.labels) ? t.labels : []).find((l) => l && l.color === color) || null;
}

// Rótulo desativado ("enabled": false): fica fora do painel, mas o arquivo guarda o nome e o texto.
export const labelOn = (l) => !!l && l.enabled !== false;

export function labelsByColor(t) {
  return (Array.isArray(t.labels) ? t.labels : [])
    .filter((l) => l && typeof l === 'object')
    .slice().sort((a, b) => (COLOR_ORDER[a.color] ?? 99) - (COLOR_ORDER[b.color] ?? 99));
}

// Cria o rótulo de uma cor, na posição certa da ordem das cores.
export function addLabel(t, color) {
  if (!Array.isArray(t.labels)) t.labels = [];
  const l = { color, label: {} };
  const pos = t.labels.findIndex((x) => (COLOR_ORDER[x.color] ?? 99) > COLOR_ORDER[color]);
  if (pos < 0) t.labels.push(l); else t.labels.splice(pos, 0, l);
  return l;
}

export function removeLabel(t, l) {
  t.labels = t.labels.filter((x) => x !== l);
}

// Todos os idiomas usados em algum texto do preset.
export function allLangs(preset) {
  const s = new Set();
  const add = (v) => langsOf(v).forEach((l) => s.add(l));
  add(preset.name); add(preset.description);
  for (const t of preset.types || []) {
    if (!t) continue;
    add(t.name); add(t.explanation);
    for (const l of t.labels || []) if (l) { add(l.label); add(l.support); }
  }
  return [...s];
}
