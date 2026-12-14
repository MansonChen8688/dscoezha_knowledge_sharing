// 公众号文章提取逻辑。优化解析效果时只改这个文件，
// 然后重跑 fetch-wechat.mjs 即可用本地 2026/htmls/ 重新提取，无需重新下载。

export function decodeEntities(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function pick(re, html, group = 1) {
  const m = html.match(re);
  return m ? decodeEntities(m[group]) : '';
}

// 按 <div> 标签配对截取指定 id 的容器（属性里出现 '>' 的极端情况未处理）
export function extractDiv(html, id) {
  const key = `id="${id}"`;
  const at = html.indexOf(key);
  if (at < 0) return '';
  const start = html.lastIndexOf('<div', at);
  if (start < 0) return '';
  const re = /<\/?div\b[^>]*>/gi;
  re.lastIndex = start;
  let depth = 0;
  let m;
  while ((m = re.exec(html))) {
    depth += m[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index + m[0].length);
  }
  return '';
}

export function htmlToText(html) {
  return decodeEntities(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|h[1-6]|li|blockquote|section)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
  )
    .replace(/\u00a0/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function unescapeJsString(s) {
  return s
    .replace(/\\x0a/gi, '\n')
    .replace(/\\x26/gi, '&')
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
}

function toIsoDate(value) {
  if (!value) return '';
  if (/^\d+$/.test(value)) {
    const d = new Date(Number(value) * 1000);
    return new Date(d.getTime() + 8 * 3600e3).toISOString().slice(0, 10);
  }
  const m = value.match(/(\d{4})-(\d{2})-(\d{2})/);
  return m ? m[0] : '';
}

const DELETED_RE = /该内容已被发布者删除|此内容因违规无法查看|已停止访问|内容不存在/;

export function extractArticle(html) {
  const title =
    pick(/property="og:title" content="([^"]*)"/, html) ||
    pick(/var msg_title = '([^']*)'/, html).replace(/\.html\(false\)$/, '');

  const account =
    pick(/var nickname = htmlDecode\("([^"]*)"\)/, html) ||
    pick(/var nickname\s*=\s*"([^"]*)"/, html) ||
    pick(/property="og:article:author" content="([^"]*)"/, html) ||
    pick(/id="js_name"[^>]*>([\s\S]*?)<\//, html).trim();

  const date = toIsoDate(
    pick(/var ct = "(\d+)"/, html) ||
    pick(/var create_time = "([^"]*)"/, html) ||
    pick(/create_time: '([^']*)'/, html)
  );

  const contentDiv = extractDiv(html, 'js_content');
  if (contentDiv) {
    const body = htmlToText(contentDiv);
    return finalize({ kind: 'article', title, account, date, body, html });
  }

  // 图片分享类图文：正文在 content_noencode 字段里
  const caption = pick(/content_noencode: '((?:[^'\\]|\\.)*)'/, html);
  if (caption) {
    const body = unescapeJsString(caption).trim();
    return finalize({ kind: 'picture', title, account, date, body, html });
  }

  if (DELETED_RE.test(html)) {
    return { ok: false, kind: 'deleted', title, account, date, body: '', reason: '文章已删除或不可访问' };
  }
  if (/环境异常|secitptpage\/verify/.test(html)) {
    return { ok: false, kind: 'anti-bot', title, account, date, body: '', reason: '触发微信反爬验证页' };
  }
  return { ok: false, kind: 'unknown', title, account, date, body: '', reason: '未找到正文容器' };
}

function finalize({ kind, title, account, date, body, html }) {
  const ok = body.length >= 50;
  return {
    ok,
    kind,
    title,
    account,
    date,
    body,
    pictures: (html.match(/is_qr_code: '0'/g) || []).length,
    reason: ok ? '' : '正文过短'
  };
}

export function extractPictureCaption(html) {
  const raw = pick(/content_noencode: '((?:[^'\\]|\\.)*)'/, html);
  return unescapeJsString(raw).trim();
}

export function extractPictureImages(html) {
  const at = html.indexOf('picture_page_info_list');
  if (at < 0) return [];
  const list = sliceBalanced(html, html.indexOf('[', at), '[', ']');
  const urls = [];
  for (const obj of splitObjects(list)) {
    if (/is_qr_code:\s*'1'/.test(obj)) continue;
    const m = obj.match(/cdn_url:\s*'((?:[^'\\]|\\.)*)'/);
    if (!m) continue;
    const url = decodeEntities(unescapeJsString(m[1])).trim();
    if (url && !urls.includes(url)) urls.push(url);
  }
  return urls;
}

// 从 start 开始截取配对的 [...] 或 {...}，忽略字符串内的括号
function sliceBalanced(s, start, open, close) {
  if (start < 0) return '';
  let depth = 0;
  let quote = '';
  let esc = false;
  for (let i = start; i < s.length; i++) {
    const ch = s[i];
    if (quote) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === quote) quote = '';
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
    } else if (ch === open) {
      depth++;
    } else if (ch === close) {
      depth--;
      if (depth === 0) return s.slice(start, i + 1);
    }
  }
  return s.slice(start);
}

function splitObjects(listSrc) {
  const out = [];
  let i = listSrc.indexOf('{');
  while (i >= 0) {
    const obj = sliceBalanced(listSrc, i, '{', '}');
    if (!obj) break;
    out.push(obj);
    i = listSrc.indexOf('{', i + obj.length);
  }
  return out;
}
