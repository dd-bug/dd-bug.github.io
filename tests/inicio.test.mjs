// A página inicial e "O que mudou": os cinco idiomas completos (com os textos da busca), os nomes do menu iguais aos da wiki e os links certos. Rode: node tests/inicio.test.mjs
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { INICIO, PACOTES } from '../js/inicio/textos.js';
import { VERSOES } from '../js/inicio/novidades.js';
import { BUSCA } from '../js/busca.js';
import { UI_LANGS } from '../js/i18n.js';

const langs = Object.keys(UI_LANGS);
// A mesma forma em todos: chaves, tamanho das listas, {pedaços} e quantos **marca-textos**.
const shape = (x) => Array.isArray(x) ? x.map(shape) : x && typeof x === 'object' ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, shape(v)]))
  : [(x.match(/\{\w\}/g) || []).join(), x.split('**').length, (x.match(/\]\([\w-]+\)/g) || []).join(), x.trim() ? 'texto' : 'vazio'].join('|');
for (const l of langs) {
  assert.deepEqual(shape(INICIO[l]), shape(INICIO.pt), l);
  assert.deepEqual(shape(BUSCA[l]), shape(BUSCA.pt), `busca ${l}`);
  for (const v of VERSOES) assert.deepEqual(shape(v[l]), shape(v.pt), `${v.versao} ${l}`);
  for (const p of new Set(JSON.stringify(VERSOES.map((v) => v[l])).match(/\]\(([\w-]+)\)/g))) {
    const f = new URL(`../../wiki/textos/${l}/${p.slice(2, -1)}.md`, import.meta.url), g = new URL(`../wiki/textos/${l}/${p.slice(2, -1)}.md`, import.meta.url);
    assert.ok(existsSync(f) || existsSync(g), `${l}: não existe ${p}`);
  }
}
assert.equal(JSON.parse(readFileSync(new URL('../figurinhas/index.json', import.meta.url))).length, PACOTES, 'mudou o número de pacotes: acerte PACOTES em js/inicio/textos.js');
const n = VERSOES.map((v) => v.versao.split('.').reduce((a, b) => a * 1000 + Number(b), 0));
assert.deepEqual(n, [...n].sort((a, b) => b - a), 'a versão mais nova vem primeiro');
assert.equal(VERSOES[0].pt.resumo.length, 3);
// O menu da wiki usa os mesmos nomes (na pasta de trabalho e no site, a wiki fica em lugares diferentes).
const menu = ['../../wiki/js/menu.js', '../wiki/js/menu.js'].map((f) => new URL(f, import.meta.url)).find((f) => existsSync(f));
const { UI } = await import(menu);
for (const l of langs) for (const k of Object.keys(INICIO.pt.lugares)) assert.equal(UI[l][k], INICIO[l].lugares[k], `menu da wiki, ${l}: ${k}`);
// Os rótulos da colagem são os do KS special.
const ks = JSON.parse(readFileSync(new URL('../presets/ks-special.json', import.meta.url)));
const line = Object.values(ks.types || ks.categories).find((t) => t.name.pt === 'frase');
for (const l of langs) assert.deepEqual(INICIO[l].rotulos, ['yellow', 'pink', 'turquoise'].map((c) => Object.values(line.labels || line.colors).find((x) => x.color === c).label[l]), l);
console.log(`Início conferido em ${langs.length} idiomas, com ${VERSOES.length} versões.`);
