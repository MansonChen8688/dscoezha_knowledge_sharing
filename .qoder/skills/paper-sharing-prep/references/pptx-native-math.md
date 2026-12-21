# PPTX 原生公式（OMML）注入

现场 deck 里的数学必须是 PowerPoint 原生公式对象（Office Math / OMML），不是 Unicode 伪下标、
不是截图。伪文本在 12pt 卡片里会被读成 `Wq=0qwcdc`，讲者只能临场口头更正；截图不可编辑、放大发虚、
且失去 Cambria Math 的字形配对。

## 0. 硬前提：先跑守卫

```
node scripts/deck-guard.mjs --deck "<TOPIC>-sharing.pptx"     # 单份
node scripts/deck-guard.mjs --all 2026/sharing                # 全量矩阵
```

`HARD BLOCK` 表示包内有原生公式。此时 **禁止** 对该文件调用任何 office MCP 写入 + `save_document`
（`apply_ops` / `put_page` / `execute_slide_script` / `begin_deck` 复用同一路径）：MCP 的 pptx 读取器
只解析 `mc:Fallback`，它的草稿里一个公式都没有，保存即静默删除全 deck 的原生公式——包括用户手工做的。
只能在 OOXML 层改，用本目录脚本重打包。

其余 deck 若守卫显示 `eqs=0`，MCP 仍可正常写；但一旦注入过公式，就永久转为 OOXML 工作流。

## 1. PowerPoint 自己写出的线格式

逆向基准来自用户手工编辑过的 slide（PowerPoint 原生产物），改动本文件前先在真包里核对，不要凭直觉“优化”。

1. 行内公式 = `<a14:m><m:oMath xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math">…</m:oMath></a14:m>`，
   是同一个 `<a:p>` 里 `<a:r>` 的**兄弟节点**（不是子节点、不独占一段）。
2. 承载公式的整个 `<p:sp>` 包进 `<mc:AlternateContent xmlns:mc="…markup-compatibility/2006">`，
   `<mc:Choice xmlns:a14="…office/drawing/2010/main" Requires="a14">` 放带公式的形状，
   `<mc:Fallback>` 放**改写前的原形状**。两支必须复用同一个 `p:cNvPr id/name` 与同一个
   `a16:creationId` GUID，否则 PowerPoint 视为两个形状。Fallback 保留可读伪文本（PowerPoint 自己会清空或转图）
   是刻意的：老版本/其他阅读器仍能读出内容。
3. 每个 run：`<m:r><a:rPr lang="en-US" sz="宿主字号"[ b="1"][ i="1"]/><m:t>…</m:t></m:r>`。
   PowerPoint **不写** `<a:latin typeface="Cambria Math"/>`，加了反而与原生产物不一致。
   正体 run 在 `a:rPr` 之前插入 `<m:rPr><m:sty m:val="p"/></m:rPr>` 并去掉 `i="1"`（π τ λ 这样出现）。
4. 拉丁字母换成 Mathematical Alphanumeric Symbols：斜体大写 U+1D434+、斜体小写 U+1D44E+（`h`→U+210E）、
   粗体 U+1D468/U+1D482；数字、希腊字母、运算符（− · = | ≤）保持原字符。
5. 子元素顺序即 schema 顺序：`m:r` = rPr?, a:rPr?, m:t；`m:sSub`/`m:sSup` = *Pr, e, sub|sup；
   `m:f` = fPr, num, den；`m:d` = dPr(begChr, sep, endChr, ctrlPr), e；`m:nary` = naryPr(chr, limLoc, ctrlPr), sub, sup, e；
   `m:func` = funcPr, fName, e；`m:bar` = barPr(pos), e。每个 `*Pr` 以 `<m:ctrlPr>` 结尾，内含同一份 rPr。
   省略的参数槽（只写下限的 ∑、无指数的 `x`）**必须**留空交给构造器写 `<m:e/>`：`M.nary("Σ", sub, null, e)`、
   `M.sSup(base, null)`。传 `[]` 会产出 `<m:sup></m:sup>`，schema 非法，PowerPoint 打开即弹“修复此文件”。
6. 卡片排版纪律：密集正文卡用 `m:type="lin"`（a/b 同行）与 `m:limLoc="subSup"`（积分上下限不堆叠），
   否则行盒变高、卡片撑破边界。标题/大数字卡才用堆叠分式与 `undOvr`。

