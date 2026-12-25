// Tela do criador de figurinhas.

import { h, icon, button, fill, openDialog } from '../ui.js';
import { stickerLook } from './stickerlook.js';
import { authorBox } from './stickerauthor.js';
import { stickerDone } from './stickerdone.js';
import { libraryInvite } from './library.js';
import { st } from '../stickers/strings.js';
import { LIMITS, IMAGE_EXT, pretty, suggestName } from '../stickers/pack.js';
import { sticker, addImages, openZip, clearPack, removeItem, optsOf, isReady, prepareAll, nameIssue, textIn, setText, coverOf, moveItem, sortItems, isAlpha, packIdIssue } from '../stickers/state.js';
import { uiLang } from '../i18n.js';

const ACCEPT_IMAGES = IMAGE_EXT.map((e) => '.' + e).join(',');

// Área de soltar arquivos. onFiles recebe a lista de File.
function dropZone({ accept, multiple, ic, title, onFiles }) {
  const input = h('input', { type: 'file', accept, multiple, hidden: true });
  input.addEventListener('change', () => { if (input.files.length) onFiles([...input.files]); input.value = ''; });
  const zone = h('label.drop', null, input, icon(ic, 'ic lg'),
    h('span', null, title), h('span', null, st('or'), ' ', h('u', null, st('newChoose'))));
  zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('over'); });
  zone.addEventListener('dragleave', () => zone.classList.remove('over'));
  zone.addEventListener('drop', (e) => {
    e.preventDefault(); zone.classList.remove('over');
    if (e.dataTransfer.files.length) onFiles([...e.dataTransfer.files]);
  });
  return zone;
}

const isZip = (f) => /\.zip$/i.test(f.name);
const kb = (n) => Math.max(1, Math.round(n / 1024));

// Um interruptor com texto e ajuda embaixo.
function toggle(label, help, on, onchange) {
  const box = h('input', { type: 'checkbox', checked: on });
  box.addEventListener('change', () => onchange(box.checked));
  return h('label.sopt', null, box, h('span', null, h('b', null, label), help ? h('small', null, help) : null));
}

// O que mostrar embaixo da figurinha: tamanho e peso, ou o aviso.
function status(it) {
  if (!isReady(it)) return h('small.sdim', null, st('preparing'));
  const o = it.out;
  if (o.failed) return h('small.sdim.bad', null, st('failed'));
  if (o.empty) return h('small.sdim.bad', null, st('emptyImg'));
  return h('small.sdim', null, st('dims', { w: o.w, h: o.h, kb: kb(o.size) }), o.kept ? ` · ${st('kept')}` : '',
    o.small ? h('span.warn', null, ' · ', st('small')) : null);
}

// Nome na tela (opcional): muda só o que aparece, não o arquivo nem a nota.
function labelField(it, changed) {
  const lang = uiLang();
  const input = h('input.input', { type: 'text', value: textIn(it.label, lang), maxLength: LIMITS.name, placeholder: pretty(it.key.trim()), id: `slabel-${it.id}` });
  input.addEventListener('change', () => { it.label = setText(it.label, lang, input.value); changed(); });
  const others = it.label && Object.keys(it.label).length > 1;
  return h('div.sfield', null,
    h('label', { for: input.id }, h('b', null, st('labelTitle')), ' ', h('span.muted', null, st('optional'))),
    input,
    h('small.muted', null, others ? st('hasLangs', { list: Object.keys(it.label).join(', ') }) : st('labelHelp')));
}

// Janela de uma figurinha: antes e depois, e escolhas só para ela.
function tileDialog(it, redraw) {
  const pack = sticker.pack;
  const body = h('div.sdlg');
  const draw = () => {
    const o = optsOf(it);
    const set = (k, v) => { it.opts = { ...optsOf(it), [k]: v }; if (it.opts.bg === pack.opts.bg && it.opts.border === pack.opts.border) it.opts = null; work(); };
    fill(body,
      h('div.sba', null,
        h('figure', null, h('div.sthumb', null, h('img', { src: it.url, alt: '' })), h('figcaption', null, st('before'))),
        h('figure', null, h('div.sthumb', null, isReady(it) && it.out.url ? h('img', { src: it.out.url, alt: '' }) : h('span.muted', null, st('preparing'))),
          h('figcaption', null, st('after'), ' · ', status(it)))),
      labelField(it, () => redraw()),
      h('div.sdlgrow', null,
        coverOf(pack) === it
          ? h('span.muted', null, icon('star'), ' ', st('isCover'))
          : button(st('makeCover'), { kind: 'ghost sm', icon: 'star', onclick: () => { pack.cover = it.id; draw(); redraw(); } })),
      h('p.sonly', null, h('b', null, st('thisOnly'))),
      toggle(st('optBg'), st('optBgHelp'), o.bg, (v) => set('bg', v)),
      toggle(st('optBorder'), st('optBorderHelp'), o.border, (v) => set('border', v)),
      it.opts ? button(st('followPack'), { kind: 'ghost sm', onclick: () => { it.opts = null; work(); } }) : null);
  };
  const work = () => { draw(); redraw(); prepareAll(() => { draw(); redraw(); }); };
  draw();
  openDialog(it.file, body, { wide: true });
}

