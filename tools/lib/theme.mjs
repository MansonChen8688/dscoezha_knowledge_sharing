// 默认阅读样式：自包含、无外部依赖、支持深色模式。
// 想换风格时用 --theme <file.css> 传入自己的 CSS，或直接改这个文件。

export const DEFAULT_CSS = `
:root{--fg:#1f2328;--muted:#6b7280;--bg:#fff;--soft:#f6f8fa;--line:#e5e7eb;--accent:#2563eb}
@media (prefers-color-scheme:dark){:root{--fg:#e6e6e6;--muted:#9ca3af;--bg:#16181c;--soft:#1f2329;--line:#2f333a;--accent:#60a5fa}}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--fg);font:17px/1.8 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif}
article{max-width:720px;margin:0 auto;padding:40px 20px 72px}
header{border-bottom:1px solid var(--line);margin:0 0 32px;padding:0 0 20px}
h1{font-size:1.6em;line-height:1.4;margin:0 0 12px}
.meta{color:var(--muted);font-size:14px;display:flex;gap:16px;flex-wrap:wrap}
.meta a{color:var(--accent);text-decoration:none}
.meta a:hover{text-decoration:underline}
.content p{margin:0 0 18px}
.content h1,.content h2,.content h3,.content h4,.content h5,.content h6{line-height:1.4;margin:32px 0 12px}
.content h2{font-size:1.35em}
.content h3{font-size:1.15em}
.content img{max-width:100%;height:auto;display:block;margin:20px auto;border-radius:6px}
.content figure{margin:20px 0;text-align:center}
.content figcaption{color:var(--muted);font-size:13px;margin-top:6px}
.content blockquote{margin:20px 0;padding:2px 16px;border-left:3px solid var(--line);color:var(--muted)}
.content pre{background:var(--soft);padding:14px 16px;border-radius:8px;overflow:auto;font-size:14px;line-height:1.6}
.content code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;background:var(--soft);padding:.15em .35em;border-radius:4px;font-size:.92em}
.content pre code{background:none;padding:0}
.content table{border-collapse:collapse;width:100%;margin:20px 0;font-size:15px;display:block;overflow-x:auto}
.content th,.content td{border:1px solid var(--line);padding:8px 10px;text-align:left}
.content th{background:var(--soft)}
.content ul,.content ol{padding-left:1.4em;margin:0 0 18px}
.content li{margin:4px 0}
.content hr{border:none;border-top:1px solid var(--line);margin:32px 0}
.content a{color:var(--accent);text-decoration:none}
.content a:hover{text-decoration:underline}
`.trim();
