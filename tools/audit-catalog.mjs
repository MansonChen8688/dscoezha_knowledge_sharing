#!/usr/bin/env node
// 校验 Knowledge-Sharing-Catalog 表格结构、资源列与 papers/ 产物。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const USAGE = `audit-catalog — 校验知识分享目录与本地资料

用法:
  node tools/audit-catalog.mjs [options]

选项:
  --catalog <path>    目录 Markdown（默认 2026/Knowledge-Sharing-Catalog.md）
  --papers-dir <dir>  PDF 目录（默认 papers/）
  --strict            warnings 也返回退出码 1
  --json              stdout 输出单个 JSON 结果对象
  -h, --help          显示本帮助

校验:
  - 每张目录表的表头、分隔行、数据行列数一致（当前 15 列，无标题列）
  - #ID 格式有效且不重复；合并行支持 #a/#b 复合序号
  - 资源列包含四个成员：博客链接、文献链接、项目地址(许可)、本地文件
  - 博客链接为 [文章标题](URL)，多篇博客可用嵌套子列表（&nbsp; 缩进）；目录外联网补录且确认无任何博客/机构新闻稿的条目，该成员按全库约定写为「—（说明）」
  - 文献名不重复（同文献/同工作应合并）
  - 资源列与本地文件中的 PDF 链接目标存在且具备 %PDF- 文件头
  - papers/ 下 PDF 具备 %PDF- 文件头
  - 报告有文献链接但无本地 PDF、带资料收集异常的条目

