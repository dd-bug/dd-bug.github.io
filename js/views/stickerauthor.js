// Autoria do pacote: apelido de quem fez, a licença (fixa) e o link. Como nos presets:
// num pacote que já tem autoria, ela fica travada e a pessoa só acrescenta o
// apelido dela no fim do "feat".
import { h, icon } from '../ui.js';
import { sticker, creditFields, textIn, bytes, DEFAULT_LICENSE } from '../stickers/state.js';
import { LIMITS, pretty, creditOf, charCount } from '../stickers/pack.js';
import { uiLang } from '../i18n.js';
import { st } from '../stickers/strings.js';

// Um campo de texto com contador. measure: letras ou bytes.
function field({ id, label, value, max, measure = charCount, placeholder, readOnly, help, onInput, type = 'text' }) {
  const input = h('input.input', { id, type, value, placeholder, readOnly, spellcheck: false, autocomplete: 'off' });
  const count = h('span.count');
  const check = () => {
    const n = measure(input.value.trim());
    count.textContent = `${n} / ${max}`;
    const bad = n > max;
    input.classList.toggle('bad', bad);
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
    count.classList.toggle('bad', bad);
    return bad;
  };
  input.addEventListener('input', () => { onInput(input.value); check(); });
  check();
  return h('div.sfield', null,
    h('label', { for: id }, h('b', null, label), readOnly ? null : [' ', h('span.muted', null, st('optional'))]),
    input,
    h('div.under', null, h('small.muted', null, help || ''), readOnly ? null : count));
}

export function authorBox() {
  const p = sticker.pack;
  const shows = h('p.scredit');
  const update = () => {
    const c = creditOf(creditFields(p));
    const name = textIn(p.title, uiLang()) || pretty(p.id.trim()) || st('packOf');
    shows.textContent = `${name} · ${c === 'unknown' ? st('unknownAuthor') : st('byCredit', { credit: c })}`;
  };
  const locked = p.creditLocked;
  const nick = locked
    ? field({ id: 'sau-feat', label: st('featLabel'), value: p.myNick, max: LIMITS.author, placeholder: st('nickPh'), help: st('featHelp'),
      onInput: (v) => { p.myNick = v; update(); } })
    : field({ id: 'sau-author', label: st('authorLabel'), value: p.author, max: LIMITS.author, placeholder: st('nickPh'), help: st('authorBlank'),
      onInput: (v) => { p.author = v; update(); } });
  // Licença: os pacotes feitos aqui saem sempre com CC BY 4.0. Pacote que já tem autoria
  // fica com a que veio (ou nenhuma).
  const licLine = h('p.slicense', null, icon('scale'), ' ',
    locked
      ? (p.license ? [h('b', null, st('licenseIs', { lic: p.license })), ' ', h('span.muted', null, st('lockedToo'))] : h('span.muted', null, st('noLicenseCame')))
      : [h('b', null, st('licenseIs', { lic: DEFAULT_LICENSE })), ' ', h('span.muted', null, st('licenseHelp'))]);
  const link = field({ id: 'sau-link', label: st('linkLabel'), value: p.link, max: LIMITS.text, measure: bytes, placeholder: 'https://…', type: 'url',
    readOnly: locked, help: locked ? st('lockedToo') : st('linkHelp'), onInput: (v) => { p.link = v; } });
  update();
  return {
    el: h('section.spack.sauthor', null,
      h('h2.sect', null, icon('user'), ' ', st('authorTitle')),
      locked ? h('p.lockline', null, icon('lock'), ' ',
        h('b', null, p.authorLock === 'unknown' && !p.featLock.length ? st('unknownAuthor') : st('byCredit', { credit: creditOf({ author: p.authorLock, feat: p.featLock }) })),
        ' ', h('span.muted', null, st('authorLocked'))) : null,
      h('div.sfields', null, nick),
      licLine,
      locked && !p.link ? null : h('details.sadv', null,
        h('summary', null, st('advanced')),
        h('div.sfields', null, link)),
      h('p.snotes', null, icon('shield-alert'), ' ', h('span', null, h('b', null, st('nickTip')), ' ', st('permission'))),
      h('div.sfield', null, h('small.muted', null, st('creditShows')), shows)),
    update,
  };
}
