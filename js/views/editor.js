// O editor: preset, categorias, rótulos, prévia e conferência.
// Tela grande: tudo de uma vez, com a prévia ao lado.
// Tela pequena: as mesmas partes, uma por vez (passo a passo).

import { h, icon, button, toast, openDialog, fill } from '../ui.js';
import { t, colorName, maskName, iconName, langName, message } from '../i18n.js';
import {
  COLORS, COLOR_HEX, MASKS, ICON_CHOICES, PRESET_ICONS, NEW_MASKS, LIMITS, SLOTS, ID_RE, LANGS, SAMPLE_HEX, charCount, nativeMask,
  phPresetName, phTypeName, phLabelName, typePair, labelPair,
} from '../schema.js';
import { validate, errorsOnly } from '../validate.js';
import {
  textIn, textShown, setText, slugify, toJSON, typesByTab, isEnabled, maskOf,
  freeSlots, addType, removeType, moveTab, changeSlot, labelFor, addLabel, removeLabel,
  allLangs, presetName, setPresetName, typeNameIsDefault, labelNameIsDefault, creditOf, featList, setAuthorship, typeName, labelName, withDefaults, moveLang, removeLang, textSlots,
} from '../model.js';
import { drawn, esc } from '../masks.js';
import { marginIcon, presetIcon } from '../icons.js';
import { state, persist, chooseLang } from '../state.js';
import { setPref } from '../storage.js';
import { renderPreview } from './preview.js';

const STEPS = ['secPreset', 'secTypes', 'secLabels', 'secTrans', 'secPreview', 'secCheck'];
const TRANS = 3, CHECK = 5;
const mq = window.matchMedia('(max-width: 899px)');

let S = {};      // partes da tela que são redesenhadas
let goHome;

export function renderEditor(root, go) {
  goHome = () => go('start');
  if (!state.preset) { goHome(); return; }

  const sec = (i, id) => h('section.step.panel', { id, 'data-step': i });
  S = {
    root,
    bar: h('header.edbar'),
    notes: h('div.notes'),
    stepper: h('nav.stepper'),
    preset: sec(0, 'sec-preset'),
    types: sec(1, 'sec-types'),
    labels: sec(2, 'sec-labels'),
    trans: sec(TRANS, 'sec-trans'),
    preview: sec(4, 'sec-preview'),
    check: sec(CHECK, 'sec-check'),
    wiznav: h('div.wiznav'),
  };
  fill(root, h('div.editor', null,
    S.bar, S.notes, S.stepper,
    h('div.cols', null,
      h('div.colL', null, S.preset, S.types, S.labels, S.trans),
      h('div.colR', null, h('div.sticky', null, S.preview, S.check))),
    S.wiznav));
  mq.onchange = () => applyWizard();
  renderAll();
}

function renderAll() {
  renderBar();
  renderNotes();
  renderPresetSec();
  renderTypesSec();
  renderLabelsSec();
  renderTransSec();
  refresh();
  applyWizard();
}

// Depois de qualquer mudança: guarda o rascunho e atualiza o que depende do texto.
function changed() {
  persist();
  refresh();
}

function refresh() {
  renderTabBar();
  renderChips();
  renderPills();
  // As traduções mostram o texto original: acompanham, menos quando a pessoa está digitando nelas.
  if (S.trans && !S.trans.contains(document.activeElement)) renderTransSec();
  renderPreviewSec();
  renderCheck();
  updateBarStatus();
}

// ---------------------------------------------------------------- barra do topo

function renderBar() {
  S.status = h('button.status', { type: 'button', onclick: () => showStep(CHECK, true) });
  S.title = h('b.edtitle');
  fill(S.bar,
    button(t('home'), { icon: 'arrow-left', kind: 'ghost', onclick: () => { persist(true); goHome(); } }),
    S.title,
    h('span.saved', null, icon('cloud-check'), h('span.hide-sm', null, t('draftSaved'))),
    h('span.spacer'),
    h('span.writing', { title: t('writingIn') }, icon('translate'), LANGS[state.langOpt].name),
    S.status,
    button(t('save'), { icon: 'download-simple', kind: 'dark', onclick: save }));
}

function updateBarStatus() {
  const issues = validate(state.preset, state.lang);
  const errors = errorsOnly(issues).length;
  S.title.textContent = presetName(state.preset, state.lang);
  S.status.className = 'status ' + (errors ? 'bad' : 'ok');
  fill(S.status, icon(errors ? 'warning-circle' : 'check-circle'),
    h('span', null, errors ? String(errors) : 'OK'));
  S.status.title = errors ? t('nErrors', { n: errors }) : t('allGood');
}