`scripts/omml.mjs` 已经把以上全部封成构造函数：`M.t/up/raw/sSub/sSup/frac/del/nary/fn/bar/acc/omml/wrap`。
`M.acc(inner, {chr})` 写 `m:acc`（默认 U+0302 帽号，`\u0307` 点、`\u20D7` 向量箭头）——deck 里的 b̂ / x̄ 现在是
`<a:t>` 里的组合附加符，转成公式时用 `m:acc` 表达，不要把组合符原样塞进 `m:t`：Cambria Math 对
"补充平面斜体字母 + U+0302" 不合成，帽号会掉（V2-SAM 实测 `𝑀̂` 掉帽，只能退回正体）。
`m:acc` 由 PowerPoint 自己摆附加符，基字母仍走数学字母。不要手写 OMML 字符串。

**定界符只允许圆括号来自 `m:d`**：`M.del` 的 `begChr/endChr` 落在 `m:dPr` 里，排在 `m:e` **之前**，
而 `flatAll` 不读它们（读了顺序也是 `((x` 而非 `(x)`）。`(`/`)` 恰好被 `asciiFold` 剥掉所以两侧都干净；
`[`、`]`、`‖` 不剥，写成 `begChr` 会让 Choice 少一个字符、审计必报漂移。
所以方括号范数、双竖线、集合花括号一律用 `M.raw("[")` / `M.raw("‖")` 落在 `m:t` 上（代价：定界符不随内容自动加长）。
`beta` 与 `β` 也**不等价**：把拼写改成希腊字母是改正文而不是改排版，`asciiFold` 刻意不折它，报漂移是对的——
要么照 deck 写正体单词，要么先改 MD/deck 文本再注入。

## 2. 工作流

```
node scripts/math-inject.mjs --deck <pptx> --scan --all      # 列出候选伪公式 run（带标签、字号、加粗）
node scripts/math-inject.mjs --deck <pptx> --dump            # 不过闸门的全文 run 清单（--slides 6,10 / --filter 收窄）
node scripts/math-inject.mjs --deck <pptx> --map <topic>/math-map.mjs            # 干跑，只打日志
node scripts/math-inject.mjs --deck <pptx> --map ... --out /tmp/x.pptx           # 写出副本
node scripts/math-inject.mjs --deck <pptx> --map ... --install --backup <bak>    # 备份后原位替换
node scripts/math-inject.mjs --deck <pptx> --verify                             # 事后审计
node scripts/pptx-diff.mjs --before <bak> --after <pptx>                          # 逐 part 爆炸半径
```

`--scan` 的闸门（长度、单位、`eqcite/refcite`）会**主动藏掉真公式 run**，所以映射不能只照它写：
先 `--dump` 拿全量正文，再对着 MD 的公式清单逐条判定。两者都先剥 `mc:Fallback`，否则注入过的 deck
会把改写前的副本再数一遍。

映射文件放在 topic 目录里（`2026/sharing/<L1>/<TOPIC>/math-map.mjs`），跟 REVIEW.md 同级，
这样 deck 可以从备份重建、审阅者能看到每条公式的 AST：

```js
export default (M) => ({
  jobs: [
    { part: "slide19", para: "Instant decode: score s(q", spans: [
        { find: "W(q) = ∫₀^q w(c) dc",
          nodes: [M.t("W"), M.del([M.t("q")]), M.raw("="),
                  M.nary("∫", M.raw("0"), M.t("q"), [M.t("w"), M.del([M.t("c")]), M.up("dc")])] },
        { find: "s(q, z) = ",
          nodes: [M.t("s"), M.del([M.t("q"), M.raw(","), M.t("z")]), M.raw("=")] },
    ] },
  ],
});
```

- `part`：`slideN`，**N 是 `ppt/slides/` 里的文件编号，不是放映页码**。包内若缺号（DepthMaster 无 `slide2.xml`、
  MetricAnything 无 `slide11.xml`、STAMP 无 `slide3.xml`）或 `presentation.xml` 的 `sldIdLst` 顺序与文件名不一致，
  两者就会错位；`--scan` 与 `deck-guard` 打印的 `pN`/`N:k` 同样是文件编号。写映射前先对一次
  `sldIdLst`（或该页自带的 `N / total` 页脚），把结论写进映射头注释，否则 REVIEW 里的"第几页"是错的。
