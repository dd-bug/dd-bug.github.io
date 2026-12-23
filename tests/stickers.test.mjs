// Testes do criador de figurinhas: node tests/stickers.test.mjs
import { strict as assert } from 'node:assert';
import { readZip, writeZip, crc32 } from '../js/stickers/zip.js';
import { clearOutside, figureBox } from '../js/stickers/image.js';
import { textIn, setText, isAlpha, creditFields, packJson } from '../js/stickers/state.js';
import { norm, pretty, validName, suggestName, tidyName, zipEntry, packsInZip, checkInfo, creditOf } from '../js/stickers/pack.js';

let passed = 0;
const test = async (name, fn) => { await fn(); passed++; console.log('ok -', name); };
const enc = new TextEncoder();

await test('crc32 conhecido', () => {
  assert.equal(crc32(enc.encode('123456789')), 0xcbf43926);
});

await test('zip gravado pela página abre de novo igual (nomes com acento)', async () => {
  const files = [
    { path: 'gatos/' },
    { path: 'gatos/coração.png', bytes: new Uint8Array([1, 2, 3, 250]) },
    { path: 'gatos/pack.json', bytes: enc.encode('{"format":1}') },
  ];
  const blob = writeZip(files);
  const back = await readZip(await blob.arrayBuffer());
  assert.deepEqual(back.map((e) => e.path), ['gatos/coração.png', 'gatos/pack.json']);
  assert.deepEqual([...back[0].bytes], [1, 2, 3, 250]);
});

