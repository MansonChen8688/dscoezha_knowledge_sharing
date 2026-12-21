// Turn pseudo-text formulas in a PPTX into real PowerPoint equations (OMML), fully in memory.
//
//   node math-inject.mjs --deck <pptx> --scan                     # list conversion candidates
//   node math-inject.mjs --deck <pptx> --map <map.mjs> --out <f>  # inject, verify, write <f>
//   node math-inject.mjs --deck <pptx> --map <map.mjs> --install --backup <pptx>
//   node math-inject.mjs --deck <pptx> --verify                    # audit equations already present
//
// Mapping file contract (path-free, so it can live anywhere):
//
//   export default (M) => ({ jobs: [
//     { part: "slide19", para: "Two readings, one frozen copy", spans: [
//       { find: "s(q,z) = z\u00B7W(q) \u2212 C(q)", nodes: [M.t("s"), M.del([M.t("q")]), ...] }
//     ] } ] });
//
// Rules enforced (all learned from real corruption/near-miss cases):
//   - a paragraph that already contains an equation or a field is never touched (idempotent re-run)
//   - all jobs for one shape are applied before that shape is wrapped once in mc:AlternateContent
//   - jobs sharing part+para are merged so spans in one paragraph stay in document order
//   - every changed part is re-parsed for XML well-formedness, and Choice vs Fallback text is
//     compared in document order so no prose can be silently dropped or duplicated
//   - repack preserves entry order and is read back and byte-compared before the file is kept

import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { readPackage, writePackage, selfCheck } from "./pptx-zip.mjs";
import { M, omml, wrap } from "./omml.mjs";

const A14 = "http://schemas.microsoft.com/office/drawing/2010/main";
const MC = "http://schemas.openxmlformats.org/markup-compatibility/2006";
const RPR_RE = /<a:rPr[^>]*\/>|<a:rPr[^>]*>[\s\S]*?<\/a:rPr>/;
const SLIDE_RE = /^ppt\/slides\/slide(\d+)\.xml$/;

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = t => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'")
  .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&amp;/g, "&");

/* ---------------------------------------------------------------- xml sanity */

/** Strict-enough well-formedness check: tag balance, quoted attributes, no stray '<'. */
export function checkXml(xml, label) {
  const stack = [];
  let i = 0;
  while (true) {
    i = xml.indexOf("<", i);
    if (i < 0) break;
    if (xml.startsWith("<!--", i)) { const e = xml.indexOf("-->", i); if (e < 0) throw new Error(`${label}: unterminated comment at ${i}`); i = e + 3; continue; }
    if (xml.startsWith("<![CDATA[", i)) { const e = xml.indexOf("]]>", i); if (e < 0) throw new Error(`${label}: unterminated CDATA at ${i}`); i = e + 3; continue; }
    if (xml.startsWith("<?", i)) { const e = xml.indexOf("?>", i); if (e < 0) throw new Error(`${label}: unterminated processing instruction at ${i}`); i = e + 2; continue; }
    if (xml.startsWith("<!", i)) { const e = xml.indexOf(">", i); i = e + 1; continue; }
    const close = xml.indexOf(">", i);
    if (close < 0) throw new Error(`${label}: unterminated tag at ${i}: ${xml.slice(i, i + 60)}`);
    let body = xml.slice(i + 1, close);
    const closing = body.startsWith("/");
    if (closing) body = body.slice(1);
    const selfClosing = body.endsWith("/");
    if (selfClosing) body = body.slice(0, -1);
    const m = body.match(/^\s*([^\s]+)/);
    if (!m) throw new Error(`${label}: empty tag at ${i}`);
    const name = m[1];
    if (selfClosing) { i = close + 1; continue; }
    if (closing) {
      if (!stack.length) throw new Error(`${label}: </${name}> at ${i} closes nothing`);
      const top = stack.pop();
      if (top.name !== name) throw new Error(`${label}: </${name}> at ${i} does not close <${top.name}> opened at ${top.at}`);
      i = close + 1; continue;
    }
    const open = body.slice(name.length);
    const attrRe = /\s*([^\s=]+)\s*=\s*("([^"]*)"|'([^']*)')/g;
    let a, pos = 0, consumed = 0;
    while ((a = attrRe.exec(open))) {
      if (a.index !== consumed) throw new Error(`${label}: malformed attribute near '${open.slice(consumed, a.index + 20)}' in <${name}> at ${i}`);
      consumed = a.index + a[0].length;
    }
    if (open.slice(consumed).trim()) throw new Error(`${label}: trailing junk in <${name}> at ${i}: '${open.slice(consumed).trim().slice(0, 40)}'`);
    stack.push({ name, at: i });
    i = close + 1;
  }
  if (stack.length) throw new Error(`${label}: unclosed <${stack[stack.length - 1].name}> opened at ${stack[stack.length - 1].at}`);
  return true;
}

