// A busca do site inteiro: a mesma no criador e na wiki. Procura nos lugares do site, na wiki, nos pacotes de figurinhas e em "O que mudou".
// Os textos só são lidos quando a pessoa abre a busca. Não liga para acentos nem maiúsculas. O visual está em css/busca.css.
import { INICIO, PACOTES } from './inicio/textos.js';
import { VERSOES } from './inicio/novidades.js';

const ROOT = new URL('../', import.meta.url).href;
const line = (d) => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const FIND = line('<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>'); // Lucide: search

// `mais`: outras palavras que a pessoa pode digitar para achar cada lugar.
export const BUSCA = {
  pt: { nome: 'Buscar', campo: 'Buscar no site', fechar: 'Fechar', nada: 'Não achei nada com essas palavras. Tente uma só, ou veja', perguntas: 'as perguntas frequentes', ir: 'Ir para', pacotes: 'Figurinhas para baixar', figurinhas: '{n} figurinhas',
    mais: { presets: 'criador editor categoria rótulo cor disfarce', figurinhas: 'criador imagem foto png recortar', biblioteca: 'biblioteca pacote emoji', wiki: 'ajuda manual tutorial guia' } },
  en: { nome: 'Search', campo: 'Search the site', fechar: 'Close', nada: 'Nothing found with those words. Try just one, or see', perguntas: 'the common questions', ir: 'Go to', pacotes: 'Stickers to download', figurinhas: '{n} stickers',
    mais: { presets: 'maker editor category label color mask', figurinhas: 'maker image photo png cut', biblioteca: 'library pack emoji', wiki: 'help manual tutorial guide' } },
  es: { nome: 'Buscar', campo: 'Buscar en el sitio', fechar: 'Cerrar', nada: 'No encontré nada con esas palabras. Prueba con una sola, o mira', perguntas: 'las preguntas frecuentes', ir: 'Ir a', pacotes: 'Stickers para descargar', figurinhas: '{n} stickers',
    mais: { presets: 'creador editor categoría etiqueta color', figurinhas: 'creador imagen foto png recortar', biblioteca: 'biblioteca paquete emoji', wiki: 'ayuda manual tutorial guía' } },
  fr: { nome: 'Rechercher', campo: 'Rechercher sur le site', fechar: 'Fermer', nada: 'Rien trouvé avec ces mots. Essayez-en un seul, ou voyez', perguntas: 'les questions fréquentes', ir: 'Aller à', pacotes: 'Stickers à télécharger', figurinhas: '{n} stickers',
    mais: { presets: 'créateur éditeur catégorie étiquette couleur', figurinhas: 'créateur image photo png découper', biblioteca: 'bibliothèque pack émoji', wiki: 'aide manuel tutoriel guide' } },
  it: { nome: 'Cerca', campo: 'Cerca nel sito', fechar: 'Chiudi', nada: 'Nessun risultato con queste parole. Prova con una sola, o guarda', perguntas: 'le domande frequenti', ir: 'Vai a', pacotes: 'Sticker da scaricare', figurinhas: '{n} sticker',
    mais: { presets: 'editor categoria etichetta colore', figurinhas: 'immagine foto png ritagliare', biblioteca: 'biblioteca pacchetto emoji', wiki: 'aiuto manuale tutorial guida' } },
};

const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const clean = (s) => s.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\(.+?\)/g, '$1');
const get = (path, kind) => fetch(ROOT + path).then((r) => (r.ok ? r[kind]() : null)).catch(() => null);
const item = (lugar, href, title, small, more, text, img) => ({ lugar, href: ROOT + href, title, small, img, top: plain(`${title} ${more}`), all: plain(text) });

function places(l) {
  const T = INICIO[l];
  return [['presets', '#/presets'], ['figurinhas', '#/figurinhas'], ['biblioteca', '#/biblioteca'], ['wiki', `wiki/#/${l}/inicio`]]
    .map(([id, href]) => item(id, href, T.lugares[id], T.legendas[id].replace('{n}', PACOTES), BUSCA[l].mais[id], T.legendas[id]))
    .concat(item('inicio', '#/novidades', T.mudou, T.novidadesDa.replace('{v}', VERSOES[0].versao), T.novidades, ''));
}