await test('zip com compressão (deflate) abre', async () => {
  // "lorem" comprimido com deflate, gravado à mão: cabeçalho local + central + fim
  const data = new Uint8Array(await new Response(new Blob([enc.encode('lorem ipsum lorem ipsum')]).stream()
    .pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());
  const raw = enc.encode('lorem ipsum lorem ipsum');
  const name = enc.encode('a/b.png');
  const crc = crc32(raw);
  const L = new DataView(new ArrayBuffer(30));
  L.setUint32(0, 0x04034b50, true); L.setUint16(8, 8, true); L.setUint32(14, crc, true);
  L.setUint32(18, data.length, true); L.setUint32(22, raw.length, true); L.setUint16(26, name.length, true);
  const C = new DataView(new ArrayBuffer(46));
  C.setUint32(0, 0x02014b50, true); C.setUint16(10, 8, true); C.setUint32(16, crc, true);
  C.setUint32(20, data.length, true); C.setUint32(24, raw.length, true); C.setUint16(28, name.length, true);
  const E = new DataView(new ArrayBuffer(22));
  E.setUint32(0, 0x06054b50, true); E.setUint16(8, 1, true); E.setUint16(10, 1, true);
  E.setUint32(12, 46 + name.length, true); E.setUint32(16, 30 + name.length + data.length, true);
  const buf = await new Blob([L, name, data, C, name, E]).arrayBuffer();
  const back = await readZip(buf);
  assert.equal(new TextDecoder().decode(back[0].bytes), 'lorem ipsum lorem ipsum');
});

await test('o que não é zip é recusado', async () => {
  await assert.rejects(readZip(enc.encode('lorem ipsum').buffer), /zip/);
});

await test('nomes comparados como no plugin', () => {
  assert.equal(norm('Meu Gato'), 'meu-gato');
  assert.equal(norm('meu_gato'), 'meu-gato');
  assert.equal(norm('Coração Partido'), 'coracao-partido');
  assert.equal(pretty('coracao_partido-2'), 'coracao partido 2');
  assert.equal(validName('a[b]'), false);
  assert.equal(validName('---'), false);
  assert.equal(validName('café'), true);
});

await test('nome sugerido: minúsculas, sem acento, hífen, até 40', () => {
  assert.equal(suggestName('Coração Partido!'), 'coracao-partido');
  assert.equal(suggestName('Gato   Feliz (2)'), 'gato-feliz-2');
  assert.ok(suggestName('a'.repeat(30) + ' ' + 'b'.repeat(30)).length <= 40);
  assert.ok(!suggestName('a'.repeat(39) + ' b').endsWith('-'));
  assert.equal(tidyName('gato-feliz'), true);
  assert.equal(tidyName('Gato'), false);
});

await test('onde cada arquivo do zip vai, como no plugin', () => {
  assert.deepEqual(zipEntry('gatos/feliz.png', 'z'), { pack: 'gatos', file: 'feliz.png' });
  assert.deepEqual(zipEntry('feliz.png', 'meu-zip'), { pack: 'meu-zip', file: 'feliz.png' });
  assert.equal(zipEntry('gatos/sub/feliz.png', 'z'), null);
  assert.equal(zipEntry('__MACOSX/gatos/._feliz.png', 'z'), null);
  assert.equal(zipEntry('gatos/feliz.gif', 'z'), null);
  const { packs, skipped } = packsInZip([
    { path: 'gatos/feliz.png', bytes: new Uint8Array(1) },
    { path: 'gatos/pack.json', bytes: enc.encode('{}') },
    { path: 'gatos/leia.txt', bytes: new Uint8Array(1) },
    { path: '__MACOSX/gatos/._feliz.png', bytes: new Uint8Array(1) },
  ], 'z');
  assert.equal(packs.length, 1);
  assert.equal(packs[0].files.length, 1);
  assert.ok(packs[0].json);
  assert.deepEqual(skipped, ['gatos/leia.txt']);
});

await test('pack.json conferido como no plugin', () => {
  const [ok] = checkInfo({ format: 1, name: { pt: 'Gatos' }, author: ' fulana ', feat: ['ciclano', ''], cover: 'feliz' });
  assert.equal(ok.author, 'fulana');
  assert.deepEqual(ok.feat, ['ciclano']);
  assert.equal(checkInfo({ format: 2 })[0], null);
  assert.equal(checkInfo({ author: 'x'.repeat(41) })[0], null);
  assert.equal(checkInfo({ name: { portugues: 'x' } })[0], null);
  assert.equal(checkInfo({ license: 'x'.repeat(301) })[0], null);
  assert.equal(creditOf({ feat: ['ciclano'] }), 'unknown feat. ciclano');
  assert.equal(creditOf({ author: 'fulana' }), 'fulana');
});

// Imagem de 5 × 5: fundo branco, figura preta no meio com um branco dentro (o "olho").
function sample() {
  const w = 5, h = 5, d = new Uint8ClampedArray(w * h * 4).fill(255);
  const paint = (x, y, v) => { const i = (y * w + x) * 4; d[i] = d[i + 1] = d[i + 2] = v; };
  for (let y = 1; y <= 3; y++) for (let x = 1; x <= 3; x++) paint(x, y, 0);
  paint(2, 2, 255); // branco de dentro
  return { data: d, w, h };
}

await test('tirar o fundo branco: só o de fora some, o de dentro fica', () => {
  const s = sample();
  const removed = clearOutside(s, s.w, s.h);
  assert.equal(removed, 16);                     // a moldura de 1 px em volta
  assert.equal(s.data[(0 * 5 + 0) * 4 + 3], 0);  // canto: transparente
  assert.equal(s.data[(2 * 5 + 2) * 4 + 3], 255); // olho: continua branco e opaco
});

await test('recortar a sobra em volta da figura', () => {
  const s = sample();
  assert.deepEqual(figureBox(s, s.w, s.h, true), { x: 1, y: 1, w: 3, h: 3 });  // branco conta como sobra
  assert.deepEqual(figureBox(s, s.w, s.h, false), { x: 0, y: 0, w: 5, h: 5 }); // sem tirar o fundo e sem contar branco
  clearOutside(s, s.w, s.h);
  assert.deepEqual(figureBox(s, s.w, s.h, false), { x: 1, y: 1, w: 3, h: 3 });
});

await test('nome do pacote: um texto só, ou mantém os idiomas que vieram', () => {
  assert.deepEqual(setText(null, 'pt', 'Gatos'), { en: 'Gatos' }); // vale para todos os idiomas
  assert.equal(setText({ en: 'Gatos' }, 'pt', '  '), null);           // vazio: não escreve
  const two = { pt: 'Bichos', en: 'Critters' };
  assert.deepEqual(setText(two, 'pt', 'Bichinhos'), { pt: 'Bichinhos', en: 'Critters' });
  assert.deepEqual(setText(two, 'es', 'Animales'), { pt: 'Bichos', en: 'Animales' }); // sem "es": muda o que aparece (en)
  assert.equal(textIn(two, 'pt'), 'Bichos');
  assert.equal(textIn(two, 'es'), 'Critters');
  assert.equal(textIn({ pt: 'Só pt' }, 'en'), 'Só pt');
});

await test('ordem alfabética como o plugin (ignora acento e maiúscula)', () => {
  assert.equal(isAlpha([{ key: 'cafe' }, { key: 'Coração' }, { key: 'lua' }]), true);
  assert.equal(isAlpha([{ key: 'lua' }, { key: 'cafe' }]), false);
});

await test('autoria: vazio vira unknown; travada só ganha feat', () => {
  const base = { author: '', authorLock: null, featLock: [], myNick: '', license: '', link: '' };
  assert.deepEqual(creditFields(base), { author: 'unknown' });
  assert.deepEqual(creditFields({ ...base, author: ' fulana ', license: 'CC BY 4.0' }), { author: 'fulana', license: 'CC BY 4.0' });
  const lock = { ...base, authorLock: 'fulana', featLock: ['ciclano'] };
  assert.deepEqual(creditFields({ ...lock, myNick: 'beltrano' }), { author: 'fulana', feat: ['ciclano', 'beltrano'] });
  assert.deepEqual(creditFields({ ...lock, myNick: 'ciclano' }), { author: 'fulana', feat: ['ciclano'] }); // não repete
  assert.deepEqual(creditFields({ ...lock, myNick: 'fulana' }), { author: 'fulana', feat: ['ciclano'] });  // nem quem fez
});

await test('pack.json: só o que precisa, e o plugin aceita', () => {
  const it = (id, key, label = null) => ({ id, key, label });
  const base = { author: '', authorLock: null, featLock: [], myNick: '', license: 'CC BY 4.0', link: '', title: { en: 'Gatos' }, cover: null };
  // ordem alfabética e capa = primeira: sem order nem cover
  let j = packJson({ ...base, items: [it(1, 'cafe'), it(2, 'lua')] });
  assert.deepEqual(j, { format: 1, name: 'Gatos', author: 'unknown', license: 'CC BY 4.0' });
  // ordem mudada, capa escolhida, nome na tela
  j = packJson({ ...base, cover: 1, items: [it(2, 'lua'), it(1, 'cafe', { en: 'Cafezinho' })] });
  assert.deepEqual(j.order, ['lua', 'cafe']);
  assert.equal(j.cover, 'cafe');
  assert.deepEqual(j.labels, { cafe: 'Cafezinho' });
  const [info, err] = checkInfo(JSON.parse(JSON.stringify(j)));
  assert.ok(info, err);
  // vários idiomas que vieram no pacote ficam
  j = packJson({ ...base, title: { pt: 'Bichos', en: 'Critters' }, items: [it(1, 'lua')] });
  assert.deepEqual(j.name, { pt: 'Bichos', en: 'Critters' });
});

console.log(`\n${passed} testes passaram.`);
