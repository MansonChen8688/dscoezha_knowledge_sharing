#!/usr/bin/env node
// 下载论文 PDF 到 papers/，校验 %PDF- 文件头并支持幂等复用。

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';

const USAGE = `download-paper — 下载源文献 PDF 到 papers/

用法:
  node tools/download-paper.mjs [options] <source...>

source:
  arXiv ID             如 2608.25512、arxiv:2608.25512、https://arxiv.org/abs/2608.25512
  直接 PDF URL        如 https://proceedings.iclr.cc/.../paper.pdf

选项:
  --dir <dir>          输出目录（默认 papers/）
  --name <file.pdf>    自定义文件名（仅单个 source 时可用）
  --timeout <ms>       单次请求超时（默认 120000）
  --force              忽略已存在的有效 PDF，强制重新下载
  --json               stdout 输出单个 JSON 结果对象
  -h, --help           显示本帮助

行为:
  - arXiv source 统一命名为 arxiv-<id>.pdf；直接 URL 取 URL 文件名
  - 已存在且具备 %PDF- 文件头的文件默认复用（cached）
  - 校验失败（403、HTML 付费墙/验证页、非 PDF）自动重试 3 次
  - 失败不写入目标文件，原因写入结果

退出码: 0 全部成功 | 1 存在失败项 | 2 参数错误`;

let args;
let sources;
try {
  const argv = process.argv.slice(2);
  if (argv.includes('-h') || argv.includes('--help')) {
    process.stdout.write(USAGE + '\n');
    process.exit(0);
  }
  ({ args, sources } = parseArgs(argv));
} catch (e) {
  console.error(`参数错误: ${e.message}\n\n${USAGE}`);
  process.exit(2);
}

const outDir = path.resolve(ROOT, args.dir || 'papers');
const timeoutMs = Number(args.timeout ?? 120000);
const force = Boolean(args.force);
const json = Boolean(args.json);

try {
  if (sources.length === 0) throw new Error('至少提供一个 arXiv ID 或 PDF URL');
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('--timeout 必须是正数');
  if (args.name && sources.length !== 1) throw new Error('--name 只能用于单个 source');
  if (args.name && !/^[^/\\]+\.pdf$/i.test(args.name)) throw new Error('--name 必须是不含路径的 .pdf 文件名');
} catch (e) {
  console.error(`参数错误: ${e.message}\n\n${USAGE}`);
  process.exit(2);
}

fs.mkdirSync(outDir, { recursive: true });

const results = [];
let succeeded = 0;
let cached = 0;
let failed = 0;

for (const source of sources) {
  let target;
  try {
    target = normalizeSource(source, args.name);
  } catch (e) {
    failed++;
    results.push({ source, status: 'failed', reason: e.message });
    if (!json) console.error(`FAIL  ${source} -> ${e.message}`);
    continue;
  }

  const filePath = path.join(outDir, target.filename);
  const relFile = path.relative(ROOT, filePath);

  if (!force && hasPdfMagic(filePath)) {
    cached++;
    const bytes = fs.statSync(filePath).size;
    results.push({ source, url: target.url, file: relFile, status: 'cached', bytes });
    if (!json) console.error(`CACHE ${relFile} (${bytes} bytes)`);
    continue;
  }

  const res = await downloadWithRetry(target.url, timeoutMs);
  if (res.ok) {
    fs.writeFileSync(filePath, res.buffer);
    succeeded++;
    results.push({ source, url: target.url, file: relFile, status: 'downloaded', bytes: res.buffer.length });
    if (!json) console.error(`OK    ${relFile} (${res.buffer.length} bytes)`);
  } else {
    failed++;
    results.push({ source, url: target.url, file: relFile, status: 'failed', reason: res.reason });
    if (!json) console.error(`FAIL  ${source} -> ${res.reason}`);
  }
}

const payload = {
  ok: failed === 0,
  total: sources.length,
  succeeded,
  cached,
  failed,
  files: results
};

if (json) {
  process.stdout.write(JSON.stringify(payload) + '\n');
} else {
  process.stdout.write(`完成：下载 ${succeeded} / 复用 ${cached} / 失败 ${failed}，共 ${sources.length} 个\n`);
  process.stdout.write(`输出目录: ${path.relative(ROOT, outDir)}/\n`);
}

process.exit(failed === 0 ? 0 : 1);

