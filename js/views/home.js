// A página inicial (#/) e "O que mudou" (#/novidades). Textos: js/inicio/. Imagens: inicio/. O visual está em css/inicio.css.
import { uiLang } from '../i18n.js';
import { INICIO, PACOTES } from '../inicio/textos.js';
import { VERSOES } from '../inicio/novidades.js';

export const home = (k) => INICIO[uiLang()][k];
const wiki = (page) => `wiki/#/${uiLang()}/${page}`;
const lines = (s) => s.replace(/\n/g, '<br>');
// Cada **pedaço** ganha uma cor de marca-texto; no título e na frase final, a do logo.
const mark = (s, cor) => lines(s).replace(/\*\*(.+?)\*\*/g, cor ? `<mark style="--m:var(--mt-${cor})">$1</mark>` : '<span class="traco-curto">$1</span>');
const face = (name, cls) => `<img class="${cls}" src="inicio/reactions-${name}.webp" alt="" width="300" height="300">`;
// O balão só tem palavras em português e inglês; nos outros idiomas, entra uma carinha.
const balloon = () => (['pt', 'en'].includes(uiLang()) ? `<img class="fig balao" src="inicio/balao-${uiLang()}.webp" alt="" width="300" height="320">` : face('happy', 'fig balao'));
const DEVS = 'https://github.com/dd-bug/konnotation.koplugin/blob/main/docs/for-developers.md';
const CREDITS = () => `https://github.com/dd-bug/konnotation.koplugin/blob/main/CREDITS${uiLang() === 'pt' ? '.pt-BR' : ''}.md`;
const stroke = (cls, box, d, w) => `<svg class="traco ${cls}" viewBox="${box}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function foot(v) {
  return `<footer class="pe"><a href="#/novidades">${home('novidadesDa').replace('{v}', v)}</a><a href="${DEVS}">${home('devs')}</a><span class="c">${home('colagem')} <a href="${CREDITS()}">${home('creditos')}</a></span></footer>`;
}

export function renderHome(main) {
  const T = INICIO[uiLang()], now = VERSOES[0], news = now[uiLang()], v = (s) => s.replace('{v}', now.versao);
  const places = [['presets', '#/presets'], ['figurinhas', '#/figurinhas'], ['biblioteca', '#/biblioteca'], ['wiki', wiki('inicio')]];
  main.innerHTML = `<div class="inicio">
  <div class="palco">
    ${stroke('so-pc', '0 0 1200 600', 'M-1500 199 L-60 199 C180 187 420 205 640 196 C800 189 860 110 960 110 C1120 110 1150 330 1010 400 C880 462 740 420 740 330 C740 210 930 190 1040 270 C1130 335 1160 400 1290 400 L2700 400', 78)}
    ${stroke('so-cel', '0 0 390 800', 'M-30 107 C100 100 220 110 310 104 C440 98 440 250 408 350 C370 470 60 440 44 580 C34 690 260 640 430 660', 46)}
    <div class="texto">
      <a class="aviso" href="#/novidades"><b>${T.novo}</b>${v(T.confira)}</a>
      <h1>${T.titulo.map((x) => `<span>${x}</span>`).join(' ')}</h1>
      <p>${lines(T.descricao)}<small>${T.plugin}</small></p>
      <div class="botoes"><a class="btn dark" href="${wiki('instalar')}">${T.instalar}</a><a class="txt" href="${wiki('marcar')}">${T.comoFunciona}</a></div>
    </div>
    <div class="arte" aria-hidden="true">
      <img class="base" src="inicio/colagem.webp" srcset="inicio/colagem-720.webp 720w, inicio/colagem.webp 1220w" sizes="(max-width: 760px) 350px, 610px" alt="" width="1220" height="1132">
      ${T.rotulos.map((r, i) => `<span class="rot r${i + 1}">${r}</span>`).join('')}
      ${face('enchanted', 'fig encantada')}${face('celebrating', 'fig festa')}${balloon()}<span class="kao">\\(^_^)/</span>
    </div>
  </div>
  <nav class="lugares">${places.map(([id, href]) => `<a href="${href}" data-lugar="${id}"><b>${T.lugares[id]}</b><small>${T.legendas[id].replace('{n}', PACOTES)}</small></a>`).join('')}</nav>
  <section class="papo">
    <h2>${mark(T.ideia)}${face('waving', 'acena')}</h2>
    <div class="ideias">
      <div><p>${mark(T.papel, 'amarelo')}</p></div>
      <div><p>${mark(T.ereader, 'turquesa')}</p><p>${mark(T.aqui, 'rosa')}</p></div>
      <div><p><b>${T.naoFaz}</b></p><ul>${T.vantagens.map((x) => `<li>${x}</li>`).join('')}</ul></div>
    </div>
    <p class="fim">${mark(T.fim)}</p>
  </section>
  <section class="novo">
    <div><span class="tag">${T.novidades}</span><h2>${news.titulo}</h2><a class="btn" href="#/novidades">${v(T.verMudou)}</a></div>
    <ul>${news.resumo.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join('')}</ul>
    ${face('excited', 'pisca')}
  </section>
  ${foot(now.versao)}</div>`;
}

const words = (s) => s.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[(.+?)\]\((.+?)\)/g, (_, a, page) => `<a href="${wiki(page)}">${a}</a>`);

export function renderNews(main) {
  const T = INICIO[uiLang()];
  main.innerHTML = `<div class="inicio mudou">
  <h1>${T.mudou}</h1><p class="lead">${T.mudouTexto}</p><p class="dica">${words(T.qualVersao)}</p>
  ${VERSOES.map((x) => { const n = x[uiLang()]; return `<section class="versao"><span class="tag">${x.versao}</span><h2>${n.titulo}</h2>
    <div class="grupos">${n.grupos.map(([name, list]) => `<div>${name ? `<h3>${name}</h3>` : ''}<ul>${list.map((i) => `<li>${words(i)}</li>`).join('')}</ul></div>`).join('')}</div>${n.nota ? `<p class="dica">${n.nota}</p>` : ''}</section>`; }).join('')}
  </div>`;
}