退出码: 0 无错误 | 1 存在错误（--strict 时含警告） | 2 参数错误`;

const REQUIRED_COLUMNS = ['#', '一级分类', '二级分类', '三级分类', '文献名', '算法名', '日期', '来源', '类型', '模态', '成熟度', '简介（核心观点 / 创新点 / 关键数据）', '分享价值', '资源', '资料收集异常'];
const RESOURCE_LABELS = ['博客链接', '文献链接', '项目地址', '本地文件'];

let args;
try {
  const argv = process.argv.slice(2);
  if (argv.includes('-h') || argv.includes('--help')) {
    process.stdout.write(USAGE + '\n');
    process.exit(0);
  }
  args = parseArgs(argv);
} catch (e) {
  console.error(`参数错误: ${e.message}\n\n${USAGE}`);
  process.exit(2);
}

const catalogPath = path.resolve(ROOT, args.catalog || '2026/Knowledge-Sharing-Catalog.md');
const papersDir = path.resolve(ROOT, args['papers-dir'] || 'papers');
const strict = Boolean(args.strict);
const json = Boolean(args.json);

try {
  if (!fs.existsSync(catalogPath)) throw new Error(`找不到目录文件 ${catalogPath}`);
  if (!fs.existsSync(papersDir) || !fs.statSync(papersDir).isDirectory()) {
    throw new Error(`找不到 PDF 目录 ${papersDir}`);
  }
} catch (e) {
  console.error(`参数错误: ${e.message}\n\n${USAGE}`);
  process.exit(2);
}

const catalogDir = path.dirname(catalogPath);
const lines = fs.readFileSync(catalogPath, 'utf8').split(/\r?\n/);

const errors = [];
const warnings = [];
const rows = [];
const missingLocalFiles = [];
const invalidPdfs = [];
const rowsMissingPdf = [];
const anomalyRows = [];
const localTargetSet = new Set();
const ids = new Map();
const literatureSeen = new Map();

let header = null;
let tableCount = 0;
let inDataTable = false;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const lineNo = i + 1;

  if (line.startsWith('| # |') && line.includes('| 一级分类 |')) {
    const cells = splitRow(line);
    if (!header) header = cells;
    tableCount++;
    inDataTable = false;
    if (cells.length !== header.length) {
      errors.push({ line: lineNo, type: 'header-columns', message: `表头 ${cells.length} 列，期望 ${header.length} 列` });
    }
    for (const name of REQUIRED_COLUMNS) {
      if (!cells.includes(name)) {
        errors.push({ line: lineNo, type: 'missing-column', message: `表头缺少列 "${name}"` });
      }
    }
    const next = lines[i + 1] || '';
    if (!next.startsWith('|')) {
      errors.push({ line: lineNo + 1, type: 'missing-separator', message: '表头后缺少分隔行' });
      continue;
    }
    const sep = splitRow(next);
    if (sep.length !== cells.length || sep.some(c => !/^:?-{3,}:?$/.test(c))) {
      errors.push({ line: lineNo + 1, type: 'separator-columns', message: `分隔行 ${sep.length} 列或格式异常，期望 ${cells.length} 列` });
    }
    inDataTable = true;
    i++;
    continue;
  }

  if (!inDataTable || !line.startsWith('| #')) {
    if (inDataTable && !line.startsWith('| #')) inDataTable = false;
    continue;
  }

  const cells = splitRow(line);
  const activeHeader = header || [];

  if (cells.length !== activeHeader.length) {
    errors.push({ line: lineNo, type: 'row-columns', message: `${cells[0] || '未知行'} 有 ${cells.length} 列，期望 ${activeHeader.length} 列` });
  }
  const col = indexMap(activeHeader);
  const idCell = cells[col['#']] ?? '';
  const idTokens = idCell.split('/').map(s => s.trim()).filter(Boolean);
  if (idTokens.length === 0 || idTokens.some(t => !/^#\d+$/.test(t))) {
    errors.push({ line: lineNo, type: 'row-id', message: `无效的行编号 "${idCell}"` });
  }
  const idList = idTokens.filter(t => /^#\d+$/.test(t)).map(t => t.slice(1));
  for (const id of idList) {
    if (ids.has(id)) {
      errors.push({ line: lineNo, type: 'duplicate-id', message: `#${id} 重复（首次出现在第 ${ids.get(id)} 行）` });
    } else {
      ids.set(id, lineNo);
    }
  }
  const id = idList.join('/') || idCell;

  const get = name => cells[col[name]] ?? '';
  const resourceCell = get('资源');
  const anomalyCell = get('资料收集异常');
  const literatureName = get('文献名');
  if (literatureName && literatureName !== '—') {
    const key = literatureName.trim();
    if (literatureSeen.has(key)) {
      const prev = literatureSeen.get(key);
      errors.push({ line: lineNo, type: 'duplicate-literature', message: `#${id} 与 #${prev.id} 文献名重复：${key.slice(0, 80)}` });
    } else {
      literatureSeen.set(key, { id, line: lineNo });
    }
  }

  const parsed = parseResource(resourceCell);
  if (!parsed.ok) {
    errors.push({ line: lineNo, type: 'resource-format', message: `#${id} 资源列格式异常：${parsed.reason}` });
  } else {
    for (const link of parsed.entries['博客链接'] || []) {
      if (link.startsWith('—')) continue;
      if (!/^\[[^\]]+\]\(https?:\/\/[^\s)]+\)$/.test(link)) {
        errors.push({ line: lineNo, type: 'resource-blog-link', message: `#${id} 博客链接需为 [文章标题](URL)，实际：${link.slice(0, 80)}` });
      }
    }
    const litValues = parsed.entries['文献链接'] || [];
    const localValues = parsed.entries['本地文件'] || [];
    const hasRealLit = litValues.some(v => v && v !== '—' && v !== '待核');
    const noLocalPdf = localValues.length === 1 && localValues[0] === '—';
    if (hasRealLit && noLocalPdf) {
      rowsMissingPdf.push({ id, line: lineNo, anomaly: anomalyCell || '' });
    }
    for (const target of extractLocalTargets(localValues)) {
      localTargetSet.add(target);
      const abs = resolveLocalTarget(target);
      if (!abs) {
        missingLocalFiles.push({ id, line: lineNo, target });
        continue;
      }
      if (/\.pdf$/i.test(abs) && !hasPdfMagic(abs)) {
        invalidPdfs.push({ id, line: lineNo, file: path.relative(ROOT, abs) });
      }
    }
  }

  if (anomalyCell && anomalyCell !== '—') anomalyRows.push(id);

  rows.push({ id, line: lineNo, l1: get('一级分类'), hasAnomaly: anomalyCell && anomalyCell !== '—' });
}

