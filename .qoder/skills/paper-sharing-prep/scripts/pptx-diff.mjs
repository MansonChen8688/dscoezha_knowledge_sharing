#!/usr/bin/env node
// Per-part blast-radius proof for a deck edit: which OOXML parts changed between two packages,
// and whether entry order survived. math-inject.mjs rewrites slide parts in place, so "I only
// touched the pages I named" is a claim to check against the backup, not to assume. Read-only.
//
//   node scripts/pptx-diff.mjs --before <backup.pptx> --after <deck.pptx> [--only ppt/slides/]
//
// Second use: --before <map rebuilt from _bak> --after <live deck>. "changed parts (0)" then
// proves nobody hand-edited the deck since that round, so rebuilding from the backup is safe.

import crypto from "node:crypto";
import { readPackage } from "./pptx-zip.mjs";

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

export function diffPackages(beforeFile, afterFile, only = "") {
  const A = [...readPackage(beforeFile)];
  const B = [...readPackage(afterFile)];
  const ha = new Map(A.map((e) => [e.name, sha(e.data)]));
  const hb = new Map(B.map((e) => [e.name, sha(e.data)]));
  const hit = (n) => (only ? n.includes(only) : true);
  const changed = [...hb.keys()].filter((n) => hit(n) && ha.get(n) !== hb.get(n));
  return {
    counts: [A.length, B.length],
    orderIdentical: A.map((e) => e.name).join("\u0000") === B.map((e) => e.name).join("\u0000"),
    onlyBefore: [...ha.keys()].filter((n) => hit(n) && !hb.has(n)),
    onlyAfter: [...hb.keys()].filter((n) => hit(n) && !ha.has(n)),
    changed,
    identical: [...hb.keys()].filter((n) => hit(n) && ha.get(n) === hb.get(n)).length,
    matched: [...hb.keys()].filter(hit).length,
  };
}

const argv = process.argv;
const flag = (n) => { const i = argv.indexOf(n); return i > -1 ? argv[i + 1] : ""; };

if (flag("--before") && flag("--after")) {
  const d = diffPackages(flag("--before"), flag("--after"), flag("--only"));
  console.log(`entries: ${d.counts[0]} vs ${d.counts[1]} | compared ${d.matched} | order identical: ${d.orderIdentical}`);
  console.log(`byte-identical parts: ${d.identical}/${d.matched}`);
  console.log(`only in before: ${d.onlyBefore.join(" ") || "none"}`);
  console.log(`only in after:  ${d.onlyAfter.join(" ") || "none"}`);
  console.log(`changed parts (${d.changed.length}): ${d.changed.join(" ") || "none"}`);
  if (d.onlyBefore.length || d.onlyAfter.length || d.counts[0] !== d.counts[1]) {
    console.log("NOTE: entry sets differ. A deck edit that adds or removes parts (media, rels) is"
      + " legitimate; an unexpected one is not. Check before shipping.");
  }
} else {
  console.log('usage: pptx-diff.mjs --before <pptx> --after <pptx> [--only <substring>]');
  process.exit(2);
}
