// Typeset the formulas that are still flat Unicode inside a teaching SVG.
//
// A figure drawn with <text>s(q,z) = qz − q²/2</text> reads as pseudo-TeX on screen and in the PNG
// that gets embedded in the deck. This script replaces such a <text> node with the real MathJax SVG
// for the same formula, keeping the node's position, baseline, size, colour and anchor, and keeps
// any prose the formula shares a line with.
//
//   node svg-math.mjs --svg fig-en.svg --map svg-math-map.mjs --figure fig12 [--lang zh]
//                     [--prefix F12E] [--out other.svg] [--verbose]
//   node svg-math.mjs --svg fig-en.svg --shot out.png [--scale 2] [--width N]
//   node svg-math.mjs --survey 2026/sharing [--limit 25]   # which figures still carry flat math
//   node svg-math.mjs --match <deck.pptx> [--assets <dir>] # which ppt/media/imageN.png is which figure
//
// --map exports { figures: { <key>: { formulas, jobs, zh } } }; `formulas` is shared by both
// languages and `jobs` / `zh` hold the prose around them. The MathJax bundle lives in a temp dir,
// never in the repo:  curl -L -o tex-svg.js https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-svg.js
//
// Rendering, text measurement and rasterising all go through one headless Edge/Chrome over CDP
// (--dump-dom prints nothing on this Windows/Edge build). Using the same engine for measuring and
// for the PNG means the injected formula cannot shift the prose it sits next to.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const BUNDLE_DEFAULT = process.env.MATHJAX_SVG || path.join(os.tmpdir(), "mjtex-svg.js");
const nap = (ms) => new Promise((r) => setTimeout(r, ms));

function findBrowser() {
  if (process.env.CHROME) return process.env.CHROME;
  return [
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  ].find((c) => fs.existsSync(c)) || null;
}

// ---------- minimal CDP page ----------

async function openPage(browser, width, height) {
  // A fresh profile per session: the browser holds a profile directory open, so two passes cannot
  // share one, and a leftover directory must never be reused by a later figure.
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "svg-math-"));
  const child = spawn(browser, ["--headless=new", "--disable-gpu", "--no-sandbox", "--hide-scrollbars",
    "--disable-background-networking", "--remote-debugging-port=0", "--remote-allow-origins=*",
    `--user-data-dir=${profile}`, `--window-size=${width},${height}`, "about:blank"], { stdio: "ignore" });
  const senders = [];
  const close = async () => {
    for (const ws of senders) { try { ws.close(); } catch { /* already gone */ } }
    child.kill();
    for (let i = 0; i < 20; i++) { try { fs.rmSync(profile, { recursive: true, force: true }); break; } catch { await nap(250); } }
  };
  const portFile = path.join(profile, "DevToolsActivePort");
  for (let i = 0; i < 120 && !fs.existsSync(portFile); i++) await nap(250);
  if (!fs.existsSync(portFile)) { await close(); throw new Error("headless browser never wrote DevToolsActivePort"); }
  const port = fs.readFileSync(portFile, "utf8").split("\n")[0].trim();
  let page = null;
  for (let i = 0; i < 60 && !page; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
    } catch { await nap(250); }
  }
  if (!page) { await close(); throw new Error("no CDP page target"); }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => {
    ws.addEventListener("open", res, { once: true });
    ws.addEventListener("error", () => rej(new Error("CDP websocket failed")), { once: true });
  });
  senders.push(ws);
  let seq = 0;
  const pending = new Map();
  const events = new Map();
  ws.addEventListener("message", (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else if (m.method && events.has(m.method)) for (const h of events.get(m.method)) h(m.params);
  });
  const cdp = {
    send(method, params = {}) {
      return new Promise((res, rej) => { const id = ++seq; pending.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); });
    },
    once(method) { return new Promise((res) => { const prev = events.get(method) || []; prev.push(res); events.set(method, prev); }); },
    async goto(url) {
      const loaded = cdp.once("Page.loadEventFired");
      await cdp.send("Page.navigate", { url });
      await Promise.race([loaded, nap(20000)]);
    },
    async eval(fnSrc) {
      const r = await cdp.send("Runtime.evaluate", { expression: `(${fnSrc})()`, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error("page script: " + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
      return r.result.value;
    },
    close,
  };
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  return cdp;
}

// ---------- render formulas + measure prose in one page ----------

async function renderPass(browser, bundle, tex, measure) {
  if (!fs.existsSync(bundle)) throw new Error(`MathJax bundle missing: ${bundle} (download tex-svg.js into a temp dir)`);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "svg-math-page-"));
  const html = path.join(dir, "render.html");
  fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8">