/* ---------------------------------------------------------------- helpers */

/** Paragraph ranges with flattened text, in document order. */
function paragraphs(xml) {
  const out = [];
  let i = 0;
  while ((i = xml.indexOf("<a:p>", i)) !== -1) {
    const j = xml.indexOf("</a:p>", i);
    if (j < 0) break;
    const body = xml.slice(i, j);
    const text = unesc([...body.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(m => m[1]).join(""));
    out.push({ start: i, end: j + 6, body, text });
    i = j;
  }
  return out;
}

/** Non-nested <p:sp> ranges. */
function shapes(xml) {
  const out = [];
  let i = 0;
  while ((i = xml.indexOf("<p:sp>", i)) !== -1) {
    const j = xml.indexOf("</p:sp>", i);
    if (j < 0) break;
    out.push({ start: i, end: j + 7 });
    i = j + 7;
  }
  return out;
}

/** Ranges already wrapped in mc:AlternateContent (wrapping one twice is invalid). */
function altRanges(xml) {
  const out = [];
  let i = 0;
  while ((i = xml.indexOf("<mc:AlternateContent", i)) !== -1) {
    const j = xml.indexOf("</mc:AlternateContent>", i);
    if (j < 0) break;
    out.push({ start: i, end: j + 22 });
    i = j + 22;
  }
  return out;
}

/** a:t, m:t and m:chr values flattened in document order, with nesting kept so m:chr can be
 *  attributed. m:chr matters for the Choice/Fallback diff, but only under m:naryPr: an nary
 *  operator (∫ ∑ ∏) lives in <m:naryPr><m:chr m:val="…"/> and in no text node at all, so a
 *  Choice side read without it looks like it lost a character the Fallback still shows.
 *  Under m:accPr the opposite holds — the Fallback already writes the accent as a combining
 *  mark *after* its base letter, while accPr is serialized *before* m:e, so folding it here
 *  would reorder two characters and report a phantom drift. */
function flatAll(xml) {
  const out = [];
  const stack = [];
  const re = /<(a|m):t>([\s\S]*?)<\/\1:t>|<(\/?)(m:[A-Za-z]+)((?:"[^"]*"|[^>"])*)>/g;
  let g;
  while ((g = re.exec(xml))) {
    if (g[2] !== undefined) { out.push(unesc(g[2])); continue; }
    if (g[3] === "/") {
      for (let i = stack.length - 1; i >= 0; i--) if (stack[i] === g[4]) { stack.length = i; break; }
      continue;
    }
    if (g[4] === "m:chr" && stack[stack.length - 1] === "m:naryPr") {
      const val = /\bm:val="([^"]*)"/.exec(g[5]);
      if (val) out.push(unesc(val[1]));
    }
    if (!/\/\s*$/.test(g[5])) stack.push(g[4]);
  }
  return out.join("");
}

