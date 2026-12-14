#!/usr/bin/env node
// 逐篇抓取微信公众号文章（串行、可断点续跑）。
// 原始 HTML 保存到 2026/htmls/raw/，清洗后的可读 HTML 保存到 2026/htmls/，
// 提取后的正文保存到 2026/articles/，索引在 2026/htmls/index.json。
//
// 契约：--help 自描述；未知/非法参数退出码 2；诊断输出 stderr，结果输出 stdout；
//       --json 时 stdout 仅输出一个 JSON 对象；0=全部成功，1=存在失败项，2=参数错误。
//
// 调整解析规则只需修改 tools/lib/extract.mjs，然后重跑本命令，
// 已有 2026/htmls/xxx.html 会直接复用，不重新请求。

import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { extractArticle } from './lib/extract.mjs';
import { renderArticleHtml } from './lib/render.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const USAGE = `fetch-wechat — 逐篇抓取微信公众号文章

用法:
  node tools/fetch-wechat.mjs [options]

选项:
  --from <n>        起始序号，1-based，对应 Blogs.md 行号（默认 1）
  --count <n>       处理篇数（默认 10）
  --input <path>    链接清单（默认 2026/Blogs.md）
  --html-dir <dir>  原始 HTML 目录（默认 2026/htmls/）
  --md-dir <dir>    提取正文目录（默认 2026/articles/）
  --delay <ms>      请求间隔（默认 1200）
  --timeout <ms>    单次请求超时（默认 30000）
  --refetch         忽略本地 HTML 缓存，强制重新下载
  --theme <path>    自定义 CSS 文件，替换内置阅读样式
  --json            stdout 输出单个 JSON 结果对象
  -h, --help        显示本帮助

行为:
  - 串行逐篇处理；原始 HTML 缓存按文章 token 命名（2026/htmls/raw/<token>.html），
    列表增删/重排不影响复用，复用前用页面内 og:url 校验来源
  - 每篇额外渲染一份清洗后的单文件 HTML 到 2026/htmls/<token>.html（图片转为绝对地址）
  - 失败自动重试 3 次（间隔递增）
  - 图片分享类图文从 content_noencode 提取配文
  - 状态写入 2026/htmls/index.json（ok / picture / anti-bot / deleted / unknown / fetch-error）

退出码: 0 全部成功 | 1 存在失败项 | 2 参数错误`;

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

const input = path.resolve(ROOT, args.input || '2026/Blogs.md');
const from = Number(args.from || 1);
const count = Number(args.count || 10);
const htmlDir = path.resolve(ROOT, args['html-dir'] || '2026/htmls');
const rawDir = path.join(htmlDir, 'raw');
const mdDir = path.resolve(ROOT, args['md-dir'] || '2026/articles');
const themePath = args.theme ? path.resolve(ROOT, args.theme) : '';
const delayMs = Number(args.delay ?? 1200);
const timeoutMs = Number(args.timeout || 30000);
const refetch = Boolean(args.refetch);
const json = Boolean(args.json);

validate();
const themeCss = themePath ? fs.readFileSync(themePath, 'utf8') : undefined;

fs.mkdirSync(htmlDir, { recursive: true });
fs.mkdirSync(rawDir, { recursive: true });
fs.mkdirSync(mdDir, { recursive: true });

const urls = fs
  .readFileSync(input, 'utf8')
  .split(/\r?\n/)
  .map(s => s.trim())
  .filter(Boolean);

const start = from - 1;
const batch = urls.slice(start, start + count).map((url, k) => ({ idx: start + k + 1, url }));

if (batch.length === 0) {
  console.error(`没有匹配的文章：--from ${from} 超出清单范围（共 ${urls.length} 条）`);
  if (json) process.stdout.write(JSON.stringify({ ok: false, processed: 0, failures: [] }) + '\n');
  process.exit(1);
}

const indexPath = path.join(htmlDir, 'index.json');
let index = {};
if (fs.existsSync(indexPath)) {
  try {
    for (const e of JSON.parse(fs.readFileSync(indexPath, 'utf8'))) {
      index[e.token || urlToken(e.url)] = e;
    }
  } catch {
    index = {};
  }
}

const pad = n => String(n).padStart(3, '0');
const diag = (...a) => console.error(...a);
const summary = { ok: 0, cached: 0, failed: 0 };
const failures = [];

diag(`输入 ${input}（共 ${urls.length} 条），处理第 ${batch[0].idx}–${batch.at(-1).idx} 条`);

for (const { idx, url } of batch) {
  const token = urlToken(url);
  const htmlPath = path.join(htmlDir, `${token}.html`);
  const rawPath = path.join(rawDir, `${token}.html`);
  const mdPath = path.join(mdDir, `${token}.md`);
  const prev = index[token] || {};
  let html = '';
  let fetchedAt = prev.fetchedAt || '';
  let fetchError = '';

  let cacheHtml = '';
  if (!refetch && fs.existsSync(rawPath)) cacheHtml = fs.readFileSync(rawPath, 'utf8');

  if (cacheHtml && canonicalToken(cacheHtml) === token) {
    html = cacheHtml;
    summary.cached++;
  } else {
    const res = await fetchWithRetry(url);
    if (res.ok) {
      html = res.html;
      fetchedAt = new Date().toISOString();
    } else {
      fetchError = res.error;
    }
    await sleep(delayMs);
  }

  const result = fetchError
    ? { ok: false, kind: 'fetch-error', title: '', account: '', date: '', body: '', reason: fetchError }
    : extractArticle(html);

  // 原始页面只存 raw/，正常页面或体积较大的未知模板都留存，便于后续优化解析
  if (html && (result.ok || Buffer.byteLength(html) > 100 * 1024)) {
    fs.writeFileSync(rawPath, html, 'utf8');
  }

  if (result.ok) {
    const note = result.kind === 'picture' ? '\n- 备注: 图片分享类图文，正文仅为图片配文，信息量有限' : '';
    const md = `# ${result.title}\n\n- 链接: ${url}\n- 公众号: ${result.account || '未识别'}\n- 日期: ${result.date || '未知'}${note}\n\n---\n\n${result.body}\n`;
    fs.writeFileSync(mdPath, md, 'utf8');
    const rendered = renderArticleHtml({
      rawHtml: html,
      title: result.title,
      account: result.account,
      date: result.date,
      url,
      kind: result.kind,
      themeCss
    });
    fs.writeFileSync(htmlPath, rendered, 'utf8');
    summary.ok++;
  } else {
    summary.failed++;
    failures.push({ idx, url, status: result.kind, reason: result.reason });
  }

  index[token] = {
    idx,
    url,
    token,
    status: result.ok ? 'ok' : result.kind,
    kind: result.kind,
    title: result.title || prev.title || '',
    account: result.account || prev.account || '',
    date: result.date || prev.date || '',
    chars: result.body.length,
    html: fs.existsSync(htmlPath) ? path.relative(ROOT, htmlPath) : '',
    raw: fs.existsSync(rawPath) ? path.relative(ROOT, rawPath) : '',
    fetchedAt: fetchedAt || prev.fetchedAt || '',
    error: result.ok ? '' : result.reason || fetchError
  };

  if (!json) {
    const tag = result.ok ? `OK  ${result.kind === 'picture' ? '图文' : '正文'}` : `ERR ${result.kind}`;
    const name = result.title || url;
    diag(`${tag.padEnd(10)} ${pad(idx)}  ${name.slice(0, 46)}${result.ok ? `  (${result.body.length} chars)` : `  -> ${result.reason}`}`);
  }

  fs.writeFileSync(indexPath, JSON.stringify(Object.values(index).sort((a, b) => a.idx - b.idx), null, 2));
}