export function renderStickers(root) {
  const redraw = () => renderStickers(root);

  // Arquivos que chegaram: um .zip abre um pacote; imagens começam ou aumentam o pacote.
  async function take(files) {
    sticker.notes = [];
    const zips = files.filter(isZip);
    if (zips.length) {
      if (zips.length > 1) sticker.notes.push({ key: 'oneZip' });
      else if (zips.length !== files.length) sticker.notes.push({ key: 'mixed' });
      else await openZip(zips[0]);
    } else {
      await addImages(files);
    }
    redraw();
  }

  const notes = sticker.notes.length
    ? h('div.snotes', { role: 'status' }, sticker.notes.map((n) => h('p', null, icon('warning-circle'), ' ', st(n.key, n.params))))
    : null;

  if (!sticker.pack) {
    fill(root, h('main.start.stickers', null,
      h('h1', null, st('title')),
      h('p.lead', null, st('lead')),
      libraryInvite('#/biblioteca'),
      notes,
      h('div.cards.two', null,
        h('div.card.comecar', null,
          h('div.big', null, icon('images')),
          h('h3', null, st('newTitle')),
          h('p', null, st('newText')),
          dropZone({ accept: ACCEPT_IMAGES, multiple: true, ic: 'images', title: st('newDrop'), onFiles: take })),
        h('div.card.abrir', null,
          h('div.big', null, icon('file-archive')),
          h('h3', null, st('zipTitle')),
          h('p', null, st('zipText')),
          dropZone({ accept: '.zip,application/zip', multiple: false, ic: 'file-archive', title: st('zipDrop'), onFiles: take }))),
      h('p.note', null, icon('info'), ' ', st('privacy')),
      h('p.note', null, icon('shield-alert'), ' ', st('permission'))));
    return;
  }

  const p = sticker.pack;
  const more = h('input', { type: 'file', accept: ACCEPT_IMAGES, multiple: true, hidden: true });
  more.addEventListener('change', () => { if (more.files.length) take([...more.files]); more.value = ''; });

  const NAME_MSG = { empty: 'nameEmpty', bad: 'nameBad', long: 'nameLong', repeat: 'nameRepeat' };
  const parts = new Map(); // id → pedaços do cartão que mudam sem redesenhar a tela

  // Avisos dos nomes: cada cartão e o total em cima. Repetidos mudam quando outro nome muda.
  const issueTotal = h('p.snotes.bad', { hidden: true });
  function refreshNames() {
    let n = 0;
    for (const it of p.items) {
      const part = parts.get(it.id);
      if (!part) continue;
      const issue = nameIssue(it);
      if (issue) n++;
      part.input.classList.toggle('bad', !!issue);
      part.input.setAttribute('aria-invalid', issue ? 'true' : 'false');
      part.msg.textContent = issue ? st(NAME_MSG[issue]) : st('shownAs', { name: textIn(it.label, uiLang()) || pretty(it.key.trim()) || '…' });
      part.msg.classList.toggle('bad', !!issue);
    }
    issueTotal.hidden = !n;
    issueTotal.textContent = n ? st('nameIssues', { n }) : '';
  }

  // Uma imagem ficou pronta: troca só a figura e a linha de tamanho do cartão dela.
  function refreshTile(it) {
    const part = parts.get(it.id);
    if (!part) return;
    part.img.src = isReady(it) && it.out.url ? it.out.url : it.url;
    part.tile.classList.toggle('busy', !isReady(it));
    part.status.replaceWith(part.status = status(it));
    part.badge.hidden = !it.opts;
    const chip = coverChips.get(it.id);
    if (chip) chip.src = part.img.src;
    look.update();
    finish.update();
  }
  const finish = stickerDone();
  const look = stickerLook();

  const tiles = p.items.map((it, i) => {
    const img = h('img', { src: isReady(it) && it.out.url ? it.out.url : it.url, alt: '' });
    const badge = h('span.sbadge', { hidden: !it.opts }, st('differs'));
    const input = h('input.input.skey', {
      type: 'text', value: it.key, maxLength: it.locked ? 200 : LIMITS.file, readOnly: it.locked,
      spellcheck: false, autocomplete: 'off', 'aria-label': st('nameLabel', { file: it.file }),
      title: it.locked ? st('lockedName') : null,
    });
    input.addEventListener('input', () => { it.key = input.value; refreshNames(); });
    // Ao sair do campo, a página arruma o nome (só nas imagens novas).
    input.addEventListener('change', () => {
      if (!it.locked) { const tidy = suggestName(input.value); if (tidy) input.value = it.key = tidy; }
      refreshNames();
    });
    const unlock = it.locked ? h('button.iconbtn', {
      type: 'button', title: st('rename'), 'aria-label': `${st('rename')}: ${it.key}`,
      onclick: () => {
        if (!confirm(st('renameAsk', { name: it.key, pack: p.id.trim() || st('packWord') }))) return;
        it.locked = false; input.readOnly = false; input.title = ''; unlock.remove(); input.focus();
      },
    }, icon('pencil-simple')) : null;
    const msg = h('small.sshown');
    const tile = h(`figure.stile${isReady(it) ? '' : '.busy'}`, null,
      h('button.sthumb', { type: 'button', title: st('openTile'), 'aria-label': `${st('openTile')}: ${it.file}`, onclick: () => tileDialog(it, redraw) },
        img, badge, coverOf(p) === it ? h('span.sbadge.cover', null, icon('star'), ' ', st('cover')) : null),
      null,
      h('figcaption', null,
        h('div.skeyrow', null, input, h('span.sext', null, '.png'), unlock),
        msg,
        h('div.sfrom', null,
          h('small', null, st('fromFile', { file: it.file })),
          h('button.iconbtn', { type: 'button', title: st('moveLeft'), 'aria-label': `${st('moveLeft')}: ${it.key}`, disabled: i === 0,
            onclick: () => { moveItem(it.id, -1); redraw(); } }, icon('caret-left')),
          h('button.iconbtn', { type: 'button', title: st('moveRight'), 'aria-label': `${st('moveRight')}: ${it.key}`, disabled: i === p.items.length - 1,
            onclick: () => { moveItem(it.id, 1); redraw(); } }, icon('caret-right')),
          h('button.iconbtn', {
            type: 'button', title: st('remove'), 'aria-label': `${st('remove')}: ${it.file}`,
            onclick: () => { sticker.notes = []; removeItem(it.id); redraw(); },
          }, icon('trash')))));
    const stat = status(it);
    tile.insertBefore(stat, tile.children[1]);
    parts.set(it.id, { tile, img, badge, input, msg, status: stat });
    return tile;
  });
  refreshNames();

  const grid = h('div.sgrid', null, tiles);
  grid.addEventListener('dragover', (e) => { e.preventDefault(); grid.classList.add('over'); });
  grid.addEventListener('dragleave', () => grid.classList.remove('over'));
  grid.addEventListener('drop', (e) => {
    e.preventDefault(); grid.classList.remove('over');
    const files = [...e.dataTransfer.files].filter((f) => !isZip(f));
    if (files.length) take(files);
  });

  const setPack = (k, v) => { p.opts = { ...p.opts, [k]: v }; redraw(); };
  const prep = h('section.sprep', null,
    h('h2.sect', null, icon('crop'), ' ', st('prepTitle')),
    h('p.muted', null, st('prepText')),
    p.origin === 'zip' && !p.opts.bg && !p.opts.border ? h('p.muted', null, st('zipKeep')) : null,
    h('div.sopts', null,
      toggle(st('optBg'), st('optBgHelp'), p.opts.bg, (v) => setPack('bg', v)),
      toggle(st('optBorder'), st('optBorderHelp'), p.opts.border, (v) => setPack('border', v))));

  // --- o pacote: nome, pasta, capa e ordem ---
  const lang = uiLang();
  const heading = h('h1', null, textIn(p.title, lang) || p.id || st('packOf'));
  const ID_MSG = { empty: 'idEmpty', bad: 'nameBad', long: 'nameLong' };
  const titleIn = h('input.input', { type: 'text', id: 'spk-title', value: textIn(p.title, lang), maxLength: LIMITS.name, placeholder: st('titlePh') });
  const idIn = h('input.input', { type: 'text', id: 'spk-id', value: p.id, maxLength: p.idLocked ? 200 : LIMITS.file, readOnly: !!p.idLocked, spellcheck: false, autocomplete: 'off', placeholder: 'gatos' });
  const idMsg = h('small.sshown');
  const example = h('code');
  function refreshPack() {
    heading.textContent = textIn(p.title, lang) || p.id.trim() || st('packOf');
    const issue = packIdIssue(p);
    idIn.classList.toggle('bad', !!issue);
    idIn.setAttribute('aria-invalid', issue ? 'true' : 'false');
    idMsg.classList.toggle('bad', !!issue);
    idMsg.textContent = issue ? st(ID_MSG[issue]) : st('idHelp');
    const ref = p.id.trim() || st('packWord');
    example.textContent = `[${st('tokenWord')}: ${ref}/${(p.items[0] || {}).key || 'nome'}]`;
    author.update();
    namesEx.textContent = st('namesText', { pack: ref, name: (p.items[0] || {}).key || 'nome' });
  }
  titleIn.addEventListener('input', () => {
    p.title = setText(p.title, lang, titleIn.value);
    if (p.idAuto) { p.id = suggestName(titleIn.value); idIn.value = p.id; }
    refreshPack();
  });
  idIn.addEventListener('input', () => { p.id = idIn.value; p.idAuto = !idIn.value; refreshPack(); });
  idIn.addEventListener('change', () => {
    if (!p.idLocked) { const tidy = suggestName(idIn.value); if (tidy) idIn.value = p.id = tidy; }
    refreshPack();
  });
  const unlockId = p.idLocked ? h('button.iconbtn', {
    type: 'button', title: st('rename'), 'aria-label': st('rename'),
    onclick: () => {
      if (!confirm(st('renamePackAsk', { name: p.id }))) return;
      p.idLocked = false; idIn.readOnly = false; unlockId.remove(); idIn.focus();
    },
  }, icon('pencil-simple')) : null;
  const coverChips = new Map();
  const titleLangs = p.title && Object.keys(p.title).length > 1;
  const cover = coverOf(p);
  const packBox = h('section.spack', null,
    h('h2.sect', null, icon('package'), ' ', st('packTitle')),
    h('div.sfields', null,
      h('div.sfield', null,
        h('label', { for: 'spk-title' }, h('b', null, st('titleLabel'))),
        titleIn,
        h('small.muted', null, titleLangs ? st('hasLangs', { list: Object.keys(p.title).join(', ') }) : st('titleHelp'))),
      h('div.sfield', null,
        h('label', { for: 'spk-id' }, h('b', null, st('idLabel'))),
        h('div.skeyrow', null, idIn, unlockId),
        idMsg,
        h('small.muted', null, st('idNote'), ' ', example))),
    h('div.sfield', null,
      h('b', null, st('coverLabel')),
      h('div.schips', { role: 'group', 'aria-label': st('coverLabel') }, p.items.map((x) => {
        const img = h('img', { src: isReady(x) && x.out.url ? x.out.url : x.url, alt: '' });
        coverChips.set(x.id, img);
        return h(`button.schip${x === cover ? '.on' : ''}`, { type: 'button', title: x.key, 'aria-label': x.key, 'aria-pressed': x === cover ? 'true' : 'false',
          onclick: () => { p.cover = x.id; redraw(); } }, img);
      })),
      h('small.muted', null, st('coverHelp'))),
    h('div.sfield', null,
      h('b', null, st('orderLabel')),
      h('small.muted', null, isAlpha(p.items) ? st('orderAlpha') : st('orderCustom'), ' ',
        isAlpha(p.items) ? null : button(st('orderReset'), { kind: 'ghost sm', onclick: () => { sortItems(); redraw(); } }))));
  const namesEx = h('p.muted');
  const author = authorBox();

  // Prepara o que falta; cada imagem pronta aparece na hora.
  if (p.items.some((it) => !isReady(it))) prepareAll((it) => { if (sticker.pack === p) refreshTile(it); });

  fill(root, h('main.start.stickers', null,
    h('div.sbar', null,
      h('div', null,
        heading,
        h('p.muted', null, st('count', { n: p.items.length }),
          p.origin === 'zip' ? ` · ${st('fromZip', { file: p.zipFile })}` : '')),
      h('span.spacer'),
      h('label.btn', null, more, icon('plus'), st('addMore')),
      button(st('restart'), { kind: 'ghost', icon: 'arrow-left', onclick: () => { if (confirm(st('restartAsk'))) { clearPack(); redraw(); } } })),
    notes,
    prep,
    packBox,
    author.el,
    p.items.length > LIMITS.warnImages ? h('p.snotes', null, icon('info'), ' ', st('warnMany')) : null,
    h('section.snames', null,
      h('h2.sect', null, icon('tag'), ' ', st('namesTitle')),
      namesEx,
      p.origin === 'new' ? h('p.muted', null, st('namesTidy')) : null),
    issueTotal,
    grid,
    look.el,
    finish.el,
    h('p.note', null, icon('info'), ' ', st('privacy'))));
  refreshPack();
  // Qualquer coisa digitada pode mudar o que falta para baixar.
  const main = root.querySelector('main');
  main.addEventListener('input', () => finish.update());
  main.addEventListener('change', () => finish.update());
  requestAnimationFrame(() => look.update());
}