if (rows.length === 0) errors.push({ line: 1, type: 'no-rows', message: '未找到任何目录数据行' });

const pdfFiles = fs.readdirSync(papersDir).filter(f => /\.pdf$/i.test(f));
let pdfBytes = 0;
const invalidPaperFiles = [];
for (const file of pdfFiles) {
  const abs = path.join(papersDir, file);
  const bytes = fs.statSync(abs).size;
  pdfBytes += bytes;
  if (!hasPdfMagic(abs)) invalidPaperFiles.push({ file, bytes });
}

for (const x of missingLocalFiles) {
  errors.push({ line: x.line, type: 'missing-local-file', message: `#${x.id} 本地文件不存在: ${x.target}` });
}
for (const x of invalidPdfs) {
  errors.push({ line: x.line, type: 'invalid-local-pdf', message: `#${x.id} 本地 PDF 缺少 %PDF- 文件头: ${x.file}` });
}
for (const x of invalidPaperFiles) {
  errors.push({ type: 'invalid-paper-pdf', message: `papers/ 中文件缺少 %PDF- 文件头: ${x.file}` });
}
for (const x of rowsMissingPdf) {
  warnings.push({
    line: x.line,
    type: 'paper-without-local-pdf',
    message: `#${x.id} 有文献链接但未下载本地 PDF${x.anomaly ? `（异常：${x.anomaly}）` : ''}`
  });
}

const uniqueLocal = [...localTargetSet];
const pdfMagicLocal = uniqueLocal.filter(t => {
  if (!/\.pdf$/i.test(t)) return false;
  const abs = resolveLocalTarget(t);
  return Boolean(abs) && hasPdfMagic(abs);
});

const ok = errors.length === 0 && (!strict || warnings.length === 0);
const payload = {
  ok,
  catalog: path.relative(ROOT, catalogPath),
  rows: rows.length,
  articleIds: ids.size,
  tables: tableCount,
  columns: header ? header.length : 0,
  localFileLinks: uniqueLocal.length,
  validLocalPdfs: pdfMagicLocal.length,
  papers: {
    dir: path.relative(ROOT, papersDir),
    count: pdfFiles.length,
    megabytes: Number((pdfBytes / 1048576).toFixed(1)),
    invalid: invalidPaperFiles
  },
  anomalyRows: anomalyRows.length,
  anomalies: anomalyRows,
  rowsMissingPdf,
  errors,
  warnings
};

if (json) {
  process.stdout.write(JSON.stringify(payload) + '\n');
} else {
  process.stdout.write(`目录：${payload.catalog}\n`);
  process.stdout.write(`数据行 ${payload.rows} 条（覆盖 ${payload.articleIds} 篇文章）/ 表 ${payload.tables} 个 / 列 ${payload.columns} 列\n`);
  process.stdout.write(`本地文件链接 ${payload.localFileLinks} 个（有效 PDF ${payload.validLocalPdfs} 个）\n`);
  process.stdout.write(`papers/：${payload.papers.count} 篇有效 PDF，${payload.papers.megabytes} MB\n`);
  process.stdout.write(`资料收集异常：${payload.anomalyRows} 条\n`);
  process.stdout.write(`有文献链接但无本地 PDF：${payload.rowsMissingPdf.length} 条${payload.rowsMissingPdf.length ? ' -> ' + payload.rowsMissingPdf.map(x => '#' + x.id).join(', ') : ''}\n`);
  if (payload.errors.length) {
    process.stdout.write(`错误 ${payload.errors.length} 项：\n`);
    for (const e of payload.errors.slice(0, 50)) process.stdout.write(`  - ${e.message}\n`);
  } else {
    process.stdout.write('错误：0\n');
  }
  if (payload.warnings.length) {
    process.stdout.write(`警告 ${payload.warnings.length} 项：\n`);
    for (const w of payload.warnings.slice(0, 50)) process.stdout.write(`  - ${w.message}\n`);
  }
}

