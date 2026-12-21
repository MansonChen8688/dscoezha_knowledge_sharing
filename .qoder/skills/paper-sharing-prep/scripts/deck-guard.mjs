// Hazard guard for deck files that contain native Office math.
//
// The office MCP pptx reader only sees mc:Fallback, so its draft of a deck with real
// equations contains none of them, and any apply_ops / put_page / execute_slide_script
// followed by save_document silently deletes every equation in the file, including ones
// the user made by hand. Run this before any MCP write against a .pptx and it says so.
//
//   node deck-guard.mjs --deck <pptx>          # one deck, verdict + evidence
//   node deck-guard.mjs --all <sharing-root>   # matrix over every deck in the tree
//
// Read-only: this script never writes to the package.

import fs from "fs";
import path from "path";
import { readPackage } from "./pptx-zip.mjs";
import { classify } from "./math-inject.mjs";

const SLIDE_RE = /^ppt\/slides\/slide(\d+)\.xml$/;
const unesc = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

const tag = (xml, re) => { const m = xml.match(re); return m ? m[1].trim() : null; };

function inspect(deckPath) {
  const entries = readPackage(deckPath);
  const byName = new Map(entries.map(e => [e.name, e.data]));
  const st = fs.statSync(deckPath);

  const slides = entries.filter(e => SLIDE_RE.test(e.name)).sort((a, b) => +a.name.match(SLIDE_RE)[1] - +b.name.match(SLIDE_RE)[1]);
  let eqs = 0, choiceGroups = 0, fallbackBlind = 0, fallbackEmpty = 0, pseudo = 0, emptyArg = 0;
  const perSlide = [];
  for (const s of slides) {
    const xml = s.data.toString("utf8");
    const n = (xml.match(/<m:oMath/g) || []).length;
    if (n) {
      perSlide.push(`${+s.name.match(SLIDE_RE)[1]}:${n}`);
      eqs += n;
      // CT_OMathSup/Sub/e/num/den/fName require content: an empty pair is schema-invalid and
      // PowerPoint opens the file with a repair prompt. <m:sup><m:e/></m:sup> is what PowerPoint
      // itself writes for an omitted argument, which is what omml.mjs emits for a null slot.
      emptyArg += (xml.match(/<m:(sup|sub|e|num|den|fName)><\/m:\1>/g) || []).length;
      // PowerPoint keeps the equation only in mc:Choice; the reader-visible Fallback is
      // either blanked or replaced by an image, which is why an MCP round-trip loses it.
      choiceGroups += (xml.match(/<mc:AlternateContent/g) || []).length;
      for (const g of xml.matchAll(/<mc:AlternateContent[^>]*>([\s\S]*?)<\/mc:AlternateContent>/g)) {
        const fb = g[1].slice(g[1].indexOf("<mc:Fallback"));
        if (!/<a14:m>|<m:oMath/.test(fb)) { fallbackBlind++; if (!/<a:t>/.test(fb)) fallbackEmpty++; }
      }
    }
    // mc:Fallback deliberately keeps the old pseudo text, so it must not count as outstanding work.
    for (const g of xml.replace(/<mc:Fallback>[\s\S]*?<\/mc:Fallback>/g, "").matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)) {
      const t = unesc(g[1]);
      if (t.length <= 220 && classify(t)) pseudo++;
    }
  }

  const app = byName.get("docProps/app.xml");
  const core = byName.get("docProps/core.xml");
  const writer = app ? tag(app.toString("utf8"), /<Application>([^<]*)<\/Application>/) : null;
  const appVersion = app ? tag(app.toString("utf8"), /<AppVersion>([^<]*)<\/AppVersion>/) : null;
  const lastBy = core ? tag(core.toString("utf8"), /<cp:lastModifiedBy[^>]*>([^<]*)<\/cp:lastModifiedBy>/) || tag(core.toString("utf8"), /<dc:creator[^>]*>([^<]*)<\/dc:creator>/) : null;
  const coreModified = core ? tag(core.toString("utf8"), /<dcterms:modified[^>]*>([^<]*)<\/dcterms:modified>/) : null;

  const hasDirEntries = entries.some(e => e.name.endsWith("/"));
  // The REVIEW.md baseline line must be copyable from one place, so count exactly what
  // validate-sharing.mjs counts: real media files (not the ppt/media/ directory entry) and notes parts.
  const mediaFiles = entries.filter(e => /^ppt\/media\/[^/]+$/.test(e.name)).length;
  const notesFiles = entries.filter(e => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(e.name)).length;
  const hasDocMetadata = byName.has("docMetadata/LabelMetadata.xml") || entries.some(e => e.name.startsWith("docMetadata/"));

  let mtimeDriftMin = null;
  if (coreModified) {
    const declared = Date.parse(coreModified);
    if (!Number.isNaN(declared)) mtimeDriftMin = Math.round((st.mtimeMs - declared) / 60000);
  }

  return {
    file: deckPath, bytes: st.size, mtime: st.mtime, slides: slides.length,
    entries: entries.length, eqs, perSlide, choiceGroups, fallbackBlind, fallbackEmpty, pseudo, emptyArg,
    mediaFiles, notesFiles,
    writer, appVersion, lastBy, coreModified, mtimeDriftMin, hasDirEntries, hasDocMetadata,
  };
}

