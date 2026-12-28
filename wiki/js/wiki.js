// A wiki: escolhe o idioma, monta o menu e mostra a página. O endereço é #/<idioma>/<página>.
import { LANGS, GROUPS, PAGES, UI, NOTICE } from './menu.js';
import { LOGO, render } from './texto.js';
import { BUSCA, FIND, openSearch } from '../../js/busca.js'; // a busca do site inteiro, a mesma do criador

const PREFS = 'konnotation.prefs.v1'; // o mesmo do criador: tema e idioma acompanham a pessoa
const prefs = () => { try { return JSON.parse(localStorage.getItem(PREFS) || '{}') || {}; } catch { return {}; } };
const remember = (k, v) => { try { localStorage.setItem(PREFS, JSON.stringify({ ...prefs(), [k]: v })); } catch { /* sem guardar */ } };

// Um idioma só para o site inteiro: `ui`, o mesmo que o criador guarda.
const savedLang = () => { const { ui, wiki } = prefs(); return [ui, wiki].find((l) => LANGS[l]); }; // `wiki` é de antes, quando eram dois

function firstLang() {
  if (savedLang()) return savedLang();
  for (const l of navigator.languages || [navigator.language || 'en']) {
    const code = l.slice(0, 2).toLowerCase();
    if (LANGS[code]) return code;
  }
  return 'en';
}

const line = (d) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
// Lucide: moon, sun, menu.
const MOON = line('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>');
const SUN = line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>');
// Os lugares do site: o mesmo menu do criador (criador/js/app.js). Lucide: swatch-book, sticker, library, book-open.
const PLACES = [
  ['presets', '../#/presets', line('<path d="M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z"/><path d="M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7"/><path d="M7 17h.01"/><path d="m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8"/>')],
  ['figurinhas', '../#/figurinhas', line('<path d="M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z"/><path d="M15 3v5a1 1 0 0 0 1 1h5"/><path d="M8 13h.01"/><path d="M16 13h.01"/><path d="M10 16s.8 1 2 1c1.3 0 2-1 2-1"/>')],
  ['biblioteca', '../#/biblioteca', line('<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>')],
  ['wiki', '', line('<path d="M12 5v16"/><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"/>')],
];
const MENU = line('<path d="M4 12h16"/><path d="M4 6h16"/><path d="M4 18h16"/>');
const DOWN = line('<path d="m6 9 6 6 6-6"/>'); // Lucide: chevron-down

