#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2);
const ti = args.indexOf('--topic');
if (ti === -1 || !args[ti + 1]) {
  console.error('Usage: node validate-sharing.mjs --topic "2026/sharing/<L1>/<TOPIC>"');
  process.exit(2);
}

const dir = path.resolve(args[ti + 1]);
if (!fs.existsSync(dir)) {
  console.error(`Topic directory not found: ${dir}`);
  process.exit(2);
}

let failures = 0;
let warnings = 0;
const fail = (code, msg) => { failures++; console.error(`FAIL [${code}]: ${msg}`); };
const warn = (code, msg) => { warnings++; console.warn(`WARN [${code}]: ${msg}`); };
const ok = (msg) => console.log(`OK: ${msg}`);
const read = (file) => fs.readFileSync(file, 'utf8');
const plain = (s) => s.replace(/\*\*|`/g, '').trim();
const present = (s) => {
  const v = plain(s ?? '');
  return v && !/^(?:—|-|待定|待填写|N\/?A)$/i.test(v);
};

function getSection(text, title) {
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => new RegExp(`^##\\s+.*${title}`).test(line));
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^##\s+/.test(lines[i])) { end = i; break; }
  }
  return lines.slice(start + 1, end).join('\n');
}

function splitTableRow(line) {
  const source = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  const cells = [];
  let cell = '';
  for (let i = 0; i < source.length; i++) {
    if (source[i] === '|' && source[i - 1] !== '\\') {
      cells.push(cell.trim());
      cell = '';
    } else cell += source[i];
  }
  cells.push(cell.trim());
  return cells;
}

function firstTable(section) {
  const lines = section.split(/\r?\n/).filter((line) => /^\s*\|.*\|\s*$/.test(line));
  if (lines.length < 3) return null;
  const headers = splitTableRow(lines[0]).map(plain);
  const rows = lines.slice(2).map(splitTableRow).filter((cells) => cells.some(present));
  return { headers, rows };
}

function checkArgumentGraph(review) {
  const section = getSection(review, '论证图');
  if (!section) return;
  const table = firstTable(section);
  if (!table) {
    fail('ARG', 'REVIEW.md: 论证图 requires a Claim–Evidence table');
    return;
  }
  const find = (re) => table.headers.findIndex((header) => re.test(header));
  const columns = {
    id: find(/Claim\s*ID|主张\s*ID/i),
    level: find(/证据等级|证据强度/),
    source: find(/证据锚点|证据来源/),
    boundary: find(/不能证明|结论边界/),
    md: find(/MD\s*落点|Markdown\s*落点/i),
    ppt: find(/PPT\s*落点|Deck\s*落点/i),
  };
  for (const [name, index] of Object.entries(columns)) {
    if (index === -1) fail('ARG', `REVIEW.md: 论证图 missing ${name} column`);
  }
  if (Object.values(columns).some((index) => index === -1)) return;
  if (!table.rows.length) fail('ARG', 'REVIEW.md: 论证图 has no claim rows');
  const ids = new Set();
  for (const [rowIndex, row] of table.rows.entries()) {
    const id = plain(row[columns.id]);
    const where = `REVIEW.md: 论证图 row ${rowIndex + 1}`;
    if (!/^C\d+[A-Za-z0-9-]*$/.test(id)) fail('ARG', `${where}: invalid Claim ID "${id}"; use C1, C2, ...`);
    if (ids.has(id)) fail('ARG', `${where}: duplicate Claim ID ${id}`);
    ids.add(id);
    const level = plain(row[columns.level]);
    if (!/直接证据|间接证据|讲者推断|外部补充|direct|indirect|inference|external/i.test(level)) {
      fail('ARG', `${where}: 证据等级 must be direct/indirect/inference/external`);
    }
    if (!present(row[columns.source]) || !/Table|Fig\.?|Eq\.?|Sec\.?|p\.?\s*\d+|PDF|原文|外部|未报告|未验证/i.test(row[columns.source])) {
      fail('ARG', `${where}: 证据锚点 must identify a PDF/Sec/Fig/Table/Eq source or explicit unverified status`);
    }
    if (!present(row[columns.boundary])) fail('ARG', `${where}: 不能证明/边界 is required`);
    if (!present(row[columns.md])) fail('ARG', `${where}: MD 落点 is required`);
    if (!present(row[columns.ppt])) fail('ARG', `${where}: PPT 落点 must name a main/backup slide or a reasoned omission`);
  }
  if (table.rows.length) ok(`REVIEW.md: 论证图 has ${table.rows.length} traceable claim(s)`);
}

