// Mostra um trecho de texto com um dos 22 disfarces do plugin, em HTML/CSS.

import { MASKS } from './schema.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function zigzag(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="6"><path d="M0 5 L2 1 L4 5 L6 1 L8 5" fill="none" stroke="${color}" stroke-width="1.5"/></svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
}

// Ondinhas que se repetem na linha toda.
function waves(color) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="8"><path d="M0 4 Q4 0 8 4 T16 4" fill="none" stroke="${color}" stroke-width="1"/></svg>`;
  return `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
}

// text já pode vir com HTML (escape antes, se for texto da pessoa).
export function drawn(html, mask, color) {
  const d = MASKS.includes(mask) ? mask : 'none';
  let style = `--c:${color}`;
  if (d === 'zigzag') style += `;background-image:${zigzag(color)}`;
  if (d === 'waves') style += `;background-image:${waves(color)}`;
  return `<span class="dw d-${d}" style="${style}">${html}</span>`;
}