- `para`：定位用**短且唯一**的正文片段，**按原文逐字匹配**（`p.text.includes(job.para)`，不做折叠），
  所以定位串里不能出现 deck 没有的字符：deck 写 `L_E` 就不能用折叠后的 `LE`，deck 用预组合 `ŝ`（U+015D）
  就得照写或绕开。命中 0 个或 ≥2 个段落即报错跳过，绝不猜。
- `spans[].find`：段内要替换成公式的原文；脚本按字符映射跨越 `<a:r>` 边界，继承该字符原 run 的 `sz`/`b`。
- 同段多个 `span` 按 `find` 出现顺序前移游标：`full.indexOf(find, cursor)`，命中后 `cursor` 跳过这段。
  因此**重复的 `find` 不会被拒绝，而是命中后一处**——一段里有两个 `h_i` 要转时，就写两条同 `find` 的 span，
  顺序必须与正文一致；写反了会把公式安到错误的位置上。
- 含 `<a:fld>`（页码/日期域）的段落不动，改了会让域失效。
- 同一 shape 只包一次 `AlternateContent`；已注入（**该段内**出现 `<a14:m>`）则跳过该段。段所在形状若已被上一轮包过，脚本只重写 `<mc:Choice>` 里的那一段，
  `<mc:Fallback>` 保持"本轮注入前全文"——这样 Choice/Fallback 逐字符审计仍然成立，多轮补注入不需要先解包回滚。
- **映射文件必须累积全部轮次**，不能一轮覆盖一次。`math-map.mjs` 是"deck 可从 `_bak` 重建 + 审阅者能看到每条公式 AST"
  的唯一凭据；StartLux-Decision 现在只留了最后一轮（映射跑出 13 条，包内实际 46 条），已经破坏了这个契约，
  新 topic 不要重复。多轮就写进同一个 `jobs` 数组（或改名 `math-map-vN.mjs` 并在 REVIEW 列出施加顺序）。
- **含用户手工编辑的 deck 禁止"从备份重建"**。重建 = 用映射覆盖整包，手做的公式与正文一起没了（StartLux 第 16 页）。
  这类 deck 只做增量注入。真要重建，先证明"映射跑 `_bak` 的输出与现场 deck 逐 part 哈希相同"
  （`changed parts (0)` 即无人工改动），MoLT 第二轮就是这么确认后才动手的。

## 3. 转换边界（哪些不改）

判定顺序：先看是不是引用/单位/排版符号，再看是不是可求值的表达式。

| 保持纯文本 | 转原生公式 |
| --- | --- |
| `Eq. 3–4`、`Fig. 5`、`Table 2`、`Sec. 4` 一类文献引用 | `W(q) = ∫₀^q w(c)dc`、`∂E[s]/∂q = w(q)·(π − q)` |
| `1024 × 1024`、`4B/27B`、`0.08–0.58 s`、`98ms`、`93.9%` | `s(q, z)`、`x_t = F(q_t, past, now, future)`、`c_t < η` |
| 装饰性分隔符 `Part 2 · Instant`、`Q1 · `、正文箭头 `blocker → mechanism` | 带下标/上标/分式/积分/求和/范数/期望的表达式 |
| 代码与文件名 `check_deck`、`save_document`、`Q4_K_M` | `B = 3,072`、`λ = 10⁻⁴` 这类符号=值 |

灰色地带按“讲者会不会在台上指着它念数学”决定：会 → 公式；只是数字或名字 → 文本。
表格行里的 `B = 512` 一类参数标签，若同页已有公式则一并转，避免同页两种体例。
`--scan` 的标签（`supsub/mathletter/operator/relation/call/underscore/caret/product/arrow`）只是筛子，
最终判断由作者对照 MD 的公式清单做，**不要**批量无脑注入。

**根号是已知缺口**：`omml.mjs` 没有 `m:rad` 构造函数（PowerPoint 的根式是
`<m:rad><m:radPr><m:degHide m:val="1"/><m:ctrlPr>…</m:ctrlPr></m:radPr><m:deg/><m:e>…</m:e></m:rad>`，
根号字形不在任何 `m:t` 里）。现在把 `√` 作为字面 run 写进 `m:t`（V2-SAM 的 `√D_e` 就是这样），
代价是没有横线、`√D_e` 会被读成 `√D` 再下标。要上真根号，必须先给 `asciiFold` 加 U+221A 折叠、
给 `flatAll` 加 `m:radPr` 分支，否则审计会把 Choice 少掉的 `√` 报成吞字——这两处一改就是全批次重跑，
不要为了一个根号单独改。`<a:tbl>` 里的伪公式转不了——注入器只包 `<p:sp>`，而把 `<p:graphicFrame>` 包进
`AlternateContent` 没有实测过，静默丢整张表的风险大于收益。这类 run 在 REVIEW.md 里按"未做（表格内）"记原因，
不要为了清零而手改 XML。花括号 `{}` 已从 `asciiFold` 剥掉（和 `()` 同理：它们是伪文本里的语法，
写成 `m:d` 的 `begChr/endChr` 不会落在 `m:t` 上），所以集合式与 `\{...\}` 式子可以正常转。