document.body.insertAdjacentHTML('beforeend', `
  <header class="top">
    <a class="brand"><svg class="logo" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${LOGO}"/></svg><b>KOnnotation Suite</b></a>
    <nav class="modes"></nav>
    <span class="spacer"></span>
    <button type="button" class="lupa"></button>
    <button type="button" class="iconbtn theme"></button>
    <select class="lang" autocomplete="off">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}" lang="${k}">${v}</option>`).join('')}</select>
  </header>
  <div class="frame"><div class="topics"><button type="button" class="open" aria-controls="temas">${MENU}<span></span><b></b>${DOWN}</button><nav class="side" id="temas"></nav></div><main tabindex="-1"></main></div>
  <dialog class="big"><button type="button" class="closebig"></button><img alt=""></dialog>`);
const $ = (s) => document.querySelector(s);
const side = $('.side'), main = $('main'), pick = $('.lang'), big = $('.big'), openBtn = $('.open'), themeBtn = $('.theme');

let lang = firstLang(), page = 'inicio', turn = 0;

function drawTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeBtn.innerHTML = dark ? SUN : MOON;
  themeBtn.title = dark ? UI[lang].light : UI[lang].dark;
  themeBtn.setAttribute('aria-label', themeBtn.title);
}

function drawFrame() {
  const ui = UI[lang];
  document.documentElement.lang = lang;
  pick.value = lang;
  pick.setAttribute('aria-label', ui.language);
  // No celular, a barra diz o que abre (todos os temas) e onde a pessoa está.
  openBtn.querySelector('span').textContent = ui.menu;
  openBtn.querySelector('b').textContent = (PAGES.find((p) => p.id === page) || PAGES[0]).name[lang];
  side.setAttribute('aria-label', ui.menu);
  $('.brand').href = '../#/';
  $('.modes').setAttribute('aria-label', ui.places);
  $('.modes').innerHTML = PLACES.map(([id, href, ic]) => id === 'wiki'
    ? `<a class="on" data-lugar="wiki" aria-current="true" href="#/${lang}/inicio">${ic}<span>${ui.wiki}</span></a>`
    : `<a data-lugar="${id}" href="${href}">${ic}<span>${ui[id]}</span></a>`).join('');
  $('.lupa').innerHTML = `${FIND}<span>${BUSCA[lang].nome}</span>`;
  $('.lupa').setAttribute('aria-label', BUSCA[lang].campo);
  $('.closebig').textContent = ui.close;
  drawTheme();
  side.innerHTML = `<div class="all">` + GROUPS.map((g) => `<h2>${g.name[lang]}</h2><ul>${g.pages.map((p) => p.soon
    ? `<li><span class="soon">${p.name[lang]} <small>${ui.soon}</small></span></li>`
    : `<li><a href="#/${lang}/${p.id}"${p.id === page ? ' aria-current="page"' : ''}>${p.name[lang]}</a></li>`).join('')}</ul>`).join('') + '</div>';
}

async function load(l, id) {
  const r = await fetch(`textos/${l}/${id}.md`);
  return r.ok ? r.text() : null;
}

async function show() {
  const [, l, id, at] = location.hash.split('/');
  page = id || 'inicio';
  // Endereço em outro idioma (um link, ou o botão de voltar): vale o que a pessoa já escolheu no site.
  lang = savedLang() || (LANGS[l] ? l : lang);
  if (prefs().ui !== lang) remember('ui', lang);
  if (l && l !== lang) history.replaceState(null, '', `#/${lang}/${page}${at ? `/${at}` : ''}`);
  const mine = ++turn, ui = UI[lang], p = PAGES.find((x) => x.id === page && !x.soon);
  setMenu(false);
  drawFrame();
  document.title = `${p ? p.name[lang] : 'Wiki'} · KOnnotation Suite`;
  let md = null, shown = lang;
  if (p) {
    md = await load(lang, page).catch(() => null);
    if (md === null) { shown = 'en'; md = await load('en', page).catch(() => null); }
  }
  if (mine !== turn) return; // a pessoa já foi para outra página
  if (md === null) { main.innerHTML = `<section><div class="words"><h1>${ui.gone}</h1><p><a href="#/${lang}/inicio">${PAGES[0].name[lang]}</a></p></div></section>`; return; }
  const ready = PAGES.filter((x) => !x.soon), i = ready.indexOf(p);
  const step = (x, cls, word) => x ? `<a class="${cls}" href="#/${lang}/${x.id}"><small>${word}</small>${x.name[lang]}</a>` : '<span></span>';
  main.innerHTML = (NOTICE ? `<p class="tip soonnote">${NOTICE[lang]}</p>` : '') + (shown !== lang ? `<p class="tip">${ui.missing}</p>` : '') + render(md, shown, ui)
    + `<div class="steps">${step(ready[i - 1], 'prev', ui.prev)}${step(ready[i + 1], 'next', ui.next)}</div><p class="assinatura"><b>dd-bug</b>.github.io</p>`;
  const part = at && main.querySelectorAll('section')[Number(at)]; // #/pt/margem/3: a 3ª parte da página
  if (part) part.scrollIntoView(); else window.scrollTo(0, 0);
}

function setMenu(on) {
  document.body.classList.toggle('menu', on);
  openBtn.setAttribute('aria-expanded', String(on));
  if (on) side.scrollTop = 0;
  // No celular, a lista usa toda a altura que sobra embaixo da barra.
  side.style.maxHeight = on ? `${window.innerHeight - openBtn.getBoundingClientRect().bottom}px` : '';
  // O tema aberto já aparece na lista, mesmo que seja um dos últimos.
  const now = on && side.querySelector('[aria-current]');
  if (now) side.scrollTop = Math.max(0, now.offsetTop + now.offsetHeight + 60 - side.clientHeight);
}

openBtn.onclick = () => setMenu(!document.body.classList.contains('menu'));
$('.lupa').onclick = () => openSearch(lang);
side.onclick = (e) => { if (e.target.closest('a')) setMenu(false); };
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu')) { setMenu(false); openBtn.focus(); } });
document.addEventListener('click', (e) => { if (!e.target.closest('.topics')) setMenu(false); });
pick.onchange = () => { remember('ui', pick.value); show(); };
themeBtn.onclick = () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  remember('theme', next);
  drawTheme();
};
main.onclick = (e) => {
  const play = e.target.closest('.play');
  if (play) { // a simulação só anda quando a pessoa pede, e para no mesmo botão
    const on = play.getAttribute('aria-pressed') !== 'true', img = play.parentElement.querySelector('img');
    img.src = on ? img.getAttribute('src').replace('.webp', '-movimento.webp') : img.getAttribute('src').replace('-movimento', '');
    play.setAttribute('aria-pressed', String(on));
    play.textContent = on ? UI[lang].stop : UI[lang].play;
    return;
  }
  const z = e.target.closest('.zoom');
  if (!z) return;
  const img = z.querySelector('img');
  big.querySelector('img').src = img.src;
  big.querySelector('img').alt = img.alt;
  big.showModal();
};
big.onclick = () => big.close();
window.addEventListener('hashchange', show);
// O idioma mudou em outra aba do site: esta acompanha.
window.addEventListener('storage', (e) => { if (e.key === PREFS && savedLang() && savedLang() !== lang) show(); });
window.addEventListener('pageshow', (e) => { if (e.persisted) show(); }); // o botão de voltar do navegador
show();