process.exit(ok ? 0 : 1);

function splitRow(line) {
  return line.slice(1, -1).split('|').map(s => s.trim());
}

function indexMap(cells) {
  const map = {};
  cells.forEach((c, i) => { map[c] = i; });
  return map;
}

function parseResource(value) {
  if (!value) return { ok: false, reason: '资源列为空' };
  const parts = value.split(/<br\s*\/?>/i).map(s => s.trim()).filter(Boolean);
  const entries = {};
  const labels = [];
  let current = null;
  for (const rawPart of parts) {
    const part = rawPart.replace(/^(?:&nbsp;)+/gi, '').trim();
    if (!part) continue;
    const m = part.match(/^-?\s*(博客链接|文献链接|项目地址|本地文件)\s*[:：]\s*(.*)$/);
    if (m) {
      const label = m[1];
      if (labels.includes(label)) return { ok: false, reason: `成员重复 "${label}"` };
      labels.push(label);
      current = label;
      entries[label] = [];
      const rest = m[2].trim();
      if (rest) entries[label].push(rest);
      continue;
    }
    const sub = part.match(/^-\s+(.+)$/);
    if (!sub || !current) return { ok: false, reason: `无法解析成员 "${rawPart.slice(0, 40)}"` };
    entries[current].push(sub[1].trim());
  }
  if (labels.length !== RESOURCE_LABELS.length || RESOURCE_LABELS.some((label, i) => labels[i] !== label)) {
    return { ok: false, reason: `成员应依次为 ${RESOURCE_LABELS.join('、')}，实际为 ${labels.join('、') || '空'}` };
  }
  for (const label of RESOURCE_LABELS) {
    if (!entries[label] || entries[label].length === 0) {
      return { ok: false, reason: `成员 "${label}" 缺少取值` };
    }
  }
  const values = {};
  for (const label of RESOURCE_LABELS) {
    values[label] = entries[label].length === 1 ? entries[label][0] : entries[label].join('；');
  }
  return { ok: true, values, entries };
}

function extractLocalTargets(entries) {
  const out = [];
  for (const item of entries) {
    if (!item || item === '—') continue;
    const links = [...item.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)].map(m => m[1]);
    if (links.length) out.push(...links);
    else out.push(...item.split('；').map(s => s.trim()).filter(s => s && s !== '—'));
  }
  return out;
}

function resolveLocalTarget(target) {
  for (const base of [catalogDir, ROOT]) {
    const abs = path.resolve(base, target);
    if (fs.existsSync(abs)) return abs;
  }
  return null;
}

function hasPdfMagic(abs) {
  try {
    const fd = fs.openSync(abs, 'r');
    const buf = Buffer.alloc(5);
    const n = fs.readSync(fd, buf, 0, 5, 0);
    fs.closeSync(fd);
    return n >= 5 && buf.toString('latin1') === '%PDF-';
  } catch {
    return false;
  }
}

function parseArgs(argv) {
  const allowed = new Set(['catalog', 'papers-dir', 'strict', 'json']);
  const flags = new Set(['strict', 'json']);
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) throw new Error(`无法识别的参数 "${token}"`);
    const key = token.slice(2);
    if (!allowed.has(key)) throw new Error(`未知参数 --${key}`);
    if (flags.has(key)) {
      out[key] = true;
      continue;
    }
    const value = argv[i + 1];
    if (value === undefined || value.startsWith('--')) throw new Error(`--${key} 缺少取值`);
    out[key] = value;
    i++;
  }
  return out;
}