const payload = {
  ok: summary.failed === 0,
  range: [batch[0].idx, batch.at(-1).idx],
  total: batch.length,
  succeeded: summary.ok,
  cached: summary.cached,
  failed: summary.failed,
  failures,
  outputs: {
    html: path.relative(ROOT, htmlDir),
    raw: path.relative(ROOT, rawDir),
    markdown: path.relative(ROOT, mdDir),
    index: path.relative(ROOT, indexPath)
  }
};

if (json) {
  process.stdout.write(JSON.stringify(payload) + '\n');
} else {
  process.stdout.write(`完成：成功 ${summary.ok} / 复用本地 HTML ${summary.cached} / 失败 ${summary.failed}，共 ${batch.length} 篇\n`);
  process.stdout.write(`HTML: ${payload.outputs.html}/  Markdown: ${payload.outputs.markdown}/\n`);
}

process.exit(summary.failed === 0 ? 0 : 1);

function parseArgs(argv) {
  const allowed = new Set(['input', 'from', 'count', 'html-dir', 'md-dir', 'delay', 'timeout', 'theme', 'refetch', 'json']);
  const flags = new Set(['refetch', 'json']);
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

function validate() {
  const positive = [['from', from], ['count', count]];
  for (const [name, v] of positive) {
    if (!Number.isInteger(v) || v < 1) throw new Error(`--${name} 必须是 ≥1 的整数`);
  }
  for (const [name, v] of [['delay', delayMs], ['timeout', timeoutMs]]) {
    if (!Number.isFinite(v) || v < 0) throw new Error(`--${name} 必须是非负数字`);
  }
  if (!fs.existsSync(input)) throw new Error(`找不到链接清单 ${input}`);
  if (themePath && !fs.existsSync(themePath)) throw new Error(`找不到主题文件 ${themePath}`);
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError = '';
  for (let i = 1; i <= attempts; i++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' },
        redirect: 'follow',
        signal: AbortSignal.timeout(timeoutMs)
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const html = await res.text();
      if (html.length < 1000) throw new Error(`响应过短（${html.length} 字节）`);
      return { ok: true, html };
    } catch (e) {
      lastError = String((e && e.message) || e);
      if (i < attempts) await sleep(3000 * i);
    }
  }
  return { ok: false, error: lastError };
}

function urlToken(url) {
  const m = url.match(/\/s\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : createHash('sha1').update(url).digest('hex').slice(0, 16);
}

function canonicalToken(html) {
  const url =
    (html.match(/property="og:url" content="([^"]*)"/) || [])[1] ||
    (html.match(/var msg_link = "([^"]*)"/) || [])[1] ||
    '';
  return urlToken(url);
}

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}
