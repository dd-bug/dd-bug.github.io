// Começo da página: idioma, rotas e telas.
// Rotas pelo endereço (veja ROUTES). Mais tarde: #/comparar, links de compartilhar.

import { h, icon, fill } from './ui.js';
import { logo } from './icons.js';

function brandMark() {
  const s = document.createElement('span');
  s.className = 'icw logo';
  s.innerHTML = logo();
  return s;
}
import { t, setUiLang, uiLang, UI_LANGS } from './i18n.js';
import { getPref, setPref, listDrafts } from './storage.js';
import { state, openDraft, persist } from './state.js';
import { renderStart } from './views/start.js';
import { renderEditor } from './views/editor.js';
import { renderStickers } from './views/stickers.js';
import { renderLibrary, readyPacks } from './views/library.js';
import { renderHome, renderNews, home } from './views/home.js';
import { st } from './stickers/strings.js';
import { BUSCA, FIND, openSearch } from './busca.js';

const ROUTES = { home: '#/', news: '#/novidades', start: '#/presets', edit: '#/editar', stickers: '#/figurinhas', library: '#/biblioteca' };
const inStickers = () => location.hash === ROUTES.stickers;
const inLibrary = () => location.hash.split('/')[1] === 'biblioteca'; // #/biblioteca/<pacote> vai até ele
const inNews = () => location.hash === ROUTES.news;
const inPresets = () => location.hash === ROUTES.start || location.hash === ROUTES.edit;
const inHome = () => !inStickers() && !inLibrary() && !inNews() && !inPresets(); // endereço que não existe também cai no início
let hasPacks = false; // a aba da biblioteca só aparece quando há pacotes

const header = h('header.top');
const main = h('div.main');
const signature = h('footer.assinatura', null, h('b', null, 'dd-bug'), '.github.io');

const $lang = () => header.querySelector('.lang');

function searchButton() {
  const b = h('button.lupa', { type: 'button', 'aria-label': BUSCA[uiLang()].campo, onclick: () => openSearch(uiLang()) });
  b.innerHTML = `${FIND}<span>${BUSCA[uiLang()].nome}</span>`;
  return b;
}

function renderHeader() {
  // O mesmo seletor da wiki. A escolha vale para o site inteiro (veja wiki/js/wiki.js).
  const langSel = h('select.lang', { autocomplete: 'off', 'aria-label': t('pageLang'), onchange: () => { setUiLang(langSel.value); setPref('ui', langSel.value); route(); $lang().focus(); } },
    Object.entries(UI_LANGS).map(([l, name]) => h('option', { value: l, lang: l, selected: l === uiLang() }, name)));
  const dark = document.documentElement.dataset.theme === 'dark';
  const names = home('lugares'); // os mesmos nomes dos cartões do início
  fill(header,
    h('a.brand', { href: ROUTES.home }, brandMark(), h('b', null, 'KOnnotation Suite')),
    // Os lugares do site: presets, figurinhas, a biblioteca de figurinhas e a wiki. O mesmo menu está em wiki/js/wiki.js.
    // No início ele não aparece: os quatro cartões fazem o mesmo.
    inHome() ? null : h('nav.modes', { 'aria-label': t('modesLabel') },
      h(`a${inPresets() ? '.on' : ''}`, { href: ROUTES.start, 'data-lugar': 'presets', 'aria-current': inPresets() ? 'page' : null }, icon('swatch'), h('span', null, names.presets)),
      h(`a${inStickers() ? '.on' : ''}`, { href: ROUTES.stickers, 'data-lugar': 'figurinhas', 'aria-current': inStickers() ? 'page' : null }, icon('sticker'), h('span', null, names.figurinhas)),
      hasPacks || inLibrary() ? h(`a${inLibrary() ? '.on' : ''}`, { href: ROUTES.library, 'data-lugar': 'biblioteca', 'aria-current': inLibrary() ? 'page' : null }, icon('books'), h('span', null, names.biblioteca)) : null,
      // A wiki é outra página do mesmo site, em /wiki/.
      h('a', { href: `wiki/#/${uiLang()}/inicio`, 'data-lugar': 'wiki' }, icon('book-open'), h('span', null, names.wiki))),
    h('span.spacer'),
    searchButton(),
    h('button.themebtn', {
      type: 'button', title: t(dark ? 'themeLight' : 'themeDark'), 'aria-label': t(dark ? 'themeLight' : 'themeDark'),
      onclick: () => { setTheme(dark ? 'light' : 'dark', true); renderHeader(); },
    }, icon(dark ? 'sun' : 'moon')),
langSel);
  document.title = `KOnnotation Suite · ${inHome() ? home('titulo').join(' ') : inNews() ? home('mudou') : inLibrary() ? st('libTitle') : t(inStickers() ? 'modeStickers' : 'modePresets')}`;
}

function go(name) {
  const target = ROUTES[name] || ROUTES.start;
  if (location.hash === target) route(); else location.hash = target;
}

function route() {
  // A cor do lugar: título, menu e marcas (veja data-lugar no app.css).
  document.body.dataset.lugar = inLibrary() ? 'biblioteca' : inStickers() ? 'figurinhas' : inPresets() ? 'presets' : 'inicio';
  renderHeader();
  window.scrollTo({ top: 0 });
  if (inStickers()) {
    if (state.preset) persist(true);
    document.body.dataset.view = 'stickers';
    document.body.classList.remove('wizard');
    renderStickers(main);
  } else if (inLibrary()) {
    if (state.preset) persist(true);
    document.body.dataset.view = 'library';
    document.body.classList.remove('wizard');
    renderLibrary(main, ROUTES.stickers);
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
    document.body.dataset.view = inPresets() ? 'start' : inNews() ? 'news' : 'home';
    document.body.classList.remove('wizard');
    if (inPresets()) renderStart(main, go); else (inNews() ? renderNews : renderHome)(main);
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

// Idioma: um só para o site inteiro, escolhido aqui ou na wiki (`wiki` é de antes, quando eram dois); senão, o primeiro do navegador que a página tem; senão, inglês.
const firstLang = [getPref('ui', null), getPref('wiki', null), ...(navigator.languages || [navigator.language || 'en']).map((l) => l.slice(0, 2).toLowerCase()), 'en']
  .find((l) => l && UI_LANGS[l]);
setUiLang(firstLang);
state.gray = getPref('gray', false);
fill(document.body, header, main, signature);
window.addEventListener('hashchange', route);
// A pessoa trocou o idioma na wiki e voltou, ou trocou em outra aba: esta página acompanha.
const followLang = () => { const l = getPref('ui', null); if (UI_LANGS[l] && l !== uiLang()) { setUiLang(l); route(); } };
window.addEventListener('pageshow', followLang);
window.addEventListener('storage', followLang);
route();
readyPacks().then((list) => { if (list.length) { hasPacks = true; renderHeader(); } });
