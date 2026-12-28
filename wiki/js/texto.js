// Do Markdown simples das páginas para HTML. Aceita: # e ##, parágrafos, listas, tabelas, > dica,
// **negrito**, [texto](pagina ou https://...) e ![legenda](tela), que mostra telas/<tela>/<idioma>.webp.
// @ Menu › opção › opção mostra o caminho no aparelho, com o marca-texto que abre o menu do plugin.
// ! é uma dica importante: o que não dá para desfazer. ~ são palavras para a busca, que não aparecem na página.
// Com > antes do nome, ![legenda](>tela), a tela ganha o botão de ver em movimento (<idioma>-movimento.webp).

// O símbolo do plugin (Phosphor, cheio).
export const LOGO = 'M253.66,106.34a8,8,0,0,0-11.32,0L192,156.69,107.31,72l50.35-50.34a8,8,0,1,0-11.32-11.32L96,60.69A16,16,0,0,0,93.18,79.5L72,100.69a16,16,0,0,0,0,22.62L76.69,128,18.34,186.34a8,8,0,0,0,3.13,13.25l72,24A7.88,7.88,0,0,0,96,224a8,8,0,0,0,5.66-2.34L136,187.31l4.69,4.69a16,16,0,0,0,22.62,0l21.18-21.18A16,16,0,0,0,203.31,168l50.35-50.34A8,8,0,0,0,253.66,106.34ZM152,180.69,83.31,112,104,91.31,172.69,160Z';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(s, lang) {
  return esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text, to) => /^https:\/\//.test(to)
      ? `<a href="${to}">${text}</a>`
      : /^[a-z0-9-]+$/.test(to) ? `<a href="#/${lang}/${to}">${text}</a>` : text);
}

const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

function block(b, lang, ui) {
  const lines = b.split('\n');
  const first = lines[0];
  let m = b.match(/^!\[([^\]]*)\]\((>?)([a-z0-9-]+)\)$/);
  if (m) return `<figure><button type="button" class="zoom" aria-label="${esc(ui.zoom)}: ${esc(m[1])}"><img src="telas/${m[3]}/${lang}.webp" width="1072" height="1448" loading="lazy" alt="${esc(m[1])}"></button><figcaption>${inline(m[1], lang)}</figcaption>${m[2] ? `<button type="button" class="play" aria-pressed="false">${ui.play}</button>` : ''}</figure>`;
  if (first.startsWith('# ')) return `<h1>${inline(first.slice(2), lang)}</h1>`;
  if (first.startsWith('@ ')) return `<p class="path"><svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="${LOGO}"/></svg><span><small>${ui.where}</small>${first.slice(2).split(' › ').map((s) => `<b>${inline(s, lang)}</b>`).join('&nbsp;<i>›</i> ')}</span></p>`;
  if (first.startsWith('! ')) return `<p class="tip care">${inline(first.slice(2), lang)}</p>`;
  if (first.startsWith('> ')) return `<p class="tip">${inline(lines.map((l) => l.replace(/^> ?/, '')).join(' '), lang)}</p>`;
  if (first.startsWith('|')) {
    const row = (l, tag) => `<tr>${cells(l).map((c) => `<${tag}>${inline(c, lang)}</${tag}>`).join('')}</tr>`;
    return `<div class="tablebox"><table><thead>${row(first, 'th')}</thead><tbody>${lines.slice(2).map((l) => row(l, 'td')).join('')}</tbody></table></div>`;
  }
  m = first.match(/^(-|\d+\.) /);
  if (m) {
    const tag = m[1] === '-' ? 'ul' : 'ol';
    return `<${tag}>${lines.map((l) => `<li>${inline(l.replace(/^(-|\d+\.) /, ''), lang)}</li>`).join('')}</${tag}>`;
  }
  return `<p>${inline(lines.join(' '), lang)}</p>`;
}

/** Cada parte (##) com uma tela fica em duas colunas: o texto de um lado, a tela do outro. Com mais telas, elas ficam embaixo, lado a lado. */
export function render(md, lang, ui) {
  return md.replace(/\r/g, '').trim().split(/\n(?=## )/).map((part) => {
    const blocks = part.trim().split(/\n{2,}/).filter((b) => !b.startsWith('~ '));
    let head = '';
    if (blocks[0].startsWith('## ')) {
      const m = blocks.shift().slice(3).match(/^(?:(\d+)\. )?(.*)$/);
      head = `<h2>${m[1] ? `<span class="num">${m[1]}</span>` : ''}${inline(m[2], lang)}</h2>`;
    }
    const html = blocks.map((b) => block(b.trim(), lang, ui));
    const pics = html.filter((h) => h.startsWith('<figure'));
    const text = head + html.filter((h) => !h.startsWith('<figure')).join('');
    return `<section${pics.length ? ` class="${pics.length > 1 ? 'many' : 'with'}"` : ''}><div class="words">${text}</div>${pics.length ? `<div class="pics">${pics.join('')}</div>` : ''}</section>`;
  }).join('');
}

/** As partes de uma página, para a busca: o título, as palavras do título e da linha ~, e o texto sem os sinais do Markdown. */
export function parts(md) {
  return md.replace(/\r/g, '').trim().split(/\n(?=## )/).map((part) => {
    const title = part.match(/^##? (?:\d+\. )?(.*)/)[1];
    const more = (part.match(/^~ (.*)$/m) || ['', ''])[1];
    const text = part.replace(/^##? .*$/m, '').replace(/^~ .*$/m, '').replace(/!\[([^\]]*)\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|^[@>!|-]+ ?|\|[-|]+\|/gm, ' ');
    return { title, more, text };
  });
}
