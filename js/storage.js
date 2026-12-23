// Rascunhos guardados no navegador (localStorage).
// Cada rascunho tem uma chave própria, então dá para guardar vários: é a base
// da futura biblioteca de presets (lista, duplicar, apagar, comparar).

const KEY = 'konnotation.presets.v1';
const PREFS = 'konnotation.prefs.v1';

function readAll() {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || '{}');
    return data && typeof data === 'object' && data.drafts ? data : { drafts: {} };
  } catch {
    return { drafts: {} };
  }
}

function writeAll(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false; // navegador sem espaço ou em modo privado
  }
}

const newKey = () => 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Lista dos rascunhos, do mais recente para o mais antigo.
export function listDrafts() {
  const { drafts } = readAll();
  return Object.entries(drafts)
    .map(([key, d]) => ({ key, ...d }))
    .sort((a, b) => b.updated - a.updated);
}

export function loadDraft(key) {
  const d = readAll().drafts[key];
  return d ? { key, ...d } : null;
}

// Guarda (ou cria) um rascunho. meta: { lang, origin } (de onde veio).
export function saveDraft(key, preset, meta = {}) {
  const data = readAll();
  const k = key || newKey();
  const old = data.drafts[k] || {};
  data.drafts[k] = { ...old, ...meta, preset, updated: Date.now() };
  writeAll(data);
  return k;
}

export function deleteDraft(key) {
  const data = readAll();
  delete data.drafts[key];
  writeAll(data);
}

export function duplicateDraft(key) {
  const d = loadDraft(key);
  if (!d) return null;
  return saveDraft(null, JSON.parse(JSON.stringify(d.preset)), { lang: d.lang, origin: d.origin });
}

export function getPref(name, fallback) {
  try { return (JSON.parse(localStorage.getItem(PREFS) || '{}')[name]) ?? fallback; } catch { return fallback; }
}

export function setPref(name, value) {
  try {
    const p = JSON.parse(localStorage.getItem(PREFS) || '{}');
    p[name] = value;
    localStorage.setItem(PREFS, JSON.stringify(p));
  } catch { /* sem localStorage: segue sem guardar */ }
}
