// Re-stamp literal "N / M" page footers in a .pptx after slides were added, removed or
// reordered. PowerPoint only auto-numbers a footer when it is an <a:fld type="slidenum">
// field; decks built programmatically usually carry plain text, which silently goes stale
// (a 30-slide deck still printing "16 / 29", or two slides both claiming "16 / 29").
//
//   node deck-renumber.mjs --deck <pptx>                       # dry run: table of changes
//   node deck-renumber.mjs --deck <pptx> --install --backup <pptx>
//
// Safety rules baked in here:
//   - a footer is a candidate only when the digits are the tail of the paragraph, so prose
//     such as "fusion 0.25/0.75" or "2 / 15 samples" inside a sentence is never touched;
//   - the old denominator must look like a deck total (>= half the slide count) so page-style
//     numbers and paper page references (p. 7) are left alone;
//   - <a:fld type="slidenum"> is real PowerPoint auto-numbering: reported, never rewritten;
//   - slide order comes from presentation.xml sldIdLst (not file names), so reordered decks
//     get the number the audience will actually see;
//   - never writes without a backup and never repacks unless every XML part still parses.

import fs from "fs";
import path from "path";
import { readPackage, writePackage, selfCheck } from "./pptx-zip.mjs";

const SLIDE_RE = /^ppt\/slides\/slide(\d+)\.xml$/;
const NOTE_RE = /^ppt\/notesSlides\/notesSlide(\d+)\.xml$/;

/** rId -> target, from a .rels part. */
function relsTargets(xml) {
  const map = new Map();
  for (const m of xml.matchAll(/<Relationship\b[^>]*?\bId="([^"]+)"[^>]*?\bTarget="([^"]+)"[^>]*?\/>/g)) map.set(m[1], m[2]);
  return map;
}

/** 1-based放映顺序 -> slideN.xml entry name. */
function slideOrder(entries) {
  const pres = entries.find(e => e.name === "ppt/presentation.xml");
  const rel = entries.find(e => e.name === "ppt/_rels/presentation.xml.rels");
  const files = entries.filter(e => SLIDE_RE.test(e.name))
    .map(e => ({ n: +e.name.match(SLIDE_RE)[1], name: e.name }))
    .sort((a, b) => a.n - b.n);
  if (!pres || !rel) return files.map(f => f.name);
  const map = relsTargets(rel.data.toString("utf8"));
  const ids = [...pres.data.toString("utf8").matchAll(/<p:sldId\b[^>]*?\br:id="(rId\d+)"/g)].map(m => map.get(m[1]));
  const norm = ids.filter(Boolean).map(t => "ppt/slides/" + t.replace(/^(\.\.\/|\/)/, "").split("/").pop());
  const ordered = norm.filter(n => files.some(f => f.name === n));
  for (const f of files) if (!ordered.includes(f.name)) ordered.push(f.name);
  return ordered;
}

const TEXT_RE = /(<a:t>)([\s\S]*?)(<\/a:t>)/g;
const decode = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
const encode = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Tail-anchored "N / M", optionally preceded by the deck's " · " footer separator.
// Named groups keep the separator recoverable so a rewrite never drops it.
const FOOT = /(?<sep>\s*·\s*|\s)?(?<num>\d{1,3})\s*\/\s*(?<den>\d{1,3})\s*$/;

/**
 * Rewrite one footer-bearing text run.
 * @returns {{text: string, from: string, to: string} | null}
 */
function renumberRun(text, position, total, tol) {
  const m = text.match(FOOT);
  if (!m) return null;
  const num = +m.groups.num, den = +m.groups.den;
  if (num > den) return null;                              // "54 / 7" is not a page stamp
  if (Math.abs(den - total) > tol) return null;             // denominator must be this deck's total (or recently stale)
  const to = (m.groups.sep ?? "") + position + " / " + total;
  const next = text.slice(0, m.index) + text.slice(m.index).replace(FOOT, () => to);
  if (next === text) return null;
  return { text: next, from: m[0].trim(), to: to.trim() };
}