function normalizeSource(source, customName) {
  const raw = String(source).trim();
  if (!raw) throw new Error('source 为空');

  let arxivId = '';
  const urlMatch = raw.match(/^https?:\/\/(?:www\.)?arxiv\.org\/(?:abs|pdf)\/([0-9]{4}\.[0-9]{4,5})(?:v\d+)?(?:\.pdf)?/i);
  if (urlMatch) arxivId = urlMatch[1];
  const idMatch = raw.match(/^(?:arxiv:)?([0-9]{4}\.[0-9]{4,5})(?:v\d+)?$/i);
  if (!arxivId && idMatch) arxivId = idMatch[1];

  if (arxivId) {
    return {
      url: `https://arxiv.org/pdf/${arxivId}`,
      filename: customName || `arxiv-${arxivId}.pdf`
    };
  }

  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new Error('无法识别 source（需要 arXiv ID 或 http(s) URL）');
  }
  if (!/^https?:$/.test(url.protocol)) throw new Error('只支持 http(s) URL');

  let base = decodeURIComponent(path.posix.basename(url.pathname)) || 'paper.pdf';
  base = base.replace(/[^\w.\-]+/g, '-').replace(/^-+|-+$/g, '');
  if (!/\.pdf$/i.test(base)) base += '.pdf';
  if (!base || base === '.pdf') base = 'paper.pdf';

  return { url: url.toString(), filename: customName || base };
}

async function downloadWithRetry(url, timeoutMs, attempts = 3) {
  let lastReason = '';
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const res = await downloadOnce(url, timeoutMs);
    if (res.ok) return res;
    lastReason = res.reason;
    if (attempt < attempts) await sleep(800 * attempt);
  }
  return { ok: false, reason: lastReason || '下载失败' };
}

async function downloadOnce(url, timeoutMs) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': UA,
          'Accept': 'application/pdf,*/*;q=0.8',
          'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
        },
        redirect: 'follow',
        signal: controller.signal
      });
      if (!res.ok) {
        let reason = `HTTP ${res.status}${res.statusText ? ' ' + res.statusText : ''}`;
        if (res.status === 403 || res.status === 401) reason += '（访问被拒绝/可能需要验证）';
        return { ok: false, reason };
      }
      const buffer = Buffer.from(await res.arrayBuffer());
      if (buffer.length < 5 || buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
        const ct = res.headers.get('content-type') || 'unknown';
        return { ok: false, reason: `响应不是 PDF（HTTP ${res.status}, content-type: ${ct}, ${buffer.length} bytes）` };
      }
      return { ok: true, buffer };
    } finally {
      clearTimeout(timer);
    }
  } catch (e) {
    const reason = e.name === 'AbortError' ? `请求超时（${timeoutMs}ms）` : (e.message || String(e));
    const curlResult = downloadWithCurl(url, timeoutMs);
    if (curlResult) return curlResult;
    return { ok: false, reason };
  }
}

function downloadWithCurl(url, timeoutMs) {
  const tmp = path.join(os.tmpdir(), `download-paper-${process.pid}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.pdf`);
  const seconds = Math.max(1, Math.ceil(timeoutMs / 1000));
  const curlArgs = [
    '-sS', '-L',
    '-A', UA,
    '--connect-timeout', String(Math.min(seconds, 30)),
    '--max-time', String(seconds)
  ];
  if (process.platform === 'win32') curlArgs.push('--ssl-no-revoke');
  curlArgs.push('-o', tmp, '-w', '%{http_code}\t%{content_type}', url);
  const res = spawnSync('curl', curlArgs, { encoding: 'utf8', timeout: timeoutMs + 5000, maxBuffer: 1024 * 1024 });

  if (res.error && res.error.code === 'ENOENT') {
    try { fs.rmSync(tmp, { force: true }); } catch {}
    return null;
  }

  const out = (res.stdout || '').trim();
  const [statusText, contentType = 'unknown'] = out.split('\t');
  const status = Number(statusText);
  let buffer = null;
  try {
    if (fs.existsSync(tmp)) buffer = fs.readFileSync(tmp);
  } catch {
    buffer = null;
  } finally {
    try { fs.rmSync(tmp, { force: true }); } catch {}
  }

  if (!Number.isFinite(status) || status < 200 || status >= 300) {
    if (status) {
      let reason = `HTTP ${status}`;
      if (status === 401 || status === 403) reason += '（访问被拒绝/可能需要验证）';
      return { ok: false, reason };
    }
    const detail = (res.stderr || '').trim() || (res.error && res.error.message) || 'curl 下载失败';
    return { ok: false, reason: detail };
  }
  if (!buffer || buffer.length < 5 || buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
    return { ok: false, reason: `响应不是 PDF（HTTP ${status}, content-type: ${contentType}, ${buffer ? buffer.length : 0} bytes）` };
  }
  return { ok: true, buffer };
}

function hasPdfMagic(filePath) {
  try {
    if (!fs.existsSync(filePath)) return false;
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(5);
    const n = fs.readSync(fd, buf, 0, 5, 0);
    fs.closeSync(fd);
    return n >= 5 && buf.toString('latin1') === '%PDF-';
  } catch {
    return false;
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function parseArgs(argv) {
  const allowed = new Set(['dir', 'name', 'timeout', 'force', 'json']);
  const flags = new Set(['force', 'json']);
  const out = {};
  const sources = [];
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (!token.startsWith('--')) {
      sources.push(token);
      continue;
    }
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
  return { args: out, sources };
}
