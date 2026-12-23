// Pequenas ajudas para montar a tela.

import { ui } from './icons.js';
import { t } from './i18n.js';

// Cria um elemento: h('div.card', {onclick}, filhos...)
export function h(tag, attrs, ...children) {
  const [name, ...classes] = tag.split('.');
  const el = document.createElement(name || 'div');
  if (classes.length) el.className = classes.join(' ');
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'class') el.className += (el.className ? ' ' : '') + v;
      else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
      else if (k in el && typeof v !== 'string') el[k] = v;
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

// Ícone como elemento.
export function icon(name, cls) {
  const s = document.createElement('span');
  s.className = 'icw';
  s.innerHTML = ui(name, cls);
  return s;
}

export function button(label, { icon: ic, kind = '', onclick, title, disabled } = {}) {
  return h(`button.btn${kind ? '.' + kind : ''}`, { type: 'button', onclick, title, disabled }, ic ? icon(ic) : null, label);
}

let toastTimer;
export function toast(text) {
  let el = document.getElementById('toast');
  if (!el) { el = h('div', { id: 'toast', role: 'status' }); document.body.append(el); }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3800);
}

// Janela por cima da página. content: elemento. Devolve a <dialog>.
export function openDialog(title, content, { wide = false } = {}) {
  const dlg = h(`dialog.dlg${wide ? '.wide' : ''}`, null,
    h('div.dlg-head', null, h('h2', null, title),
      h('button.iconbtn', { type: 'button', title: t('close'), 'aria-label': t('close'), onclick: () => dlg.close() }, icon('x'))),
    content);
  dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  document.body.append(dlg);
  dlg.showModal();
  return dlg;
}

// "há 2 dias"
export function ago(ms) {
  const s = (Date.now() - ms) / 1000;
  if (s < 90) return t('now');
  if (s < 3600) return t('minutesAgo', { n: Math.round(s / 60) });
  if (s < 86400) return t('hoursAgo', { n: Math.round(s / 3600) });
  if (s < 172800) return t('yesterday');
  return t('daysAgo', { n: Math.round(s / 86400) });
}

// Troca os filhos de um elemento. Aceita listas e ignora null/false.
export function fill(el, ...kids) {
  el.replaceChildren(...kids.flat(Infinity).filter((k) => k !== null && k !== undefined && k !== false)
    .map((k) => (k instanceof Node ? k : document.createTextNode(String(k)))));
}
