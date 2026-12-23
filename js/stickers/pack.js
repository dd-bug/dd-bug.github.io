// Regras dos pacotes de figurinhas, iguais às do plugin (konnotation/stickers.lua).
// Formato completo: guia para criar figurinhas, no repositório do plugin.

export const FORMAT = 1;
export const LIMITS = {
  maxBytes: 2 * 1024 * 1024, // o plugin aceita até 2 MB por imagem
  maxImages: 200,            // o plugin aceita até 200 por pacote
  warnImages: 40,            // a página avisa acima de 40 (2 páginas da janela)
  name: 80,                  // name e labels, por idioma
  author: 40,                // author e cada feat
  text: 300,                 // license e link
  file: 40,                  // nome que a página sugere para arquivo e pasta
  side: 480,                 // lado maior que a página gera
  minSide: 100, maxSide: 4000,
  goodBytes: 150 * 1024,     // peso que a página procura em cada imagem
};

export const IMAGE_EXT = ['png', 'webp', 'svg', 'jpg', 'jpeg'];
export const IMAGE_TYPES = { png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', jpg: 'image/jpeg', jpeg: 'image/jpeg' };

// Nome para comparar: sem acento, em minúsculas, e com espaço, hífen e sublinhado iguais.
export function norm(s) {
  if (typeof s !== 'string') return '';
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[øØ]/g, 'o').replace(/[łŁ]/g, 'l')
    .toLowerCase().replace(/[\s\-_]+/g, '-').replace(/^-+|-+$/g, '');
}

// Nome de arquivo ou pasta como aparece na tela: hífen e sublinhado viram espaço.
export const pretty = (s) => s.replace(/[-_]+/g, ' ').trim();

// O nome serve para a linha da nota ([figurinha: pacote/nome])?
export const validName = (s) => typeof s === 'string' && s !== '' && !/[[\]/\\\n\r]/.test(s)
  && s !== '.' && s !== '..' && norm(s) !== '';

// Arquivo a ignorar sem avisar: ocultos e restos de computador.
export const isJunk = (name) => name.startsWith('.') || name === '__MACOSX'
  || ['thumbs.db', 'desktop.ini'].includes(name.toLowerCase());

// "feliz.png" → { name: 'feliz', ext: 'png' } (null se não for uma imagem aceita).
export function imageName(file) {
  const m = /^(.+)\.([^.]+)$/.exec(file);
  if (!m || !IMAGE_EXT.includes(m[2].toLowerCase())) return null;
  return { name: m[1], ext: m[2].toLowerCase() };
}

