// Visual proof for injected native equations, without PowerPoint.
//
// The deck is written by OOXML surgery, so no office MCP read-back can see the equations and
// there is no headless PPTX renderer. This script closes that gap from the other side: it parses
// the <m:oMath> trees that are *actually on disk*, converts them to MathML, and rasterises the
// sheet with a headless browser. What you see in the PNG is the OMML the file contains, so it
// catches the failure modes that a byte count cannot: dropped operands, a fraction that lost its
// denominator, an integral whose limits landed on the wrong side, a math-alphanumeric code point
// that no font on the machine can draw.
//
//   node math-proof.mjs --deck <pptx> --out <dir> [--slides 6,13,17] [--per-sheet 8] [--no-render]
//
// Output: <dir>/math-proof.html plus one PNG per sheet. Nothing in the deck is modified.

import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import os from "os";
import { readPackage } from "./pptx-zip.mjs";

const SLIDE_RE = /^ppt\/slides\/slide(\d+)\.xml$/;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const unesc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
const local = (n) => n.replace(/^[^:]+:/, "");

/* ---------------------------------------------------------------- tree parse */

function parseFragment(xml) {
  const root = { name: "#root", attrs: {}, children: [] };
  const stack = [root];
  const re = /<(\/?)([A-Za-z_][\w.:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;
  let cursor = 0;
  let g;
  while ((g = re.exec(xml))) {
    const text = xml.slice(cursor, g.index);
    if (text) stack[stack.length - 1].children.push({ text: unesc(text) });
    cursor = g.index + g[0].length;
    const [, closing, name, attrs, self] = g;
    if (closing) { if (stack.length > 1) stack.pop(); continue; }
    const node = { name, attrs: {}, children: [] };
    for (const a of attrs.matchAll(/([A-Za-z_][\w.:-]*)\s*=\s*"([^"]*)"/g)) node.attrs[a[1]] = a[2];
    stack[stack.length - 1].children.push(node);
    if (!self) stack.push(node);
  }
  const tail = xml.slice(cursor);
  if (tail) stack[stack.length - 1].children.push({ text: unesc(tail) });
  return root;
}

const kids = (n, name) => n.children.filter((c) => c.name && local(c.name) === name);
const kid = (n, name) => kids(n, name)[0];
const val = (n, name, dflt) => { const k = kid(n, name); return k && k.attrs["m:val"] !== undefined ? k.attrs["m:val"] : (k && k.attrs["val"] !== undefined ? k.attrs["val"] : dflt); };
const flatText = (n) => (n.text !== undefined ? n.text : (n.children || []).map(flatText).join(""));

/* ------------------------------------------------------------- OMML -> MathML */

function token(text, upright) {
  if (!text) return "";
  // Pre-composed mathematical alphanumerics carry their own shape, so the only thing that matters
  // is that the browser keeps the code point intact. The element still has to be right: <mi> on
  // "=−" makes the browser suppress operator spacing, and <mo> on a letter italicises nothing.
  const cls = upright ? ' mathvariant="normal"' : "";
  const body = esc(text);
  if (/^[\s\d.,;:%]+$/.test(text)) return `<mn${cls}>${body}</mn>`;
  if (/[A-Za-zͰ-῿]|[\uD835][\uDC00-\uDFFF]/.test(text)) return `<mi${cls}>${body}</mi>`;
  return `<mo${cls}>${body}</mo>`;
}

// MathML containers are strict about arity: <mfrac> takes exactly two children. OMML hides each
// operand inside <m:e>, whose content is often several runs, so every operand slot must be
// collapsed into one element or the second run silently becomes the denominator.
function wrap(parts) {
  const kept = parts.filter(Boolean);
  if (!kept.length) return "<mrow></mrow>";
  return kept.length === 1 ? kept[0] : `<mrow>${kept.join("")}</mrow>`;
}
const seqOf = (node) => wrap((node.children || []).map(toMml));
const operand = (node, name) => wrap(kids(node, name).map(seqOf));
// <mrow> for any construct whose MathML form is several siblings; without it the next container
// up (<msubsup>, <mfrac>) reads the first fence as the whole base and lays the rest out flat.
const asRow = (s) => `<mrow>${s}</mrow>`;

function runToMml(r) {
  const sty = val(kid(r, "rPr") || {}, "sty", null);
  const t = kids(r, "t").map(flatText).join("");
  return token(t, sty === "p");
}

function toMml(node) {
  if (node.text !== undefined) return token(node.text, false);
  const name = local(node.name);
  switch (name) {
    case "r": return runToMml(node);
    case "sSub": return `<msub>${operand(node, "e")}${operand(node, "sub")}</msub>`;
    case "sSup": return `<msup>${operand(node, "e")}${operand(node, "sup")}</msup>`;
    case "sSubSup": return `<msubsup>${operand(node, "e")}${operand(node, "sub")}${operand(node, "sup")}</msubsup>`;
    case "sPre": return asRow(`<msubsup><mrow></mrow>${operand(node, "sub")}${operand(node, "sup")}</msubsup>${operand(node, "e")}`);
    case "f": return `<mfrac>${operand(node, "num")}${operand(node, "den")}</mfrac>`;
    case "d": {
      const pr = kid(node, "dPr") || {};
      const beg = val(pr, "begChr", "("), end = val(pr, "endChr", ")"), sep = val(pr, "sep", ",");
      const parts = kids(node, "e").map(seqOf);
      const middle = parts.length === 1 ? parts[0] : `<mrow>${parts.join(`<mo>${esc(sep)}</mo>`)}</mrow>`;
      return asRow(`<mo stretchy="true">${esc(beg)}</mo>${middle}<mo stretchy="true">${esc(end)}</mo>`);
    }
    case "nary": {
      const pr = kid(node, "naryPr") || {};
      const chr = val(pr, "chr", "∫"), loc = val(pr, "limLoc", "subSup");
      const e = operand(node, "e");
      const sub = kids(node, "sub").length ? operand(node, "sub") : "";
      const sup = kids(node, "sup").length ? operand(node, "sup") : "";
      const op = `<mo stretchy="true" largeop="true" movablelimits="false">${esc(chr)}</mo>`;
      const two = loc === "undOvr" ? ["munderover", "munder", "mover"] : ["msubsup", "msub", "msup"];
      const join = (script) => (e ? asRow(script + e) : script);
      if (sub && sup) return join(`<${two[0]}>${op}${sub}${sup}</${two[0]}>`);
      if (sub) return join(`<${two[1]}>${op}${sub}</${two[1]}>`);
      if (sup) return join(`<${two[2]}>${op}${sup}</${two[2]}>`);
      return op + e;
    }
    case "func": return `<mrow>${kids(node, "fName").map(seqOf).join("")}<mo>&#x2061;</mo>${operand(node, "e")}</mrow>`;
    case "bar": {
      const pos = val(kid(node, "barPr") || {}, "pos", "top");
      return `<m${pos === "bot" ? "under" : "over"} accent="true">${operand(node, "e")}<mo stretchy="true">\u0305</mo></m${pos === "bot" ? "under" : "over"}>`;
    }
    case "acc": return `<mover accent="true">${operand(node, "e")}<mo>${esc(val(kid(node, "accPr") || {}, "chr", "\u0302"))}</mo></mover>`;
    case "rad": {
      const hide = val(kid(node, "radPr") || {}, "degHide", "0");
      const deg = operand(node, "deg"), e = operand(node, "e");
      return hide === "1" || !kids(node, "deg").length ? `<msqrt>${e}</msqrt>` : `<mroot>${e}${deg}</mroot>`;
    }
    case "limLow": return `<munder>${operand(node, "e")}${operand(node, "lim")}</munder>`;
    case "limUpp": return `<mover>${operand(node, "e")}${operand(node, "lim")}</mover>`;
    case "m": return `<mtable>${kids(node, "mr").map((r) => `<mtr>${kids(r, "e").map((c) => `<mtd>${seqOf(c)}</mtd>`).join("")}</mtr>`).join("")}</mtable>`;
    case "eqArr": return `<mtable columnspacing="0">${kids(node, "e").map((r) => `<mtr><mtd>${seqOf(r)}</mtd></mtr>`).join("")}</mtable>`;
    default: return seqOf(node);
  }
}

/* ---------------------------------------------------------------- collection */

function collect(deckPath, wanted) {
  const out = [];
  for (const e of readPackage(deckPath)) {
    const m = e.name.match(SLIDE_RE);
    if (!m) continue;
    const slide = +m[1];
    if (wanted && !wanted.includes(slide)) continue;
    const xml = e.data.toString("utf8");
    for (const p of xml.match(/<a:p>[\s\S]*?<\/a:p>/g) || []) {
      const maths = p.match(/<m:oMath(?:\s[^>]*)?>[\s\S]*?<\/m:oMath>/g) || [];
      if (!maths.length) continue;
      const prose = [...p.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((g) => unesc(g[1])).join("").trim();
      maths.forEach((raw, i) => {
        const tree = parseFragment(raw);
        out.push({
          slide,
          n: out.length + 1,
          within: `${i + 1}/${maths.length}`,
          prose,
          ascii: flatText(tree),
          mml: toMml(tree.children[0]),
          nodes: [...raw.matchAll(/<(m:[A-Za-z]+)[\s/>]/g)].map((g) => g[1]).filter((v, idx, a) => a.indexOf(v) === idx).join(","),
        });
      });
    }
  }
  return out;
}

/* -------------------------------------------------------------------- render */

const CSS = `body{margin:0;padding:24px 28px;background:#f8fafc;color:#0f172a;
font:14px/1.45 "Segoe UI",system-ui,sans-serif}
h1{font-size:19px;margin:0 0 4px}
.sub{color:#475569;font-size:12px;margin-bottom:18px}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:12px 16px;margin-bottom:10px}
.hd{font-size:12px;color:#2563eb;font-weight:600;letter-spacing:.02em}
.ctx{font-size:12px;color:#475569;margin:3px 0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
math{font-size:24px;font-family:"Cambria Math","Latin Modern Math","STIX Two Math",serif}
.flat{font-size:12px;color:#0f172a;margin-top:6px;word-break:break-all}
.miss{color:#b91c1c}`;

function sheetHtml(title, rows) {
  // The <math> root is not optional: without it the HTML parser keeps <mrow>/<msup> as unknown
  // inline elements and every equation silently renders flat, which looks exactly like a bad deck.
  const cards = rows.map((r) => `<div class="card"><div class="hd">slide ${r.slide} · equation ${r.n} · ${r.within} in paragraph</div>
<div class="ctx">${esc(r.prose.slice(0, 150)) || "(no prose in this paragraph)"}</div>
<div><math display="block">${r.mml}</math></div>
<div class="flat">flattened OMML: ${esc(r.ascii)}</div></div>`).join("\n");
  return `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body>
<h1>${esc(title)}</h1><div class="sub">Rendered from the <code>&lt;m:oMath&gt;</code> trees on disk (OMML &rarr; MathML &rarr; Chromium). Not a PowerPoint layout: it proves the equation content and structure, not the card geometry.</div>
${cards}</body></html>`;
}

function findBrowser() {
  if (process.env.CHROME) return process.env.CHROME;
  const cands = [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ];
  return cands.find((c) => fs.existsSync(c)) || null;
}

function shoot(browser, htmlPath, pngPath, height) {
  // A fresh profile per shot: Edge keeps the directory locked for a moment after it exits, so a
  // shared one makes the second screenshot in a loop fail with EPERM.
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "math-proof-"));
  const out = path.resolve(pngPath);
  try {
    execFileSync(browser, [
      "--headless", "--disable-gpu", "--no-sandbox", "--hide-scrollbars", "--virtual-time-budget=8000",
      `--user-data-dir=${profile}`, `--window-size=1280,${height}`, `--screenshot=${out}`,
      "file:///" + path.resolve(htmlPath).replace(/\\/g, "/"),
    ], { stdio: "pipe", timeout: 120000 });
    // Edge's launcher can return before the PNG is flushed, so wait instead of trusting the exit code.
    for (let i = 0; i < 40 && !fs.existsSync(out); i++) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 250);
  } finally {
    // Edge holds the profile for a moment; a failed cleanup must not fail a screenshot that worked.
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); } catch { /* leave in temp */ }
  }
  if (!fs.existsSync(out)) throw new Error(`browser exited without writing ${out}`);
  return out;
}

