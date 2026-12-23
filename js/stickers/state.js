// O pacote que está aberto no criador de figurinhas (só na memória desta aba).

import { LIMITS, IMAGE_TYPES, FORMAT, imageName, isJunk, checkInfo, packsInZip, suggestName, norm, validName, charCount } from './pack.js';
import { writeZip } from './zip.js';
import { readZip } from './zip.js';
import { prepare } from './image.js';

export const sticker = {
  pack: null, // { id, info, items, origin: 'new'|'zip', zipFile, jsonBad }
  notes: [],  // avisos do que aconteceu ao abrir: [{ key, params }]
};

let seq = 0;

function newItem(file, bytes, ext) {
  const blob = new Blob([bytes], { type: IMAGE_TYPES[ext] });
  // opts: null = segue o pacote; { bg, border } = só esta imagem é diferente.
  // out: a imagem pronta ({ blob, url, w, h, size, kept, ... }), feita com as escolhas em outKey.
  // key: o nome da figurinha (vira o nome do arquivo e vai na nota). locked: veio de um pacote pronto.
  return { id: ++seq, file, name: imageName(file).name, key: '', label: null, locked: false, ext, src: blob, url: URL.createObjectURL(blob), size: bytes.length, opts: null, out: null, outKey: '' };
}

function dropUrls(it) {
  URL.revokeObjectURL(it.url);
  if (it.out && it.out.url && !it.out.kept) URL.revokeObjectURL(it.out.url);
}

export function clearPack() {
  if (sticker.pack) for (const it of sticker.pack.items) dropUrls(it);
  sticker.pack = null;
  sticker.notes = [];
}

const note = (key, params = {}) => sticker.notes.push({ key, params });

// Aceita uma imagem? Devolve a extensão, ou anota o motivo e devolve null.
function accept(fileName, size) {
  if (/\.gif$/i.test(fileName)) { note('gif', { file: fileName }); return null; }
  const im = imageName(fileName);
  if (!im) { note('notImage', { file: fileName }); return null; }
  if (size > LIMITS.maxBytes) { note('tooBig', { file: fileName }); return null; }
  return im.ext;
}

function fit(items) {
  if (items.length > LIMITS.maxImages) { note('manyImages'); items.length = LIMITS.maxImages; }
  return items;
}

// Imagens soltas (File[]): começam um pacote novo ou entram no que está aberto.
export async function addImages(files) {
  const add = [];
  for (const f of files) {
    if (isJunk(f.name)) continue;
    const ext = accept(f.name, f.size);
    if (!ext) continue;
    try { add.push(newItem(f.name, new Uint8Array(await f.arrayBuffer()), ext)); } catch { note('unreadable', { file: f.name }); }
  }
  if (!add.length) return false;
  if (!sticker.pack) {
    // Imagens novas: tirar o fundo branco já vem ligado; borda, desligada.
    // idAuto: a pasta segue o nome do pacote até a pessoa mexer nela.
    sticker.pack = { id: '', idAuto: true, title: null, cover: null, ...blankCredit(), license: DEFAULT_LICENSE, info: { labels: {}, order: [] }, items: [], origin: 'new', opts: { bg: true, border: false } };
  }
  // Nome sugerido a partir do arquivo; se já existir, ganha -2, -3...
  const taken = new Set(sticker.pack.items.map((it) => norm(it.key)));
  for (const it of add) {
    const base = suggestName(it.name) || 'figurinha';
    let key = base;
    for (let n = 2; taken.has(norm(key)); n++) key = `${base.slice(0, LIMITS.file - String(n).length - 1)}-${n}`;
    it.key = key;
    taken.add(norm(key));
  }
  sticker.pack.items = fit([...sticker.pack.items, ...add]);
  return true;
}