const SUP = { "\u2070": "0", "\u00B9": "1", "\u00B2": "2", "\u00B3": "3", "\u2074": "4", "\u2075": "5", "\u2076": "6", "\u2077": "7", "\u2078": "8", "\u2079": "9", "\u207A": "+", "\u207B": "-", "\u207F": "n", "\u2071": "i", "\u1D40": "T" };
const SUBS = { "\u2080": "0", "\u2081": "1", "\u2082": "2", "\u2083": "3", "\u2084": "4", "\u2085": "5", "\u2086": "6", "\u2087": "7", "\u2088": "8", "\u2089": "9", "\u208A": "-", "\u208B": "=", "\u208E": "+", "\u2091": "e", "\u2092": "o", "\u2093": "x", "\u2095": "h", "\u2096": "k", "\u2097": "l", "\u2098": "m", "\u2099": "n", "\u209A": "p", "\u209B": "s", "\u209C": "t", "\u209D": "u", "\u209E": "v" };
function asciiFold(s) {
  // NFD first: a deck that types the precomposed "â" (U+00E2) and a map that writes
  // M.acc(M.t("a")) must fold to the same thing, otherwise the accent-only difference
  // reads as a lost character. CJK, Greek and operators have no decomposition, so they pass through.
  return [...s.normalize("NFD")].map(c => {
    const p = c.codePointAt(0);
    if (p >= 0x1d434 && p <= 0x1d44d) return String.fromCharCode(65 + p - 0x1d434);
    if (p >= 0x1d468 && p <= 0x1d481) return String.fromCharCode(65 + p - 0x1d468);
    if (p >= 0x1d44e && p <= 0x1d467) return String.fromCharCode(97 + p - 0x1d44e);
    if (p >= 0x1d482 && p <= 0x1d49b) return String.fromCharCode(97 + p - 0x1d482);
    if (p === 0x210e) return "h";
    if (p >= 0x1d7ce && p <= 0x1d7d7) return String.fromCharCode(48 + p - 0x1d7ce);
    if (SUP[c]) return SUP[c];
    if (SUBS[c]) return SUBS[c];
    // Combining marks carry no width of their own in this comparison. A deck that writes "b̂"
    // as base + U+0302 must fold the same as an equation that moves the hat into
    // <m:accPr><m:chr m:val="̂"/> (flatAll deliberately ignores that one), otherwise every
    // accent reads as a lost character. Consequence: this audit cannot prove a hat survived —
    // math-proof.mjs renders it, so run that too.
    if ((p >= 0x0300 && p <= 0x036f) || (p >= 0x20d0 && p <= 0x20dc) || p === 0xfe20) return "";
    if (c === "\u2212") return "-";
    return c;
  }).join("").replace(/\s+/g, "").replace(/[(){}|^_/]/g, "");
}

/* ---------------------------------------------------------------- paragraph rewrite */

