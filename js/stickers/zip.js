// Ler e gravar arquivos .zip no navegador, sem biblioteca de fora.
// Ler: arquivos guardados sem compressão ou com "deflate" (o que quase todo programa usa).
// Gravar: sem compressão (PNG já vem comprimido), com nomes em UTF-8.

const SIG_LOCAL = 0x04034b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_END = 0x06054b50;

// --- CRC-32 (o "código de conferência" de cada arquivo dentro do zip)
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

export function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

async function inflateRaw(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

// Lê um zip. Devolve [{ path, bytes }] só dos arquivos (pastas ficam de fora).
// Lança Error('zip') se não for um zip que dê pra abrir.
export async function readZip(buffer) {
  const data = new Uint8Array(buffer);
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  // O fim do zip fica nos últimos bytes (até 64 KB de comentário).
  let end = -1;
  for (let i = data.length - 22; i >= Math.max(0, data.length - 22 - 65535); i--) {
    if (view.getUint32(i, true) === SIG_END) { end = i; break; }
  }
  if (end < 0) throw new Error('zip');
  const count = view.getUint16(end + 10, true);
  let p = view.getUint32(end + 16, true);
  if (count === 0xffff || p === 0xffffffff) throw new Error('zip'); // zip64: não precisa para figurinhas
  const utf8 = new TextDecoder('utf-8');
  const out = [];
  for (let n = 0; n < count; n++) {
    if (p + 46 > data.length || view.getUint32(p, true) !== SIG_CENTRAL) throw new Error('zip');
    const flags = view.getUint16(p + 8, true);
    const method = view.getUint16(p + 10, true);
    const csize = view.getUint32(p + 20, true);
    const size = view.getUint32(p + 24, true);
    const nlen = view.getUint16(p + 28, true);
    const elen = view.getUint16(p + 30, true);
    const clen = view.getUint16(p + 32, true);
    const local = view.getUint32(p + 42, true);
    const path = utf8.decode(data.subarray(p + 46, p + 46 + nlen));
    p += 46 + nlen + elen + clen;
    if (path.endsWith('/')) continue;
    if (flags & 1) { out.push({ path, error: 'locked' }); continue; } // com senha
    if (local + 30 > data.length || view.getUint32(local, true) !== SIG_LOCAL) throw new Error('zip');
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const raw = data.subarray(start, start + csize);
    let bytes;
    try {
      if (method === 0) bytes = raw.slice();
      else if (method === 8) bytes = await inflateRaw(raw);
      else { out.push({ path, error: 'method' }); continue; }
    } catch { out.push({ path, error: 'broken' }); continue; }
    if (bytes.length !== size) { out.push({ path, error: 'broken' }); continue; }
    out.push({ path, bytes });
  }
  return out;
}

// Data e hora no formato antigo que o zip usa.
function dosTime(d) {
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | Math.floor(d.getSeconds() / 2);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  return { time, date };
}

// Grava um zip. files = [{ path, bytes }] ("gatos/" para uma pasta). Devolve um Blob.
export function writeZip(files, when = new Date()) {
  const enc = new TextEncoder();
  const { time, date } = dosTime(when);
  const parts = [];
  const central = [];
  let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.path);
    const isDir = f.path.endsWith('/');
    const bytes = isDir ? new Uint8Array(0) : f.bytes;
    const crc = isDir ? 0 : crc32(bytes);
    const head = new DataView(new ArrayBuffer(30));
    head.setUint32(0, SIG_LOCAL, true);
    head.setUint16(4, 20, true);        // versão necessária
    head.setUint16(6, 0x0800, true);    // nome em UTF-8
    head.setUint16(8, 0, true);         // sem compressão
    head.setUint16(10, time, true);
    head.setUint16(12, date, true);
    head.setUint32(14, crc, true);
    head.setUint32(18, bytes.length, true);
    head.setUint32(22, bytes.length, true);
    head.setUint16(26, name.length, true);
    head.setUint16(28, 0, true);
    parts.push(head, name, bytes);

    const cd = new DataView(new ArrayBuffer(46));
    cd.setUint32(0, SIG_CENTRAL, true);
    cd.setUint16(4, 20, true);
    cd.setUint16(6, 20, true);
    cd.setUint16(8, 0x0800, true);
    cd.setUint16(10, 0, true);
    cd.setUint16(12, time, true);
    cd.setUint16(14, date, true);
    cd.setUint32(16, crc, true);
    cd.setUint32(20, bytes.length, true);
    cd.setUint32(24, bytes.length, true);
    cd.setUint16(28, name.length, true);
    cd.setUint32(38, isDir ? 0x10 : 0, true); // atributo de pasta
    cd.setUint32(42, offset, true);
    central.push(cd, name);
    offset += 30 + name.length + bytes.length;
  }
  const cdSize = central.reduce((n, x) => n + x.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, SIG_END, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end], { type: 'application/zip' });
}