function renderNotes() {
  const other = allLangs(state.preset).filter((l) => l !== state.lang);
  const cleaned = state.cleaned || [];
  const gone = cleaned.filter((f) => !f.startsWith('+'));
  const note = (k) => cleaned.includes('+' + k);
  fill(S.notes,
    gone.length ? h('p', null, icon('info'), ' ', t('cleaned', { list: gone.map((f) => t('of_' + f)).join(', ') }),
      gone.includes('intention') ? ' ' + t('cleanedIntention') : '',
      note('hintMoved') ? ' ' + t('cleanedHint') : '') : null,
    note('bookmarkGone') ? h('p', null, icon('info'), ' ', t('bookmarkGone')) : null,
    other.length ? h('p', null, icon('translate'), ' ', t('langsHas', { list: other.map(langName).join(', ') })) : null);
}

// ---------------------------------------------------------------- campos

// Campo de texto num idioma. get(): objeto dono do campo (ou null); create(): cria o dono.
// ph: nome de exemplo. Se o campo ficar em branco em todos os idiomas, é ele que vai para o arquivo.
function textField({ label, help, get, create, field, required, max, area, focus, ph, oneName, isDefault }) {
  const lim = max || LIMITS.text;
  const obj = get();
  // oneName: o nome do preset, um só para todos os idiomas
  // isDefault: nome que a pessoa não mudou (o par da lista): o campo fica em branco, com o de exemplo
  const value = !obj || (isDefault && isDefault(obj)) ? '' : oneName ? textShown(obj[field], state.lang) : textIn(obj[field], state.lang);
  const fallback = obj ? textShown(obj[field], state.lang) : '';
  // nomes: em branco aparece (e vai) o de exemplo; outros textos: mostra o que o plugin mostraria
  const attrs = { 'data-focus': focus, placeholder: ph || (!value && fallback ? t('emptyFallback', { text: fallback }) : '') };
  if (ph && !help) help = t('namePhHelp', { ph }) + (oneName ? ' ' + t('presetNameOne') : '');
  const input = area ? h('textarea.input', { ...attrs, rows: max && max <= 100 ? 2 : 4 }) : h('input.input', { ...attrs, type: 'text' });
  input.value = value;
  const count = h('span.count');
  const upd = () => {
    const n = charCount(input.value);
    const bad = n > lim;
    count.textContent = `${n} / ${lim}`;
    count.classList.toggle('bad', bad);
    input.classList.toggle('bad', bad);
  };
  input.addEventListener('input', () => {
    capInput(input, lim);
    const o = get() || (create && create());
    if (!o) return;
    if (oneName) setPresetName(o, state.lang, input.value);
    else {
      if (isDefault && isDefault(o)) o[field] = {}; // escreveu um nome: deixa de ser o de exemplo
      setText(o, field, state.lang, input.value, { required });
    }
    upd();
    changed();
  });
  upd();
  return row(label, h('div', null, input, h('div.under', null, help ? h('span.help', null, help) : h('span'), count)));
}

// Não deixa o texto passar do limite: corta o que passou (contando letras, não bytes).
function capInput(el, max) {
  const chars = [...el.value];
  const extra = chars.length - max;
  if (extra <= 0) return;
  // tira o excesso logo antes do cursor (o que acabou de ser digitado ou colado)
  const cursor = [...el.value.slice(0, el.selectionStart ?? el.value.length)].length;
  const end = Math.max(cursor, extra);
  chars.splice(end - extra, extra);
  el.value = chars.join('');
  const caret = chars.slice(0, end - extra).join('').length;
  el.setSelectionRange(caret, caret);
  el.classList.add('full');
  setTimeout(() => el.classList.remove('full'), 600);
  toast(t('limitReached', { max }));
}

function row(label, content) {
  return h('div.row', null, h('div.rowlabel', null, label), h('div.rowbody', null, content));
}

function heading(key, ic) {
  return h('h2.sect', null, icon(ic), ' ', t(key));
}

// ---------------------------------------------------------------- preset