function run(deckPath, opts) {
  const wanted = opts.slides ? opts.slides.split(",").map((x) => +x.trim()).filter(Boolean) : null;
  const eqs = collect(deckPath, wanted);
  if (!eqs.length) { console.log(`no <m:oMath> found in ${path.basename(deckPath)}${wanted ? " for the requested slides" : ""}`); return; }
  fs.mkdirSync(opts.out, { recursive: true });
  const per = Math.max(1, opts.perSheet || 8);
  const chunks = [];
  for (let i = 0; i < eqs.length; i += per) chunks.push(eqs.slice(i, i + per));
  const base = path.basename(deckPath).replace(/\.pptx$/i, "");
  console.log(`${base}: ${eqs.length} native equation(s) across ${new Set(eqs.map((e) => e.slide)).size} slide(s) -> ${chunks.length} sheet(s)`);
  const pngs = [];
  chunks.forEach((chunk, i) => {
    const html = path.join(opts.out, `math-proof-${i + 1}.html`);
    fs.writeFileSync(html, sheetHtml(`${base} · equations ${chunk[0].n}-${chunk[chunk.length - 1].n}`, chunk));
    if (opts.noRender || !opts.browser) return;
    const png = path.join(opts.out, `math-proof-${i + 1}.png`);
    try { shoot(opts.browser, html, png, Math.min(600 + chunk.length * 130, 5000)); pngs.push(png); }
    catch (err) { console.log(`render failed for sheet ${i + 1}: ${String(err.message).slice(0, 200)}`); }
  });
  const structural = {};
  for (const e of eqs) for (const t of e.nodes.split(",")) if (t) structural[t] = (structural[t] || 0) + 1;
  console.log("OMML constructs present (counted once per equation): " + Object.entries(structural).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k.replace("m:", "")}=${v}`).join(" "));
  console.log("empty-flatten equations: " + (eqs.filter((e) => !e.ascii.trim()).map((e) => `#${e.n}@slide${e.slide}`).join(" ") || "none"));
  if (pngs.length) { console.log("rendered:"); for (const p of pngs) console.log("  " + p); }
  else console.log(`no browser screenshot taken; open ${path.join(opts.out, "math-proof-1.html")} in any viewer (Edge/Chrome >=109 render MathML Core).`);
}

const flag = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
if (process.argv[1] && process.argv[1].endsWith("math-proof.mjs")) {
  const deck = flag("--deck");
  if (!deck) { console.log("usage: math-proof.mjs --deck <pptx> --out <dir> [--slides 6,13] [--per-sheet 8] [--no-render]"); process.exit(2); }
  const browser = process.argv.includes("--no-render") ? null : (flag("--browser") || findBrowser());
  if (!browser) console.log("note: no Edge/Chrome found; only HTML sheets will be written");
  try { run(deck, { out: flag("--out") || path.join(path.dirname(deck), ".math-proof"), slides: flag("--slides"), perSheet: flag("--per-sheet") ? +flag("--per-sheet") : 8, noRender: process.argv.includes("--no-render"), browser }); }
  catch (e) { console.log("ERROR: " + e.message); process.exit(1); }
}

export { collect, toMml, parseFragment };
