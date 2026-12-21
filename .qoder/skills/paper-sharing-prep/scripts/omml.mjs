// OMML builder that mirrors how PowerPoint itself serialises inline slide equations.
// Ground truth was recovered from a hand-edited deck (shapes written by PowerPoint), so
// match it before "improving" anything here.
//
// Conventions that were verified against PowerPoint's own output:
//   inline equation = <a14:m><m:oMath xmlns:m="…/2006/math">…</m:oMath></a14:m>, a sibling of <a:r>
//   every run:  <m:r><a:rPr lang="en-US" sz="hostSize"[ b="1"][ i="1"][<a:solidFill>…]/></m:t></m:r>
//   upright run adds <m:rPr><m:sty m:val="p"/></m:rPr> BEFORE a:rPr and drops i="1"
//   PowerPoint does NOT write <a:latin typeface="Cambria Math"/> in these runs
//   Latin letters become Mathematical Alphanumeric Symbols; digits, Greek and operators stay literal
//   every structure *Pr carries <m:ctrlPr> with the same rPr, as its last child

const xesc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function mi(ch, bold) {
  const c = ch.codePointAt(0);
  if (c >= 65 && c <= 90) return String.fromCodePoint((bold ? 0x1d468 : 0x1d434) + (c - 65));
  if (c >= 97 && c <= 122) {
    if (!bold && ch === "h") return "\u210e";
    return String.fromCodePoint((bold ? 0x1d482 : 0x1d44e) + (c - 97));
  }
  return ch;
}
const sty = (s, bold) => [...s].map(c => mi(c, bold)).join("");

/** italic run (letters become math alphanumeric symbols) */
export function t(s) { return { k: "r", v: s, ital: true }; }
/** upright run (<m:sty m:val="p"/>): function names, operators, prose-ish tokens */
export function up(s) { return { k: "r", v: s, ital: false }; }
/** literal run: Greek, digits, −, ·, | — same wire form as up() */
export function raw(s) { return { k: "r", v: s, ital: false }; }

export function sSub(base, sub) { return { k: "sSub", a: [base, sub] }; }
export function sSup(base, sup) { return { k: "sSup", a: [base, sup] }; }
/** type: "lin" keeps a/b inline (use this inside body cards); omit for a stacked bar fraction */
export function frac(num, den, type) { return { k: "f", a: [num, den], o: { type } }; }
/** delimiters; o.beg/o.end default to ( ) — pass "|" for absolute value */
export function del(inner, o = {}) { return { k: "d", a: [inner], o }; }
/** nary: limLoc "subSup" keeps limits inline (dense cards), "undOvr" stacks them */
export function nary(chr, sub, sup, inner, limLoc = "subSup") { return { k: "nary", a: [sub, sup, inner], o: { chr, limLoc } }; }
export function fn(name, inner) { return { k: "func", a: [name, inner] }; }
export function bar(inner) { return { k: "bar", a: [inner] }; }
/** accent over an expression; o.chr defaults to U+0302 (̂). Use "\u0307" for dot, "\u20D7" for vector. */
export function acc(inner, o = {}) { return { k: "acc", a: [inner], o }; }

// The host card's colour has to be copied into every math run: <a:rPr> does not inherit from the
// neighbouring run, so omitting solidFill makes PowerPoint fall back to the theme text colour and
// the equation comes out a different shade from the sentence it sits in.
const rpr = (sz, bold, ital, fill) => {
  const attrs = `<a:rPr lang="en-US" sz="${sz}"${bold ? ' b="1"' : ""}${ital ? ' i="1"' : ""}`;
  return fill ? `${attrs}>${fill}</a:rPr>` : `${attrs}/>`;
};
const ctrl = (sz, bold, fill) => `<m:ctrlPr>${rpr(sz, bold, true, fill)}</m:ctrlPr>`;

function render(node, ctx) {
  const { sz, bold, fill } = ctx;
  if (Array.isArray(node)) return node.map(n => render(n, ctx)).join("");
  if (node.k === "r") {
    const mrpr = node.ital ? "" : '<m:rPr><m:sty m:val="p"/></m:rPr>';
    return `<m:r>${mrpr}${rpr(sz, bold, node.ital, fill)}<m:t>${xesc(node.ital ? sty(node.v, bold) : node.v)}</m:t></m:r>`;
  }
  // null/undefined/empty child = an unfilled argument group. PowerPoint always writes <m:e/>
  // there (an empty <m:sup></m:sup> is schema-invalid and triggers a repair prompt), so emit that.
  const arg = (s) => s || "<m:e/>";
  const a = node.a.map((x) => (x === null || x === undefined ? "" : render(x, ctx)));
  switch (node.k) {
    case "sSub": return `<m:sSub><m:sSubPr>${ctrl(sz, bold, fill)}</m:sSubPr><m:e>${arg(a[0])}</m:e><m:sub>${arg(a[1])}</m:sub></m:sSub>`;
    case "sSup": return `<m:sSup><m:sSupPr>${ctrl(sz, bold, fill)}</m:sSupPr><m:e>${arg(a[0])}</m:e><m:sup>${arg(a[1])}</m:sup></m:sSup>`;
    case "f": {
      const ty = node.o.type ? `<m:type m:val="${node.o.type}"/>` : "";
      return `<m:f><m:fPr>${ty}${ctrl(sz, bold, fill)}</m:fPr><m:num>${arg(a[0])}</m:num><m:den>${arg(a[1])}</m:den></m:f>`;
    }
    case "d": {
      const beg = node.o.beg ?? "(", end = node.o.end ?? ")";
      const chr = (beg !== "(" ? `<m:begChr m:val="${xesc(beg)}"/>` : "") + (end !== ")" ? `<m:endChr m:val="${xesc(end)}"/>` : "");
      return `<m:d><m:dPr>${chr}${ctrl(sz, bold, fill)}</m:dPr><m:e>${arg(a[0])}</m:e></m:d>`;
    }
    case "nary":
      return `<m:nary><m:naryPr><m:chr m:val="${xesc(node.o.chr)}"/><m:limLoc m:val="${node.o.limLoc}"/>${ctrl(sz, bold, fill)}</m:naryPr><m:sub>${arg(a[0])}</m:sub><m:sup>${arg(a[1])}</m:sup><m:e>${arg(a[2])}</m:e></m:nary>`;
    case "func": return `<m:func><m:funcPr>${ctrl(sz, bold, fill)}</m:funcPr><m:fName>${arg(a[0])}</m:fName><m:e>${arg(a[1])}</m:e></m:func>`;
    case "bar": return `<m:bar><m:barPr><m:pos m:val="top"/>${ctrl(sz, bold, fill)}</m:barPr><m:e>${arg(a[0])}</m:e></m:bar>`;
    case "acc": return `<m:acc><m:accPr><m:chr m:val="${xesc(node.o.chr ?? "\u0302")}"/>${ctrl(sz, bold, fill)}</m:accPr><m:e>${arg(a[0])}</m:e></m:acc>`;
  }
  throw new Error("unknown node kind: " + node.k);
}

export function omml(nodes, sz = 1200, bold = false, fill = "") {
  return `<m:oMath xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">${render(nodes, { sz, bold, fill })}</m:oMath>`;
}
export const wrap = inner => `<a14:m>${inner}</a14:m>`;

/** The builder module handed to every topic mapping file. */
export const M = { t, up, raw, sSub, sSup, frac, del, nary, fn, bar, acc, omml, wrap };