function renderPresetSec() {
  const p = state.preset;
  const idInput = h('input.input', { type: 'text', 'data-focus': 'preset:id', spellcheck: false });
  idInput.value = p.id || '';
  const idHelp = h('span.help');
  const updId = () => {
    const ok = ID_RE.test(idInput.value) && idInput.value.length <= LIMITS.id && idInput.value !== 'legacy';
    idInput.classList.toggle('bad', !ok);
    idHelp.textContent = t('fileNameHelp', { file: (idInput.value || '…') + '.json' });
  };
  idInput.addEventListener('input', () => { capInput(idInput, LIMITS.id); p.id = idInput.value; updId(); changed(); });
  updId();

  const iconRow = h('div.iconpick', null,
    h(`button.ipick${!p.icon ? '.on' : ''}`, { type: 'button', 'data-focus': 'preset:icon', onclick: () => { delete p.icon; changed(); renderPresetSec(); } }, t('noIcon')),
    // Ícone só de preset (ex.: o brilho de dd-bug): aparece só quando o preset já usa.
    PRESET_ICONS.includes(p.icon) ? h('button.ipick.on', {
      type: 'button', title: iconName(p.icon), 'aria-label': iconName(p.icon), html: presetIcon(p.icon),
    }) : null,
    ICON_CHOICES.map((k) => h(`button.ipick${p.icon === k ? '.on' : ''}`, {
      type: 'button', title: iconName(k), 'aria-label': iconName(k),
      onclick: () => { p.icon = k; changed(); renderPresetSec(); }, html: marginIcon(k),
    })));


  // Em que idioma a pessoa escreve: a lista do KOReader. No arquivo vai o código de 2 letras.
  const langSel = h('select.input', { 'data-focus': 'preset:lang', id: 'langq' },
    LANGS.map((l, i) => h('option', { value: i, selected: i === state.langOpt }, l.name)));
  langSel.addEventListener('change', () => {
    const i = Number(langSel.value);
    const from = state.lang, to = LANGS[i].code;
    const have = allLangs(p);
    if (from !== to && have.includes(from) && !have.includes(to)
      && confirm(t('langMoveAsk', { from: langName(from), to: langName(to) }))) moveLang(p, from, to);
    chooseLang(i);
    renderAll();
  });

  fill(S.preset,
    heading('secPreset', 'sparkle'),
    h('div.langq', null,
      h('label', { for: 'langq' }, h('b', null, t('langQ'))),
      langSel,
      h('span.help', null, t('langHelp', { code: state.lang }))),
    textField({ label: t('presetName'), get: () => p, field: 'name', required: true, focus: 'preset:name', ph: phPresetName(state.lang), oneName: true }),
    textField({ label: t('presetDesc'), help: t('presetDescHelp'), get: () => p, field: 'description', area: true, focus: 'preset:description' }),
    row(t('authorTitle'), authorBlock()),
    row(t('presetIcon'), h('div', null, iconRow,
      PRESET_ICONS.includes(p.icon) ? h('p.help', null, t('iconOwn', { name: iconName(p.icon) }))
        : null)),
    row(t('fileName'), h('div', null,
      h('div.inline', null, idInput, button(t('fromName'), {
        kind: 'ghost sm', onclick: () => { idInput.value = slugify(presetName(p, state.lang)); idInput.dispatchEvent(new Event('input')); },
      })),
      h('div.under', null, idHelp))));
}

// Autoria. Preset aberto com "author": fica travado e a pessoa só acrescenta o apelido dela
// no fim do "feat". Sem "author": o campo é livre.
function authorBlock() {
  const p = state.preset;
  const shows = h('p.credit');
  const upd = () => {
    const c = creditOf(p);
    fill(shows, c ? [h('span.help', null, t('creditShows')), ' ', h('b', null, t('byCredit', { credit: c }))] : null);
  };
  const input = h('input.input.nick', { type: 'text', 'data-focus': 'preset:author', placeholder: t('authorPh'), spellcheck: false, autocomplete: 'off' });
  const count = h('span.count');
  const cnt = () => { count.textContent = `${[...input.value.trim()].length} / ${LIMITS.author}`; };
  let out;
  if (state.authorLock) {
    input.value = state.myNick;
    input.addEventListener('input', () => {
      capInput(input, LIMITS.author);
      state.myNick = input.value;
      const nick = input.value.trim();
      const feat = [...state.featLock];
      if (nick && nick !== state.authorLock && !feat.includes(nick)) feat.push(nick);
      setAuthorship(p, state.authorLock, feat);
      cnt(); upd(); changed();
    });
    out = h('div.authorbox', null,
      h('p.lockline', null, icon('lock'), ' ', h('b', null, t('byCredit', { credit: state.authorLock })), ' ', h('span.help', null, t('authorLocked'))),
      h('label.help', null, t('featLabel')),
      input,
      h('div.under', null, h('span.help', null, t('featHelp'), ' ', t('authorTip')), count),
      shows);
  } else {
    input.value = typeof p.author === 'string' ? p.author : '';
    input.addEventListener('input', () => {
      capInput(input, LIMITS.author);
      setAuthorship(p, input.value.trim(), featList(p));
      cnt(); upd(); changed();
    });
    const blank = state.origin === 'blank';
    out = h('div.authorbox', null,
      blank ? h('p.authorq', null, h('b', null, t('authorQ'))) : null,
      input,
      h('div.under', null, h('span.help', null, t('authorTip')), count),
      blank ? h('p.help', null, t('authorBlank')) : null,
      shows);
  }
  cnt(); upd();
  return out;
}

// ---------------------------------------------------------------- categorias

function typeTitle(tp) {
  return typeName(tp, state.lang);
}

function selectType(tp) {
  state.selType = tp;
  state.selColor = null;
  renderTypesSec();
  renderLabelsSec();
  refresh();
}