<script src="${bundle.replace(/\\/g, "/")}"></script></head><body>
<div id="t"></div><svg id="m" width="8" height="8" style="position:absolute;left:-9999px"><text id="mt"></text></svg>
</body></html>`);
  const cdp = await openPage(browser, 1200, 600);
  try {
    await cdp.goto(pathToFileURL(html).href);
    // Sizes come from the browser's own layout of MathJax's `ex` units against the surrounding
    // font, not from a units-per-em guess: the formula is then exactly as wide as it would be
    // typeset inline in that text, which is what the figure needs.
    const out = await cdp.eval(`async () => {
      await MathJax.startup.promise;
      await document.fonts.ready;
      const P = ${JSON.stringify({ tex, measure })};
      const res = { tex: {}, w: {} };
      const host = document.getElementById('t');
      for (const item of P.tex) {
        host.style.fontSize = item.fontSize + 'px';
        host.style.fontFamily = item.fontFamily;
        host.innerHTML = '';
        const svg = MathJax.tex2svg(item.tex, { display: false }).querySelector('svg');
        host.appendChild(svg);
        const r = svg.getBoundingClientRect();
        res.tex[item.id] = svg ? { html: svg.outerHTML, w: r.width, h: r.height } : null;
      }
      host.innerHTML = '';
      const mt = document.getElementById('mt');
      for (const m of P.measure) {
        mt.setAttribute('font-family', m.fontFamily);
        mt.setAttribute('font-size', m.fontSize);
        mt.setAttribute('font-weight', m.fontWeight || '400');
        mt.textContent = m.text;
        res.w[m.id] = mt.getComputedTextLength();
      }
      return res;
    }`);
    return out;
  } finally {
    await cdp.close();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* temp */ }
  }
}

// ---------- svg text handling ----------

const decode = (s) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/\s+/g, " ").replace(/ /g, " ").trim();
const attr = (tag, name) => { const m = new RegExp(`\\b${name}="([^"]*)"`).exec(tag); return m ? m[1] : null; };
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function attrPairs(tag) {
  const out = [];
  for (const m of (tag || "").matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)) out.push([m[1], m[2]]);
  return out;
}

