// Tela "Começar": em branco, a partir de um pronto, abrir arquivo, continuar rascunho.

import { h, icon, button, toast, ago, fill } from '../ui.js';
import { t, uiLang } from '../i18n.js';
import { listDrafts, deleteDraft } from '../storage.js';
import { blankPreset, textShown, typesByTab, typeName, presetName, creditOf } from '../model.js';
import { LANGS, langIndexFor } from '../schema.js';
import { openPreset, openDraft } from '../state.js';
import { presetIcon } from '../icons.js';

let builtinCache = null;

// O Vanilla+ tem o mesmo conteúdo do preset em branco: na tela, os dois são uma opção só
// ("Começar em branco · Vanilla+", como no plugin). Ele continua em presets/index.json.
const SAME_AS_BLANK = 'vanilla-plus.json';

async function loadBuiltins() {
  if (builtinCache) return builtinCache;
  const list = await (await fetch('presets/index.json')).json();
  builtinCache = await Promise.all(list.map(async (file) => ({ file, preset: await (await fetch('presets/' + file)).json() })));
  return builtinCache;
}

// Abre o texto de um arquivo. Devolve o preset ou mostra o motivo.
export function presetFromText(text) {
  let data;
  try { data = JSON.parse(text); } catch { toast(t('loadFail', { why: t('notJson') })); return null; }
  if (!data || typeof data !== 'object' || Array.isArray(data) || !Array.isArray(data.types)) {
    toast(t('loadFail', { why: t('notPreset') }));
    return null;
  }
  return data;
}

export function renderStart(root, go) {
  const lang = uiLang();
  const open = (preset, origin) => { openPreset(preset, origin); go('edit'); };

  // --- em branco
  const blank = h('div.card.comecar', null,
    h('div.big', null, icon('file-plus')),
    h('h3', null, t('blankTitle')),
    h('p', null, t('blankText')),
    h('div.card-foot', null, button(t('blankBtn'), { kind: 'dark', onclick: () => open(blankPreset(LANGS[langIndexFor(navigator.language)].code), 'blank') })));

  // --- prontos
  const list = h('div.list', null, h('div.muted', null, '…'));
  const ready = h('div.card.escolher', null,
    h('div.big', null, icon('books')),
    h('h3', null, t('builtinTitle')),
    h('p', null, t('builtinText')),
    list);
  loadBuiltins().then((items) => {
    fill(list, ...items.filter(({ file }) => file !== SAME_AS_BLANK).map(({ file, preset }) => {
      const cats = typesByTab(preset).map((x) => typeName(x, lang)).join(' · ');
      const ic = preset.icon ? presetIcon(preset.icon) : '';
      return h('button.item', {
        type: 'button',
        onclick: () => open(JSON.parse(JSON.stringify(preset)), 'builtin:' + file),
      }, h('span.icw', { html: ic || '' }), h('span', null, textShown(preset.name, lang),
        creditOf(preset) ? h('small.by', null, t('byCredit', { credit: creditOf(preset) })) : null,
        h('small', null, cats)));
    }));
  }).catch(() => fill(list, h('div.muted', null, t('loadFail', { why: t('fetchFail') }))));

  // --- arquivo
  const input = h('input', { type: 'file', accept: '.json,application/json', hidden: true });
  const readFile = (file) => {
    if (!file) return;
    file.text().then((txt) => { const p = presetFromText(txt); if (p) open(p, 'file:' + file.name); });
  };
  input.addEventListener('change', () => readFile(input.files[0]));
  const drop = h('label.drop', null, input, icon('folder-open', 'ic lg'),
    h('span', null, t('fileDrop')), h('span', null, t('fileOr'), ' ', h('u', null, t('fileChoose'))));
  drop.addEventListener('dragover', (e) => { e.preventDefault(); drop.classList.add('over'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('over'));
  drop.addEventListener('drop', (e) => { e.preventDefault(); drop.classList.remove('over'); readFile(e.dataTransfer.files[0]); });
  const fileCard = h('div.card.abrir', null,
    h('div.big', null, icon('folder-open')),
    h('h3', null, t('fileTitle')),
    h('p', null, t('fileText')),
    drop);

  // --- rascunhos
  const drafts = listDrafts().slice(0, 3);
  const resume = drafts.map((d) => h('div.resume', null,
    icon('cloud-check'),
    h('div.txt', null, h('b', null, d.preset ? presetName(d.preset, lang) : '?'),
      h('small', null, t('resumeSaved', { when: ago(d.updated) }))),
    button(t('forget'), {
      kind: 'ghost sm', icon: 'trash', onclick: () => {
        if (confirm(t('forgetAsk', { name: textShown(d.preset && d.preset.name, lang) }))) { deleteDraft(d.key); renderStart(root, go); }
      },
    }),
    button(t('resumeBtn'), { onclick: () => { if (openDraft(d.key)) go('edit'); } })));

  fill(root, h('main.start', null,
    h('h1', null, t('startTitle')),
    h('p.lead', null, t('startLead')),
    drafts.length ? h('section.resumes', null, h('h2.sect', null, t('resumeTitle')), resume) : null,
    h('div.cards', null, blank, ready, fileCard),
    h('p.note', null, icon('info'), ' ', t('privacy'))));
}