function renderTabBar() {
  if (!S.tabbar) return;
  const p = state.preset;
  fill(S.tabbar, 
    typesByTab(p).map((tp) => h(`button.etab${tp === state.selType ? '.on' : ''}${isEnabled(tp) ? '' : '.off'}`, {
      type: 'button', onclick: () => selectType(tp),
    }, typeTitle(tp))),
    freeSlots(p).length ? h('button.etab.add', {
      type: 'button', onclick: () => { const tp = addType(p); changed(); selectType(tp); },
    }, icon('plus'), t('addType')) : null);
}

function renderTypesSec() {
  const p = state.preset;
  S.tabbar = h('div.etabs', { role: 'tablist' });
  const body = h('div.tabbody');
  fill(S.types, heading('secTypes', 'squares-four'), S.tabbar, body);
  renderTabBar();
  const tp = state.selType;
  if (!tp || !p.types.includes(tp)) { state.selType = typesByTab(p)[0] || null; if (state.selType) renderTypesSec(); return; }

  // ligada
  const on = h('input.switch', { type: 'checkbox', checked: isEnabled(tp), role: 'switch' });
  const onHelp = h('span.help', null, isEnabled(tp) ? t('typeOnHelp') : t('typeOffHelp'));
  on.addEventListener('change', () => { tp.enabled = on.checked; onHelp.textContent = on.checked ? t('typeOnHelp') : t('typeOffHelp'); changed(); });

  // guardada como
  const slotSel = h('select.input', { 'data-focus': 'type:slot' }, SLOTS.map(({ slot, native }) => {
    const owner = p.types.find((x) => x !== tp && x.slot === slot);
    return h('option', { value: slot, selected: tp.slot === slot, disabled: !!owner },
      maskName(native) + (owner ? ' ' + t('storedTaken', { name: typeTitle(owner) }) : ''));
  }));
  slotSel.addEventListener('change', () => { changeSlot(tp, Number(slotSel.value)); changed(); renderTypesSec(); });

  // disfarce
  const drawBtn = h('button.chooser', { type: 'button', 'data-focus': 'type:mask', onclick: () => chooseMask(tp) },
    h('span.sample', { html: drawn(esc(t('ouch')), maskOf(tp), SAMPLE_HEX) }),
    h('span', null, maskName(maskOf(tp))),
    h('span.caret', null, t('change'), icon('caret-down')));

  const order = typesByTab(p);
  const idx = order.indexOf(tp);
  fill(body, 
    row(t('typeOn'), h('label.toggle', null, on, onHelp)),
    textField({ label: t('typeName'), help: t('typeNamePhHelp', { ph: phTypeName(maskOf(tp), state.lang) }), get: () => tp, field: 'name', required: true, max: LIMITS.typeName, focus: 'type:name', ph: phTypeName(maskOf(tp), state.lang), isDefault: typeNameIsDefault }),
    textField({ label: t('typeText'), help: t('typeTextHelp'), get: () => tp, field: 'explanation', area: true, max: LIMITS.explanation, focus: 'type:explanation' }),
    row(t('mask'), h('div', null, drawBtn, maskOf(tp) === 'none' ? h('p.warnnote', null, icon('info'), ' ', t('maskNoneNote')) : null,
      NEW_MASKS.includes(maskOf(tp)) ? h('div.under', null, h('span.help', null, t('maskNewNote'))) : null)),
    row(t('margin'), marginEditor(tp)),
    row(t('storedAs'), h('div', null, slotSel, h('div.under', null, h('span.help', null, t('storedAsHelp'))))),
    h('div.typeactions', null,
      button('', { icon: 'caret-left', kind: 'ghost sm', title: t('moveLeft'), disabled: idx <= 0, onclick: () => { moveTab(p, tp, -1); changed(); renderTypesSec(); } }),
      button('', { icon: 'caret-right', kind: 'ghost sm', title: t('moveRight'), disabled: idx >= order.length - 1, onclick: () => { moveTab(p, tp, 1); changed(); renderTypesSec(); } }),
      h('span.spacer'),
      button(t('removeType'), {
        icon: 'trash', kind: 'ghost sm', disabled: p.types.length <= 1,
        onclick: () => {
          if (!confirm(t('removeTypeAsk', { name: typeTitle(tp) }))) return;
          removeType(p, tp); state.selType = typesByTab(p)[0]; changed(); renderTypesSec(); renderLabelsSec(); refresh();
        },
      })));
}

function chooseMask(tp) {
  const color = SAMPLE_HEX;
  const native = nativeMask(tp.slot);
  const grid = h('div.dgrid', null, MASKS.map((d) => h(`button.dcell${maskOf(tp) === d ? '.on' : ''}`, {
    type: 'button',
    onclick: () => { tp.mask = d; changed(); dlg.close(); renderTypesSec(); },
  }, h('span.dsample', { html: drawn(esc(t('ouch')), d, color) }),
  h('span.dname', null, h('b', null, maskName(d)), d === native ? h('small', null, t('nativeMark')) : null))));
  const dlg = openDialog(t('chooseMask', { name: typeTitle(tp) }),
    h('div', null, h('p.help', null, t('chooseMaskHelp', { stored: maskName(native) })), grid));
}

