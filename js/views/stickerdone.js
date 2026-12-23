// O fim: baixar o .zip e como instalar no aparelho.
import { h, icon, fill, button } from '../ui.js';
import { sticker, blockers, lostNames, buildZip } from '../stickers/state.js';
import { st } from '../stickers/strings.js';

export function stickerDone() {
  const box = h('section.spack.sdone');
  let saved = null; // { name } depois de baixar

  async function download() {
    const p = sticker.pack;
    const lost = lostNames(p);
    if (lost.length && !confirm(st('lostAsk', { list: lost.join(', ') }))) return;
    const { blob, name } = await buildZip(p);
    const a = h('a', { href: URL.createObjectURL(blob), download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    saved = { name };
    draw();
  }

  function draw() {
    const p = sticker.pack;
    if (!p) return;
    const id = p.id.trim() || st('packWord');
    const zip = `${id}.zip`;
    const stop = blockers(p);
    fill(box,
      h('h2.sect', null, icon('download-simple'), ' ', st('doneTitle')),
      stop.length
        ? h('div.snotes.bad', null, h('b', null, st('blockTitle')), h('ul', null, stop.map((b) => h('li', null, st(b.key, b.params)))))
        : h('div.sdl', null,
          button(st('downloadBtn', { file: zip }), { kind: 'dark', icon: 'download-simple', onclick: download }),
          h('small.muted', null, st('downloadHelp', { n: p.items.length, folder: id }))),
      saved ? h('p.sok', null, icon('check-circle'), ' ', st('savedAs', { file: saved.name })) : null,
      h('h3.sinst', null, st('installTitle')),
      h('ol.ssteps', null,
        h('li', null, st('install1a'), ' ', h('b', null, zip), ' ', st('install1b'), ' ', h('code', null, 'koreader/konnotation/figurinhas/'), '.'),
        h('li', null, st('install2')),
        h('li', null, st('install3'))),
      h('p.muted.small', null, st('installSame')));
  }

  draw();
  return { el: box, update: () => { saved = null; draw(); } };
}
