// 把公众号原始页面渲染成干净、可离线阅读的单文件 HTML。
// 原始 HTML 仍保留在 2026/htmls/raw/，这里只负责清洗与排版。

import { decodeEntities, extractDiv, extractPictureCaption, extractPictureImages } from './extract.mjs';
import { DEFAULT_CSS } from './theme.mjs';

const VOID = new Set(['br', 'hr', 'img']);
const UNWRAP = new Set(['span']);
const KEEP = new Set([
  'p', 'br', 'hr', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'strong', 'b', 'em', 'i', 'u', 's', 'del', 'blockquote',
  'ul', 'ol', 'li', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
  'pre', 'code', 'img', 'a', 'figure', 'figcaption', 'div', 'sub', 'sup', 'small'
]);

export function renderArticleHtml({ rawHtml, title, account, date, url, kind, themeCss = DEFAULT_CSS }) {
  const body = kind === 'picture' ? renderPicture(rawHtml) : sanitizeContent(rawHtml);
  const safeTitle = escapeHtml(title || '未命名文章');
  const meta = [
    account ? `<span>${escapeHtml(account)}</span>` : '',
    date ? `<span>${escapeHtml(date)}</span>` : '',
    `<a href="${escapeAttr(url)}" target="_blank" rel="noopener">原文链接</a>`
  ].filter(Boolean).join('\n      ');

  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="source" content="${escapeAttr(url)}">
<title>${safeTitle}</title>
<style>${themeCss}</style>
</head>
<body>
<article>
  <header>
    <h1>${safeTitle}</h1>
    <div class="meta">
      ${meta}
    </div>
  </header>
  <div class="content">
${body}
  </div>
</article>
</body>
</html>
`;
}

export function sanitizeContent(rawHtml) {
  let s = extractDiv(rawHtml, 'js_content');
  if (!s) return '';

  s = s
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|iframe|noscript|object|embed|video|audio|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|style|iframe|noscript|object|embed|video|audio|svg)\b[^>]*\/?>/gi, '')
    .replace(/<mp-[\w-]+\b[^>]*\/>/gi, '')
    .replace(/<mp-[\w-]+\b[^>]*>[\s\S]*?<\/mp-[\w-]+>/gi, '');

  // section 保留块级语义，但去掉全部微信样式
  s = s.replace(/<(\/?)section\b[^>]*>/gi, '<$1div>');

  s = s.replace(/<\/?([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>/g, (m, name, attrs) => {
    const tag = name.toLowerCase();
    if (UNWRAP.has(tag)) return '';
    if (!KEEP.has(tag)) return ''; // 不认识的标签拆掉，保留内部内容
    const closing = m.startsWith('</');
    if (closing) return VOID.has(tag) ? '' : `</${tag}>`;
    if (tag === 'br' || tag === 'hr') return `<${tag}>`;
    if (tag === 'img') return renderImg(attrs);
    if (tag === 'a') return renderLink(attrs);
    if (tag === 'td' || tag === 'th') {
      const a = parseAttrs(attrs);
      const extra = ['colspan', 'rowspan']
        .filter(k => a[k] && /^\d+$/.test(a[k]))
        .map(k => ` ${k}="${a[k]}"`)
        .join('');
      return `<${tag}${extra}>`;
    }
    return `<${tag}>`;
  });

  for (let i = 0; i < 3; i++) {
    s = s.replace(/<(p|div|figure|blockquote|li|ul|ol)>\s*<\/\1>/gi, '');
  }
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

function renderPicture(rawHtml) {
  const caption = extractPictureCaption(rawHtml);
  const paragraphs = caption
    .split(/\n+/)
    .map(t => t.trim())
    .filter(Boolean)
    .map(t => `<p>${escapeHtml(t)}</p>`)
    .join('\n');
  const gallery = extractPictureImages(rawHtml)
    .map(src => `<figure><img src="${escapeAttr(src)}" alt="" loading="lazy"></figure>`)
    .join('\n');
  return [paragraphs, gallery].filter(Boolean).join('\n');
}

function renderImg(attrs) {
  const a = parseAttrs(attrs);
  const src = absoluteUrl(a['data-src'] || a['data-original'] || a['data-backsrc'] || a.src || '');
  if (!src) return '';
  return `<img src="${escapeAttr(src)}" alt="${escapeAttr(a.alt || '')}" loading="lazy">`;
}

function renderLink(attrs) {
  const href = absoluteUrl(parseAttrs(attrs).href || '');
  return href ? `<a href="${escapeAttr(href)}" target="_blank" rel="noopener">` : '<a>';
}

function parseAttrs(raw) {
  const out = {};
  const re = /([a-zA-Z_:][-\w:.]*)\s*(?:=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>`]+)))?/g;
  let m;
  while ((m = re.exec(raw || ''))) {
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return out;
}

function absoluteUrl(raw) {
  let u = decodeEntities((raw || '').trim());
  if (!u || /^data:/i.test(u) || /^javascript:/i.test(u)) return '';
  if (u.startsWith('//')) u = 'https:' + u;
  else if (u.startsWith('/')) u = 'https://mp.weixin.qq.com' + u;
  return /^https?:\/\//i.test(u) ? u : '';
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(s) {
  return escapeHtml(s);
}