function marginEditor(tp) {
  const m = tp.margin && typeof tp.margin === 'object' ? tp.margin : { kind: 'none' };
  const kind = m.kind || 'none';
  const set = (nm) => { tp.margin = nm; changed(); renderTypesSec(); };
  const keepColor = (nm) => (m.color === 'label' ? { ...nm, color: 'label' } : nm);
  const seg = h('div.seg', { 'data-focus': 'type:margin' },
    [['none', t('marginNone')], ['icon', t('marginIcon')], ['tag', t('marginTag')]].map(([k, lab]) => h(`button${kind === k ? '.on' : ''}`, {
      type: 'button',
      onclick: () => {
        if (k === kind) return;
        if (k === 'none') set({ kind: 'none' });
        if (k === 'icon') set(keepColor({ kind: 'icon', icon: 'star' }));
        if (k === 'tag') set(keepColor({ kind: 'tag', text: 'Lor' }));
      },
    }, lab)));
  const out = h('div.margined', null, seg);
  if (kind === 'icon') {
    const own = typeof m.icon === 'string' && (m.icon.startsWith('my:') || m.icon.startsWith('file:'));
    out.append(h('div.iconpick', null, ICON_CHOICES.map((k) => h(`button.ipick${m.icon === k ? '.on' : ''}`, {
      type: 'button', title: iconName(k), 'aria-label': iconName(k), html: marginIcon(k),
      onclick: () => { m.icon = k; tp.margin = m; changed(); renderTypesSec(); },
    }))));
    if (own) out.append(h('p.help', null, t('marginOwn', { name: m.icon.replace(/^my:|^file:/, '') })));
    out.append(ownIconHelp());
  }
  if (kind === 'tag') {
    const tag = h('input.input.tag', { type: 'text', value: m.text || '', 'aria-label': t('marginTag') });
    tag.value = m.text || '';
    const count = h('span.count');
    const upd = () => { const n = charCount(tag.value); count.textContent = `${n} / ${LIMITS.tag}`; const bad = n > LIMITS.tag || n === 0; count.classList.toggle('bad', bad); tag.classList.toggle('bad', bad); };
    tag.addEventListener('input', () => { capInput(tag, LIMITS.tag); m.text = tag.value; tp.margin = m; upd(); changed(); });
    upd();
    out.append(h('div.inline', null, tag, h('span.help', null, t('marginTagHelp')), count));
  }
  if (kind === 'icon' || kind === 'tag') {
    const c = h('input', { type: 'checkbox', checked: m.color === 'label' });
    c.addEventListener('change', () => { if (c.checked) m.color = 'label'; else delete m.color; tp.margin = m; changed(); });
    out.append(h('label.check', null, c, ' ', t('marginColor')));
  }
  return out;
}

// Aviso: ícone próprio só dá pra pôr direto no aparelho.
function ownIconHelp() {
  return h('details.ownicon', null,
    h('summary', null, icon('info'), ' ', t('ownTitle')),
    h('p', null, t('ownText')),
    h('ol', null,
      h('li', null, t('ownStep1')),
      h('li', null, ...splitWith(t('ownStep2'), '{path}', h('code', null, 'koreader/konnotation/icons'))),
      h('li', null, ...splitWith(t('ownStep3'), '{menu}', h('b', null, t('ownMenu')))),
      h('li', null, t('ownStep4'))),
    h('p.help', null, t('ownShare')));
}

// ---------------------------------------------------------------- rótulos

function renderPills() {
  if (!S.pills) return;
  const tp = state.selType;
  if (!tp) { fill(S.pills, ); return; }
  fill(S.pills, ...COLORS.map(({ key, hex }) => {
    const l = labelFor(tp, key);
    const name = l ? labelName(l, state.lang) : '';
    const off = l && l.enabled === false;
    return h(`button.epill${key === state.selColor ? '.on' : ''}${l ? '' : '.empty'}${off ? '.off' : ''}`, {
      type: 'button', style: l ? { background: hex } : { '--c': hex },
      title: off ? `${colorName(key)} · ${t('labelOffShort')}` : colorName(key),
      onclick: () => { state.selColor = key; renderLabelsSec(); refresh(); },
    }, l ? name : h('span', null, h('i.dot', { style: { background: hex } }), '+ ', colorName(key)));
  }));
}

// Categorias acima dos rótulos: acompanham o nome que a pessoa está escrevendo.
function renderChips() {
  if (!S.chips) return;
  fill(S.chips, typesByTab(state.preset).map((x) => h(`button.chip${x === state.selType ? '.on' : ''}`, {
    type: 'button', onclick: () => selectType(x),
  }, typeTitle(x))));
}

