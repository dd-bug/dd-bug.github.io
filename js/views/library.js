// Biblioteca de figurinhas: os pacotes prontos para baixar. A lista vem de figurinhas/index.json, feita por
// tools/figurinhas-prontas.py. Sem pacotes, a aba e o convite não aparecem.

import { h, icon, button, fill, openDialog } from '../ui.js';
import { uiLang } from '../i18n.js';
import { st } from '../stickers/strings.js';
import { creditOf } from '../stickers/pack.js';

const DIR = 'figurinhas/';
const ON_CARD = 6; // figurinhas na imagem do cartão, quando o pacote não tem uma capa própria

let loading;
export const readyPacks = () => (loading ||= fetch(DIR + 'index.json')
  .then((r) => (r.ok ? r.json() : [])).then((l) => (Array.isArray(l) ? l : [])).catch(() => []));

// Texto no idioma da página; se não houver, em inglês ou no primeiro que vier.
const textOf = (v) => (typeof v === 'string' ? v : (v && (v[uiLang()] || v.en || Object.values(v)[0])) || '');
const tagsOf = (p) => { const v = p.tags || {}; return v[uiLang()] || v.en || Object.values(v)[0] || []; };
const size = (n) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB`
  : `${(n / 1024 / 1024).toLocaleString(uiLang(), { maximumFractionDigits: 1 })} MB`);
const thumb = (p, s) => h('img', { src: `${DIR}miniaturas/${p.id}/${s.img}`, alt: textOf(s.name), loading: 'lazy' });
const download = (p) => h('a.btn.dark', { href: `${DIR}${p.id}.zip`, download: `${p.id}.zip`, 'aria-label': `${st('libDownload')}: ${textOf(p.name)}` },
  icon('download-simple'), st('libDownload'), h('span.rsize', null, size(p.bytes)));

function credit(p) {
  const safe = /^https:\/\//.test(p.link || '');
  return h('p.rcredit', null, st('libBy'), ' ',
    safe ? h('a', { href: p.link, target: '_blank', rel: 'noopener noreferrer' }, creditOf(p)) : creditOf(p), ` · ${p.license}`);
}

function seeAll(p) {
  openDialog(textOf(p.name), h('div', null,
    credit(p),
    h('div.rall', null, p.stickers.map((s) => h('figure', null, h('div.sthumb', null, thumb(p, s)), h('figcaption', null, textOf(s.name))))),
    download(p)), { wide: true });
}

const card = (p) => h('article.card.rpack', { id: `pacote-${p.id}` },
  p.cover ? h('img.rcover', { src: DIR + p.cover, alt: '', loading: 'lazy' })
    : h('div.rthumbs', null, p.stickers.slice(0, ON_CARD).map((s) => h('div.sthumb', null, thumb(p, s)))),
  h('h3', null, textOf(p.name)),
  p.description ? h('p', null, textOf(p.description)) : null,
  tagsOf(p).length ? h('div.rtags', null, tagsOf(p).map((x) => h('span', null, x))) : null,
  credit(p),
  h('div.card-foot.rfoot', null, download(p),
    button(st('libAll', { n: p.stickers.length }), { kind: 'ghost', onclick: () => seeAll(p) })));

// O convite na entrada do criador de figurinhas. Só aparece quando há pacotes.
export function libraryInvite(href) {
  const box = h('div.rnotice', { hidden: true });
  readyPacks().then((list) => {
    if (!list.length) return;
    box.append(icon('books'), h('span', null, st('libNotice', { n: list.length })), h('a.btn.sm', { href }, st('libSee')));
    box.hidden = false;
  });
  return box;
}

export function renderLibrary(root, stickersHref) {
  const body = h('div');
  fill(root, h('main.start', null,
    h('h1', null, st('libTitle')),
    h('p.lead', null, st('libLead')),
    body));
  readyPacks().then((list) => {
    if (!list.length) { fill(body, h('p.muted', null, st('libEmpty'))); return; }
    let tag = null;
    const tags = [...new Set(list.flatMap(tagsOf))].sort((a, b) => a.localeCompare(b, uiLang()));
    const chips = h('div.chips', { role: 'group', 'aria-label': st('libTags') });
    const cards = h('div.rlist');
    const draw = () => {
      if (tags.length > 1) {
        fill(chips, [null, ...tags].map((x) => h(`button.chip${x === tag ? '.on' : ''}`, { type: 'button', 'aria-pressed': x === tag ? 'true' : 'false',
          onclick: () => { tag = x; draw(); } }, x ?? st('libEvery'))));
      }
      fill(cards, list.filter((p) => tag === null || tagsOf(p).includes(tag)).map(card));
    };
    draw();
    setTimeout(() => document.getElementById(`pacote-${location.hash.split('/')[2]}`)?.scrollIntoView({ block: 'center' })); // veio da busca
    fill(body, tags.length > 1 ? chips : null, cards,
      h('section.rhow', null,
        h('h2', null, st('installTitle')),
        h('ol.ssteps', null,
          h('li', null, st('libStep1'), ' ', h('code', null, 'koreader/konnotation/figurinhas/'), '.'),
          h('li', null, st('install2')))),
      h('p.note', null, icon('sticker'), ' ', st('libMake'), ' ', h('a', { href: stickersHref }, st('libMakeLink'))),
      h('p.note', null, icon('info'), ' ', st('libLicenses'), ' ', h('a', { href: DIR + 'licencas.txt', target: '_blank', rel: 'noopener' }, st('libLicensesLink'))));
  });
}
