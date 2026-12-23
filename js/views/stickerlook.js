// "Como fica no livro": a figurinha na margem de uma página de Lorem Ipsum,
// nos tamanhos P, M e G (1, 2 e 3 linhas de texto), em cinza ou colorida.
// Segue o plugin: sem lugar guardado, ela vai na margem direita, na altura
// da primeira linha do trecho marcado, e nunca fica mais larga que a margem.
import { h, fill, icon } from '../ui.js';
import { sticker, isReady } from '../stickers/state.js';
import { pretty } from '../stickers/pack.js';
import { st } from '../stickers/strings.js';

const SIZES = [['sizeS', 1], ['sizeM', 2], ['sizeL', 3]]; // P, M, G em português; S, M, L em inglês, como no plugin
const BEFORE = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ';
const MARKED = 'Ut enim ad minim veniam, quis nostrud exercitation';
const AFTER = ' ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.';

const srcOf = (it) => (isReady(it) && it.out.url ? it.out.url : it.url);
const usable = (it) => !(isReady(it) && (it.out.empty || it.out.failed));

export function stickerLook() {
  const box = h('section.slook');
  const look = () => (sticker.pack.look ||= { id: null, color: false });

  // Coloca cada figurinha na margem, na altura do trecho. Precisa da página já na tela.
  function place() {
    for (const page of box.querySelectorAll('.spage')) {
      const img = page.querySelector('.sfig');
      const mark = page.querySelector('mark');
      if (!img || !mark || !page.isConnected) continue;
      const lines = Number(page.dataset.lines);
      const pr = page.getBoundingClientRect();
      const r = mark.getClientRects()[0];
      if (!r) continue;
      const lh = parseFloat(getComputedStyle(page.querySelector('.stext')).lineHeight);
      const margin = parseFloat(getComputedStyle(page).paddingRight);
      let hgt = lines * lh;
      const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
      if (hgt * ratio > margin - 4) hgt = (margin - 4) / ratio; // não passa da margem
      img.style.height = `${hgt}px`;
      img.style.width = `${hgt * ratio}px`;
      img.style.left = `${pr.width - margin / 2 - (hgt * ratio) / 2}px`;
      img.style.top = `${r.top - pr.top + r.height / 2 - hgt / 2}px`;
      img.style.visibility = 'visible';
    }
  }

  function draw() {
    const p = sticker.pack;
    const items = p.items.filter(usable);
    const L = look();
    let it = items.find((x) => x.id === L.id) || items[0];
    if (!it) { fill(box); return; }
    L.id = it.id;
    const pick = (x) => { L.id = x.id; draw(); };
    const seg = (on, label, set) => h(`button${on ? '.on' : ''}`, { type: 'button', 'aria-pressed': on ? 'true' : 'false', onclick: set }, label);

    fill(box,
      h('h2.sect', null, icon('book-open'), ' ', st('lookTitle')),
      h('p.muted', null, st('lookText')),
      h('div.slookbar', null,
        h('div.schips', { role: 'group', 'aria-label': st('lookPick') }, items.map((x) =>
          h(`button.schip${x === it ? '.on' : ''}`, { type: 'button', title: pretty(x.key) || x.file, 'aria-label': pretty(x.key) || x.file, 'aria-pressed': x === it ? 'true' : 'false', onclick: () => pick(x) },
            h('img', { src: srcOf(x), alt: '' })))),
        h('div.seg', { role: 'group', 'aria-label': st('lookColor') },
          seg(!L.color, st('lookGray'), () => { L.color = false; draw(); }),
          seg(L.color, st('lookColorful'), () => { L.color = true; draw(); }))),
      h(`div.spages${L.color ? '' : '.gray'}`, null, SIZES.map(([letter, n]) =>
        h('figure.spagebox', null,
          h('div.spage', { 'data-lines': n },
            h('p.stext', null, BEFORE, h('mark', null, MARKED), AFTER),
            h('img.sfig', { src: srcOf(it), alt: '', onload: place })),
          h('figcaption', null, h('b', null, st(letter)), ' · ', st('lookLines', { n }))))),
      h('p.muted.small', null, st('lookNote')));
    requestAnimationFrame(place);
  }

  draw();
  addEventListener('resize', () => box.isConnected && place());
  return { el: box, update: draw };
}
