// O que está aberto agora: o preset, o rascunho e as escolhas da tela.

import { saveDraft, loadDraft } from './storage.js';
import { allLangs, typesByTab, cleanPreset, authorOf, featList } from './model.js';
import { LANGS, langIndexFor } from './schema.js';

export const state = {
  draftKey: null,  // chave do rascunho no navegador
  preset: null,    // o objeto do JSON, editado no lugar
  lang: 'pt',      // código do idioma em que a pessoa está escrevendo
  langOpt: 0,      // qual linha da lista de idiomas (Português ou Português do Brasil...)
  trans: null,     // traduções: null (não respondeu), false (não quer), true (quer)
  transLang: null, // código do idioma que está traduzindo
  cleaned: [],     // campos antigos tirados ao abrir
  origin: '',      // de onde veio: blank, builtin:..., file:...
  authorLock: null,// "author" que o preset já tinha ao abrir: fica travado
  featLock: [],    // "feat" que o preset já tinha ao abrir
  myNick: '',      // apelido que a pessoa acrescentou no "feat"
  selType: null,   // categoria aberta no editor (o próprio objeto)
  selColor: null,  // cor aberta nos rótulos
  gray: false,     // prévia em tons de cinza
  step: 0,         // passo, no celular
};

// Idioma para escrever: o do navegador, se o preset tiver (ou se ainda não tiver texto nenhum);
// senão inglês; senão o primeiro que houver.
function pickLang(preset) {
  const langs = allLangs(preset);
  const nav = langIndexFor(navigator.language);
  if (langs.length === 0 || langs.includes(LANGS[nav].code)) return nav;
  const code = langs.includes('en') ? 'en' : langs[0];
  const i = LANGS.findIndex((l) => l.code === code);
  return i < 0 ? 0 : i;
}

function setLangOpt(i) {
  state.langOpt = i;
  state.lang = LANGS[i].code;
}

export function openPreset(preset, origin) {
  state.cleaned = cleanPreset(preset);
  state.preset = preset;
  state.origin = origin || '';
  state.authorLock = authorOf(preset) || null;
  state.featLock = featList(preset);
  state.myNick = '';
  setLangOpt(pickLang(preset));
  state.trans = allLangs(preset).some((l) => l !== state.lang) ? true : null;
  state.transLang = null;
  state.draftKey = saveDraft(null, preset, meta({ origin }));
  resetSelection();
}

export function openDraft(key) {
  const d = loadDraft(key);
  if (!d) return false;
  state.cleaned = cleanPreset(d.preset);
  state.preset = d.preset;
  state.origin = d.origin || '';
  state.authorLock = d.authorLock !== undefined ? d.authorLock : (authorOf(d.preset) || null);
  state.featLock = Array.isArray(d.featLock) ? d.featLock : featList(d.preset);
  state.myNick = d.myNick || '';
  const i = Number.isInteger(d.langOpt) && LANGS[d.langOpt] ? d.langOpt
    : LANGS.findIndex((l) => l.code === d.lang);
  setLangOpt(i >= 0 ? i : pickLang(d.preset));
  state.trans = d.trans ?? (allLangs(d.preset).some((l) => l !== state.lang) ? true : null);
  state.transLang = null;
  state.draftKey = key;
  resetSelection();
  return true;
}

export function chooseLang(i) {
  setLangOpt(i);
  if (state.transLang === state.lang) state.transLang = null;
  persist(true);
}

export function resetSelection() {
  state.selType = typesByTab(state.preset)[0] || null;
  state.selColor = null;
  state.step = 0;
}

const meta = (extra = {}) => ({
  lang: state.lang, langOpt: state.langOpt, trans: state.trans,
  authorLock: state.authorLock, featLock: state.featLock, myNick: state.myNick, ...extra,
});

let timer;
export function persist(now = false) {
  clearTimeout(timer);
  const run = () => { if (state.preset) saveDraft(state.draftKey, state.preset, meta()); };
  if (now) run(); else timer = setTimeout(run, 400);
}

window.addEventListener('beforeunload', () => persist(true));