// Um .zip de figurinhas. Abre o primeiro pacote que houver nele.
export async function openZip(file) {
  let entries;
  try { entries = await readZip(await file.arrayBuffer()); } catch { note('notZip', { file: file.name }); return false; }
  const zipName = file.name.replace(/\.[^.]+$/, '');
  const { packs, skipped } = packsInZip(entries, zipName);
  if (!packs.length) { note('zipEmpty', { file: file.name }); return false; }
  if (packs.length > 1) note('zipMany', { n: packs.length, name: packs[0].id });
  const p = packs[0];
  const items = [];
  for (const f of p.files) {
    const ext = accept(f.file, f.bytes.length); // o que não entra já fica anotado
    if (ext) { const it = newItem(f.file, f.bytes, ext); it.key = it.name; it.locked = true; items.push(it); }
  }
  if (skipped.length) note('skipped', { list: skipped.join(', ') });
  let info = { labels: {}, order: [] };
  let jsonBad = null;
  if (p.json) {
    let data;
    try { data = JSON.parse(new TextDecoder().decode(p.json).replace(/^\uFEFF/, '')); } catch { jsonBad = 'JSON'; }
    if (!jsonBad) {
      const [good, why] = checkInfo(data);
      if (good) info = good; else jsonBad = why;
    }
    if (jsonBad) note('jsonBad', { name: p.id, why: jsonBad });
  }
  // Como o plugin: nomes iguais vale o primeiro em ordem alfabética; depois, a ordem do pack.json.
  items.sort((a, b) => (norm(a.name) < norm(b.name) ? -1 : norm(a.name) > norm(b.name) ? 1 : a.file < b.file ? -1 : 1));
  const pos = new Map();
  info.order.forEach((n, i) => { if (!pos.has(norm(n))) pos.set(norm(n), i); });
  const far = info.order.length;
  items.sort((a, b) => (pos.get(norm(a.name)) ?? far) - (pos.get(norm(b.name)) ?? far)); // sort estável
  const labels = new Map(Object.entries(info.labels).map(([k, v]) => [norm(k), v]));
  for (const it of items) it.label = labels.get(norm(it.name)) || null;
  const cover = info.cover ? items.find((it) => norm(it.name) === norm(info.cover)) : null;
  clearPackKeepNotes();
  // Pacote pronto: as imagens ficam como vieram, a não ser que a pessoa ligue algo.
  sticker.pack = {
    id: p.id, idAuto: false, idLocked: true, title: info.name || null, cover: cover ? cover.id : null, ...creditFrom(info),
    info, items: fit(items), origin: 'zip', zipFile: file.name, jsonBad, opts: { bg: false, border: false },
    // Os nomes que já estavam no pacote: as notas antigas procuram por eles.
    origNames: items.map((it) => it.name),
  };
  return true;
}

function clearPackKeepNotes() {
  if (sticker.pack) for (const it of sticker.pack.items) dropUrls(it);
  sticker.pack = null;
}

export function removeItem(id) {
  const p = sticker.pack;
  const i = p.items.findIndex((x) => x.id === id);
  if (i >= 0) { dropUrls(p.items[i]); p.items.splice(i, 1); }
  if (!p.items.length) clearPack();
}

export const suggestPackId = (p) => p.id || suggestName((p.items[0] || {}).name || '');

// Escolhas que valem para uma imagem: as dela, ou as do pacote.
export const optsOf = (it) => it.opts || sticker.pack.opts;
const keyOf = (o) => `${o.bg ? 1 : 0}${o.border ? 1 : 0}`;
export const isReady = (it) => it.out && it.outKey === keyOf(optsOf(it));

// Prepara as imagens que ainda não estão prontas, uma de cada vez. onEach é chamado a cada uma.
let running = null;
export function prepareAll(onEach) {
  if (running) { running.again = true; running.onEach = onEach; return running.done; }
  const job = { again: false, onEach };
  job.done = (async () => {
    do {
      job.again = false;
      for (const it of [...(sticker.pack ? sticker.pack.items : [])]) {
        if (!sticker.pack || !sticker.pack.items.includes(it) || isReady(it)) continue;
        const key = keyOf(optsOf(it));
        let res;
        try { res = await prepare(it, optsOf(it)); } catch { res = { failed: true }; }
        if (!sticker.pack || !sticker.pack.items.includes(it)) continue;
        if (it.out && it.out.url && !it.out.kept) URL.revokeObjectURL(it.out.url);
        it.out = res;
        if (res.blob) res.url = res.kept ? it.url : URL.createObjectURL(res.blob);
        it.outKey = key;
        job.onEach && job.onEach(it);
      }
    } while (job.again);
    running = null;
  })();
  running = job;
  return job.done;
}

// Problemas de um nome: 'empty', 'bad' (tem [ ] / \\), 'long', 'repeat' ou null.
export function nameIssue(it) {
  const k = it.key.trim();
  if (!k) return 'empty';
  if (!validName(k)) return 'bad';
  if ([...k].length > LIMITS.file && !it.locked) return 'long';
  if (sticker.pack.items.some((o) => o !== it && norm(o.key) === norm(k))) return 'repeat';
  return null;
}

// --- o pacote ---------------------------------------------------------------------

// Um texto com idiomas ({ en: 'Gatos' }): o do idioma pedido, senão inglês, senão o primeiro (como o plugin).
export function textIn(t, lang) {
  if (!t) return '';
  if (t[lang]) return t[lang];
  if (t.en) return t.en;
  const first = Object.keys(t).sort()[0];
  return first ? t[first] : '';
}

// Muda o texto de um campo com idiomas. Sem traduções: um texto só, que vale para todos.
// Se já veio com vários idiomas, muda o que aparece e mantém os outros.
export function setText(t, lang, value) {
  const v = value.trim() ? value : '';
  const keys = t ? Object.keys(t) : [];
  if (keys.length <= 1) return v ? { en: v } : null;
  const shown = t[lang] ? lang : t.en ? 'en' : keys.sort()[0];
  const out = { ...t };
  if (v) out[shown] = v; else delete out[shown];
  return Object.keys(out).length ? out : null;
}

export const coverOf = (p) => p.items.find((it) => it.id === p.cover) || p.items[0] || null;

export function moveItem(id, dir) {
  const items = sticker.pack.items;
  const i = items.findIndex((x) => x.id === id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= items.length) return false;
  [items[i], items[j]] = [items[j], items[i]];
  return true;
}