function checkPlanning(review) {
  const required = ['原文全量清点', '论证图', '论文类型路由', '费曼备课蓝图', '分层 Deck 计划'];
  for (const title of required) {
    if (!getSection(review, title)) fail('PLAN', `REVIEW.md: missing ## ${title}`);
  }

  const inventory = getSection(review, '原文全量清点');
  if (inventory && !firstTable(inventory)) fail('SOURCE', 'REVIEW.md: 原文全量清点 requires a coverage table');
  checkArgumentGraph(review);

  const route = getSection(review, '论文类型路由');
  if (route) {
    const normalized = plain(route);
    const allowed = ['新机制/新模块', '新损失/新表示', '新任务/Benchmark', '系统/效率', '实证/分析', '多阶段生成/时序'];
    const match = normalized.match(/主导类型\s*[：:]\s*([^\n|]+)/);
    if (!match || !allowed.includes(match[1].trim())) {
      fail('ROUTE', `REVIEW.md: 主导类型 must be one of ${allowed.join(' / ')}`);
    } else ok(`REVIEW.md: paper route = ${match[1].trim()}`);
    if (!/路由理由\s*[：:]\s*\S+/.test(normalized)) fail('ROUTE', 'REVIEW.md: 路由理由 is required');
    if (!/证据入口\s*[：:]\s*\S+/.test(normalized)) fail('ROUTE', 'REVIEW.md: 证据入口 is required');
  }

  const feynman = getSection(review, '费曼备课蓝图');
  if (feynman) {
    if (!/toy|小例子|可算/i.test(feynman)) fail('FEYNMAN', 'REVIEW.md: 费曼备课蓝图 missing a computable toy example');
    if (!/边界|反事实/.test(feynman)) fail('FEYNMAN', 'REVIEW.md: 费曼备课蓝图 missing boundaries/counterfactuals');
    if (!/检查题|teach-back/i.test(feynman)) fail('FEYNMAN', 'REVIEW.md: 费曼备课蓝图 missing teach-back checks');
  }

  const deck = getSection(review, '分层 Deck 计划');
  if (deck) {
    for (const label of ['核心收获', '主线', '追问备份', '课后附录']) {
      if (!deck.includes(label)) fail('DECK', `REVIEW.md: 分层 Deck 计划 missing ${label}`);
    }
    if (!/15\s*分钟/.test(deck)) fail('DECK', 'REVIEW.md: 主线 must declare its 15-minute budget');
    if (!/主线[\s\S]*页/.test(deck)) fail('DECK', 'REVIEW.md: 主线 must declare slide allocation');
  }

  const roles = [
    ['学弟/基础较差', /学弟|基础较差/],
    ['导师', /导师/],
    ['UI设计师', /UI|设计师/],
    ['原作者', /原作者/],
    ['备课老师', /备课老师/],
  ];
  for (const [name, re] of roles) {
    if (!re.test(review)) fail('REVIEW', `REVIEW.md: missing review role (${name})`);
  }
  if (!/问题/.test(review) || !/修改|修正|已落实/.test(review)) {
    fail('REVIEW', 'REVIEW.md: reviews must record concrete problems and changes, not only pass/fail labels');
  }
}

function checkArithmetic(file, text) {
  const source = text.replace(/\$/g, '');
  const tolerance = (expected) => Math.max(0.005, Math.abs(expected) * 1e-6);
  for (const match of source.matchAll(/(\d+(?:\.\d+)?)\s*[−–-]\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g)) {
    const [a, b, shown] = match.slice(1).map(Number);
    const computed = a - b;
    if (Math.abs(computed - shown) > tolerance(shown)) {
      fail('MATH', `${file}: ${match[0]} is inconsistent; computed ${Number(computed.toFixed(6))}`);
    }
  }
  for (const match of source.matchAll(/\(\s*(\d+(?:\.\d+)?)\s*\+\s*(\d+(?:\.\d+)?)\s*\)\s*\/\s*2\s*=\s*(\d+(?:\.\d+)?)/g)) {
    const [a, b, shown] = match.slice(1).map(Number);
    const computed = (a + b) / 2;
    if (Math.abs(computed - shown) > tolerance(shown)) {
      fail('MATH', `${file}: ${match[0]} is inconsistent; computed ${Number(computed.toFixed(6))}`);
    }
  }
}