async function wiki(l) {
  const [{ PAGES }, { parts }] = await Promise.all([import(`${ROOT}wiki/js/menu.js`), import(`${ROOT}wiki/js/texto.js`)]);
  const all = await Promise.all(PAGES.filter((p) => !p.soon).map(async (p) => {
    const md = await get(`wiki/textos/${l}/${p.id}.md`, 'text');
    return md ? parts(md).map((x, i) => item('wiki', `wiki/#/${l}/${p.id}${i ? `/${i}` : ''}`, x.title, i ? p.name[l] : '', x.more, `${p.name[l]} ${x.text}`)) : [];
  }));
  return all.flat();
}

async function packs(l) {
  const say = (v) => (typeof v === 'string' ? v : (v && (v[l] || v.en || Object.values(v)[0])) || '');
  return ((await get('figurinhas/index.json', 'json')) || []).map((p) => ({
    ...item('biblioteca', `#/biblioteca/${p.id}`, say(p.name), BUSCA[l].figurinhas.replace('{n}', p.stickers.length), [say(p.tags)].flat().join(' '), `${say(p.description)} ${p.author}`),
    stickers: p.stickers.map((s) => ({ name: say(s.name), words: plain(say(s.name)), img: `${ROOT}figurinhas/miniaturas/${p.id}/${s.img}` })),
  }));
}

const news = (l) => VERSOES.map((v) => item('inicio', '#/novidades', `${v.versao} · ${v[l].titulo}`, '', '', clean(JSON.stringify(v[l]))));

const kept = {};
const read = (l) => (kept[l] ||= Promise.all([places(l), wiki(l).catch(() => []), packs(l), news(l)]));

// Vale o começo de cada palavra: “simb” acha “símbolos”. Título e palavras parecidas contam mais que o texto.
const starts = (text, w) => text.split(/[^\p{L}\p{N}]+/u).some((x) => x.startsWith(w));
function rank(list, ask, max) {
  return list.map((x) => {
    const found = x.stickers && x.stickers.find((s) => ask.every((w) => starts(s.words, w)));
    return { x: found ? { ...x, img: found.img, small: found.name } : x, n: found ? 4 : ask.reduce((n, w) => n + (starts(x.top, w) ? (x.small ? 5 : 6) : starts(x.all, w) ? 1 : -99), 0) };
  }).filter((r) => r.n > 0).sort((a, b) => b.n - a.n).slice(0, max).map((r) => r.x);
}

let box;
/** Abre a busca no idioma da página. */
export function openSearch(l) {
  const T = BUSCA[l], back = document.activeElement;
  if (!box) { box = document.createElement('dialog'); box.className = 'busca'; document.body.append(box); }
  box.setAttribute('aria-label', T.campo);
  box.innerHTML = `<div class="campo">${FIND}<input type="search" placeholder="${T.campo}" aria-label="${T.campo}" autocomplete="off" enterkeyhint="search"><button type="button">${T.fechar}</button></div><div class="achados" role="status"></div>`;
  const input = box.querySelector('input'), out = box.querySelector('.achados');
  const group = (name, list) => (list.length ? `<h2>${name}</h2><ul>${list.map((x) => `<li><a data-lugar="${x.lugar}" href="${html(x.href)}">${x.img ? `<img src="${html(x.img)}" alt="">` : '<i></i>'}<span>${html(x.title)}${x.small ? `<small>${html(x.small)}</small>` : ''}</span></a></li>`).join('')}</ul>` : '');
  const draw = async () => {
    const words = input.value, ask = plain(words).split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1);
    if (!ask.length) { out.innerHTML = group(T.ir, places(l)); return; }
    const [a, b, c, d] = await read(l);
    if (input.value !== words) return; // já escreveu outra coisa
    const N = INICIO[l];
    out.innerHTML = group(T.ir, rank(a, ask, 3)) + group(N.lugares.wiki, rank(b, ask, 7)) + group(T.pacotes, rank(c, ask, 4)) + group(N.mudou, rank(d, ask, 3))
      || `<p>${T.nada} <a href="${ROOT}wiki/#/${l}/perguntas">${T.perguntas}</a>.</p>`;
    out.scrollTop = 0;
  };
  input.oninput = draw;
  input.onkeydown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); box.close(); return; } // senão, o primeiro Esc só apagaria o texto
    const first = e.key === 'Enter' && out.querySelector('a'); if (first) { e.preventDefault(); first.click(); }
  };
  box.onclick = (e) => { if (e.target === box || e.target.closest('a, .campo button')) box.close(); };
  box.onclose = () => back?.focus?.();
  draw();
  box.showModal();
  input.focus();
  read(l);
}