function renderLabelsSec() {
  const tp = state.selType;
  S.pills = h('div.epills');
  if (!tp) { fill(S.labels, heading('secLabels', 'tag')); return; }
  if (!state.selColor || !COLORS.some((c) => c.key === state.selColor)) {
    const first = (tp.labels || []).find((l) => l && l.color in COLOR_HEX);
    state.selColor = first ? first.color : 'red';
  }
  const color = state.selColor;
  S.chips = h('div.chips');

  const get = () => labelFor(tp, color);
  const create = () => addLabel(tp, color);
  const l = get();
  const box = h('div.labelbox', null,
    h('div.lbhead', null, h('i.dot.big', { style: { background: COLOR_HEX[color] } }), h('b', null, colorName(color)), h('span.spacer'),
      l ? button(t('removeLabel'), { icon: 'trash', kind: 'ghost sm', onclick: () => { removeLabel(tp, l); changed(); renderLabelsSec(); refresh(); } }) : null),
    l && l.enabled === false ? h('p.help', null, icon('eye-slash'), ' ', t('labelOff')) : null,
    l ? null : h('p.help', null, t('emptyColor'), ' ',
      button(t('addLabel'), { icon: 'plus', kind: 'ghost sm', onclick: () => { create(); changed(); renderLabelsSec(); refresh(); } })),
    textField({ label: t('labelName'), get, create, field: 'label', required: true, max: LIMITS.label, focus: 'label:label', ph: phLabelName(color, state.lang) , isDefault: labelNameIsDefault }),
    textField({ label: t('labelText'), help: t('labelTextHelp'), get, create, field: 'support', area: true, max: LIMITS.support, focus: 'label:support' }));

  fill(S.labels, heading('secLabels', 'tag'), S.chips, h('p.help', null, t('labelsHelp')), S.pills, box);
  renderChips();
  renderPills();
}

// ---------------------------------------------------------------- traduções

const trKey = (at) => [at.type ? typesByTab(state.preset).indexOf(at.type) : 'p', at.color || '', at.field || 'name'].join(':');

function renderTransSec() {
  const p = state.preset;
  const yes = button(t('transYes'), { kind: state.trans === true ? 'dark sm' : 'sm', onclick: () => { state.trans = true; persist(); renderTransSec(); } });
  const no = button(t('transNo'), { kind: state.trans === false ? 'dark sm' : 'sm', onclick: () => { state.trans = false; persist(); renderTransSec(); } });
  const head = [heading('secTrans', 'translate'),
    h('div.transq', null, h('p', null, h('b', null, t('transQ'))), h('p.help', null, t('transHelp')), h('div.inline', null, yes, no))];
  if (state.trans !== true) {
    fill(S.trans, ...head, state.trans === false ? h('p.help', null, t('transNoDone')) : null);
    return;
  }
  const others = allLangs(p).filter((l) => l !== state.lang);
  if (state.transLang === state.lang) state.transLang = null;
  if (!state.transLang && others.length) state.transLang = others[0];
  const tl = state.transLang;

  const pick = h('select.input', null,
    h('option', { value: '', selected: !tl }, t('transPick')),
    LANGS.map((l, i) => h('option', { value: i, selected: !!tl && LANGS.findIndex((x) => x.code === tl) === i }, l.name)));
  pick.addEventListener('change', () => {
    if (pick.value === '') return;
    const code = LANGS[Number(pick.value)].code;
    if (code === state.lang) { toast(t('transSame')); renderTransSec(); return; }
    state.transLang = code; renderTransSec();
  });
  const chips = others.length ? h('div.chips', null, h('span.help', null, t('transHas')),
    others.map((l) => h(`button.chip${l === tl ? '.on' : ''}`, { type: 'button', onclick: () => { state.transLang = l; renderTransSec(); } }, langName(l)))) : null;

  if (!tl) { fill(S.trans, ...head, row(t('transTo'), pick), chips); return; }

  // um campo por texto: o original (no idioma em que a pessoa escreve) e a tradução
  const list = h('div.trlist');
  let total = 0, done = 0;
  let lastType;
  for (const slot of textSlots(p)) {
    const { owner, field, type, label } = slot;
    if (!type && field === 'name') continue; // o nome do preset é um só: não tem tradução
    const isName = field === 'name' || field === 'label';
    // nome que a pessoa não mudou: o par da lista já tem inglês e português; aqui ele aparece em branco
    const auto = (field === 'name' && type && typeNameIsDefault(owner)) || (field === 'label' && labelNameIsDefault(owner));
    if (auto) continue;
    const orig = (auto ? '' : textIn(owner[field], state.lang))
      || (field === 'name' && !type ? phPresetName(state.lang) : field === 'name' ? phTypeName(maskOf(type), state.lang) : field === 'label' ? phLabelName(label.color, state.lang) : '');
    const cur = auto ? '' : textIn(owner[field], tl);
    if (!isName && !orig && !cur) continue; // texto opcional que nem existe no original
    if (type !== lastType) {
      list.append(h('h3.trhead', null, type ? typeTitle(type) : t('trPreset')));
      lastType = type;
    }
    total++; if (cur) done++;
    const max = field === 'name' ? (type ? LIMITS.typeName : LIMITS.text) : field === 'label' ? LIMITS.label
      : field === 'explanation' ? LIMITS.explanation : field === 'support' ? LIMITS.support : LIMITS.text;
    const what = label ? `${t('trLabel', { color: colorName(label.color) })} · ${t(field === 'label' ? 'labelName' : 'labelText')}`
      : type ? t(field === 'name' ? 'typeName' : 'typeText') : t(field === 'name' ? 'presetName' : 'presetDesc');
    const long = field === 'explanation' || field === 'description' || field === 'support';
    const input = long ? h('textarea.input', { rows: 2 }) : h('input.input', { type: 'text' });
    input.value = cur;
    input.dataset.tr = trKey({ type, color: label && label.color, field });
    const count = h('span.count', null, `${charCount(cur)} / ${max}`);
    input.addEventListener('input', () => {
      capInput(input, max);
      // traduziu um nome de exemplo: ele vira nome escrito, com o par de agora nos outros idiomas
      if (auto && input.value && (field === 'name' ? typeNameIsDefault(owner) : labelNameIsDefault(owner))) {
        owner[field] = field === 'name' ? typePair(maskOf(owner)) : labelPair(owner.color);
      }
      setText(owner, field, tl, input.value, { required: isName });
      count.textContent = `${charCount(input.value)} / ${max}`;
      changed();
    });
    list.append(h('div.tritem', null,
      h('div.trwhat', null, what),
      h('div.trorig', null, h('small', null, t('transOrig', { lang: langName(state.lang) })), ' ', orig || h('i', null, t('transEmpty'))),
      input, h('div.under', null, h('span'), count)));
  }
  fill(S.trans, ...head, row(t('transTo'), pick), chips,
    h('div.trbar', null, h('b', null, langName(tl)), h('span.help', null, t('transCount', { n: done, total })), h('span.spacer'),
      others.includes(tl) ? button(t('transRemove'), {
        icon: 'trash', kind: 'ghost sm', onclick: () => {
          if (!confirm(t('transRemoveAsk', { lang: langName(tl) }))) return;
          removeLang(p, tl); state.transLang = null; changed(); renderNotes(); renderTransSec();
        },
      }) : null),
    list);
}