function decimalMultiset(text) {
  const source = text.replace(/https?:\/\/\S+/g, '').replace(/[\w .-]*\.(?:png|svg|pptx|pdf)/gi, '');
  const counts = new Map();
  for (const match of source.matchAll(/(?<![\w./-])\d+\.\d+(?![\w./-])/g)) {
    counts.set(match[0], (counts.get(match[0]) || 0) + 1);
  }
  return counts;
}

function checkBilingualNumbers(zhText, enText) {
  const zh = decimalMultiset(zhText);
  const en = decimalMultiset(enText);
  const differences = [];
  for (const token of new Set([...zh.keys(), ...en.keys()])) {
    const delta = (zh.get(token) || 0) - (en.get(token) || 0);
    if (delta) differences.push(`${token}:${delta > 0 ? 'zh' : 'en'}+${Math.abs(delta)}`);
  }
  if (differences.length) {
    warn('PARITY', `bilingual decimal multisets differ (${differences.slice(0, 8).join(', ')}${differences.length > 8 ? ', ...' : ''}); verify intended wording differences vs numeric drift`);
  } else ok('bilingual decimal multisets match');
}

function decodeXml(text) {
  return text.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

function xmlText(xml) {
  return [...xml.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXml(m[1])).join(' ').trim();
}

function slideTitle(xml) {
  for (const match of xml.matchAll(/<p:sp>[\s\S]*?<\/p:sp>/g)) {
    if (/<p:ph[^>]*type="(?:title|ctrTitle)"/.test(match[0])) {
      const title = xmlText(match[0]);
      if (title) return title;
    }
  }
  const first = xml.match(/<a:t>([\s\S]*?)<\/a:t>/);
  return first ? decodeXml(first[1]) : '';
}

function unzip(deck, entry) {
  return execFileSync('unzip', ['-p', deck, entry], { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
}

function numericSort(a, b) {
  return Number(a.match(/(\d+)(?!.*\d)/)?.[1] || 0) - Number(b.match(/(\d+)(?!.*\d)/)?.[1] || 0);
}

function checkDeck(dir, pptx, enSvgCount, sourceCount, review) {
  if (!pptx.length) {
    warn('PPT', 'no .pptx in topic folder; allowed only when a deck was not requested');
    return;
  }
  const deck = path.join(dir, pptx[0]);
  ok(`PPTX present: ${pptx[0]}`);
  let listing;
  try {
    listing = execFileSync('unzip', ['-Z1', deck], { encoding: 'utf8' });
  } catch (error) {
    warn('PPT', `unable to inspect PPTX via unzip (${error.message})`);
    return;
  }
  const entries = listing.split(/\r?\n/);
  const media = entries.filter((line) => /^ppt\/media\/[^/]+$/.test(line));
  const expectedMedia = Math.max(4, enSvgCount + (sourceCount ? 1 : 0));
  if (media.length < expectedMedia) {
    fail('PPT', `${pptx[0]}: ${media.length} media file(s); expected >=${expectedMedia} for ${enSvgCount} generated EN SVG(s) plus a source figure`);
  } else ok(`${pptx[0]}: ${media.length} embedded media file(s)`);

  const slides = entries.filter((line) => /^ppt\/slides\/slide\d+\.xml$/.test(line)).sort(numericSort);
  const notes = entries.filter((line) => /^ppt\/notesSlides\/notesSlide\d+\.xml$/.test(line)).sort(numericSort);
  if (!slides.length) fail('PPT', `${pptx[0]}: no slides found`);
  if (notes.length !== slides.length) fail('PPT', `${pptx[0]}: ${notes.length} notes pages for ${slides.length} slides`);

  let teachingNotes = 0;
  for (let i = 0; i < slides.length; i++) {
    const xml = unzip(deck, slides[i]);
    const title = slideTitle(xml);
    const pictures = (xml.match(/<p:pic>/g) || []).length;
    const graphics = (xml.match(/<p:graphicFrame>/g) || []).length + (xml.match(/<p:cxnSp>/g) || []).length;
    const nonTextShapes = [...xml.matchAll(/<p:sp>[\s\S]*?<\/p:sp>/g)]
      .filter((m) => !/<a:t>/.test(m[0]) && /<a:prstGeom/.test(m[0])).length;
    const hasVisual = pictures > 0 || graphics > 0 || nonTextShapes >= 2;
    if (/method|mechanism|evidence|ablation|anchor|visual|pccs|怎么做|证据|消融/i.test(title) && !hasVisual) {
      fail('PPT', `${pptx[0]} slide ${i + 1} (${title || 'untitled'}): method/evidence title has no picture, chart, or shape-based visual`);
    }
    const noteEntry = `ppt/notesSlides/notesSlide${i + 1}.xml`;
    if (!entries.includes(noteEntry)) continue;
    const noteText = xmlText(unzip(deck, noteEntry));
    if (noteText.length < 40) warn('NOTES', `${pptx[0]} slide ${i + 1}: speaker notes contain fewer than 40 characters`);
    if (/teach[- ]?back|board order|check question|板书|检查题|提问/i.test(noteText)) teachingNotes++;
  }
  if (slides.length && !teachingNotes) fail('NOTES', `${pptx[0]}: no speaker note contains Teach-back/Board order/check-question guidance`);
  else if (slides.length) ok(`${pptx[0]}: ${slides.length} slides, ${notes.length} notes pages, ${teachingNotes} teaching-guided notes`);

  const plan = getSection(review, '分层 Deck 计划');
  if (plan) {
    for (const match of plan.matchAll(/(?:slide\s*|第\s*)(\d+)(?:\s*页)?/gi)) {
      if (Number(match[1]) > slides.length) fail('DECK', `REVIEW.md: deck plan references slide ${match[1]}, but PPTX has ${slides.length} slides`);
    }
  }

  const hasVisualEvidence = /整页视觉|逐页视觉|整页预览|逐页预览|幻灯片[^\n]{0,30}视觉预览|PPT[X]?[^\n]{0,30}视觉预览|full[- ]slide|slide render|rendered[- ]slide/i.test(review);
  const visualDisclaimed = /未做[^\n]{0,20}(?:整页|逐页)|(?:整页|逐页)[^\n]{0,20}未做|full[- ]slide visual (?:preview )?(?:not performed|unavailable)/i.test(review);
  if (!hasVisualEvidence || visualDisclaimed) {
    warn('VISUAL', 'REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection');
  }
}

const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
const zhFiles = files.filter((f) => f.endsWith('-zh.md'));
const enFiles = files.filter((f) => f.endsWith('-en.md'));
if (!zhFiles.length) fail('BASE', 'missing *-zh.md');
if (!enFiles.length) fail('BASE', 'missing *-en.md');

for (const file of files) {
  const full = path.join(dir, file);
  const text = read(full);
  if (file.endsWith('-en.md')) {
    const cjk = text.match(/[\u4e00-\u9fff]/g);
    if (cjk) fail('BASE', `${file}: contains ${cjk.length} CJK characters`);
    else ok(`${file}: no CJK`);
  }
  if (/```/.test(text) && !file.endsWith('REVIEW.md')) fail('BASE', `${file}: contains fenced code block (avoid pseudo-formula blocks)`);
  for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1].trim();
    if (/^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = path.resolve(dir, target.replace(/#.*$/, ''));
    if (!fs.existsSync(resolved)) fail('BASE', `${file}: missing local link ${target}`);
  }
  let columns = null;
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.startsWith('|') && line.endsWith('|')) {
      const count = splitTableRow(line).length;
      if (columns === null) columns = count;
      else if (count !== columns) fail('BASE', `${file}:${i + 1}: table column mismatch (expected ${columns}, got ${count})`);
    } else columns = null;
  }
  checkArithmetic(file, text);
  ok(`${file}: links, tables, and explicit derived arithmetic checked`);
}

const reviewPath = path.join(dir, 'REVIEW.md');
const review = fs.existsSync(reviewPath) ? read(reviewPath) : '';
if (!review) fail('REVIEW', 'REVIEW.md: not found');
else checkPlanning(review);

const assetsDir = path.join(dir, 'assets');
let svgBases = [];
let sourceFigs = [];
let enSvgCount = 0;
if (!fs.existsSync(assetsDir)) fail('BASE', 'missing assets/ directory');
else {
  sourceFigs = fs.readdirSync(assetsDir).filter((f) => /^src-fig.*\.(png|jpe?g)$/i.test(f)).sort();
  if (!sourceFigs.length) warn('SOURCE', 'assets: no src-fig*.png; confirm the paper has no usable source figure or record the extraction gap');
  for (const file of sourceFigs) {
    const buffer = fs.readFileSync(path.join(assetsDir, file));
    if (buffer.length < 8000) fail('SOURCE', `assets/${file}: extracted source figure is too small (${buffer.length} bytes)`);
    if (file.toLowerCase().endsWith('.png') && buffer.length >= 24) {
      const width = buffer.readUInt32BE(16);
      const height = buffer.readUInt32BE(20);
      if (width < 800) fail('SOURCE', `assets/${file}: source figure width ${width}px is too low; render at >=800px`);
      else ok(`assets/${file}: source figure ${width}x${height}`);
    }
  }
  const svgs = fs.readdirSync(assetsDir).filter((x) => x.endsWith('.svg'));
  for (const file of svgs) {
    const text = read(path.join(assetsDir, file));
    if (/data-math/.test(text)) fail('SVG', `assets/${file}: leftover data-math marker`);
    if (file.endsWith('-en.svg') && /[\u4e00-\u9fff]/.test(text)) fail('SVG', `assets/${file}: contains CJK`);
  }
  const zhSvgs = svgs.filter((f) => f.endsWith('-zh.svg'));
  const enSvgs = new Set(svgs.filter((f) => f.endsWith('-en.svg')));
  enSvgCount = enSvgs.size;
  svgBases = zhSvgs.map((f) => f.replace(/-zh\.svg$/, ''));
  if (zhSvgs.length < 3) fail('SVG', `assets: only ${zhSvgs.length} zh SVG(s); need at least 3 figures`);
  for (const base of svgBases) {
    if (!enSvgs.has(`${base}-en.svg`)) fail('SVG', `assets: missing ${base}-en.svg for ${base}-zh.svg`);
  }
  for (const required of ['fig1-overview', 'fig2-evidence']) {
    if (!zhSvgs.includes(`${required}-zh.svg`)) fail('SVG', `assets: missing ${required}-zh.svg`);
  }
  ok(`assets: ${sourceFigs.length} source figure(s), ${svgBases.length} bilingual SVG set(s)`);
}

for (const file of [...zhFiles, ...enFiles]) {
  const text = read(path.join(dir, file));
  const lang = file.endsWith('-zh.md') ? 'zh' : 'en';
  for (const base of svgBases) {
    if (!text.includes(`assets/${base}-${lang}.svg`)) fail('SVG', `${file}: does not embed assets/${base}-${lang}.svg`);
  }
  for (const source of sourceFigs) {
    if (!text.includes(`assets/${source}`)) fail('SOURCE', `${file}: extracted source figure assets/${source} has no MD placement or explicit removal`);
  }
}

if (zhFiles.length && enFiles.length) {
  checkBilingualNumbers(read(path.join(dir, zhFiles[0])), read(path.join(dir, enFiles[0])));
}

const pptx = fs.readdirSync(dir).filter((f) => f.endsWith('.pptx') && !f.startsWith('~$'));
checkDeck(dir, pptx, enSvgCount, sourceFigs.length, review);

console.log(`\nSummary: ${failures} failure(s), ${warnings} warning(s)`);
if (failures) process.exit(1);
if (warnings) console.log('Artifact checks passed with warnings; resolve or explicitly disclose them before delivery.');
else console.log('All checks passed');