## 4. 验证清单（脚本自动跑，缺一不可）

1. 每个 `.xml/.rels` part 用标签栈检查器解析；不合法即中止，绝不写出。
2. 重打包后 `readPackage` 回读逐字节比对（`pptx-zip.mjs` self-check），条目顺序沿用原包。
3. 逐页 `<m:oMath>` 计数；未点名页面必须与注入前完全一致（原位安装还要求整页字节相同）。
   用 `scripts/pptx-diff.mjs --before <bak> --after <deck>` 取证：`changed parts` 必须恰好等于映射里点名的
   `slideN.xml`，条目顺序 `order identical: true`，其余 part 逐字节不变——这是"没顺手改掉别的内容"的唯一硬证据。
4. 对每个被包的 shape，把 Choice 与 Fallback 的 `<a:t>`/`<m:t>`/`<m:chr>` **按文档顺序**展平，
   数学码位折回 ASCII 后必须相等——这条抓“吞字/重字”。`m:chr` 只在父节点是 `m:naryPr` 时入流：
   那是 `∫ ∑ ∏` 唯一的落点，漏读会把积分号误报成 Fallback 多余字符；而 `m:accPr` 的帽号排在 `m:e` 之前、
   Fallback 的 `b̂` 却是基字母后跟组合符，一并入流会造出莫须有的“字符顺序漂移”。
   配套地，`asciiFold` 把 U+0300–036F / U+20D0–20DC / U+FE20 全部折空。**因此本审计不能证明附加符还在**，
   那一格由 §4.8 的 proof sheet 负责。**折叠还会吃掉空格**（`asciiFold` 先 `replace(/\s+/g,"")`），
   所以"公式里漏了 `, ` 的空格""两个 run 之间少了一个空格"这类问题审计看不见——STAMP 的元组
   `M.raw(",")` 丢掉逗号后空格就是这么溜过去的，只有 proof PNG 暴露出来。带逗号/分隔符的定界内容
   写完必须看图，或直接把空格写进 `M.raw(", ")`。
   另一处审计管不到的退化：`rewriteParagraph` 把 span 之间的正文按**第一个字符所在 run 的 `rPr`** 重新合成单 run，
   目标段落若是混合排版（加粗引导词 + 常规正文），引导词的粗体会被抹平。单 run 段落无影响；
   拿不准就先确认该段只有一个 `<a:r>`，否则换一段做定位。
5. `--install` 要求 `--backup`，备份已存在即拒绝；安装后从磁盘再读一次公式总数。
6. 在该轮 `REVIEW.md` 记录末尾写机器可读基线：`<!-- baseline: slides=30 media=30 eqs=42 notes=30 -->`，
   四个数取包内实际（`deck-guard.mjs --deck <pptx>` 直接给出）。公式数只写"我注入了几个"不够，
   必须包含用户手作的，否则下一轮漂移对不上。
7. `validate-sharing.mjs --topic <dir>` 里三条 deck 门禁必须如实处理：`EQ` 报残留伪公式 run 与
   Choice-only 危险；`DENSITY` 报注入后可能被顶开的密集页；`BASELINE` 比对记录与真实包。
   `OK BASELINE` 是"这一版交付物确实还带着这些公式"的可复查证据。
8. `math-proof.mjs --deck <pptx> --out <dir>` 把包内每条 `<m:oMath>` 反解成 MathML，用 headless
   Edge/Chrome 出 PNG。这是**独立解析器**：注入用的 `omml.mjs` 与看图用的 MathML 转换是两条实现，
   两边都对上才说明结构没写错（漏 `mrow` 会让 `<mfrac>` 把第二个 run 当分母，`<math>` 根缺失会让
   公式全部躺平在基线上）。逐张看：算子有没有少、上下标位置、`← ⊙ ‖ ′` 这类符号有没有缺字。

