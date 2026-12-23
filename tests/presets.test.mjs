// Testes da conferência e do salvar. Rodar com: node tests/presets.test.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { validate, errorsOnly } from '../js/validate.js';
import { message } from '../js/i18n.js';
import {
  toJSON, setText, presetName, setPresetName, blankPreset, creditOf, setAuthorship, featList, addType, addLabel, removeLabel, labelsByColor, cleanPreset, withDefaults, moveLang, removeLang,
} from '../js/model.js';
import { LANGS, MASKS, langIndexFor, ICON_CHOICES, validMarginIcon } from '../js/schema.js';

const dir = new URL('../presets/', import.meta.url);
let passed = 0;
const test = (name, fn) => { fn(); passed++; console.log('ok -', name); };
const clone = (o) => JSON.parse(JSON.stringify(o));

const files = readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'index.json');
assert.equal(files.length, 4, 'esperava 4 presets');

for (const f of files) {
  const raw = readFileSync(new URL(f, dir), 'utf8');
  const preset = JSON.parse(raw);
  test(`${f}: confere sem nenhum problema`, () => {
    const issues = validate(preset, 'pt');
    assert.deepEqual(issues, [], JSON.stringify(issues, null, 1));
  });
  test(`${f}: salva exatamente o que abriu`, () => {
    assert.equal(toJSON(preset), raw);
  });
  test(`${f}: o nome do arquivo é o id`, () => {
    assert.equal(f, preset.id + '.json');
  });
}

const base = JSON.parse(readFileSync(new URL('ks-special.json', dir), 'utf8'));
const codes = (p) => errorsOnly(validate(p, 'pt')).map((i) => i.code);

