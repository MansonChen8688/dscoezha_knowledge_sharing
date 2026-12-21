// Read, unpack, pack and self-verify OOXML packages (.pptx / .docx / .xlsx) without
// any shell or .NET dependency. Order-preserving repack plus a mandatory read-back
// byte comparison, because a silently corrupt package is much worse than a slow one.
//
//   node pptx-zip.mjs list   <pkg>
//   node pptx-zip.mjs get    <pkg> <entry> [--out file]
//   node pptx-zip.mjs unpack  <pkg> <dir>
//   node pptx-zip.mjs pack    <dir> <outPkg> [--from <origPkg>]
//   node pptx-zip.mjs verify  <pkg>
//
// --from copies entry order/names from a template package and fills every entry from
// <dir>; entries present in the template but missing on disk abort the pack (never a
// silent drop). Entries that exist only on disk are appended in sorted order.

import fs from "fs";
import path from "path";
import zlib from "zlib";

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c;
  }
  return t;
})();
function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ -1) >>> 0;
}

/** Parse the central directory. Returns entries in stored order with {name, data}. */
export function readPackage(file) {
  const b = fs.readFileSync(file);
  const eocd = b.lastIndexOf(Buffer.from("PK\u0005\u0006", "latin1"));
  if (eocd < 0) throw new Error(`not a zip (no EOCD): ${file}`);
  const total = b.readUInt16LE(eocd + 10);
  let off = b.readUInt32LE(eocd + 16);
  const out = [];
  for (let i = 0; i < total; i++) {
    if (b.readUInt32LE(off) !== 0x02014b50) throw new Error(`bad central directory signature at entry ${i} of ${file}`);
    const method = b.readUInt16LE(off + 10);
    const csize = b.readUInt32LE(off + 20);
    const nlen = b.readUInt16LE(off + 28);
    const elen = b.readUInt16LE(off + 30);
    const clen = b.readUInt16LE(off + 32);
    const lho = b.readUInt32LE(off + 42);
    const name = b.toString("utf8", off + 46, off + 46 + nlen);
    if (b.readUInt32LE(lho) !== 0x04034b50) throw new Error(`bad local header for ${name}`);
    const ln = b.readUInt16LE(lho + 26), le = b.readUInt16LE(lho + 28);
    const st = lho + 30 + ln + le;
    const raw = b.subarray(st, st + csize);
    let data;
    if (name.endsWith("/")) data = Buffer.alloc(0);
    else if (method === 8) data = zlib.inflateRawSync(raw);
    else if (method === 0) data = Buffer.from(raw);
    else throw new Error(`unsupported compression method ${method} for ${name}`);
    out.push({ name, data });
    off += 46 + nlen + elen + clen;
  }
  return out;
}