function rewriteParagraph(body, spans, log, ctxLabel) {
  const runs = [];
  let k = 0;
  while (k < body.length) {
    const rAt = body.indexOf("<a:r>", k);
    const bAt = body.indexOf("<a:br", k);
    if (rAt === -1 && bAt === -1) break;
    if (bAt !== -1 && (rAt === -1 || bAt < rAt)) { runs.push({ br: true }); k = body.indexOf("/>", bAt) + 2; continue; }
    const e = body.indexOf("</a:r>", rAt);
    const rb = body.slice(rAt, e);
    const rpr = (rb.match(RPR_RE) || [""])[0].replace(/ err="1"/g, "");
    const txt = [...rb.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map(m => unesc(m[1])).join("");
    runs.push({ rpr, txt });
    k = e;
  }
  const chars = [];
  for (const r of runs) {
    if (r.br) { chars.push({ ch: "\n", br: true, r: { rpr: "" } }); continue; }
    for (const ch of r.txt) chars.push({ ch, r });
  }
  const full = chars.map(c => c.ch).join("");

  const marks = [];
  let cursor = 0;
  for (const sp of spans) {
    const at = full.indexOf(sp.find, cursor);
    if (at === -1) { log.push(`  !! span not found in ${ctxLabel}: "${sp.find.slice(0, 60)}"`); continue; }
    marks.push({ at, len: sp.find.length, nodes: sp.nodes });
    cursor = at + sp.find.length;
  }
  if (!marks.length) return null;

  const firstR = body.indexOf("<a:r>");
  const lastR = body.lastIndexOf("</a:r>") + 6;
  const head = body.slice(0, firstR);
  const tail = body.slice(lastR);

  let out = "", pos = 0;
  const flush = to => {
    let p = pos;
    while (p < to) {
      if (chars[p].br) { out += "<a:br/>"; p++; continue; }
      let q = p;
      while (q < to && !chars[q].br) q++;
      out += `<a:r>${chars[p].r.rpr}<a:t>${esc(chars.slice(p, q).map(c => c.ch).join(""))}</a:t></a:r>`;
      p = q;
    }
    pos = to;
  };
  const fillOf = (s) => ((s || "").match(/<a:solidFill>[\s\S]*?<\/a:solidFill>/) || [""])[0];
  const siblingFill = chars.map((c) => c.r && c.r.rpr).map(fillOf).find(Boolean) || "";
  for (const m of marks) {
    flush(m.at);
    const rp = chars[m.at].r.rpr;
    const sz = +((rp.match(/sz="(\d+)"/) || [, "1200"])[1]);
    const bold = / b="1"/.test(rp);
    out += wrap(omml(m.nodes, sz, bold, fillOf(rp) || siblingFill));
    pos = m.at + m.len;
  }
  flush(chars.length);
  return { xml: head + out + tail + "</a:p>", count: marks.length };
}

/* ---------------------------------------------------------------- inject */

async function inject(deckPath, mapPath, opts) {
  const entries = readPackage(deckPath);
  // Windows: a bare "E:\\..." specifier is parsed as the protocol "e:", so the map must be a URL.
  const spec = (await import(pathToFileURL(path.resolve(mapPath)).href)).default(M);
  const log = [];

  const groups = new Map();
  for (const job of spec.jobs) {
    const key = job.part + "\u0000" + job.para;
    if (!groups.has(key)) groups.set(key, { part: job.part, para: job.para, spans: [] });
    groups.get(key).spans.push(...job.spans);
  }
  const byPart = new Map();
  for (const g of groups.values()) {
    if (!byPart.has(g.part)) byPart.set(g.part, []);
    byPart.get(g.part).push(g);
  }

  let totalEqs = 0;
  for (const [partName, jobs] of byPart) {
    const entryName = `ppt/slides/${partName}.xml`;
    const entry = entries.find(e => e.name === entryName);
    if (!entry) { log.push(`MISSING ${entryName}`); continue; }
    let xml = entry.data.toString("utf8");

    // A converted paragraph still exists verbatim inside its own mc:Fallback, so ignoring those
    // ranges is what makes re-running a map idempotent instead of "locator is ambiguous".
    const fbRanges = [...xml.matchAll(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g)].map((m) => [m.index, m.index + m[0].length]);
    const located = [];
    for (const job of jobs) {
      const hits = paragraphs(xml).filter((p) => p.text.includes(job.para) && !fbRanges.some(([a, b]) => p.start >= a && p.end <= b));
      if (hits.length === 0) { log.push(`!! paragraph not found in ${partName}: "${job.para.slice(0, 45)}"`); continue; }
      if (hits.length > 1) { log.push(`!! paragraph locator is ambiguous (${hits.length} matches) in ${partName}: "${job.para.slice(0, 45)}"`); continue; }
      located.push({ job, para: hits[0] });
    }
    const sp = shapes(xml).filter(s => !altRanges(xml).some(a => s.start >= a.start && s.end <= a.end));
    // A shape may already be wrapped from an earlier round while other paragraphs in it still
    // carry pseudo text. Edit that <mc:Choice> branch in place and leave <mc:Fallback> holding
    // the original text: the drift audit then still proves the new equation reproduces its source.
    const hosted = [];
    for (const a of altRanges(xml)) {
      const seg = xml.slice(a.start, a.end);
      const open = seg.indexOf("<mc:Choice"), close = seg.indexOf("</mc:Choice>");
      if (open < 0 || close < 0) continue;
      const off = a.start + seg.indexOf(">", open) + 1, limit = a.start + close;
      for (const s of shapes(xml.slice(off, limit))) hosted.push({ start: off + s.start, end: off + s.end });
    }
    const shapeOf = at => {
      const plain = sp.find(s => at >= s.start && at < s.end);
      if (plain) return { range: plain, wrapped: false };
      const nest = hosted.find(s => at >= s.start && at < s.end);
      return nest ? { range: nest, wrapped: true } : null;
    };
    const perShape = new Map();
    for (const L of located) {
      const hit = shapeOf(L.para.start);
      if (!hit) { log.push(`!! no wrappable <p:sp> for paragraph in ${partName}: "${L.job.para.slice(0, 40)}"`); continue; }
      const key = hit.range.start + "-" + hit.range.end;
      if (!perShape.has(key)) perShape.set(key, { range: hit.range, wrapped: hit.wrapped, items: [] });
      perShape.get(key).items.push(L);
    }

    const replacements = [];
    for (const { range, items, wrapped } of perShape.values()) {
      const original = xml.slice(range.start, range.end);
      let shape = original;
      let eqs = 0;
      for (const { job, para } of items) {
        const again = paragraphs(shape).find(p => p.text.includes(job.para));
        if (!again) { log.push(`!! paragraph drifted inside shape during ${partName} processing: "${job.para.slice(0, 35)}"`); continue; }
        if (/<a14:m>/.test(again.body)) { log.push(`!! already injected, skipped: ${partName} / "${job.para.slice(0, 35)}"`); continue; }
        if (/<a:fld/.test(again.body)) { log.push(`!! paragraph contains a field, left alone: ${partName} / "${job.para.slice(0, 35)}"`); continue; }
        const r = rewriteParagraph(again.body, job.spans, log, partName);
        if (!r) continue;
        shape = shape.slice(0, again.start) + r.xml + shape.slice(again.end);
        eqs += r.count;
      }
      if (!eqs) continue;
      const text = wrapped ? shape :
        `<mc:AlternateContent xmlns:mc="${MC}">` +
        `<mc:Choice xmlns:a14="${A14}" Requires="a14">${shape}</mc:Choice>` +
        `<mc:Fallback>${original}</mc:Fallback>` +
        `</mc:AlternateContent>`;
      replacements.push({ start: range.start, end: range.end, text, eqs, para: items.map(i => i.job.para.slice(0, 28)).join(" / ") });
      totalEqs += eqs;
    }
    replacements.sort((a, b) => b.start - a.start);
    if (!replacements.length) continue;
    for (const r of replacements) xml = xml.slice(0, r.start) + r.text + xml.slice(r.end);
    for (const r of replacements) log.push(`OK ${partName} eqs=${r.eqs} "${r.para}"`);
    entries[entries.indexOf(entry)] = { name: entryName, data: Buffer.from(xml, "utf8") };
  }

  for (const e of entries) {
    if (!/\.(xml|rels)$/.test(e.name)) continue;
    try { checkXml(e.data.toString("utf8"), e.name); }
    catch (err) { throw new Error("XML check failed: " + err.message); }
  }
  log.push(`xml well-formed: all ${entries.filter(e => /\.(xml|rels)$/.test(e.name)).length} parts`);

  const report = auditEntries(entries);
  log.push(...report.lines);
  if (report.unexpected) log.push(`!! ${report.unexpected} shape(s) lost or changed prose between Choice and Fallback \u2014 DO NOT INSTALL`);

  if (report.unexpected) { console.log(log.join("\n")); process.exit(1); }

  const out = opts.install ? path.join(path.dirname(deckPath), ".inject-tmp-" + path.basename(deckPath)) : (opts.out || null);
  if (!out) { console.log(log.join("\n")); console.log("(dry run: no --out given, nothing written)"); return; }
  const bytes = writePackage(out, entries);
  selfCheck(out, entries);
  log.push(`wrote ${out} (${bytes} bytes, read-back verified, ${totalEqs} equations)`);

  if (opts.install) {
    if (!opts.backup) throw new Error("--install requires --backup <path> so the pre-change deck survives");
    if (fs.existsSync(opts.backup)) throw new Error(`backup target already exists, refusing to overwrite: ${opts.backup}`);
    fs.mkdirSync(path.dirname(opts.backup), { recursive: true });
    fs.copyFileSync(deckPath, opts.backup);
    fs.renameSync(out, deckPath);
    const back = readPackage(deckPath);
    const eqs = back.filter(e => SLIDE_RE.test(e.name)).reduce((a, e) => a + ((e.data.toString("utf8").match(/<m:oMath/g) || []).length), 0);
    log.push(`installed over ${deckPath}; backup at ${opts.backup}; equations now on disk: ${eqs}`);
  }
  console.log(log.join("\n"));
}

/* ---------------------------------------------------------------- audit */

function auditEntries(entries) {
  const lines = [];
  const perSlide = [];
  let unexpected = 0;
  for (const e of entries) {
    const m = e.name.match(SLIDE_RE);
    if (!m) continue;
    const xml = e.data.toString("utf8");
    const eq = (xml.match(/<m:oMath/g) || []).length;
    if (!eq) continue;
    perSlide.push(`slide${m[1]}=${eq}`);
    const re = /<mc:AlternateContent[^>]*><mc:Choice[^>]*>([\s\S]*?)<\/mc:Choice><mc:Fallback>([\s\S]*?)<\/mc:Fallback><\/mc:AlternateContent>/g;
    let g;
    while ((g = re.exec(xml))) {
      if (!g[1].includes("<a14:m>")) continue;
      const fb = flatAll(g[2]);
      if (!fb.trim()) { lines.push(`  note slide${m[1]}: Choice-only group (fallback has no text, e.g. a PowerPoint raster fallback)`); continue; }
      const A = asciiFold(flatAll(g[1])), B = asciiFold(fb);
      if (A !== B) {
        let i = 0; while (i < Math.min(A.length, B.length) && A[i] === B[i]) i++;
        lines.push(`  !! slide${m[1]} Choice/Fallback text drift @${i}\n     choice: ${JSON.stringify(A.slice(Math.max(0, i - 30), i + 40))}\n     fallbk: ${JSON.stringify(B.slice(Math.max(0, i - 30), i + 40))}`);
        unexpected++;
      }
    }
  }
  lines.unshift(`equations per slide: ${perSlide.join(" ") || "none"}`);
  return { lines, unexpected, perSlide };
}

/* ---------------------------------------------------------------- scan */

// A run counts as a formula candidate only when the signals are hard to explain as
// prose. "Strong" marks cannot appear in ordinary writing; "medium" marks can, so a
// lone medium mark only qualifies in a short dense run. The math-alphanumeric block
// must be matched as a surrogate pair: inside a character class without the /u flag,
// "\u{1D434}" parses as \u1D43 + "4" and silently spans every ASCII capital.
const STRONG = [
  [/[\uD835][\uDC00-\uDDFF]/, "mathletter"],
  [/[\u2070-\u209F\u00B2\u00B3]/, "supsub"],
  // Combining marks are the only way a deck writes b̂ / x̄ / v⃗ in plain text, and they never
  // appear in Chinese or English prose, so they are a hard signal (Jag's b̂ = (cx,cy,w,h) was
  // invisible to the old class, which only listed the spacing modifiers U+02C6/U+02DC).
  [/[\u0300-\u030F\u031B\u20D7\u02C6\u02DC]/, "accent"],
];
// Symbols here are Greek (λ, η, π, θ), which JS \w does not match, so every operand
// class spells out \u0391-\u03C9 as well as the ASCII letters.
const MEDIUM = [
  [/[\u2202\u2207\u2211\u222B\u221A\u222E\u220F\u2264\u2265\u2260\u2248\u2208\u2209\u2282\u2297\u2308\u2309\u230A\u230B]/, "operator"],
  [/(?:^|[^A-Za-z0-9])[A-Za-z\u0391-\u03C9]\s?[\u00B7\u00D7]/, "product"],
  [/(?:^|[^A-Za-z0-9])[A-Za-z\u0391-\u03C9]\s?\u2192\s?[A-Za-z\u0391-\u03C9](?![A-Za-z])(?!.*\s\u2192)/, "arrow"],
  // {1,14}: word subscripts are how these decks write R_correctness / p_ref / L_GIoU; the old
  // {1,4} silently skipped them, so the author never saw them as candidates.
  [/(?:^|[^A-Za-z0-9])[A-Za-z\u0391-\u03C9]{1,4}_[A-Za-z0-9]{1,14}(?:$|[^A-Za-z0-9])/, "underscore"],
  [/[A-Za-z\u0391-\u03C9]\^[-\w]/, "caret"],
  [/\b[A-Za-z\u0391-\u03C9]\([a-z0-9, ]+\)/, "call"],
  [/[A-Za-z0-9_\u0391-\u03C9]\s*(?:=|:=|\u2248|\u2264|\u2265)\s*[-+\u221E0-9A-Za-z_\u0391-\u03C9\u2212]/, "relation"],
];
// Signals that look like math but are not: citations, footers, resolutions, unit strings.
const REJECT = [
  [/^\s*\d+\s*\/\s*\d+\s*$/, "pagenum"],
  [/(?:Eq|Equation|Formula)\s*\.?\s*\(?\d/i, "eqcite"],
  [/\b(?:Fig|Figure|Table|Tab|Sec|Section|Appendix|Ref|Reference|Step|Phase|Alg|Algorithm|Page|Chapter|Row|Col|Lane)\b\.?\s*\d/i, "refcite"],
  [/https?:\/\/|arxiv|doi\.org/i, "url"],
  [/^\s*[\d.,%\s\u00D7\u00B7x~-]+\s*$/, "number"],
  [/\d+\s*(?:px|pt|mm|cm|km|ms|fps|GB|MB|KB|GHz|MHz)\b/i, "unit"],
  [/^[a-z0-9_.\-/]{6,}$/, "codeid"],
];

// A long prose bullet that merely mentions "\u2265 99.9%" is not a formula; a real one is
// short and dense. The length gates are what separate the two without any judgement call.
export function classify(s) {
  if (REJECT.some(([re]) => re.test(s))) return null;
  const tags = [];
  let strong = 0;
  for (const [re, name] of STRONG) if (re.test(s)) { tags.push(name); strong++; }
  for (const [re, name] of MEDIUM) if (re.test(s)) tags.push(name);
  const medium = tags.length - strong;
  if (strong) return tags;
  if (medium >= 2 && s.length <= 140) return tags;
  if (medium === 1 && s.length <= 60 && /[A-Za-z\u0391-\u03C9]/.test(s)) return tags;
  return null;
}

function scan(deckPath, opts = {}) {
  const entries = readPackage(deckPath);
  const rows = [];
  const bySlide = new Map();
  for (const e of entries) {
    const m = e.name.match(SLIDE_RE);
    if (!m) continue;
    const xml = e.data.toString("utf8").replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, "");
    const native = (xml.match(/<m:oMath/g) || []).length;
    let hit = 0;
    for (const p of paragraphs(xml)) {
      for (const g of p.body.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)) {
        const s = unesc(g[1]);
        if (s.length > 220) continue;
        if (opts.filter && !s.includes(opts.filter)) continue;
        const tags = classify(s);
        if (!tags) continue;
        const rpr = (p.body.slice(0, g.index).match(RPR_RE) || [""])[0];
        rows.push({
          slide: +m[1], native,
          sz: (rpr.match(/sz="(\d+)"/) || [, "?"])[1],
          bold: / b="1"/.test(rpr) ? " bold" : "",
          para: p.text.slice(0, 34).replace(/\s+/g, " "),
          run: s, tags: tags.join(","),
        });
        hit++;
      }
    }
    if (hit) bySlide.set(+m[1], hit);
  }
  rows.sort((a, b) => a.slide - b.slide || b.tags.length - a.tags.length);
  const shown = opts.all ? rows : rows.slice(0, opts.limit || 120);
  for (const r of shown) {
    console.log(`p${r.slide} [native_eq=${r.native}] sz=${r.sz}${r.bold} [${r.tags}]\n  para: ${JSON.stringify(r.para)}\n  run : ${JSON.stringify(r.run)}`);
  }
  console.log(`\nper slide: ${[...bySlide.entries()].sort((a, b) => a[0] - b[0]).map(([s, n]) => `p${s}=${n}`).join(" ") || "none"}`);
  console.log(`candidate runs: ${rows.length}${shown.length < rows.length ? ` (showing ${shown.length}; pass --all for every hit or --filter <substr> to narrow)` : ""}`);
}