test('nome de categoria com 11 caracteres é recusado', () => {
  const p = clone(base); p.types[1].name.en = 'abcdefghijk';
  const e = errorsOnly(validate(p, 'pt'));
  assert.equal(e.length, 1); assert.equal(e[0].code, 'textLong'); assert.equal(e[0].p.n, 11);
  assert.equal(message(e[0]), 'A categoria 2 ("frase"): o nome da categoria (English) tem 11 caracteres; o limite é 10.');
});
test('"ç" conta como 1 caractere', () => {
  const p = clone(base); p.types[0].name.pt = 'çççççççççç';
  assert.deepEqual(codes(p), []);
});
test('rótulo e textos acima do limite', () => {
  const p = clone(base);
  p.types[0].labels[0].label.pt = 'x'.repeat(11);
  p.types[0].labels[0].support.pt = 'x'.repeat(101);
  p.types[0].explanation.pt = 'x'.repeat(271);
  assert.deepEqual(codes(p), ['textLong', 'textLong', 'textLong']);
});
test('id inválido, reservado e formato errado', () => {
  let p = clone(base); p.id = '-x'; assert.deepEqual(codes(p), ['idChars']);
  p = clone(base); p.id = 'legacy'; assert.deepEqual(codes(p), ['idLegacy']);
  p = clone(base); p.format = 2; assert.deepEqual(codes(p), ['format']);
});
test('cor e slot repetidos, aba repetida', () => {
  let p = clone(base); p.types[0].labels[1].color = 'red'; assert.deepEqual(codes(p), ['colorRepeat']);
  p = clone(base); p.types[1].slot = p.types[0].slot; assert.ok(codes(p).includes('slotRepeat'));
  p = clone(base); p.types[1].tab = 1; assert.deepEqual(codes(p), ['tabRepeat']);
});
test('margem: etiqueta de 4 letras e ícone desconhecido', () => {
  const p = clone(base);
  p.types[0].margin = { kind: 'tag', text: 'ABCD' };
  p.types[1].margin = { kind: 'icon', icon: 'banana' };
  assert.deepEqual(codes(p), ['marginTag', 'marginIcon']);
});
test('texto simples conta como inglês, disfarce desconhecido', () => {
  const p = clone(base); p.types[0].name = 'quote'; p.types[0].mask = 'glitter';
  assert.deepEqual(codes(p), ['mask']);
});
test('preset em branco: 4 categorias com as 10 cores, e nada a arrumar', () => {
  const p = blankPreset('pt');
  assert.deepEqual(p.types.map((t) => t.slot), [1, 2, 3, 4]);
  assert.deepEqual(p.types.map((t) => t.mask), ['highlighter', 'underline', 'strike', 'invert']);
  assert.ok(p.types.every((t) => t.labels.length === 10));
  assert.deepEqual(validate(p, 'pt'), []);
});
test('nomes em branco vão com o nome de exemplo (também em categoria desligada)', () => {
  const p = blankPreset('pt');
  p.types[3].enabled = false;
  setText(p.types[0], 'name', 'pt', 'citação', { required: true });
  const out = withDefaults(p, 'pt');
  assert.deepEqual(out.name, { pt: 'Meu preset' });
  assert.deepEqual(out.types.map((t) => t.name.pt), ['citação', 'Sublinhado', 'Riscado', 'Invertido']);
  assert.deepEqual(out.types[0].labels.slice(0, 3).map((l) => l.label.pt), ['vermelho', 'laranja', 'roxo']);
  assert.deepEqual(validate(out, 'pt'), [], 'o arquivo salvo passa na conferência');
  assert.deepEqual(validate(withDefaults(blankPreset('pt'), 'pt'), 'pt'), [], '"Marca-texto" (11 letras) vale');
  const en = withDefaults(blankPreset('es'), 'es');
  assert.equal(en.types[0].name.es, 'Highlight'); assert.equal(en.types[0].labels[2].label.es, 'purple');
  assert.ok(p.types[1].name && !p.types[1].name.pt, 'o rascunho continua em branco');
});
test('o preset tem um nome só: o idioma sem nome recebe o mesmo', () => {
  const p = blankPreset('pt'); setText(p, 'name', 'es', 'Mi preset', { required: true });
  assert.equal(presetName(p, 'pt'), 'Mi preset', 'aparece o nome que existe');
  assert.deepEqual(withDefaults(p, 'pt').name, { es: 'Mi preset', pt: 'Mi preset' });
  setText(p.types[0], 'name', 'fr', 'lorem', { required: true }); // uma tradução em francês
  assert.deepEqual(withDefaults(p, 'pt').name, { es: 'Mi preset', fr: 'Mi preset', pt: 'Mi preset' });
  const q = blankPreset('pt');
  assert.deepEqual(withDefaults(q, 'pt').name, { pt: 'Meu preset' }, 'em branco: o nome de exemplo');
});
test('nomes diferentes num preset antigo: aparece o do idioma, e só se igualam quando a pessoa muda', () => {
  const p = clone(base); p.name = { en: 'Lorem', pt: 'Ipsum' };
  assert.equal(presetName(p, 'pt'), 'Ipsum'); assert.equal(presetName(p, 'en'), 'Lorem');
  assert.deepEqual(withDefaults(p, 'pt').name, { en: 'Lorem', pt: 'Ipsum' }, 'sem mudar, fica como veio');
  setPresetName(p, 'pt', 'Dolor');
  assert.deepEqual(p.name, { en: 'Dolor', pt: 'Dolor' });
  setPresetName(p, 'pt', '');
  assert.deepEqual(p.name, {}, 'em branco fica vazio (ao salvar, vai o de exemplo)');
});
test('presets prontos não mudam ao salvar (nenhum nome em branco)', () => {
  for (const f of files) {
    const raw = readFileSync(new URL(f, dir), 'utf8');
    for (const l of ['pt', 'en']) assert.equal(toJSON(withDefaults(JSON.parse(raw), l)), raw);
  }
});
test('campos que o plugin não usa mais saem ao abrir; frase-guia vira "Sobre a categoria"', () => {
  const p = clone(base);
  p.intro = { pt: 'oi' }; p.hidden = true;
  p.types[0].intention = { pt: 'lorem', en: 'ipsum', es: 'dolor' };
  p.types[0].labels[0].example = { pt: 'x' }; p.types[0].labels[0].source = 'y';
  const gone = cleanPreset(p);
  assert.deepEqual(gone.sort(), ['example', 'hidden', 'intention', 'intro', 'source']);
  assert.equal(p.types[0].explanation.pt, base.types[0].explanation.pt, 'não troca o texto que já existe');
  assert.equal(p.types[0].explanation.es, 'dolor');
  assert.deepEqual(toJSON({ ...p, types: p.types }).match(/"(intro|hidden|intention|example|source)"/g), null);
  const old = { types: [{ slot: 1, name: { en: 'a' }, intention: 'só a frase' }] };
  cleanPreset(old); assert.deepEqual(old.types[0].explanation, { en: 'só a frase' });
});
test('"drawing" vira "mask", no mesmo lugar do arquivo', () => {
  const p = { types: [{ slot: 1, name: { en: 'a' }, drawing: 'wavy', margin: { kind: 'none' } }] };
  assert.deepEqual(cleanPreset(p), ['drawing']);
  assert.deepEqual(Object.keys(p.types[0]), ['slot', 'name', 'mask', 'margin']);
  assert.equal(p.types[0].mask, 'wavy');
});
test('sem disfarce: só um aviso, que some com um ícone na margem', () => {
  const p = clone(base); p.types[0].mask = 'none'; p.types[0].margin = { kind: 'none' };
  const issues = validate(p, 'pt');
  assert.deepEqual(issues.map((i) => [i.level, i.code]), [['warn', 'maskNone']]);
  p.types[0].margin = { kind: 'icon', icon: 'star' };
  assert.deepEqual(validate(p, 'pt'), []);
});
test('autoria: como aparece', () => {
  assert.equal(creditOf({ author: 'dd-bug' }), 'dd-bug');
  assert.equal(creditOf({ author: 'dd-bug', feat: ['fulana', '@ciclano'] }), 'dd-bug feat. fulana, @ciclano');
  assert.equal(creditOf({ feat: ['fulana'] }), 'unknown feat. fulana');
  assert.equal(creditOf({}), '');
  assert.equal(creditOf(base), 'dd-bug', 'os presets do plugin são de dd-bug');
});
test('autoria: fica logo depois do nome; vazio sai do arquivo', () => {
  const p = blankPreset('pt');
  setAuthorship(p, 'lorem', []);
  assert.deepEqual(Object.keys(p).slice(0, 4), ['format', 'id', 'name', 'author']);
  setAuthorship(p, 'lorem', ['ipsum']);
  assert.deepEqual(Object.keys(p).slice(0, 5), ['format', 'id', 'name', 'author', 'feat']);
  setAuthorship(p, '', []);
  assert.equal('author' in p || 'feat' in p, false);
  const q = clone(base); setAuthorship(q, 'dd-bug', featList(q));
  assert.equal(toJSON(q), toJSON(base), 'sem mudança, o arquivo fica igual');
});
test('autoria: até 40 letras, feat é lista de textos', () => {
  let p = clone(base); p.author = 'x'.repeat(41); assert.deepEqual(codes(p), ['authorLong']);
  p = clone(base); p.author = 'ç'.repeat(40); assert.deepEqual(codes(p), []);
  p = clone(base); p.feat = ['ok', 'y'.repeat(41)]; assert.deepEqual(codes(p), ['featLong']);
  p = clone(base); p.feat = [3]; assert.deepEqual(codes(p), ['featType']);
  p = clone(base); p.author = 7; assert.deepEqual(codes(p), ['authorType']);
});
test('os presets prontos não têm nada a tirar', () => {
  for (const f of files) assert.deepEqual(cleanPreset(JSON.parse(readFileSync(new URL(f, dir), 'utf8'))), []);
});
test('lista de idiomas do KOReader: 44, com o código de 2 letras', () => {
  assert.equal(LANGS.length, 44);
  assert.ok(LANGS.every((l) => /^[a-z]{2}$/.test(l.code)));
  const code = (n) => LANGS.find((l) => l.name === n).code;
  assert.equal(code('Português'), 'pt'); assert.equal(code('Português do Brasil'), 'pt');
  assert.equal(code('简体中文'), 'zh'); assert.equal(code('中文（台灣)'), 'zh'); assert.equal(code('Norsk bokmål'), 'nb');
  assert.equal(LANGS[langIndexFor('pt-BR')].name, 'Português do Brasil');
  assert.equal(LANGS[langIndexFor('es-AR')].code, 'es');
});
test('trocar de idioma passa os textos; tirar uma tradução', () => {
  const p = blankPreset('pt');
  setText(p.types[0], 'name', 'pt', 'lorem', { required: true });
  setText(p, 'description', 'pt', 'ipsum');
  moveLang(p, 'pt', 'es');
  assert.deepEqual(p.types[0].name, { es: 'lorem' }); assert.deepEqual(p.description, { es: 'ipsum' });
  setText(p.types[0], 'name', 'fr', 'dolor', { required: true });
  removeLang(p, 'fr');
  assert.deepEqual(p.types[0].name, { es: 'lorem' });
});
test('rótulo novo entra na ordem das cores', () => {
  const p = blankPreset('pt'); const t = p.types[0];
  t.labels = [];
  addLabel(t, 'blue'); addLabel(t, 'red'); addLabel(t, 'gray'); addLabel(t, 'yellow');
  assert.deepEqual(t.labels.map((l) => l.color), ['red', 'yellow', 'blue', 'gray']);
  assert.deepEqual(labelsByColor(t).map((l) => l.color), ['red', 'yellow', 'blue', 'gray']);
});
test('no máximo 4 categorias', () => {
  const p = blankPreset('pt');
  p.types = p.types.slice(0, 1);
  assert.ok(addType(p)); assert.ok(addType(p)); assert.ok(addType(p));
  assert.equal(addType(p), null);
  assert.deepEqual(p.types.map((t) => t.slot), [1, 2, 3, 4]);
});
test('apagar o texto de um idioma não mexe nos outros', () => {
  const p = clone(base);
  setText(p.types[0], 'explanation', 'pt', '');
  assert.deepEqual(Object.keys(p.types[0].explanation), ['en']);
  setText(p.types[0], 'explanation', 'en', '');
  assert.equal('explanation' in p.types[0], false);
});

