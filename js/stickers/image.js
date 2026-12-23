// Prepara cada imagem para a tela de tinta, tudo no navegador:
// tira o fundo branco (só o que encosta na borda), recorta a sobra, põe borda branca,
// ajusta para 480 px no lado maior e grava em PNG (até 150 KB).

import { LIMITS } from './pack.js';

const WORK = 1200;      // lado maior enquanto trabalha (depois reduz para 480)
const BORDER = 8;       // borda branca, em px, na imagem final de 480
const WHITE = 235;      // a partir daqui (nos três canais) conta como branco do fundo
const CLEAR = 16;       // abaixo disso de opacidade conta como transparente

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, w); c.height = Math.max(1, h);
  return c;
}

// Abre a imagem num canvas de trabalho. SVG é desenhado já grande; as outras, no máximo WORK.
async function decode(item) {
  let src, w, h;
  if (item.ext === 'svg') {
    const img = new Image();
    img.src = item.url;
    await img.decode();
    w = img.naturalWidth || 480; h = img.naturalHeight || 480;
    const k = WORK / Math.max(w, h);
    w = Math.round(w * k); h = Math.round(h * k);
    src = img;
  } else {
    src = await createImageBitmap(item.src);
    w = src.width; h = src.height;
    const k = Math.min(1, WORK / Math.max(w, h));
    w = Math.round(w * k); h = Math.round(h * k);
  }
  const c = canvas(w, h);
  c.getContext('2d').drawImage(src, 0, 0, w, h);
  if (src.close) src.close();
  return { c, srcW: item.ext === 'svg' ? null : (src.width || w), srcH: item.ext === 'svg' ? null : (src.height || h) };
}

// Tira o fundo branco: pinta de transparente o branco ligado à borda da imagem.
// O branco de dentro da figura (olhos, barriga) fica, porque não encosta na borda.
export function clearOutside(data, w, h) {
  const d = data.data;
  const seen = new Uint8Array(w * h);
  const stack = [];
  const isBg = (i) => d[i * 4 + 3] < CLEAR || (d[i * 4] >= WHITE && d[i * 4 + 1] >= WHITE && d[i * 4 + 2] >= WHITE);
  const push = (i) => { if (!seen[i] && isBg(i)) { seen[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  let removed = 0;
  while (stack.length) {
    const i = stack.pop();
    if (d[i * 4 + 3] >= CLEAR) removed++;
    d[i * 4 + 3] = 0;
    const x = i % w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (i >= w) push(i - w);
    if (i < w * (h - 1)) push(i + w);
  }
  return removed;
}

// Onde está a figura: o retângulo sem as faixas vazias (transparentes ou brancas) em volta.
export function figureBox(data, w, h, whiteIsEmpty) {
  const d = data.data;
  const empty = (i) => d[i + 3] < CLEAR || (whiteIsEmpty && d[i] >= WHITE && d[i + 1] >= WHITE && d[i + 2] >= WHITE);
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!empty((y * w + x) * 4)) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  }
  if (x1 < 0) return null; // imagem vazia
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

// Monta a imagem final com lado maior `side`, com ou sem borda branca.
function compose(crop, side, border) {
  const b = border ? BORDER * side / LIMITS.side : 0;
  const k = (side - 2 * b) / Math.max(crop.width, crop.height);
  const cw = Math.max(1, Math.round(crop.width * k));
  const ch = Math.max(1, Math.round(crop.height * k));
  const out = canvas(cw + Math.round(2 * b), ch + Math.round(2 * b));
  const ctx = out.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  const ox = Math.round(b), oy = Math.round(b);
  if (b) {
    // Silhueta branca da figura, repetida em volta: vira o contorno.
    const sil = canvas(cw, ch);
    const s = sil.getContext('2d');
    s.imageSmoothingQuality = 'high';
    s.drawImage(crop, 0, 0, cw, ch);
    s.globalCompositeOperation = 'source-in';
    s.fillStyle = '#fff';
    s.fillRect(0, 0, cw, ch);
    for (let r = b / 3; r <= b + 0.01; r += b / 3) {
      for (let a = 0; a < 32; a++) {
        const t = (a / 32) * Math.PI * 2;
        ctx.drawImage(sil, ox + Math.cos(t) * r, oy + Math.sin(t) * r);
      }
    }
  }
  ctx.drawImage(crop, ox, oy, cw, ch);
  return out;
}

const toPng = (c) => new Promise((res) => c.toBlob(res, 'image/png'));

// Prepara uma figurinha. opts = { bg, border }. Devolve { blob, w, h, size, kept, removed, small, empty }.
export async function prepare(item, opts) {
  const { c, srcW, srcH } = await decode(item);
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const data = ctx.getImageData(0, 0, c.width, c.height);
  const removed = opts.bg ? clearOutside(data, c.width, c.height) : 0;
  const box = figureBox(data, c.width, c.height, !opts.bg);
  if (!box) return { empty: true };
  const untouched = !removed && box.x === 0 && box.y === 0 && box.w === c.width && box.h === c.height;

  // PNG que já está bom fica como veio (mesmos bytes): nada a mudar.
  const side0 = Math.max(srcW || 0, srcH || 0);
  if (item.ext === 'png' && !opts.border && untouched && side0 >= LIMITS.minSide && side0 <= LIMITS.side && item.size <= LIMITS.goodBytes) {
    return { blob: item.src, w: srcW, h: srcH, size: item.size, kept: true, removed: 0 };
  }

  if (removed) ctx.putImageData(data, 0, 0);
  const crop = canvas(box.w, box.h);
  crop.getContext('2d').drawImage(c, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);

  // Figura pequena demais: avisa que pode ficar borrada ao aumentar.
  const scaleBack = srcW ? srcW / c.width : 1;
  const small = item.ext !== 'svg' && Math.max(box.w, box.h) * scaleBack < 240;

  let side = LIMITS.side;
  let out, blob;
  for (;;) {
    out = compose(crop, side, opts.border);
    blob = await toPng(out);
    if (blob.size <= LIMITS.goodBytes || side <= 240) break;
    side = Math.round(side * 0.9); // pesada demais: um pouco menor
  }
  return { blob, w: out.width, h: out.height, size: blob.size, kept: false, removed, small };
}