/** Write entries in the given order. Directory entries (name ending in "/") are stored empty. */
export function writePackage(file, entries) {
  const chunks = [], central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
  const dosDate = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xffff;
  for (const e of entries) {
    const nameBuf = Buffer.from(e.name, "utf8");
    const isDir = e.name.endsWith("/");
    const data = isDir ? Buffer.alloc(0) : e.data;
    const crc = crc32(data);
    const method = isDir || data.length === 0 ? 0 : 8;
    const body = isDir || data.length === 0 ? data : zlib.deflateRawSync(data, { level: 9 });
    const flags = 0x0800;
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(flags, 6);
    lh.writeUInt16LE(method, 8);
    lh.writeUInt16LE(dosTime, 10);
    lh.writeUInt16LE(dosDate, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(body.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    chunks.push(lh, nameBuf, body);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(flags, 8);
    ch.writeUInt16LE(method, 10);
    ch.writeUInt16LE(dosTime, 12);
    ch.writeUInt16LE(dosDate, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(body.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt32LE(0, 36);
    ch.writeUInt32LE(offset, 42);
    central.push(Buffer.concat([ch, nameBuf]));

    offset += lh.length + nameBuf.length + body.length;
  }
  const cd = Buffer.concat(central);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cd.length, 12);
  eocd.writeUInt32LE(offset, 16);
  const buf = Buffer.concat([...chunks, cd, eocd]);
  if (buf.length > 0xffffffff) throw new Error("package too large for a non-zip64 writer");
  fs.writeFileSync(file, buf);
  return buf.length;
}

/** Re-read the written package and assert every entry byte-matches what was written. */
export function selfCheck(file, entries) {
  const back = readPackage(file);
  if (back.length !== entries.length) throw new Error(`self-check: ${back.length} entries read back, ${entries.length} written`);
  for (let i = 0; i < entries.length; i++) {
    if (back[i].name !== entries[i].name) throw new Error(`self-check: entry ${i} name drift ${back[i].name} != ${entries[i].name}`);
    if (!back[i].data.equals(entries[i].data)) throw new Error(`self-check: entry ${i} content drift (${back[i].data.length} vs ${entries[i].data.length} bytes) in ${entries[i].name}`);
  }
  return back.length;
}

export function walk(dir, rel = "", acc = []) {
  for (const e of fs.readdirSync(path.join(dir, rel) || dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const r = rel ? rel + "/" + e.name : e.name;
    if (e.isDirectory()) { acc.push(r + "/"); walk(dir, r, acc); } else acc.push(r);
  }
  return acc;
}

const arg = n => process.argv.indexOf(n);
const positional = () => process.argv.slice(2).filter((a, i, all) => !a.startsWith("--") && (i === 0 || all[i - 1] !== "--from"));

function main() {
  const [cmd] = positional();
  if (cmd === "list") {
    const [, pkg] = positional();
    for (const e of readPackage(pkg)) console.log(`${e.name}\t${e.data.length}`);
  } else if (cmd === "get") {
    const [, pkg, want] = positional();
    const e = readPackage(pkg).find(x => x.name === want);
    if (!e) throw new Error(`no such entry: ${want}`);
    const i = arg("--out");
    if (i > 0) fs.writeFileSync(process.argv[i + 1], e.data);
    else process.stdout.write(e.data);
  } else if (cmd === "unpack") {
    const [, pkg, dir] = positional();
    fs.mkdirSync(dir, { recursive: true });
    let n = 0;
    for (const e of readPackage(pkg)) {
      if (e.name.endsWith("/")) continue;
      const f = path.join(dir, e.name.replace(/\//g, path.sep));
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, e.data);
      n++;
    }
    console.log(`unpacked ${n} entries -> ${dir}`);
  } else if (cmd === "pack") {
    const [, dir, out] = positional();
    const tpl = arg("--from");
    const tplPath = tpl ? process.argv[tpl + 1] : null;
    const present = new Set(walk(dir).filter(r => !r.endsWith("/")));
    const entries = [];
    if (tplPath) {
      for (const e of readPackage(tplPath)) {
        if (e.name.endsWith("/")) { entries.push({ name: e.name, data: Buffer.alloc(0) }); continue; }
        if (!present.has(e.name)) throw new Error(`template entry missing on disk, refusing to drop it: ${e.name}`);
        entries.push({ name: e.name, data: fs.readFileSync(path.join(dir, e.name.replace(/\//g, path.sep))) });
      }
      for (const r of [...present].sort()) if (!entries.some(e => e.name === r)) entries.push({ name: r, data: fs.readFileSync(path.join(dir, r.replace(/\//g, path.sep))) });
    } else {
      for (const r of walk(dir)) entries.push(r.endsWith("/") ? { name: r, data: Buffer.alloc(0) } : { name: r, data: fs.readFileSync(path.join(dir, r.replace(/\//g, path.sep))) });
    }
    const bytes = writePackage(out, entries);
    const n = selfCheck(out, entries);
    console.log(`packed ${n} entries -> ${out} (${bytes} bytes, read-back verified)`);
  } else if (cmd === "replace") {
    // Swap one part (usually ppt/media/imageN.png) without unpacking the package. Used when a
    // figure PNG is regenerated: the deck must be edited at the OOXML level, never through an
    // MCP save, which would drop every native equation.
    const [, pkg, want] = positional();
    const wi = arg("--with");
    if (wi < 0) throw new Error("replace needs --with <file>");
    const data = fs.readFileSync(process.argv[wi + 1]);
    const entries = readPackage(pkg);
    const hit = entries.filter(e => e.name === want);
    if (hit.length !== 1) throw new Error(`${want}: ${hit.length} entries in package`);
    const before = hit[0].data.length;
    hit[0].data = data;
    const tmp = `${pkg}.repl.tmp`;
    const bytes = writePackage(tmp, entries);
    selfCheck(tmp, entries);
    const oi = arg("--out");
    fs.renameSync(tmp, oi > 0 ? process.argv[oi + 1] : pkg);
    console.log(`replaced ${want}: ${before} -> ${data.length} bytes, ${entries.length} entries verified (${bytes} byte package)`);
  } else if (cmd === "verify") {
    const [, pkg] = positional();
    const es = readPackage(pkg);
    const hasCT = es.some(e => e.name === "[Content_Types].xml");
    if (!hasCT) throw new Error(`${pkg}: missing [Content_Types].xml`);
    if (es.some(e => e.name.includes("\\"))) throw new Error(`${pkg}: backslash entry names`);
    if (es[0].name !== "[Content_Types].xml") console.log(`note: first entry is ${es[0].name}`);
    console.log(`verified ${es.length} entries, ${es.filter(e => /^ppt\/slides\/slide\d+\.xml$/.test(e.name)).length} slides, ${es.filter(e => /^ppt\/media\/[^/]+$/.test(e.name)).length} media`);
  } else {
    console.log("usage: pptx-zip.mjs list|get|unpack|pack|replace|verify ...");
    process.exit(2);
  }
}
if (process.argv[1] && process.argv[1].endsWith("pptx-zip.mjs")) main();