export function sortItems() {
  sticker.pack.items.sort((a, b) => (norm(a.key) < norm(b.key) ? -1 : norm(a.key) > norm(b.key) ? 1 : 0));
}

// A ordem é a alfabética (a que o plugin usa sem "order")?
export const isAlpha = (items) => items.every((it, i) => i === 0 || norm(items[i - 1].key) <= norm(it.key));

// Problema do nome da pasta: 'empty', 'bad', 'long' ou null.
export function packIdIssue(p) {
  const k = p.id.trim();
  if (!k) return 'empty';
  if (!validName(k)) return 'bad';
  if ([...k].length > LIMITS.file && !p.idLocked) return 'long';
  return null;
}

// --- autoria ----------------------------------------------------------------------

// author: o apelido digitado (pacote novo). authorLock: a autoria que já veio no pacote,
// que não muda. myNick: quem adaptou, entra no fim do "feat".
function blankCredit() { return { author: '', authorLock: null, featLock: [], myNick: '', license: '', link: '', creditLocked: false }; }
// A licença dos pacotes feitos aqui. Não muda.
export const DEFAULT_LICENSE = 'CC BY 4.0';

function creditFrom(info) {
  const feat = info.feat || [];
  // Como o plugin: feat sem author conta como autoria ("unknown feat. ...").
  const lock = info.author || (feat.length ? 'unknown' : null);
  // Sem autoria, a pessoa passa a ser quem fez, e o pacote sai com a licença da página.
  return { ...blankCredit(), authorLock: lock, featLock: [...feat], license: lock ? info.license || '' : DEFAULT_LICENSE, link: info.link || '', creditLocked: !!lock };
}

// O que vai no pack.json: { author, feat?, license?, link? }. Sem apelido: "unknown".
export function creditFields(p) {
  const out = { author: p.authorLock || p.author.trim() || 'unknown' };
  const feat = [...p.featLock];
  const me = p.myNick.trim();
  if (p.authorLock && me && me !== p.authorLock && !feat.includes(me)) feat.push(me);
  if (feat.length) out.feat = feat;
  if (p.license.trim()) out.license = p.license.trim();
  if (p.link.trim()) out.link = p.link.trim();
  return out;
}

export const bytes = (s) => new TextEncoder().encode(s).length;

// --- o .zip -----------------------------------------------------------------------

// Um texto com idiomas no pack.json: um texto só quando não há tradução.
const plain = (t) => (Object.keys(t).length === 1 && t.en !== undefined ? t.en : t);

// O pack.json, sem campos vazios.
export function packJson(p) {
  const out = { format: FORMAT };
  if (p.title && Object.keys(p.title).length) out.name = plain(p.title);
  Object.assign(out, creditFields(p));
  const items = p.items;
  const cover = coverOf(p);
  if (cover && items[0] && cover !== items[0]) out.cover = cover.key.trim();
  if (!isAlpha(items)) out.order = items.map((it) => it.key.trim());
  const labels = {};
  for (const it of items) if (it.label && Object.keys(it.label).length) labels[it.key.trim()] = plain(it.label);
  if (Object.keys(labels).length) out.labels = labels;
  return out;
}

// O que impede de baixar: [{ key, params }]. Vazio = pode baixar.
export function blockers(p) {
  const out = [];
  const add = (key, params = {}) => out.push({ key, params });
  if (packIdIssue(p)) add('blockId');
  const badNames = p.items.filter((it) => nameIssue(it)).length;
  if (badNames) add('blockNames', { n: badNames });
  const busy = p.items.filter((it) => !isReady(it)).length;
  if (busy) add('blockBusy', { n: busy });
  const broken = p.items.filter((it) => isReady(it) && (it.out.empty || it.out.failed));
  for (const it of broken) add('blockBroken', { file: it.file });
  if (charCount(p.author.trim()) > LIMITS.author || charCount(p.myNick.trim()) > LIMITS.author) add('blockNick');
  if (bytes(p.link.trim()) > LIMITS.text) add('blockLink');
  if (!p.items.length) add('blockEmpty');
  return out;
}

// Nomes que estavam no pacote aberto e não estão mais (as notas com eles deixam de mostrar a figurinha).
export function lostNames(p) {
  if (!p.origNames) return [];
  const now = new Set(p.items.map((it) => norm(it.key)));
  return p.origNames.filter((n) => !now.has(norm(n)));
}

// O .zip: uma pasta com o nome do pacote, as imagens e o pack.json. Nada de subpastas.
export async function buildZip(p, when) {
  const id = p.id.trim();
  const files = [{ path: `${id}/` }];
  for (const it of p.items) files.push({ path: `${id}/${it.key.trim()}.png`, bytes: new Uint8Array(await it.out.blob.arrayBuffer()) });
  const json = packJson(p);
  files.push({ path: `${id}/pack.json`, bytes: new TextEncoder().encode(JSON.stringify(json, null, 2) + '\n') });
  return { blob: writeZip(files, when), name: `${id}.zip`, json };
}