function textNodes(src) {
  const out = [];
  // Mask previously injected MathJax blocks first: their internals carry <text> of their own, and a
  // job whose `find` is a substring would otherwise re-match the prose tail of its own last injection
  // and duplicate the whole line.
  const s = src.replace(/<svg\b[^>]*(?:\bdata-sm-blk="1"|overflow="visible")[^>]*>[\s\S]*?<\/svg>/g, (m) => " ".repeat(m.length));
  const re = /<text\b[^>]*>[\s\S]*?<\/text>/g;
  let m;
  while ((m = re.exec(s))) {
    const open = /<text\b[^>]*>/.exec(m[0])[0];
    if (/data-sm="1"/.test(open)) continue; // generated prose piece, not an authored label
    // A wrapped label is one <text> whose <tspan>s each carry x + dy: visually it is several lines,
    // and the injector can only place one baseline. Report every line on its own — and not the whole
    // paragraph too, which would make each substring ambiguous — with a flattened sibling-<text>
    // rendering of the parent that run() writes back when any line of it is typeset.
    const lines = [...m[0].matchAll(/<tspan\b([^>]*)>([\s\S]*?)<\/tspan>/g)].filter((l) => !/<tspan\b/.test(l[2]));
    const wrapped = lines.length === [...m[0].matchAll(/<tspan\b/g)].length && lines.length > 1
      && lines.every((l) => /\bdy=/.test(l[1]));
    if (wrapped) {
      const flat = [];
      let dy = 0;
      for (const l of lines) {
        dy += +(l[1].match(/\bdy="(-?[\d.]+)"/) || [0, 0])[1];
        const own = l[1].replace(/\s*\bdy="(.*?)"/g, "");
        // `transform` is dropped here on purpose: run() re-applies the parent rotation once around the
        // whole flattened group, so every line — typeset or not — rotates exactly as the paragraph did.
        const merged = [["x", l[1].match(/\bx="([^"]*)"/)?.[1] || attr(open, "x")], ["y", ((+(attr(open, "y") || 0) + dy)).toFixed(2)]]
          .concat(attrPairs(open).filter(([k]) => !["x", "y", "dy", "transform"].includes(k)))
          .concat(attrPairs("<tspan" + own + ">").filter(([k]) => !["x", "y"].includes(k)));
        flat.push(`<text ${merged.map(([k, v]) => `${k}="${v}"`).join(" ")}>${l[2]}</text>`);
      }
      lines.forEach((l, i) => out.push({
        start: m.index + l.index, end: m.index + l.index + l[0].length, open: l[0],
        tag: /^<text[^>]*>/.exec(flat[i])[0], text: decode(l[2]),
        wrap: { start: m.index, end: m.index + m[0].length, i, lines: flat, transform: attr(open, "transform") },
      }));
      continue;
    }
    out.push({ start: m.index, end: m.index + m[0].length, open, tag: open, text: decode(m[0]) });
  }
  return out;
}

// MathJax's <svg> carries its own viewBox (baseline at vy = 0) plus the px box the browser laid
// out for it. Keep that viewBox on a nested <svg> sized in px, so the formula lands exactly where
// the replaced <text> was and at the width the surrounding font implies.
function formulaSvg(item, color, idPrefix, fat) {
  const viewBox = /viewBox="([^"]+)"/.exec(item.html);
  if (!viewBox) throw new Error(`${idPrefix}: MathJax output has no viewBox`);
  const [minX, minY, vbW, vbH] = viewBox[1].trim().split(/\s+/).map(Number);
  let inner = item.html.replace(/^<svg\b[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  // MathJax reuses glyph ids between formulas, and one figure holds many of them. Rewrite the
  // definition and every reference together: `id="X"` and `href="#X"` are different strings, and
  // missing the second one silently renders nothing.
  const ids = [...new Set([...inner.matchAll(/\bid="([^"]+)"/g)].map((x) => x[1]))];
  for (const id of ids) {
    inner = inner.split(`#${id}"`).join(`#${idPrefix}${id}"`);
    inner = inner.split(`"${id}"`).join(`"${idPrefix}${id}"`);
  }
  inner = inner.replace(/opacity="0"/g, "");
  const scale = item.w / vbW;
  const w = item.w, h = vbH * scale;
  const stroke = fat ? ` stroke="${color}" stroke-width="${(Math.max(0.3, scale * 30)).toFixed(3)}" paint-order="stroke"` : "";
  const open = `<svg data-sm-blk="1" x="__X__" y="__Y__" width="${w.toFixed(2)}" height="${h.toFixed(2)}"`
    + ` viewBox="${minX} ${minY} ${vbW} ${vbH}" overflow="visible"`
    + ` xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"`
    + ` style="color:${color}"${stroke}>`;
  return { markup: open + inner + "</svg>", w, h, yShift: minY * scale };
}

function place(block, x, y, anchor) {
  const dx = anchor === "middle" ? -block.w / 2 : anchor === "end" ? -block.w : 0;
  return block.markup.replace("__X__", (x + dx).toFixed(2)).replace("__Y__", (y + block.yShift).toFixed(2));
}

// ---------- injection ----------

async function run(svgPath, opts) {
  const src = fs.readFileSync(svgPath, "utf8");
  const nodes = textNodes(src);
  const mod = await import(pathToFileURL(path.resolve(opts.map)).href);
  const spec = opts.figure ? (mod.figures || {})[opts.figure] : mod;
  if (!spec) { console.log(`!! no figure "${opts.figure}" in ${path.basename(opts.map)} (has: ${Object.keys(mod.figures || {}).join(", ")})`); return; }
  const formulas = spec.formulas || mod.formulas || {};
  const jobs = (opts.lang === "zh" ? (spec.zh || spec.jobs) : spec.jobs || []).map((j, i) => ({ ...j, _i: i }));

  // normalise each job into an ordered part list: prose pieces and formula pieces
  const partsOf = (job) => job.parts
    ? job.parts.map((p, i) => ({ ...p, id: `${job.key}:p${i}` }))
    : [job.before ? { text: job.before, id: `${job.key}:b` } : null,
       { key: job.key, tex: job.tex },
       job.after ? { text: job.after, id: `${job.key}:a` } : null].filter(Boolean);

  const bound = [];
  for (const job of jobs) {
    let hit = nodes.filter((n) => (job.replace ? n.text === job.replace : n.text.includes(job.find)));
    if (job.at) hit = hit.filter((n) => Math.abs(+attr(n.tag, "x") - job.at[0]) < 0.6 && Math.abs(+attr(n.tag, "y") - job.at[1]) < 0.6);
    if (!hit.length) { console.log(`!! ${job.key}: no match for ${JSON.stringify(job.replace || job.find)}`); continue; }
    if (hit.length > 1 && !job.all) { console.log(`!! ${job.key}: ${hit.length} matches for ${JSON.stringify(job.replace || job.find)} (needs "at" or "all")`); continue; }
    for (const node of hit) {
      const size = +(job.size || attr(node.tag, "font-size") || 12);
      bound.push({ job, node, parts: partsOf(job).map((p) => (p.text ? { ...p, id: `${p.id}@${size}` } : p)) });
    }
  }
  if (!bound.length) { console.log("no job matched; nothing written"); return; }

  const tex = [], seen = new Set(), measure = [];
  for (const b of bound) {
    const fontFamily = attr(b.node.tag, "font-family") || "Arial,sans-serif";
    const fontSize = +(b.job.size || attr(b.node.tag, "font-size") || 12);
    for (const p of b.parts) {
      if (p.text) measure.push({ id: p.id, text: p.text, fontSize, fontFamily, fontWeight: attr(b.node.tag, "font-weight") });
      else {
        const key = p.key || b.job.key;
        const tl = p.tex || formulas[key];
        if (!tl) throw new Error(`job ${b.job.key}: no TeX under key "${key}" (not in formulas)`);
        const id = `${key}@${fontSize}`;
        if (seen.has(id)) continue;
        seen.add(id);
        tex.push({ id, tex: tl, fontSize, fontFamily });
      }
    }
  }
  const browser = findBrowser();
  if (!browser) throw new Error("no headless Edge/Chrome found; set CHROME=<path>");
  const rendered = await renderPass(browser, opts.bundle, tex, measure);

  const rows = [];
  for (const b of bound) {
    const { job, node } = b;
    const x = +(job.x ?? attr(node.tag, "x"));
    const y = +(job.y ?? attr(node.tag, "y"));
    const size = +(job.size || attr(node.tag, "font-size") || 12);
    const color = job.color || attr(node.tag, "fill") || "#000000";
    const anchor = job.anchor || attr(node.tag, "text-anchor") || "start";
    const gap = size * (job.gap ?? 0.06);
    const idp = `${opts.prefix}${job._i}-${node.start}-`;
    const blocks = b.parts.map((p, i) => {
      if (p.text) return { text: p.text, w: rendered.w[p.id] ?? 0 };
      const item = rendered.tex[`${p.key || job.key}@${size}`];
      if (!item) throw new Error(`job ${job.key}: renderer returned nothing for ${p.key || job.key}@${size}`);
      return { block: formulaSvg(item, color, idp + i, !!job.fat), w: 0 };
    });
    blocks.forEach((bl) => { if (bl.block) bl.w = bl.block.w; });
    const total = blocks.reduce((a, bl) => a + bl.w, 0) + gap * Math.max(0, blocks.length - 1);
    let cursor = anchor === "middle" ? x - total / 2 : anchor === "end" ? x - total : x;
    const bits = [];
    blocks.forEach((bl, i) => {
      if (i) cursor += gap;
      if (bl.text) {
        bits.push(`<text data-sm="1" x="${cursor.toFixed(2)}" y="${y}" font-family="${attr(node.tag, "font-family") || "Arial,sans-serif"}"`
          + ` font-size="${size}" font-weight="${attr(node.tag, "font-weight") || "400"}" fill="${color}" text-anchor="start">`
          + esc(bl.text) + "</text>");
      } else bits.push(place(bl.block, cursor, y, "start"));
      cursor += bl.w;
    });
    if (opts.note) console.log(`   ${job.key} @${size}: line ${total.toFixed(1)}px from x=${(anchor === "start" ? x : x - (anchor === "middle" ? total / 2 : total)).toFixed(1)}`);
    // A rotated label keeps its rotation by wrapping the rebuilt line in the same transform: the
    // pieces are laid out in the pre-rotation coordinates the original <text> used, so one rotate()
    // over the group lands them exactly where the flat label was.
    const tr = attr(node.tag, "transform");
    rows.push({ node, out: tr ? `<g transform="${tr}">\n  ${bits.join("\n  ")}\n</g>` : bits.join("\n  ") });
  }

  // A line of a wrapped paragraph cannot be swapped on its own — that would nest <text> inside the
  // <text> it came from. Replace the whole parent with flattened sibling lines, keeping untouched
  // lines as they were laid out.
  const parents = new Map();
  const pieces = [];
  for (const r of rows) {
    if (!r.node.wrap) { pieces.push({ start: r.node.start, end: r.node.end, out: r.out }); continue; }
    const { start, end, lines } = r.node.wrap;
    if (!parents.has(start)) parents.set(start, { start, end, lines, transform: r.node.wrap.transform, hit: new Map() });
    parents.get(start).hit.set(r.node.wrap.i, r.out);
  }
  for (const p of parents.values()) {
    const body = p.lines.map((l, i) => p.hit.get(i) ?? l).join("\n  ");
    pieces.push({ start: p.start, end: p.end, out: p.transform ? `<g transform="${p.transform}">\n  ${body}\n</g>` : body });
  }

  pieces.sort((a, b) => b.start - a.start);
  let out = src;
  for (const p of pieces) out = out.slice(0, p.start) + p.out + out.slice(p.end);
  if (opts.dry) { console.log(`dry run: ${pieces.length} formula lines would be rewritten`); return; }
  const dest = opts.out || svgPath;
  fs.writeFileSync(dest, out);
  const left = (out.match(/<text[^>]*>[^<]*(?:[A-Za-z][_^][A-Za-z0-9{]|[²³≡∑∫√])/g) || []).length;
  // SVG strips a leading/trailing ordinary space from each text chunk, so a prose piece written with
  // ` kept.` renders glued to the formula before it. NBSP survives; U+0020 at the edge does not.
  const glued = [...out.matchAll(/<text\b[^>]*\bdata-sm="1"[^>]*>([\s\S]*?)<\/text>/g)]
    .filter((m) => { const t = m[1].replace(/<[^>]+>/g, ""); return /^ | $/.test(t); }).length;
  // A renamed definition whose <use> was not renamed renders as nothing at all, so check the links.
  const defined = new Set([...out.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const dangling = [...out.matchAll(/(?:xlink:)?href="#([^"]+)"/g)].map((m) => m[1]).filter((r) => !defined.has(r));
  console.log(`injected ${pieces.length} formula lines -> ${path.relative(process.cwd(), dest).replace(/\\/g, "/")}`
    + ` | flat math text left: ${left} | MathJax blocks: ${(out.match(/overflow="visible"/g) || []).length}`
    + ` | dangling refs: ${dangling.length}${dangling.length ? " (" + [...new Set(dangling)].slice(0, 4).join(", ") + ")" : ""}`
    + ` | glued pieces: ${glued}${glued ? " (a prose piece starts or ends with a space SVG will strip — make it NBSP)" : ""}`);
}

// ---------- rasterise for the deck ----------

// The same page is used by --shot and by the deck media matcher, so a "this PNG is that SVG"
// verdict and the PNG handed to the deck cannot come from two different rasterisers.
async function raster(svgPath, scale, widthHint) {
  const browser = findBrowser();
  if (!browser) throw new Error("no headless Edge/Chrome found; set CHROME=<path>");
  const src = fs.readFileSync(svgPath, "utf8");
  const [nw, nh] = figSize(src);
  const w = Math.round((widthHint && +widthHint) || nw || 1200);
  const h = Math.round(w * ((nh || 600) / (nw || 1200)));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "svg-math-shot-"));
  const html = path.join(dir, "page.html");
  fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}svg{display:block}</style></head><body>`
    + src.replace(/<svg\b/, `<svg width="${w}" height="${h}"`) + `</body></html>`);
  const cdp = await openPage(browser, w, h);
  let buf = null;
  try {
    await cdp.goto(pathToFileURL(html).href);
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: scale, mobile: false });
    await cdp.eval(`async () => { await document.fonts.ready; return 1; }`);
    const img = await cdp.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
    buf = Buffer.from(img.data, "base64");
  } finally {
    await cdp.close();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* temp */ }
  }
  return { buf, w: w * scale, h: h * scale };
}

async function shot(svgPath, pngPath, scale, widthHint) {
  const { buf, w, h } = await raster(svgPath, scale, widthHint);
  const out = path.resolve(pngPath);
  fs.writeFileSync(out, buf);
  console.log(`rasterised ${w}x${h} -> ${path.relative(process.cwd(), out).replace(/\\/g, "/")} (${buf.length} bytes)`);
}

// A deck can hold a dozen figures, and a browser launch costs more than the rasterising, so the
// matcher drives one page through the whole set. Same engine and same CSS size as --shot, which is
// what makes the byte-compare meaningful.
async function rasterSet(items) {
  const browser = findBrowser();
  if (!browser) throw new Error("no headless Edge/Chrome found; set CHROME=<path>");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "svg-math-set-"));
  const cdp = await openPage(browser, items[0].w, items[0].h);
  const out = [];
  try {
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const html = path.join(dir, `p${i}.html`);
      const src = fs.readFileSync(it.p, "utf8");
      fs.writeFileSync(html, `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:#fff}svg{display:block}</style></head><body>`
        + src.replace(/<svg\b/, `<svg width="${it.w}" height="${it.h}"`) + `</body></html>`);
      await cdp.goto(pathToFileURL(html).href);
      await cdp.send("Emulation.setDeviceMetricsOverride", { width: it.w, height: it.h, deviceScaleFactor: it.k, mobile: false });
      await cdp.eval(`async () => { await document.fonts.ready; return 1; }`);
      const img = await cdp.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: it.w, height: it.h, scale: 1 } });
      out.push(Buffer.from(img.data, "base64"));
    }
  } finally {
    await cdp.close();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch { /* temp */ }
  }
  return out;
}