// ---------------------------------------------------------------- prévia

function renderPreviewSec() {
  const seg = h('div.seg', null,
    h(`button${state.gray ? '' : '.on'}`, { type: 'button', onclick: () => { state.gray = false; setPref('gray', false); renderPreviewSec(); } }, icon('palette'), t('color')),
    h(`button${state.gray ? '.on' : ''}`, { type: 'button', onclick: () => { state.gray = true; setPref('gray', true); renderPreviewSec(); } }, icon('circle-half'), t('gray')));
  fill(S.preview, 
    h('div.prevhead', null, h('h2.sect', null, icon('book-open'), ' ', t('secPreview')), seg),
    renderPreview({
      preset: state.preset, lang: state.lang, selType: state.selType, selColor: state.selColor, gray: state.gray,
      onTab: (tp) => selectType(tp),
      onPill: (c) => { state.selColor = c; renderLabelsSec(); refresh(); },
    }),
    h('p.help', null, icon('hand-tap'), ' ', t('tapHint')));
}

// ---------------------------------------------------------------- conferir e salvar

function renderCheck() {
  const issues = validate(state.preset, state.lang);
  const errors = issues.filter((i) => i.level === 'error');
  const warns = issues.filter((i) => i.level === 'warn');
  const item = (i) => h(`div.issue.${i.level}`, null, icon(i.level === 'error' ? 'warning-circle' : 'info'),
    h('span', null, message(i)), i.at ? h('button.go', { type: 'button', onclick: () => goTo(i) }, t('goThere')) : null);
  fill(S.check, 
    h('h2.sect', null, icon('list-checks'), ' ', t('secCheck')),
    errors.length
      ? h('div.banner.bad', null, icon('warning-circle'), t('nErrors', { n: errors.length }))
      : h('div.banner.ok', null, icon('check-circle'), t('allGood')),
    h('div.issues', null, errors.map(item)),
    warns.length ? h('div.banner.warn', null, icon('info'), t('nWarns', { n: warns.length })) : null,
    h('div.issues', null, warns.map(item)),
    h('div.savebox', null, button(t('save') + ` (${(state.preset.id || '…')}.json)`, { icon: 'download-simple', kind: 'dark wide', onclick: save })));
}