/* ---------------------------------------------------------------- cli */

// Ungated text inventory. `--scan` deliberately hides runs by length, unit and citation rules, so
// the runs it drops are exactly the ones that still need an author decision; every mapping round
// therefore starts by dumping raw <a:t> and comparing against the markdown equation list.
// mc:Fallback is stripped first: it holds the pre-rewrite copy, so counting it makes a finished
// deck look worse than an untouched one.
function dump(deckPath, opts = {}) {
  const want = opts.slides ? new Set(opts.slides.split(",").map((s) => +s)) : null;
  let total = 0;
  for (const e of readPackage(deckPath)) {
    const m = SLIDE_RE.exec(e.name);
    if (!m) continue;
    if (want && !want.has(+m[1])) continue;
    const xml = e.data.toString("utf8").replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, "");
    for (const p of paragraphs(xml)) {
      const eq = (p.body.match(/<m:oMath/g) || []).length;
      for (const g of p.body.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)) {
        const s = unesc(g[1]);
        if (opts.filter && !s.includes(opts.filter)) continue;
        const rpr = (p.body.slice(0, g.index).match(RPR_RE) || [""])[0];
        const sz = (rpr.match(/sz="(\d+)"/) || [, "?"])[1];
        console.log(`slide${m[1]} sz=${sz}${/ b="1"/.test(rpr) ? " bold" : ""}${eq ? ` eq_in_para=${eq}` : ""} | ${s}`);
        total++;
      }
    }
  }
  console.log(`\nruns: ${total} (no length/unit/citation gate applied)`);
}