function checkXml(xml, label) {
  const stack = [];
  const re = /<(\/?)([A-Za-z_][\w.:-]*)([^>]*?)(\/?)>/g;
  let g, last = -1;
  while ((g = re.exec(xml))) {
    if (g.index === last) break;
    if (xml.startsWith("<![CDATA[", g.index)) { re.lastIndex = xml.indexOf("]]>", g.index) + 3; continue; }
    if (xml.startsWith("<!--", g.index)) { re.lastIndex = xml.indexOf("-->", g.index) + 3; continue; }
    if (xml.startsWith("<?", g.index)) { re.lastIndex = xml.indexOf("?>", g.index) + 2; continue; }
    last = g.index;
    const [, close, name, attrs, self] = g;
    if (self || close) {
      if (attrs.split('"').length % 2 === 0) throw new Error(`${label}: unbalanced quotes in <${name} ${attrs}>`);
      if (close) { if (stack.pop() !== name) throw new Error(`${label}: </${name}> does not close <${stack[stack.length - 1] || "none"}>`); }
    } else stack.push(name);
  }
  if (stack.length) throw new Error(`${label}: unclosed <${stack[stack.length - 1]}>`);
}

function run(deckPath, opts) {
  const entries = readPackage(deckPath);
  const order = slideOrder(entries);
  const total = order.length;
  const tol = Math.max(2, Math.ceil(total * 0.2));
  const byName = new Map(entries.map(e => [e.name, e]));
  const report = [];
  let changed = 0, fields = 0;

  for (let i = 0; i < order.length; i++) {
    const position = i + 1;
    const entry = byName.get(order[i]);
    let xml = entry.data.toString("utf8");
    if (/<a:fld[^>]*type="slidenum"/.test(xml)) fields++;
    xml = xml.replace(TEXT_RE, (whole, open, body, close) => {
      const r = renumberRun(decode(body), position, total, tol);
      if (!r) return whole;
      changed++;
      report.push({ slide: position, part: path.basename(order[i]), from: r.from, to: r.to });
      return open + encode(r.text) + close;
    });
    entry.data = Buffer.from(xml, "utf8");
  }

  const staleNotes = [];
  for (const e of entries) {
    if (!NOTE_RE.test(e.name)) continue;
    const seen = new Set();
    for (const g of e.data.toString('utf8').matchAll(TEXT_RE)) {
      const t = decode(g[2]);
      const m = t.match(FOOT);
      if (m && Math.abs(+m.groups.den - total) <= tol && !seen.has(m[0])) { seen.add(m[0]); staleNotes.push(path.basename(e.name) + ':"' + m[0].trim() + '"'); }
    }
  }
  if (staleNotes.length) console.log('notes still carrying literal stamps (not rewritten, notes pages are not projected): ' + staleNotes.join(' '));

  for (const n of report) console.log(`  slide ${String(n.slide).padStart(2)} ${n.part}: "${n.from}" -> "${n.to}"`);
  console.log(`\ntotal slides ${total}; footer rewrites ${changed}; slides with a real slidenum field ${fields} (auto, untouched)`);
  if (!changed) { console.log("nothing to do"); return; }
  if (!opts.install) { console.log("(dry run: pass --install --backup <pptx> to write)"); return; }
  if (!opts.backup) throw new Error("--install requires --backup <path>");
  if (fs.existsSync(opts.backup)) throw new Error(`backup target already exists, refusing to overwrite: ${opts.backup}`);

  for (const e of entries) {
    if (!/\.(xml|rels)$/.test(e.name)) continue;
    try { checkXml(e.data.toString("utf8"), e.name); }
    catch (err) { throw new Error("XML check failed: " + err.message); }
  }
  fs.copyFileSync(deckPath, opts.backup);
  const tmp = path.join(path.dirname(deckPath), ".renumber-tmp-" + path.basename(deckPath));
  writePackage(tmp, entries);
  selfCheck(tmp, entries);
  fs.renameSync(tmp, deckPath);
  console.log(`installed over ${deckPath}; backup at ${opts.backup}`);
}

const flag = n => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
if (process.argv[1] && process.argv[1].endsWith("deck-renumber.mjs")) {
  const deck = flag("--deck");
  if (!deck) { console.log("usage: deck-renumber.mjs --deck <pptx> [--install --backup <pptx>]"); process.exit(2); }
  try { run(deck, { install: process.argv.includes("--install"), backup: flag("--backup") }); }
  catch (e) { console.log("ERROR: " + e.message); process.exit(1); }
}

export { renumberRun, slideOrder };