function focusKey(at) {
  if (at.color) return 'label:' + (at.field || 'label');
  if (at.type) return 'type:' + (at.field || 'name');
  return 'preset:' + (at.field || 'name');
}

function goTo(issue) {
  const at = issue.at;
  if (at.type) state.selType = at.type;
  if (at.color) state.selColor = at.color;
  if (at.lang && at.lang !== state.lang) {
    // problema numa tradução: abre as traduções nesse idioma
    state.trans = true; state.transLang = at.lang;
    renderAll();
    showStep(TRANS);
    const el = S.trans.querySelector(`[data-tr="${trKey(at)}"]`) || S.trans;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el !== S.trans) el.focus({ preventScroll: true });
    return;
  }
  renderAll();
  const key = focusKey(at);
  const step = key.startsWith('label') || key === 'type:labels' ? 2 : key.startsWith('type') ? 1 : 0;
  showStep(step);
  const el = S.root.querySelector(`[data-focus="${key}"]`) || (key === 'type:labels' ? S.pills : null);
  if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.focus({ preventScroll: true }); }
}

function save() {
  const errors = errorsOnly(validate(state.preset, state.lang));
  if (errors.length) { toast(t('cantSave')); showStep(CHECK, true); return; }
  persist(true);
  const file = state.preset.id + '.json';
  // nomes em branco vão com o nome de exemplo
  const url = URL.createObjectURL(new Blob([toJSON(withDefaults(state.preset, state.lang))], { type: 'application/json' }));
  const a = h('a', { href: url, download: file });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  const code = (s) => h('code', null, s);
  const dlg = openDialog(t('savedTitle', { file }), h('div.saved-info', null,
    h('p', null, t('savedText')),
    h('ol', null,
      h('li', null, t('savedStep1')),
      h('li', null, ...splitWith(t('savedStep2'), '{path}', code('koreader/konnotation/presets'))),
      h('li', null, t('savedStep3'))),
    h('p.help', null, ...splitWith(t('savedOr'), '{menu}', h('b', null, t('savedMenu')))),
    h('div.dlg-foot', null, button(t('ok'), { kind: 'dark', onclick: () => dlg.close() }))));
}

// "Abra a pasta {path} e..." -> ["Abra a pasta ", <code>, " e..."]
function splitWith(text, token, node) {
  const raw = text.includes(token) ? text : text.replace(/\{\w+\}/, token);
  const [a, b] = raw.split(token);
  return [a, node, b ?? ''];
}

// ---------------------------------------------------------------- passo a passo (celular)

function applyWizard() {
  const wiz = mq.matches;
  document.body.classList.toggle('wizard', wiz);
  if (!wiz) { fill(S.stepper, ); fill(S.wiznav, ); return; }
  showStep(state.step);
}

// Problemas de tamanho que estão neste passo (vêm de um arquivo aberto, por exemplo).
const SIZE_CODES = ['textLong', 'textHuge', 'marginTag', 'idLong', 'authorLong', 'featLong'];
function stepOf(at) {
  if (at.lang && at.lang !== state.lang) return TRANS;
  const key = focusKey(at);
  return key.startsWith('label') ? 2 : key.startsWith('type') ? 1 : 0;
}
function nextStep() {
  const here = errorsOnly(validate(state.preset, state.lang))
    .filter((i) => SIZE_CODES.includes(i.code) && i.at && stepOf(i.at) <= state.step);
  if (here.length) { toast(message(here[0])); goTo(here[0]); return; }
  showStep(state.step + 1);
}

function showStep(n, scrollIfDesktop = false) {
  if (!mq.matches) {
    if (scrollIfDesktop) S.check.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  state.step = Math.max(0, Math.min(STEPS.length - 1, n));
  document.body.dataset.step = state.step;
  for (const s of [S.preset, S.types, S.labels, S.trans, S.preview, S.check]) {
    s.classList.toggle('current', Number(s.dataset.step) === state.step);
  }
  fill(S.stepper, 
    h('div.dots', null, STEPS.map((_, i) => h(`button.dotbtn${i === state.step ? '.on' : ''}${i < state.step ? '.done' : ''}`, {
      type: 'button', 'aria-label': t(STEPS[i]), onclick: () => showStep(i),
    }))),
    h('div.steptitle', null, h('small', null, t('step', { n: state.step + 1, total: STEPS.length })), h('b', null, t(STEPS[state.step]))));
  fill(S.wiznav, 
    button('‹ ' + t('back'), { onclick: () => (state.step === 0 ? goHome() : showStep(state.step - 1)) }),
    state.step < STEPS.length - 1
      ? button(t('next') + ' ›', { kind: 'dark', onclick: nextStep })
      : button(t('save'), { kind: 'dark', icon: 'download-simple', onclick: save }));
  window.scrollTo({ top: 0 });
}