// Nome que a página sugere: minúsculas, sem acento, com hífen, até 40 letras.
export function suggestName(s) {
  const base = norm(String(s || '')).replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
  return base.slice(0, LIMITS.file).replace(/-+$/, '');
}
// O nome segue a sugestão da página (a-z, 0-9 e hífen, até 40)?
export const tidyName = (s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length <= LIMITS.file;

export const charCount = (s) => [...String(s)].length;

// --- pack.json -------------------------------------------------------------------------

function localized(v, where) {
  if (typeof v === 'string') v = { en: v };
  if (!v || typeof v !== 'object' || Array.isArray(v)) return [null, `${where}: deveria ser texto`];
  const out = {};
  for (const [lang, s] of Object.entries(v)) {
    if (!/^[A-Za-z]{2}$/.test(lang)) return [null, `${where}: idioma inválido`];
    if (typeof s !== 'string') return [null, `${where}.${lang}: deveria ser texto`];
    if (charCount(s) > LIMITS.name) return [null, `${where}.${lang}: texto longo demais`];
    if (/\S/.test(s)) out[lang.toLowerCase()] = s;
  }
  return [out];
}

function nick(v, where) {
  if (typeof v !== 'string') return [null, `${where}: precisa ser um texto (apelido)`];
  v = v.trim();
  if (charCount(v) > LIMITS.author) return [null, `${where}: no máximo ${LIMITS.author} letras`];
  return [v];
}

// Confere os dados do pack.json como o plugin. Devolve [dados limpos] ou [null, erro].
export function checkInfo(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return [null, 'não é um pack.json'];
  const out = { labels: {}, order: [] };
  let err;
  if (data.format !== undefined && data.format !== FORMAT) return [null, 'format: só a versão 1 é aceita'];
  if (data.name !== undefined) { [out.name, err] = localized(data.name, 'name'); if (!out.name) return [null, err]; }
  if (data.author !== undefined) {
    [out.author, err] = nick(data.author, 'author');
    if (out.author === null) return [null, err];
    if (out.author === '') delete out.author;
  }
  if (data.feat !== undefined) {
    const list = typeof data.feat === 'string' ? [data.feat] : data.feat;
    if (!Array.isArray(list)) return [null, 'feat: precisa ser uma lista de apelidos'];
    for (let i = 0; i < list.length; i++) {
      const [n, e] = nick(list[i], `feat[${i + 1}]`);
      if (n === null) return [null, e];
      if (n !== '') (out.feat ||= []).push(n);
    }
  }
  for (const k of ['license', 'link', 'cover']) {
    if (data[k] === undefined) continue;
    if (typeof data[k] !== 'string' || new TextEncoder().encode(data[k]).length > LIMITS.text) return [null, `${k}: deveria ser um texto curto`];
    if (/\S/.test(data[k])) out[k] = data[k];
  }
  if (data.order !== undefined) {
    if (!Array.isArray(data.order)) return [null, 'order: precisa ser uma lista de nomes'];
    for (let i = 0; i < data.order.length; i++) {
      if (typeof data.order[i] !== 'string') return [null, `order[${i + 1}]: deveria ser texto`];
      out.order.push(data.order[i]);
    }
  }
  if (data.labels !== undefined) {
    if (!data.labels || typeof data.labels !== 'object' || Array.isArray(data.labels)) return [null, 'labels: formato inválido'];
    for (const [n, v] of Object.entries(data.labels)) {
      const [tx, e] = localized(v, `labels.${n}`);
      if (!tx) return [null, e];
      out.labels[n] = tx;
    }
  }
  return [out];
}

// "fulana feat. ciclano" (null sem autoria).
export function creditOf(info) {
  const feat = (info.feat || []).filter(Boolean);
  if (!feat.length) return info.author || null;
  return `${info.author || 'unknown'} feat. ${feat.join(', ')}`;
}

// --- zip -------------------------------------------------------------------------------

// Onde fica cada arquivo do zip: { pack, file } (null = não interessa), como no plugin.
// "gatos/feliz.png" → gatos, feliz.png. Imagem solta no zip: o pacote ganha o nome do zip.
export function zipEntry(path, zipName) {
  if (typeof path !== 'string' || path.includes('\\') || path.startsWith('/')) return null;
  path = path.replace(/^\.\//, '');
  let m = /^([^/]+)\/([^/]+)$/.exec(path);
  let pack, file;
  if (m) [, pack, file] = m;
  else if ((m = /^([^/]+)$/.exec(path))) { pack = zipName; file = m[1]; }
  if (!file || isJunk(pack) || isJunk(file) || !validName(pack)) return null;
  if (file === 'pack.json') return { pack, file };
  const im = imageName(file);
  if (!im || !validName(im.name)) return null;
  return { pack, file };
}

const computerJunk = (path) => {
  const name = (/([^/]+)\/*$/.exec(path) || [])[1] || '';
  return path.startsWith('__MACOSX/') || name.startsWith('.') || ['thumbs.db', 'desktop.ini'].includes(name.toLowerCase());
};

// Separa o que veio no zip em pacotes. Devolve { packs: [{ id, files: [{file, bytes}], json }], skipped: [caminhos] }.
export function packsInZip(entries, zipName) {
  const by = new Map();
  const packs = [];
  const skipped = [];
  for (const e of entries) {
    const where = e.bytes ? zipEntry(e.path, zipName) : null;
    if (!where) { if (!computerJunk(e.path)) skipped.push(e.path); continue; }
    const k = norm(where.pack);
    if (!by.has(k)) { const p = { id: where.pack, files: [], json: null }; by.set(k, p); packs.push(p); }
    const p = by.get(k);
    if (where.file === 'pack.json') p.json = e.bytes;
    else p.files.push({ file: where.file, bytes: e.bytes });
  }
  return { packs: packs.filter((p) => p.files.length), skipped };
}
