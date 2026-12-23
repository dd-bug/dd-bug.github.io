// Começo da página: idioma, rotas e telas.
// Rotas pelo endereço (#/ e #/editar). Mais tarde: #/biblioteca, #/comparar, links de compartilhar.

import { h, icon, fill } from './ui.js';
import { logo } from './icons.js';

function brandMark() {
  const s = document.createElement('span');
  s.className = 'icw logo';
  s.innerHTML = logo();
  return s;
}
import { t, setUiLang, uiLang } from './i18n.js';
import { getPref, setPref, listDrafts } from './storage.js';
import { state, openDraft, persist } from './state.js';
import { renderStart } from './views/start.js';
import { renderEditor } from './views/editor.js';
import { renderStickers } from './views/stickers.js';

const ROUTES = { start: '#/', edit: '#/editar', stickers: '#/figurinhas' };
const inStickers = () => location.hash === ROUTES.stickers;

const header = h('header.top');
const main = h('div.main');

function renderHeader() {
  // No celular estreito aparece só a sigla (PT/EN); o nome inteiro fica para o leitor de tela.
  const langBtn = (l, label) => h(`button${uiLang() === l ? '.on' : ''}`, {
    type: 'button', 'aria-pressed': uiLang() === l, 'aria-label': label, lang: l,
    onclick: () => { setUiLang(l); setPref('ui', l); route(); },
  }, h('span.full', null, label), h('span.short', { 'aria-hidden': 'true' }, l.toUpperCase()));
  const dark = document.documentElement.dataset.theme === 'dark';
  fill(header,
    h('a.brand', { href: ROUTES.start }, brandMark(), h('b', null, 'KOnnotation Suite')),
    // As duas entradas: presets e figurinhas.
    h('nav.modes', { 'aria-label': t('modesLabel') },
      h(`a${inStickers() ? '' : '.on'}`, { href: ROUTES.start, 'aria-current': inStickers() ? null : 'page' }, icon('swatch'), h('span', null, t('modePresets'))),
      h(`a${inStickers() ? '.on' : ''}`, { href: ROUTES.stickers, 'aria-current': inStickers() ? 'page' : null }, icon('sticker'), h('span', null, t('modeStickers')))),
    h('span.spacer'),
    h('button.themebtn', {
      type: 'button', title: t(dark ? 'themeLight' : 'themeDark'), 'aria-label': t(dark ? 'themeLight' : 'themeDark'),
      onclick: () => { setTheme(dark ? 'light' : 'dark', true); renderHeader(); },
    }, icon(dark ? 'sun' : 'moon')),
    h('div.langs', { role: 'group', 'aria-label': t('pageLang') }, langBtn('pt', 'Português'), langBtn('en', 'English')));
  document.title = `KOnnotation Suite · ${t(inStickers() ? 'modeStickers' : 'modePresets')}`;
}

function go(name) {
  const target = ROUTES[name] || ROUTES.start;
  if (location.hash === target) route(); else location.hash = target;
}

function route() {
  renderHeader();
  window.scrollTo({ top: 0 });
  if (inStickers()) {
    if (state.preset) persist(true);
    document.body.dataset.view = 'stickers';
    document.body.classList.remove('wizard');
    renderStickers(main);
  } else if (location.hash === ROUTES.edit) {
    // Página recarregada no editor: reabre o rascunho mais recente.
    if (!state.preset) {
      const last = listDrafts()[0];
      if (!last || !openDraft(last.key)) { go('start'); return; }
    }
    document.body.dataset.view = 'edit';
    renderEditor(main, go);
  } else {
    if (state.preset) persist(true);
    document.body.dataset.view = 'start';
    document.body.classList.remove('wizard');
    renderStart(main, go);
  }
}

// Tema: o que a pessoa escolheu no botão; sem escolha, acompanha o do aparelho.
const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
function setTheme(theme, remember) {
  document.documentElement.dataset.theme = theme;
  if (remember) setPref('theme', theme);
}
darkMq.addEventListener('change', () => {
  if (!getPref('theme', null)) { setTheme(darkMq.matches ? 'dark' : 'light'); renderHeader(); }
});

const browserLang = (navigator.language || 'en').slice(0, 2).toLowerCase() === 'pt' ? 'pt' : 'en';
setUiLang(getPref('ui', browserLang));
state.gray = getPref('gray', false);
fill(document.body, header, main);
window.addEventListener('hashchange', route);
route();
