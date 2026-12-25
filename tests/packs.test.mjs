// Confere os pacotes prontos com as mesmas regras da página (e do plugin). Rode: node tests/packs.test.mjs
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { readZip } from '../js/stickers/zip.js';
import { packsInZip, checkInfo, imageName, norm } from '../js/stickers/pack.js';

const dir = new URL('../figurinhas/', import.meta.url);
const again = 'rode python3 tools/figurinhas-prontas.py';
const list = JSON.parse(readFileSync(new URL('index.json', dir), 'utf8'));
const site = (id) => JSON.parse(readFileSync(new URL(`${id}.json`, dir), 'utf8'));
const zips = readdirSync(dir).filter((f) => /\.zip$/i.test(f)).sort();
assert.deepEqual(list.map((p) => `${p.id}.zip`).sort(), zips, `a lista não bate com os .zip: ${again}`);

for (const p of list) {
  const bytes = readFileSync(new URL(`${p.id}.zip`, dir));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), p.sha256, `${p.id}: o .zip mudou: ${again}`);
  assert.equal(p.description?.pt || '', (site(p.id).description?.pt || '').trim(), `${p.id}: a descrição mudou: ${again}`);
  assert.equal(p.description?.en || '', (site(p.id).description?.en || '').trim(), `${p.id}: a descrição mudou: ${again}`);
  if (p.cover) assert.ok(existsSync(new URL(p.cover, dir)), `${p.id}: falta a capa`);
  const { packs, skipped } = packsInZip(await readZip(bytes), p.id);
  assert.equal(packs.length, 1, `${p.id}: precisa ter um pacote só`);
  assert.deepEqual(skipped, [], `${p.id}: arquivos que o plugin não usa`);
  assert.equal(packs[0].id, p.id);
  const [info, err] = checkInfo(JSON.parse(new TextDecoder().decode(packs[0].json).replace(/^\uFEFF/, '')));
  assert.ok(info, `${p.id}: ${err}`);
  assert.ok(info.author && info.author !== 'unknown' && info.license, `${p.id}: falta autoria ou licença`);
  const inZip = packs[0].files.map((f) => norm(imageName(f.file).name)).sort();
  assert.deepEqual(p.stickers.map((s) => s.img.replace(/\.\w+$/, '')).sort(), inZip, `${p.id}: ${again}`);
  for (const s of p.stickers) assert.ok(existsSync(new URL(`miniaturas/${p.id}/${s.img}`, dir)), `${p.id}: falta a miniatura ${s.img}`);
}
console.log(`${list.length} pacote(s) pronto(s) conferido(s).`);
