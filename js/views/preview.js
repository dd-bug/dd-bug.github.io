// Prévia do painel do plugin no KOReader: abas, pílulas e o texto do rótulo tocado.

import { h } from '../ui.js';
import { t } from '../i18n.js';
import { COLOR_HEX } from '../schema.js';
import { drawn, esc } from '../masks.js';
import { marginIcon } from '../icons.js';
import { typesByTab, isEnabled, maskOf, labelsByColor, labelOn, textShown, typeName, labelName } from '../model.js';

const INK = '#1f1f1f';

// Símbolo na margem de uma categoria (ou null).
function marginSymbol(type, color, cls = '') {
  const m = type.margin;
  if (!m || !m.kind || m.kind === 'none') return null;
  const c = m.color === 'label' && color ? color : INK;
  if (m.kind === 'icon') {
    const own = typeof m.icon === 'string' && (m.icon.startsWith('my:') || m.icon.startsWith('file:'));
    return h(`span.msym${cls}`, { style: { color: c }, html: own ? '◆' : marginIcon(m.icon) });
  }
  if (m.kind === 'tag') return h(`span.mtag${cls}`, { style: { color: c, borderColor: c } }, m.text || '');
  return null;
}

// Nome da aba mostrado como o plugin faz (em cinza, com o disfarce da categoria).
function tabLabel(type, lang) {
  const d = maskOf(type);
  const name = esc(typeName(type, lang));
  // Fundos e padrões mais claros, para o nome continuar fácil de ler.
  const soft = ['stripes', 'stripes2', 'dots', 'waves', 'diagonal', 'grid', 'crosshatch'];
  const color = d === 'highlighter' ? '#cfcfcf' : soft.includes(d) ? '#999' : '#444';
  return h('span', { html: drawn(name, d, color) });
}

export function renderPreview({ preset, lang, selType, selColor, gray, onTab, onPill }) {
  const tabs = typesByTab(preset).filter(isEnabled);
  const type = tabs.includes(selType) ? selType : tabs[0];
  const box = h(`div.ereader${gray ? '.gray' : ''}`);
  if (!type) { box.append(h('p.muted', null, t('noTabs'))); return box; }

  const labels = labelsByColor(type).filter(labelOn); // o desativado não aparece no painel
  const sel = labels.find((l) => l.color === selColor) || labels[0] || null;
  const hex = sel ? COLOR_HEX[sel.color] : '#FCE762';

  // página do livro, com o trecho marcado
  const sym = marginSymbol(type, hex);
  box.append(h('div.book', null,
    h('div.mcol', null, sym),
    h('p', { html: esc(t('sampleStart')) + drawn(esc(t('sample')), maskOf(type), hex) })));

  // painel
  // Cada aba cabe inteira ("milestone", em inglês, com a estrela); o que sobra é dividido igual.
  const tabRow = h('div.ktabs', { style: { gridTemplateColumns: `repeat(${tabs.length}, minmax(min-content, 1fr))` } },
    tabs.map((tp) => h(`button.ktab${tp === type ? '.on' : ''}`, { type: 'button', onclick: () => onTab(tp) },
      marginSymbol(tp, null, '.small'), tabLabel(tp, lang))));
  const pills = labels.length
    ? h('div.kpills', null, labels.map((l) => h(`button.kpill${l === sel ? '.on' : ''}`, {
      type: 'button', style: { background: COLOR_HEX[l.color] }, onclick: () => onPill(l.color),
    }, labelName(l, lang))))
    : h('p.muted.small', null, t('noPills'));
  const tools = h('div.kbtns', null,
    h('span', null, t('note')),
    h('span', null, t('sticker')),
    h('span', null, '▸ ', t('more')));
  box.append(h('div.kpanel', null, tabRow, pills, tools));

  // texto do rótulo tocado
  if (sel) {
    const support = textShown(sel.support, lang);
    box.append(h('div.tip', null, h('b', null, labelName(sel, lang)), support ? h('span', null, support) : null));
  }
  return box;
}