// ---------- which media part is which figure ----------

// Before a re-typeset figure can be dropped into a deck, the deck's own PNG has to be found. The
// deck PNG was produced by rasterising that SVG at a whole-number scale, so natural size narrows the
// media to one candidate and a byte-compare against a fresh render proves the identity. A figure
// edited after the deck was built matches on size but not on bytes, which is still the answer to
// "which imageN.png is this" — say so instead of guessing.
function figSize(src) {
  const vb = /viewBox="[^"]*\s([\d.]+)\s([\d.]+)\s*"/.exec(src) || /width="([\d.]+)"\s+height="([\d.]+)"/.exec(src);
  return vb ? [Math.round(+vb[1]), Math.round(+vb[2])] : [0, 0];
}

function pngDims(b) {
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.toString("latin1", 0, 3) === "GIF") return [b.readUInt16LE(6), b.readUInt16LE(8)];
  return [0, 0];
}

async function matchDeck(pptx, assetsDir) {
  const { readPackage } = await import(new URL("./pptx-zip.mjs", import.meta.url).href);
  const entries = new Map(readPackage(pptx).map((e) => [e.name, e]));
  const relTarget = (from, t) => path.posix.normalize(path.posix.join(path.posix.dirname(from), t));
  const rels = (part) => {
    const e = entries.get(part.replace(/([^/]+)$/, "_rels/$1.rels"));
    return [...(e ? e.data.toString("utf8").matchAll(/Id="([^"]+)"[^>]*Target="([^"]+)"/g) : [])]
      .map((m) => [m[1], relTarget(part, m[2])]);
  };
  const pres = rels("ppt/presentation.xml");
  const order = [...entries.get("ppt/presentation.xml").data.toString("utf8")
    .matchAll(/<p:sldId[^>]*r:id="([^"]+)"/g)].map((m) => m[1]);
  const byTarget = new Map();
  for (const rid of order) {
    const t = pres.find(([r]) => r === rid);
    if (t) byTarget.set(t[1], byTarget.size + 1);
  }
  const media = new Map();
  for (const name of byTarget.keys()) {
    for (const [, tgt] of rels(name)) {
      if (!/^ppt\/media\//.test(tgt)) continue;
      if (!media.has(tgt)) media.set(tgt, []);
      media.get(tgt).push(byTarget.get(name));
    }
  }
  const num = (n) => { const m = /(\d+)/.exec(n.split("/").pop()); return m ? +m[1] : 0; };
  const med = [...media.keys()].sort((a, b) => num(a) - num(b) || a.localeCompare(b)).map((n) => {
    const [w, h] = pngDims(entries.get(n).data);
    return { n: n.split("/").pop(), w, h, bytes: entries.get(n).data.length, buf: entries.get(n).data, slides: media.get(n) };
  });
  const figs = fs.readdirSync(assetsDir).filter((f) => /^fig.*\.svg$/i.test(f)).sort()
    .map((f) => {
      const p = path.join(assetsDir, f);
      const src = fs.readFileSync(p, "utf8");
      return { f, p, size: figSize(src), injected: /overflow="visible"/.test(src) };
    });
  const pngs = med.filter((m) => m.w && /\.png$/i.test(m.n));
  console.log(`${path.basename(pptx)}: ${byTarget.size} slides, ${med.length} media parts, ${figs.length} fig*.svg in ${path.basename(assetsDir)}`);
  // A deck PNG is one of these SVGs at a whole-number scale, so size narrows the field and a
  // byte-compare against a fresh render of the same scale settles it. Most 16:9 figures share
  // 2560x1440, so size alone never identifies anything on its own.
  const pairs = [];
  for (const m of pngs) for (const g of figs) {
    const k = m.w / g.size[0];
    if (g.size[0] && k >= 1 && Math.abs(k - Math.round(k)) < 0.001 && m.h === Math.round(g.size[1] * k)) pairs.push({ m, g, k: Math.round(k) });
  }
  const uniq = new Map();
  for (const pr of pairs) if (!uniq.has(pr.g.p + "@" + pr.k)) uniq.set(pr.g.p + "@" + pr.k, { p: pr.g.p, w: pr.g.size[0], h: pr.g.size[1], k: pr.k });
  const rendered = new Map();
  if (uniq.size) {
    const list = [...uniq.values()];
    process.stderr.write(`rendering ${list.length} figures to identify deck media …\n`);
    const bufs = await rasterSet(list);
    list.forEach((it, i) => rendered.set(it.p + "@" + it.k, bufs[i]));
  }
  const hitFig = new Set();
  const rows = [];
  for (const m of pngs) {
    const cands = pairs.filter((pr) => pr.m === m);
    const exact = cands.find((pr) => rendered.get(pr.g.p + "@" + pr.k).equals(m.buf));
    if (exact) {
      hitFig.add(exact.g.f);
      rows.push({ s: m.slides[0], t: `  ${m.n}  ${m.w}x${m.h}  slide ${m.slides.join(",")}  = ${exact.g.f} @${exact.k}x  bytes identical` });
    } else if (!cands.length) {
      rows.push({ s: m.slides[0], t: `  ${m.n}  ${m.w}x${m.h}  slide ${m.slides.join(",")}  -  no fig*.svg at this size (paper crop, GIF or redrawn page)` });
    } else {
      // Decks carry the English figure of each pair, so the en names are the useful shortlist.
      const names = [...new Set(cands.map((c) => c.g.f))];
      const en = names.filter((n) => /-en\./.test(n));
      const use = en.length ? en : names;
      rows.push({ s: m.slides[0], t: `  ${m.n}  ${m.w}x${m.h}  slide ${m.slides.join(",")}  ~  ${use.length} en figures share this size, none byte-identical: `
        + use.slice(0, 4).join(", ") + (use.length > 4 ? ` +${use.length - 4} more` : "") + "  -> export the part and compare by eye" });
    }
  }
  for (const g of med.filter((m) => !(/\.png$/i.test(m.n) && m.w))) rows.push({ s: 0, t: `  ${g.n}  animated or unreadable header  slide ${g.slides.join(",")}  -  leave alone` });
  console.log(rows.sort((a, b) => a.s - b.s).map((r) => r.t).join("\n"));
  const left = figs.filter((f) => !hitFig.has(f.f));
  if (left.length) console.log(`  figures with no byte-identical media part: ${left.map((f) => f.f + "[" + (f.injected ? "injected" : "flat") + "]").join(" ")}`);
}

// ---------- survey ----------

// Two signals, because a value label like "q=0.3" is fine as text while "q⁰·⁵" or "s(q,1)/s₀" is not:
// MATHY says the line is read as mathematics, REAL says the notation cannot be typeset by Unicode
// reliably (pseudo sub/superscript, script braces, big operators, radicals, a symbol/symbol fraction).
// BRACED alone is enough: `z^{r-1}` and `x_t` are TeX typed into a text node, never prose.
const MATHY = /[=∑∫≡√⊙∈≤≥≈]/u;
const REAL = /([A-Za-z]\^|[A-Za-z]_[A-Za-z0-9]|[²³ⁿ₀₁₂₃]|Σ|∑|∫|√|≡|·(?=[A-Za-z])|[A-Za-z]\/[A-Za-z]|\b[a-z][0-9](?![0-9A-Za-z]))/u;
const BRACED = /[\^_]\{|\^[A-Za-z0-9-(]|[A-Za-z]_[A-Za-z0-9]/u;

function survey(root, limit) {
  const files = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/^fig.*\.svg$/i.test(e.name)) files.push(p);
    }
  };
  walk(root);
  const rows = [];
  for (const f of files) {
    const s = fs.readFileSync(f, "utf8");
    const looks = (n) => n.text.length < 90 && (BRACED.test(n.text) || (MATHY.test(n.text) && REAL.test(n.text)));
    const all = textNodes(s);
    const flat = all.filter(looks);
    // The injector lays out one baseline and re-applies a rotation or a wrapped paragraph as a group,
    // so those are work it can do. What it cannot do is a paragraph whose <tspan>s nest inside each
    // other (a styled run inside a wrapped line): flattening would lose the run. Inline tspans with no
    // x/dy are harmless. These lines are real work, just not scriptable work, and a survey that calls
    // them clean is a lie — and the 90-char cap that keeps value labels out of `flat` must not apply
    // here, because prose is exactly what is long.
    const hard = all.filter((n) => !n.wrap && n.text.length < 400
      && (BRACED.test(n.text) || (MATHY.test(n.text) && REAL.test(n.text)))
      && [...s.slice(n.start, n.end).matchAll(/<tspan\b([^>]*)/g)]
        .some((t) => /\b(?:x|dy|y)=/.test(t[1])));
    rows.push({ f, injected: /overflow="visible"/.test(s), markers: (s.match(/data-math=/g) || []).length,
      flat: flat.length, hard: hard.length, samples: flat.slice(0, 3).map((n) => n.text),
      hardSamples: hard.slice(0, 2).map((n) => n.text) });
  }
  // An injected file is not a finished file: a job list can cover 9 of 15 lines. Report leftovers in
  // both, and mark which file already went through the script so a wave knows where to resume.
  const need = rows.filter((r) => r.flat);
  console.log(`fig*.svg under ${root}: ${files.length}`);
  console.log(`MathJax-injected: ${rows.filter((r) => r.injected).length} | leftover data-math markers: ${rows.filter((r) => r.markers).length}`);
  console.log(`carrying flat math text: ${need.length} files (${need.reduce((a, r) => a + r.flat, 0)} lines), `
    + `of which ${need.filter((r) => !r.injected).length} never injected\n`);
  for (const r of need.sort((a, b) => b.flat - a.flat).slice(0, limit)) {
    console.log(`${String(r.flat).padStart(3)} flat | ${r.injected ? "[injected] " : "[untouched] "} ${path.relative(root, r.f).replace(/\\/g, "/")}`);
    for (const t of r.samples) console.log(`        · ${t.slice(0, 88)}`);
  }
  const stuck = rows.filter((r) => r.hard);
  if (stuck.length) {
    console.log(`\nnot typesettable by this script (<tspan> nested inside a wrapped line) — redraw by hand or accept as text:`);
    for (const r of stuck.sort((a, b) => b.hard - a.hard).slice(0, limit)) {
      console.log(`${String(r.hard).padStart(3)} hard | ${path.relative(root, r.f).replace(/\\/g, "/")}`);
      for (const t of r.hardSamples) console.log(`        · ${t.slice(0, 88)}`);
    }
  }
}