test('os 22 disfarces do plugin valem', () => {
  assert.equal(MASKS.length, 22);
  for (const m of MASKS) {
    const p = clone(base); p.types[2].mask = m; // tem ícone na margem: nem "nenhum" dá aviso
    assert.deepEqual(validate(p, 'pt'), [], m);
  }
});

test('ddbug_sparkle vale só como ícone do preset, nunca para escolher nem na margem', () => {
  const p = clone(base);
  assert.equal(p.icon, 'ddbug_sparkle', 'o KS special usa o brilho');
  assert.ok(!validate(p).some((i) => i.code === 'presetIcon'));
  assert.ok(!ICON_CHOICES.includes('ddbug_sparkle'));
  assert.equal(validMarginIcon('ddbug_sparkle'), false);
  const q = clone(p); q.icon = 'brilho_de_alguem';
  assert.ok(validate(q).some((i) => i.code === 'presetIcon'));
});

test('0.9.56: o lembrete (hint) sai; sem texto, ele vira o texto do rótulo', () => {
  const p = clone(base);
  const [a, b] = p.types[0].labels;
  delete a.support; a.hint = { en: 'lorem', pt: 'ipsum' };   // só hint
  b.hint = { en: 'dolor' };                                   // hint e support
  const gone = cleanPreset(p);
  assert.ok(gone.includes('hint') && gone.includes('+hintMoved'));
  assert.deepEqual(a.support, { en: 'lorem', pt: 'ipsum' });
  assert.deepEqual(Object.keys(a), ['color', 'label', 'support'], 'o texto fica no lugar do lembrete');
  assert.deepEqual(b.support, base.types[0].labels[1].support, 'com os dois, fica o support');
  assert.ok(!toJSON(p).includes('"hint"'), 'o arquivo salvo não tem hint');
  assert.deepEqual(validate(p, 'pt'), []);
});
test('0.9.56: os presets prontos não têm hint', () => {
  for (const f of files) assert.ok(!readFileSync(new URL(f, dir), 'utf8').includes('"hint"'), f);
});
test('0.9.56: o ícone bookmark sai (margem vira "nenhum", ícone do preset some)', () => {
  assert.ok(!ICON_CHOICES.includes('bookmark')); assert.equal(ICON_CHOICES.length, 24);
  assert.equal(validMarginIcon('bookmark'), false);
  const p = clone(base); p.icon = 'bookmark'; p.types[2].margin = { kind: 'icon', icon: 'bookmark', color: 'label' };
  const gone = cleanPreset(p);
  assert.ok(gone.includes('+bookmarkGone'));
  assert.equal('icon' in p, false); assert.deepEqual(p.types[2].margin, { kind: 'none' });
  assert.ok(!toJSON(p).includes('bookmark'));
  assert.deepEqual(validate(p, 'pt'), []);
});

console.log(`\n${passed} testes passaram.`);