公式**内容**至此有图可证；**版式**没有：本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里重排，
不能证明"公式在 12pt 卡片里没有把行高顶出去"。这一条仍是结构性论证，必须在 REVIEW.md 写明并请用户
在 PowerPoint 里眼看指定页。
不要用 `OMML2MML.XSL` 验证：.NET XSLT 1.0 按 UTF-16 code unit 切字符串，任何含斜体数学字母
（补充平面字符）的片段都会抛 `The surrogate pair is invalid`，与 XML 正确性无关。

## 5. 已踩过的坑

- 正则字符类里写 `\u1D434` 会被解析成 `\u1D43` + 字面量 `4`，造出覆盖全部大写字母的隐式区间；
  要么 `[\uD835][\uDC00-\uDDFF]`，要么带 `u` 标志用 `\u{1D434}`。
- 用 PowerShell `Compress-Archive` 重打包会写出反斜杠条目名，Office 直接判损坏；只用 `pptx-zip.mjs`。
- 把 `<p:sp>` 之外的节点（如 `<p:spTree>`）包进 `AlternateContent` 会静默丢形状；只包 shape。
- 同一个 shape 包两次非法；`altRanges()` 已挡，但改脚本时别绕过。
- 用户手工编辑过的页默认排除在批量注入之外，除非他点名。
- Windows 下 `await import(path.resolve(map))` 抛 `Received protocol 'e:'`——动态 import 只吃 URL，必须 `pathToFileURL(...).href`。
- `for (const {a,b} of someMap)` 迭代的是 `[key,value]`，解构出来全是 `undefined`；要 `someMap.values()`。
- 自写的 XML 标签栈检查器必须区分 `</x>` 与 `<x/>`：把 `/x` 当开标签会让**任何**真实包被判为非法。
- `m:r` 的 `<a:rPr>` **不继承**相邻普通 run 的颜色；不复制宿主 `<a:solidFill>` 时公式会退回主题色，
  和同一张卡片里的正文不是一个颜色。宿主 run 没写颜色时退而取同段任一 run 的 solidFill。
- 跨坐标系切 XML 是这类手术最容易犯的错：`seg = xml.slice(group.start, …)` 之后再用绝对坐标 `off/limit` 去切 `seg`，第一个组恰好从 0 开始所以测不出来，
  第二个组起全部错位。要么统一从 `xml` 切，要么所有偏移都先减 `group.start`。
- `ppt/media/` 在 PowerPoint 自己写的包里是一条**零字节目录条目**：按 `startsWith("ppt/media/")` 数会多 1，和 validate-sharing 的 BASELINE 对不上。
  两处统一用 `^ppt/media/[^/]+$`；`deck-guard.mjs --deck` 现在直接打印可复制的 `baseline: slides=… media=… eqs=… notes=…`，不要靠别的工具凑这四个数。
- `--scan` 是筛子不是清单：>220 字符的长 run 被长度闸门挡掉，`eqcite/refcite` 会把"卡片标题写着 Eq. 4、正文正是那条公式"的 run
  一起拒掉（JevRSI 的 `c_k`、DepthMaster 的 `L_CCL` 段都因此漏筛），双字/黑板体（𝟙、𝔼）在 `asciiFold` 里没有折叠规则，写进公式会让 Choice/Fallback 审计报多余字符。
  实测到的其它漏/误：单位闸门只列了 `GHz|MHz`，`16 kHz × 0.16 s = 2,560` 被当公式候选而 `160 ms = …` 被当单位放过；
  `product` 要求 `×` 前有字母，`75×d` 看不见；`h*`、`M'`（星号/撇号）不触发任何信号；
  反过来 `·` 分隔的装饰性小圆点、`V²-SAM` 这类品牌上标、散文里的 `=`（`Readout = the state…`）会大量误报——
  这三类都要回到 MD 的公式清单人工补一遍（或保持原字符，如把 `𝟙` 写成 `1`），
  残留数写进 REVIEW 时按"误报/表格内/刻意留"分类，别让人以为还有公式没做。
- `math-proof.mjs` 只看结构，不看 `m:type="lin"`：线性分式在 proof sheet 里仍画成堆叠式。**这不是 deck 的缺陷**，
  PowerPoint 会按 `m:type` 排成一行；反过来说，proof sheet 也不能替你证明行高没被顶开。
- 统计伪公式/正文字数前必须先删掉 `mc:Fallback`：Fallback 里保留的是改写前的原文本，
  一起计数会让"注入完成"的 deck 看起来比注入前更糟（曾出现 17→24 的假增长）。
