// Confere um preset com as mesmas regras do plugin (konnotation/preset.lua),
// mais os limites de tamanho que o plugin usa nas telas.
// Devolve uma lista de problemas. Cada um tem:
//   level: 'error' (o plugin recusa ou o texto não cabe) ou 'warn' (só um aviso)
//   code:  qual regra (a mensagem vem de i18n.js)
//   p:     detalhes para a mensagem
//   at:    onde corrigir { type, color, field, lang }

import {
  FORMAT, LIMITS, MASKS, ICONS, validPresetIcon, COLOR_ORDER, ID_RE, LANG_RE,
  charCount, byteCount, validMarginIcon, OLD_TYPE_NAMES,
} from './schema.js';
import { tabOf, typeName } from './model.js';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const isInt = (v) => typeof v === 'number' && Number.isInteger(v);

export function validate(preset, lang = 'en') {
  const out = [];
  const err = (code, p = {}, at = null) => out.push({ level: 'error', code, p, at });
  const warn = (code, p = {}, at = null) => out.push({ level: 'warn', code, p, at });

  if (!isObj(preset)) { err('notObject'); return out; }
  if (preset.format !== FORMAT) err('format', { got: String(preset.format) });

  // id
  if (typeof preset.id !== 'string' || preset.id === '') err('idMissing', {}, { field: 'id' });
  else if (!ID_RE.test(preset.id)) err('idChars', { id: preset.id }, { field: 'id' });
  else if (preset.id.length > LIMITS.id) err('idLong', { n: preset.id.length, max: LIMITS.id }, { field: 'id' });
  else if (preset.id === 'legacy') err('idLegacy', {}, { field: 'id' });

  // textos do preset
  // Nomes em branco não são erro: ao salvar, recebem o nome de exemplo (veja withDefaults).
  text(preset.name, { where: 'preset', field: 'name' }, { field: 'name' });
  text(preset.description, { where: 'preset', field: 'description' }, { field: 'description' });

  // autoria
  if (preset.author !== undefined) {
    if (typeof preset.author !== 'string') err('authorType', {}, { field: 'author' });
    else if (charCount(preset.author.trim()) > LIMITS.author) err('authorLong', { n: charCount(preset.author.trim()), max: LIMITS.author }, { field: 'author' });
  }
  if (preset.feat !== undefined) {
    const list = typeof preset.feat === 'string' ? [preset.feat] : preset.feat;
    if (!Array.isArray(list)) err('featType', {}, { field: 'author' });
    else {
      for (const f of list) {
        if (typeof f !== 'string') { err('featType', {}, { field: 'author' }); break; }
        if (charCount(f.trim()) > LIMITS.author) err('featLong', { v: f.trim(), n: charCount(f.trim()), max: LIMITS.author }, { field: 'author' });
      }
    }
  }
  if (preset.icon !== undefined && !validPresetIcon(preset.icon)) {
    err('presetIcon', { icon: String(preset.icon) }, { field: 'icon' });
  }

  // categorias
  const types = preset.types;
  if (!Array.isArray(types) || types.length === 0) { err('typesNone'); return out; }
  if (types.length > LIMITS.types) err('typesMany', { n: types.length, max: LIMITS.types });

  const seenSlot = new Map(), seenTab = new Map();
  // Número da categoria = posição da aba no painel (como aparece no editor).
  const sorted = types.filter(isObj).slice().sort((a, b) => (tabOf(a) || 9) - (tabOf(b) || 9));
  types.forEach((t, i) => {
    if (!isObj(t)) { err('typeNotObject', { pos: i + 1 }); return; }
    const who = { pos: sorted.indexOf(t) + 1, name: isInt(t.slot) ? typeName(t, lang) : '' };
    const at = (extra = {}) => ({ type: t, ...extra });

    if (!isInt(t.slot) || t.slot < 1 || t.slot > 4) err('slot', who, at({ field: 'slot' }));
    else if (seenSlot.has(t.slot)) err('slotRepeat', { ...who, other: seenSlot.get(t.slot) }, at({ field: 'slot' }));
    else seenSlot.set(t.slot, who.name || String(who.pos));

    const tab = t.tab === undefined ? t.slot : t.tab;
    if (!isInt(tab) || tab < 1 || tab > 4) err('tab', who, at());
    else if (seenTab.has(tab)) err('tabRepeat', who, at());
    else seenTab.set(tab, true);

    if (t.enabled !== undefined && typeof t.enabled !== 'boolean') warn('enabledType', who, at());

    // O nome de exemplo antigo "Marca-texto" tem 11 letras, mas é o do próprio KOReader: vale.
    text(t.name, { where: 'type', field: 'name', max: LIMITS.typeName, who, ok: (s) => OLD_TYPE_NAMES.includes(s) }, at({ field: 'name' }));
    text(t.explanation, { where: 'type', field: 'explanation', max: LIMITS.explanation, who }, at({ field: 'explanation' }));

    if (t.mask !== undefined && !MASKS.includes(t.mask)) err('mask', { ...who, d: String(t.mask) }, at({ field: 'mask' }));
    // Sem disfarce a marcação não aparece no texto: vale um símbolo na margem (só um aviso).
    if (t.mask === 'none' && t.enabled !== false && !(isObj(t.margin) && (t.margin.kind === 'icon' || t.margin.kind === 'tag'))) {
      warn('maskNone', who, at({ field: 'margin' }));
    }

    margin(t.margin, who, at({ field: 'margin' }));

    // rótulos
    const labels = t.labels === undefined ? [] : t.labels;
    if (!Array.isArray(labels)) { err('labelsNotList', who, at()); return; }
    if (labels.length > LIMITS.labels) err('labelsMany', { ...who, n: labels.length, max: LIMITS.labels }, at());
    if (!labels.some((l) => isObj(l) && l.enabled !== false) && t.enabled !== false) warn('labelsNone', who, at({ field: 'labels' }));
    const seenColor = new Set();
    labels.forEach((l, j) => {
      if (!isObj(l)) { err('labelNotObject', { ...who, j: j + 1 }, at()); return; }
      if (!(l.color in COLOR_ORDER)) { err('color', { ...who, c: String(l.color) }, at()); return; }
      if (seenColor.has(l.color)) { err('colorRepeat', { ...who, c: l.color }, at({ color: l.color })); return; }
      seenColor.add(l.color);
      const lw = { ...who, c: l.color };
      const lat = (field) => at({ color: l.color, field });
      text(l.label, { where: 'label', field: 'label', max: LIMITS.label, who: lw }, lat('label'));
      text(l.support, { where: 'label', field: 'support', max: LIMITS.support, who: lw }, lat('support'));
      if (l.enabled !== undefined && typeof l.enabled !== 'boolean') warn('labelEnabledType', lw, lat());
    });
  });

  return out;

  // Confere um texto por idioma.
  function text(v, o, at) {
    const p = { ...(o.who || {}), field: o.field, where: o.where };
    if (v === undefined || v === null) {
      if (o.required) err('textMissing', p, at);
      return;
    }
    if (typeof v === 'string') v = { en: v };
    if (!isObj(v)) { err('textType', p, at); return; }
    let any = false;
    for (const [k, s] of Object.entries(v)) {
      if (!LANG_RE.test(k)) { err('textLang', { ...p, lang: k }, at); continue; }
      if (typeof s !== 'string') { err('textType', { ...p, lang: k }, { ...at, lang: k }); continue; }
      const atl = at && { ...at, lang: k.toLowerCase() };
      if (byteCount(s) > LIMITS.text) err('textHuge', { ...p, lang: k, max: LIMITS.text }, atl);
      else if (o.max && charCount(s) > o.max && !(o.ok && o.ok(s, k.toLowerCase()))) err('textLong', { ...p, lang: k, n: charCount(s), max: o.max }, atl);
      if (s !== '') any = true;
    }
    if (o.required && !any) err('textMissing', p, at);
  }

  function margin(m, who, at) {
    if (m === undefined || m === null) return;
    if (!isObj(m)) { err('marginType', who, at); return; }
    if (m.kind === undefined || m.kind === 'none') return;
    if (m.kind === 'icon') {
      if (!validMarginIcon(m.icon)) err('marginIcon', { ...who, icon: String(m.icon) }, at);
    } else if (m.kind === 'tag') {
      if (typeof m.text !== 'string' || m.text === '' || charCount(m.text) > LIMITS.tag) {
        err('marginTag', { ...who, n: typeof m.text === 'string' ? charCount(m.text) : 0, max: LIMITS.tag }, at);
      }
    } else {
      err('marginKind', { ...who, kind: String(m.kind) }, at);
    }
  }
}

export const errorsOnly = (issues) => issues.filter((i) => i.level === 'error');
