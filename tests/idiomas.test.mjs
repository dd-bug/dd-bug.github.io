// Os cinco idiomas da página: os mesmos textos, com os mesmos {pedaços}. Rode: node tests/idiomas.test.mjs
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { setUiLang, t, message, UI_LANGS } from '../js/i18n.js';
import { st } from '../js/stickers/strings.js';

globalThis.document = { documentElement: {} }; // a página não existe aqui
const read = (f) => readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const keysIn = (src) => [...new Set([...src.matchAll(/^    (\w+): (?:'|`|\()/gm)].map((m) => m[1]))];
const holes = (s) => [...new Set(String(s).match(/\{\w+\}/g) || [])].sort();
const src = read('i18n.js');
const ui = keysIn(src.slice(src.indexOf('  en: {'), src.indexOf('const NAMES')));
const codes = keysIn(src.slice(src.lastIndexOf('  en: {\n    notObject')));
const stick = read('stickers/strings.js');
const sk = keysIn(stick.slice(stick.indexOf('  en: {')));
const SAME = ['sample', 'sampleStart', 'ouch', 'dims']; // de propósito, iguais ao inglês
const p = { n: 3, pos: 1, c: 'red', where: 'type', field: 'name', name: 'Lorem', max: 10, lang: 'es', list: '{list}', folder: 'gatos',
  got: 2, id: 'x', v: 'x', icon: 'x', other: 'x', d: 'x', kind: 'x', j: 1 };

for (const l of Object.keys(UI_LANGS)) {
  if (l === 'pt' || l === 'en') continue;
  const mod = await import(`../js/idiomas/${l}.js`);
  for (const [keys, own, get] of [[ui, mod.ui, t], [sk, mod.stickers, st]]) {
    assert.ok(keys.length > 100);
    assert.deepEqual(keys.filter((k) => !SAME.includes(k) && !(k in own)), [], `${l}: faltam textos`);
    assert.deepEqual(Object.keys(own).filter((k) => !keys.includes(k) && !k.startsWith('of_')), [], `${l}: textos sobrando`);
    for (const k of keys) {
      setUiLang('en'); const en = holes(get(k, typeof own[k] === 'function' ? p : {}));
      setUiLang(l); assert.deepEqual(holes(get(k, typeof own[k] === 'function' ? p : {})), en, `${l}: ${k}`);
    }
  }
  for (const code of codes) assert.ok(!/undefined/.test(message({ code, p })) && message({ code, p }) !== code, `${l}: ${code}`);
}
console.log(`${ui.length + sk.length + codes.length} textos conferidos em ${Object.keys(UI_LANGS).length} idiomas.`);