// ---------- cli ----------

const arg = (n) => { const i = process.argv.indexOf(n); return i > 0 ? process.argv[i + 1] : null; };
const has = (n) => process.argv.includes(n);

if (arg("--survey")) survey(arg("--survey"), +(arg("--limit") || 25));
else if (arg("--match")) {
  const deck = path.resolve(arg("--match"));
  await matchDeck(deck, path.resolve(arg("--assets") || path.join(path.dirname(deck), "assets")));
} else if (!has("--map") && !arg("--shot")) {
  console.log(`usage: svg-math.mjs --svg <fig.svg> --map <map.mjs> --figure <key> [--lang zh] [--bundle tex-svg.js]
                  [--out f.svg] [--prefix F12] [--dry] [--verbose]
       svg-math.mjs --svg <fig.svg> --shot <out.png> [--scale 2] [--width N]
       svg-math.mjs --survey <dir> [--limit 25]
       svg-math.mjs --match <deck.pptx> [--assets <dir>]`);
  process.exit(1);
} else {
const svg = arg("--svg");
if (arg("--shot")) await shot(svg, arg("--shot"), +(arg("--scale") || 2), arg("--width"));
else await run(svg, { map: arg("--map"), figure: arg("--figure"), lang: arg("--lang"),
  bundle: arg("--bundle") || BUNDLE_DEFAULT, out: arg("--out"),
  dry: has("--dry"), prefix: arg("--prefix") || "SM-", note: has("--verbose") });
}