function verdict(r) {
  const out = [];
  if (r.eqs) {
    out.push(`HARD BLOCK  ${r.eqs} native equation(s) live in this deck (mc:Choice only; ${r.fallbackBlind} group(s) invisible to a Fallback reader).`);
    out.push("            An office MCP write + save_document would delete them all, including hand-made ones.");
    out.push("            Modify at the OOXML level with scripts/math-inject.mjs --install --backup <pptx> instead.");
  } else {
    out.push("CLEAR       no native equations in the package; an MCP write cannot destroy math.");
  }
  if (r.emptyArg) out.push(`SCHEMA RISK ${r.emptyArg} OMML argument group(s) are an empty pair such as <m:sup></m:sup>, which is invalid and makes PowerPoint offer to repair the deck. Pass null (not []) for an omitted argument in the map, restore the deck from its backup, and re-inject: rerunning on an already injected deck skips the paragraph and leaves the invalid group on disk.`);
  if (r.hasDirEntries && r.hasDocMetadata) out.push("NOTE        directory entries + docMetadata/ present: PowerPoint wrote this package at least once, so any office MCP draft of it is stale unless it was re-opened after that save.");
  if (!r.writer) out.push("NOTE        no docProps/app.xml: this deck was never saved by Office; its shapes came from a programmatic writer.");
  if (r.mtimeDriftMin !== null && r.mtimeDriftMin > 2) out.push(`NOTE        disk mtime is ${r.mtimeDriftMin} min newer than docProps/core.xml modified: something repacked the file without updating metadata (an OOXML surgery repack does exactly this), so the stored timestamps are unreliable.`);
  if (r.pseudo) out.push(`TODO        ${r.pseudo} run(s) still carry pseudo-formula text (subscripts/superscripts); scripts/math-inject.mjs --scan lists them.`);
  return out;
}

function main() {
  const argv = process.argv.slice(2);
  const flag = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; };
  const deck = flag("--deck");
  const all = flag("--all");
  if (!deck && !all) { console.log("usage: deck-guard.mjs --deck <pptx> | --all <sharing-root>"); process.exit(2); }

  if (all) {
    const roots = [];
    const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.name.endsWith(".pptx") && !/_bak/.test(e.name) && !e.name.startsWith("~$")) roots.push(f); } };
    walk(all);
    roots.sort();
    console.log("deck".padEnd(34), "slides", "eqs".padStart(4), "empty".padStart(5), "pseudo", "writer".padEnd(22), "resave");
    let tE = 0, tP = 0, tX = 0;
    for (const f of roots) {
      const r = inspect(f);
      tE += r.eqs; tP += r.pseudo; tX += r.emptyArg;
      console.log(path.basename(f).replace(/-sharing\.pptx$/, "").padEnd(34), String(r.slides).padStart(6), String(r.eqs).padStart(4), String(r.emptyArg).padStart(5), String(r.pseudo).padStart(6), String(r.writer || "?").padEnd(22), r.hasDocMetadata ? "PowerPoint" : "-");
    }
    console.log(`\n${roots.length} decks, ${tE} native equations, ${tX} empty OMML argument group(s), ${tP} pseudo-formula runs outstanding`);
    return;
  }

  const r = inspect(deck);
  console.log(`${r.file}\n  size ${r.bytes} B, ${r.entries} entries, ${r.slides} slides, mtime ${r.mtime.toISOString()}`);
  console.log(`  writer ${r.writer || "unknown"}${r.appVersion ? " v" + r.appVersion : ""}${r.lastBy ? ", last by " + r.lastBy : ""}`);
  console.log(`  native equations: ${r.eqs}${r.perSlide.length ? " (" + r.perSlide.join(" ") + ")" : ""}; mc:AlternateContent groups ${r.choiceGroups}, fallback-blank ${r.fallbackEmpty}, empty OMML argument groups ${r.emptyArg}`);
  console.log(`  pseudo-formula runs: ${r.pseudo}`);
  // Copy-paste ready for the REVIEW.md baseline line (validate-sharing.mjs diffs these four).
  console.log(`  baseline: slides=${r.slides} media=${r.mediaFiles} eqs=${r.eqs} notes=${r.notesFiles}`);
  console.log("");
  for (const line of verdict(r)) console.log(line);
}

if (process.argv[1] && process.argv[1].endsWith("deck-guard.mjs")) {
  try { main(); } catch (e) { console.log("ERROR: " + e.message); process.exit(1); }
}