const flag = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const has = n => process.argv.includes(n);

async function cli() {
  const deck = flag("--deck");
  if (!deck) { console.log("usage: math-inject.mjs --deck <pptx> [--scan [--all] [--limit N] [--filter <substr>]|--dump [--slides 6,10] [--filter <substr>]|--map <file>|--verify] [--out <pptx>] [--install --backup <pptx>]"); process.exit(2); }
  if (has("--scan")) return scan(deck, { all: has("--all"), limit: flag("--limit") ? +flag("--limit") : null, filter: flag("--filter") });
  if (has("--dump")) return dump(deck, { slides: flag("--slides"), filter: flag("--filter") });
  if (has("--verify")) {
    const r = auditEntries(readPackage(deck));
    console.log(r.lines.join("\n"));
    console.log(r.unexpected ? `${r.unexpected} unexpected text drift(s)` : "no prose drift between Choice and Fallback");
    return;
  }
  const map = flag("--map");
  if (!map) { console.log("need --scan, --verify or --map"); process.exit(2); }
  return inject(deck, path.resolve(map), { out: flag("--out"), install: has("--install"), backup: flag("--backup") });
}
if (process.argv[1] && process.argv[1].endsWith("math-inject.mjs")) cli().catch(e => { console.log("ERROR: " + e.message); process.exit(1); });
