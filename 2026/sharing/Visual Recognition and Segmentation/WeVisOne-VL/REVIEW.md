# REVIEW — WeVisOne-VL 分享备课审阅

- 论文：*WeVisOne-VL: Unified Visual Perception from Objects to Pixels*（arXiv:2610.31329v2 [cs.CV], 24 Oct 2026）；WeChat Vision, Tencent Inc.；Tianming Liang\*, Junyi Pan\*, Yuxi Li\* 等。
- 本地 PDF：[arxiv-2610.31329.pdf](../../../../papers/arxiv-2610.31329.pdf)（36 页，含 Appendix A/B，全部纳入清点）。
- 目录条目：`2026/Knowledge-Sharing-Catalog.md` 第 119 行（#79，2026-11-18，Agent穿越数字之门）；Apache-2.0 仅见目录条目，PDF 内未写许可证（记为“目录来源，PDF 未确认”）。
- 博客归档：[uVZiO1mvczDDvF8F8r8Mzg.md](../../../articles/uVZiO1mvczDDvF8F8r8Mzg.md)，只作线索；所有数字与结论均回 PDF 渲染页逐项核对。
- 交付物：`WeVisOne-VL-zh.md`、`WeVisOne-VL-en.md`、`WeVisOne-VL-sharing.pptx`、`assets/`（8 张原图紧裁 + 4 对双语 SVG）。

## 原文全量清点

清点方法：`pdftotext -layout` 全量文本 + 36 页逐页渲染（150/200/300 dpi）核对图表与附录；PDF 旧式字体导致部分文本提取乱码，所有表格数值以渲染页为准。下表覆盖 p1–p36 全部图、表、公式、章节与附录。

| 位置 | 类型 | 内容 | 证据作用 | 落点 |
| --- | --- | --- | --- | --- |
| p1 Fig. 1 | 原图 | Teaser：Object-level（检测/指代/计数/点/OCR）与 Pixel-level（指代分割/抠图）八格对照，标题 WeVisOne-VL | 总览与卖点 | MD 核心洞察；slide 2；`src-fig1-teaser.png` |
| p1 摘要 | 文本 | 统一感知 VLM：坐标 token + `<OBJ>` 触发 9.6M 像素解码器；声称评测 30+ benchmarks | 问题与主张 | MD 元信息；REVIEW |
| p2 Sec. 1 | 文本 | 动机：统一“看什么/指谁/在哪/像素边界”；三项贡献：Data Engine、Model Design、Training Pipeline | 路由依据 | MD 前因后果；REVIEW 路由 |
| p3 Fig. 2 | 原图 | WDE 数据引擎：概念发现→检测标注→指代标注→掩码→难例/None→抠图数据→反馈闭环 | 数据机制 | MD 模块 3；slide 10；`src-fig2-data-engine.png` |
| p3–4 Sec. 2.1–2.3 | 文本 | 知识图谱（Wikipedia+WordNet）；GRIT/CC3M/LAION/SA-1B；SAM3+自研 DINO 式 OV 检测器 + Qwen3-VL 复核；SAM3 Agent 生成指代表达 | 数据机制 | MD 模块 3 |
| p5 Sec. 2.4–2.5 | 文本 | SAM2 掩码继承框查询；难负例按全图复核（如 “red car”→“blue car”），空目标集= None；难负例=复核后当前模型仍预测的负例 | 拒答机制 | MD 模块 1/3；Claim C3 |
| p5–6 Sec. 2.6 | 文本 | 抠图数据引擎：BiRefNet+MatAnyone2；7 条接受准则（τ=0.5，面积≥8，IoU(B,S)≥0.5，覆盖≥0.5，前景精度≥0.8，面积比∈[0.5,2]，框 IoU≥0.7，质心偏移≤0.15×对角线）；连通域≥0.01 且≥10% 重叠 dilated S，不裁 alpha；IoU(M≥τ,S)≥0.9 回退 MatAnyone2；标注器在冻结 SAM2.1-Base+ 上训练 | 抠图数据机制 | MD 模块 3；Claim C4/C6 |
| p6 Sec. 2.7 | 文本 | 训练反馈：区分模型误差与监督误差；评测集隔离 | 数据闭环 | MD 模块 3 |
| p7 Sec. 3.1 + Fig. 3 | 原图/文本 | 统一 token 语法：坐标 `<0>`–`<1000>`，`<ref>`/`<box>`/`<point>`/`<OBJ>`，`None`；七类任务格式 | 任务统一机制 | MD 模块 1；slide 4；`src-fig3-task-formats.png` |
| p8 Sec. 3.2 + Fig. 4 | 原图/文本 | 像素解码器总览：Visual Feature Adapter → Box-guided Query Decoder → Instance-Conditioned Dense Prediction；9.6M 参数 | 核心机制 | MD 模块 2；slide 5；`src-fig4-pixel-decoder.png` |
| p8 Eq. 1–2 | 公式 | $X_l^{(0)}=W_l F_l$，$E_l=P_{2D}+e_l$；$\bar X_l^{(t)}=\mathrm{LN}(X_l^{(t)}+\mathrm{PWConv}_t(\mathrm{GELU}(\mathrm{DWConv}_t(X_l^{(t)}+E_l))))$，$X_l^{(t+1)}=\mathrm{LN}(\bar X_l^{(t)}+\mathrm{FFN}_t(\bar X_l^{(t)}))$；记忆 $M\in\mathbb{R}^{L H_p W_p\times d}$ | 适配器机制 | MD 模块 2；图 1/3 SVG |
| p9 Sec. 3.2.2 | 文本 | 查询来自 `<OBJ>` 隐状态 $q_i=W_h h_i$，$p_i=\mathrm{MLP}(\gamma(b_i))$；自注意力 Q,K=$q_i+p_i$，V=$q_i$；6 个可变形块；参考框 $r_i=[c_x,c_y,w,h]=[(x_1+x_2)/2,(y_1+y_2)/2,x_2-x_1,y_2-y_1]$ | 查询机制 | MD 模块 2；`fig3-obj-bridge` SVG |
| p9 Eq. 3–8 | 公式 | Eq. 3 多级融合 $G_l$；Eq. 4 $P=\mathrm{Up}(G_1)+\mathrm{CNN}(I)$；Eq. 5 $[k_i,\beta_i]=\mathrm{MLP}(\tilde q_i)$，$M_i=k_i P+\beta_i$；Eq. 6–8 三级 coarse-to-fine，$M_i^{(j)}=\mathrm{Interp}_j(M_i^{(j-1)})+\mathrm{Conv}_{1\times1}(F_i^{(j)})$；输出 $A_i=\mathrm{Sigmoid}(M_i^{(3)})$ | 掩码头机制 | MD 模块 2；图 3 SVG |
| p10 Sec. 4 + Table 1 | 表/文本 | 训练数据环：SFT-S1 90.2M，SFT-S2 40.5M，分割预热 250M（Public 37.3%/WDE 62.7%），SFT-S3 41.8M，抠图微调 130M（Public 0.2%/WDE 99.8%），RL 178K | 课程与数据口径 | MD 模块 4；slide 15 |
| p10–11 Sec. 4.1 | 文本/公式 | S1 冻结视觉/投影只训 LLM；S2 全解冻 64–1,960 visual tokens、≤500 框；Eq. 9 $L_{seg}=20L_{focal}+L_{dice}$；预热 250M、100K steps；Eq. 10 $L_{joint}=L_{NTP}+10L_{seg}$；Eq. 11 $L_{mat}=200L_{l1}+5L_{grad}+50L_{lap}+L_{hard}$；LoRA r=128 | 训练机制 | MD 模块 4；`fig4-training-reward` SVG |
| p11 Sec. 4.2 + Eq. 12–13 | 文本/公式 | 混合任务 RL：Eq. 12 $U(x)=4\mu_x(1-\mu_x)\sigma_x$；筛 ~140K + 定向补充 → 178K；GRPO G=8，Eq. 13 $r_i=2\sum_{(\hat b,b)\in M_i}\mathrm{IoU}(\hat b,b)^3/(N_{gt}+N_{pred})$；类别内匈牙利匹配 | RL 机制 | MD 模块 4；slide 11 |
| p12 Table 2 | 表 | 目标检测与密集检测 F1（0.5/0.95/Mean）：COCO、LVIS、Dense200、VisDrone | 主结果 | MD 总账；slide 8/14 |
| p13 Table 3 | 表 | 指代检测 F1 Mean 与拒答率（%）：RefCOCOg、WeRef-Bench、PR-Bench 等 7 列 | 主结果/拒答 | MD 总账；slide 8；图 2 SVG |
| p13 Table 4 | 表 | 计数精确匹配：CountQA、PixMo-Count、CLOC、KubriCount、MixCount | 主结果 | MD 总账；slide 3/8 |
| p14 Table 5 | 表 | 指向：PointBench、PixMo-Points、COCO、LVIS、Dense200、VisDrone | 主结果 | MD 总账；slide 14 |
| p15 Table 6 | 表 | OCR F1（0.5/0.95/Mean）：HierText、ICDAR2015、TotalText、SROIE | 主结果 | MD 总账；slide 14 |
| p15 Table 7 | 表 | 指代分割：RefCOCO 系列 cIoU、ReasonSeg gIoU、Ref-ZOM cIoU/拒答 | 主结果 | MD 总账/模块 2；slide 9/14 |
| p16 Table 8 | 表 | 抠图（MAD/MSE/Grad/Conn/SAD ×10³）：P3M-500-NP、AM-2K、PPM-100 框提示；WeRefMat 类别/指代 | 主结果 | MD 总账/模块 2；slide 9；图 2 SVG |
| p17 Fig. 5 | 原图 | 通用/密集检测定性对比（elephant 等密集场景；GT/Rex-Omni/LocateAnything/本文） | 定性证据 | MD 总账；slide 14 提及（未嵌入，因已选 Fig. 7/10/11/12） |
| p18 Fig. 6 | 原图 | 指代检测定性对比（含人物方位描述） | 定性证据 | MD 模块 1 文字引用；backup slide 14 |
| p19 Fig. 7 | 原图 | 计数定性对比：GT 4/13/10/42 vs Rex-Omni 8/25/56/537 vs LocateAnything 1/24/21/146 vs 本文 4/13/10/42 | 计数卡点 | MD 问题现场/模块 1；slide 3；`src-fig7-counting.png` |
| p20 Fig. 8 | 原图 | 指向定性对比（心形气球、对视两人、仰头猪） | 定性证据 | MD 模块 1 文字引用 |
| p21 Fig. 9 | 原图 | OCR 定性对比（弯曲店招、小票、密排说明书） | 定性证据 | MD 模块 1 文字引用 |
| p22 Fig. 10 | 原图 | 指代分割定性（灰发女士、垂耳狗、木箱花瓶、左起遥控器、火烈鸟/鹿）：第 5 行本文输出 “No output” 拒答 | 定性/拒答 | MD 模块 2；slide 13；`src-fig10-referring-seg.png` |
| p23 Fig. 11 | 原图 | 框提示抠图定性：兔须、骆驼毛、碎发、围裙 logo 孔洞（SAM2-Matting 漏）、卷发 | 抠图卡点 | MD 问题现场/模块 2；slide 9；`src-fig11-box-matting.png` |
| p24 Fig. 12 | 原图 | 文本提示抠图定性（鸡、冰山、黑衣人群、Daikin 气球） | 抠图定性 | MD 模块 2；slide 13；`src-fig12-text-matting.png` |
| p25 Fig. 13 | 原图 | Grounded captions 中交错 `<ref>`/`<box>` 示例 | 语法落地 | MD 模块 1 文字引用（未嵌入） |
| p25–26 Sec. 7 | 文本 | 相关工作总结（统一感知 VLM、指代分割、抠图） | 定位 | MD 前因后果/导师视角 |
| p26 Sec. 8 | 文本 | 局限：通用能力可能退化、无 CoT（效率）、单轮预测、真实场景模糊指令、评测集干净 | 边界 | MD 局限；Claim C6 |
| p26 Sec. 9 | 文本 | 结论与未来工作 | 收束 | MD 收束 |
| p27–33 References | 文本 | 参考文献 117 条 | 背景索引 | 不落位 |
| p34 Sec. A.1 + Table 9 | 表 | 各阶段样本量汇总：SFT-S1 90.2M，SFT-S2 40.5M，Seg warm-up 250M，SFT-S3 41.8M，Matting 130M，RL 178K | 口径核对 | MD 模块 4；slide 15 |
| p34–35 Sec. A.2 + Table 10 | 表 | 分割池 Public 171.4M + WDE 288.4M；抠图池 Public 0.3M + WDE 129.8M | 数据口径（与 Table 1 环形比例口径不同） | MD 模块 4；slide 15 |
| p35 Sec. A.3 | 文本 | RL 数据：不确定度筛选 ~140K + 定向框/点补充 → 178K；任务配比 | RL 数据 | MD 模块 4；slide 11 |
| p35 Sec. B.1 + Table 11 | 表 | 超参：S1/S2/S3/RL 可训模块、学习率、warmup、steps（13,000 / 8,995 / 9,062 / 593）、序列长度、visual tokens、token budget、分布式策略；AdamW wd 0.01（S1/S2），warmup/matting wd 0.05 | 复现 | MD 模块 4；slide 11/15 |
| p36 Sec. B.2 | 文本 | 预热后只保留 decoder + `<OBJ>` embedding；S3 每序列 24 个 `<OBJ>`；梯度范数 5.0、BF16、DDP | 复现 | MD 模块 4 |
| p36 Sec. B.3 | 文本 | RL 奖励细节：分割/抠图 RL 只用框奖励，无 mask/alpha 奖励；负样本仅在模型不预测对象时得 1；OCR 用转写奖励 | RL 边界 | MD 局限/模块 4；Claim C6 |

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明什么 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 一套坐标 token 语法（`<0>`–`<1000>`、`<ref>/<box>/<point>/<OBJ>`、`None`）让单个 VLM 完成检测、指代、计数、指向、OCR、分割、抠图七类任务，并在多项基准上超过同规模 VLM 与定位专用模型 | 直接证据（结果）/间接证据（机制归因） | Table 2–8（p12–16），Fig. 3（p7），Sec. 3.1（p7） | 统一接口可行；同一 checkpoint 在 30+ 基准上有竞争力（COCO Mean 57.1 vs Qwen3-VL-4B 48.7；Dense200 71.3 vs 15.2；CountQA 57.1 vs 29.2；OCR HierText Mean 39.0 vs 22.7；PointBench 71.9 vs 69.9） | 没有隔离 token 语法 vs 数据 vs 训练的消融；对比方法未做等数据/等算力重训；WeRef-Bench/WeRefMat 为自建基准；部分列仍落后（如 RefCOCOg 拒答/精度个别项与 LocateAnything 接近） | 模块 1；总账表 | slide 4、slide 8、slide 14 |
| C2 | 9.6M 像素解码器以 `<OBJ>` 隐状态 + 预测框为查询、以预合并多层 ViT 特征为记忆，通过共享像素图 $P$ 与动态掩码头为每个实例生成掩码/alpha，使 2B/4B 统一模型在指代分割与抠图上超过专用或级联方案 | 直接证据（结果）/间接证据（模块因果） | Fig. 4（p8），Eq. 1–8（p8–9），Sec. 3.2，Table 7（p15），Table 8（p16） | 轻量解码器路径可行：RefCOCO 4B 81.4/84.5/80.1；P3M MAD 6.6（2B）/7.3（4B）vs SAM2-Matting(SAM3) 15.4；PPM-100 5.3/6.1 vs 10.8；WeRefMat Referring 9.8 vs 23.0 | 未报告逐组件消融（适配器/查询解码器/精修头各自贡献未知）；未报告延迟/FLOPs/显存；非等参数量对比；2B 在 P3M 与 PPM-100 上反超 4B（6.6 vs 7.3；5.3 vs 6.1），原因未解释 | 模块 2；总账表 | slide 5、slide 6、slide 7、slide 9、slide 13 |
| C3 | 显式 `None` 与空目标集监督让模型在目标不存在时拒答，拒答率大幅高于通用 VLM 与定位专用模型 | 直接证据（行为）/间接证据（来源归因） | Sec. 2.5（p5），Table 3（p13），Table 7（p15），Fig. 6（p18），Fig. 10（p22） | 行为差异真实且幅度大：RefCOCOg-Rej 4B 67.4 vs LocateAnything-3B 0.6 / Rex-Omni-3B 0.5 / Qwen3-VL-4B 18.8；WeRef-Bench 96.4 vs 73.0；PR-Bench 52.6 vs 10.8；Ref-ZOM 拒答 86.0 vs 0.3–41.9；Fig. 10 第 5 行输出 No output | 无“移除难负例/None 监督”的消融，不能证明增益来自数据引擎哪一环；WeRef-Bench 自建（2,880 条中英 query）；Ref-ZOM 上 2B cIoU 73.4 高于 4B 72.2，拒答与正确性存在权衡的可能 | 模块 1；总账表 | slide 8、slide 13 |
| C4 | 同一 `<OBJ>` 路径用于框/文本提示抠图时，在细结构与半透明区域上优于 SAM2-Matting 与“MLLM+SAM2-Matting”级联 | 直接证据（对比）/边界受限 | Sec. 2.6（p5–6），Sec. 5.1.7（p15–16），Table 8（p16），Fig. 11（p23），Fig. 12（p24） | 端到端抠图路径在 P3M-500-NP、AM-2K、PPM-100 及 WeRefMat 上 MAD 明显更低（类别 16.4 vs 80.7；指代 9.8 vs 23.0）；定性可见围裙孔洞、兔须、卷发等细节 | WeRefMat 自建；抠图语料 99.8% 来自 WDE 伪标签（BiRefNet+MatAnyone2+标注器），无“伪标签 vs 专家标注”定量对比；RL 阶段没有 alpha 像素奖励（Sec. B.3）；2B/4B 表现不一致 | 模块 2/3；总账表 | slide 9、slide 13 |
| C5 | WDE 规模（>100M 图、~3.6B 框）、三段课程（S2 放开 1,960 visual tokens 与 ≤500 框、S3 联合 token-像素训练）与混合任务 RL（不确定度筛选 178K + IoU³ 匈牙利奖励）共同伴随密集检测/计数/拒答能力提升 | 间接证据（讲者推断） | Sec. 2（p3–6），Sec. 4（p10–11），Table 1（p10），Table 9–11（p34–35），Fig. 2（p3），Eq. 9–13（p10–11） | 描述性共存：这些训练设计与密集/拒答指标的大幅领先出现在同一模型上；可作为后续复现实验的假设 | 原文对数据引擎、课程阶段、联合损失、RL 设计均未做消融；不能把整体提升归因到任一组件；无法区分数据规模与训练配方各自贡献；Table 10 池大小（171.4M/288.4M/129.8M）与 Table 1 阶段环不是同一口径 | 模块 3、模块 4 | slide 10、slide 11、slide 15 |
| C6 | 代价与边界：RL 只优化框、无像素质量奖励；不支持 CoT；单轮预测；通用能力可能退化；真实模糊指令未验证；核心数据与部分基准不可外部复现；2B/4B 排序不稳定 | 直接证据（作者自述与附录） | Sec. 8（p26），Sec. B.3（p36），Table 8（p16），Sec. 2.6（p5–6），Table 1（p10） | 作者明确承认的局限与已测到的边界数字（2B 反超、99.8% 抠图数据来自 WDE） | “通用能力退化”只有定性表述、无通用 benchmark 表；缺 CoT 的代价未量化；无推理延迟；许可证仅目录标注 Apache-2.0 | 局限/复现/风险；总账 | slide 12、slide 14、slide 15 |

## 论文类型路由

- 主导类型：新机制/新模块
- 次导类型：系统/效率（仅以 9.6M 解码器参数量为据，**无 latency/FLOPs/显存数据**，故只作次导，不作主线）
- 路由理由：Intro（Sec. 1, p2）把贡献写成“Data Engine + Model Design + Training Pipeline”，核心新颖点是把像素级输出压进 VLM 的 token 语法（`<OBJ>`）并接一个 9.6M 解码器（Sec. 3.2, Fig. 4），属于“新机制/新模块”主导；论文不是新 benchmark（WeRef-Bench/WeRefMat 是配套自建）、不是新损失（Eq. 9–13 是常规 focal/dice/L1/Laplacian/GRPO 组合）、也不是纯实证（无消融），因此按“卡点 → 机制 → 因果 → 证据”讲。
- 证据入口：机制 Sec. 3.1 + Fig. 3（p7）与 Sec. 3.2 + Fig. 4 + Eq. 1–8（p8–9）；数据 Sec. 2 + Fig. 2（p3–6）+ Table 1（p10）；训练 Sec. 4 + Eq. 9–13（p10–11）+ Tables 9–11（p34–35）；结果 Tables 2–8（p12–16）与 Fig. 5–13（p17–25）；边界 Sec. 8（p26）+ Sec. B.3（p36）。
- 故事线：Hook（一张图七类任务/一个 9.6M 数字）→ 问题现场 F1/F2/F3（无像素输出、密集/计数崩、不懂拒答）→ 核心洞察（`<OBJ>` 两段式：VLM 决定指谁在哪，小解码器画像素）→ 模块 1/2/3/4 四拍 → 总账与代价 → 边界 → 收束（3 个可证伪问题）。

## 费曼备课蓝图

| 模块 | 人话动作 | 因果（为什么有效） | 可算 toy / 小例子 | 边界 / 反事实 | 检查题（teach-back） | Claim |
| --- | --- | --- | --- | --- | --- | --- |
| M1 统一 token 语法 | VLM 只写“句子+坐标”：说“两只狗”就写 `<ref>dogs</ref><box><81><327><394><746><OBJ>,<552><284><902><721><OBJ></box>`；没有就写 `None` | 把检测/点/计数/OCR/分割/抠图都压成同一套 token，模型只需学一种输出文法，任何 `<OBJ>` 都能换取一张掩码 | 坐标 81/1000=0.081、327/1000=0.327、394/1000=0.394、746/1000=0.746 → 归一化框 (0.081, 0.327, 0.394, 0.746)；中心 (0.081+0.394)/2=0.2375、(0.327+0.746)/2=0.5365；宽 0.394−0.081=0.313，高 0.746−0.327=0.419 | 反事实：若没有 `None` 与空目标集，模型面对“不在图里的东西”只能硬猜（Table 3 RefCOCOg-Rej 0.0–18.8 的基线行为）；边界：统一语法是否比专用头更好未被单独消融 | 给出 `<box><500><500><500><500></box>` 对应多大框？若文本问“图里有猫吗”而图里没猫，正确 token 是什么？ | C1、C3 |
| M2 `<OBJ>` 桥 + 像素解码器 | 每个 `<OBJ>` 的隐状态 $h_i$ 和它的框 $b_i$ 一起当“查询”，去多级 ViT 记忆里取特征，再用共享像素图 $P$ 生成 $M_i=k_i P+\beta_i$，三级精修成掩码/alpha | 语言模型负责“指谁”（身份在 $h_i$）、“大概在哪”（框给出 $r_i$）；像素解码器只做局部对齐，不必再跑一个 SAM 级大模型；共享 $P$ 保细节，逐实例 $k_i,\beta_i$ 做个性化 | Toy：$P=0.8$ 处 $M=2.0\times0.8+(-0.5)=1.1$，$A=\sigma(1.1)\approx0.75$ 前景；$P=0.2$ 处 $M=-0.1$，$A\approx0.48$ 背景；$P=0.05$ 处 $M=-0.4$，$A\approx0.40$；3×3 共享图在 $[k,\beta]=[2.0,-0.5]$ 下得 $A$ 网格 0.75/0.43/0.48、0.71/0.79/0.52、0.48/0.67/0.40（完整算例见 `assets/fig3-obj-bridge-en.svg`） | 反事实：没有 $h_i$ 只有框，则两个同框/近框物体无法区分；只有 $h_i$ 没有框，则参考框 $r_i$ 失去空间先验。边界：原文未做逐组件消融，无法给出适配器/查询解码器/精修头各自增益；无延迟/FLOPs；2B 在 P3M 6.6 优于 4B 7.3 | 为什么掩码来自“共享图 + 每实例两个标量”而不是每实例一张大图？$k_i$ 变大时 $A$ 怎么变？ | C2、C4 |
| M3 WDE 数据引擎 | 先从知识图谱出概念与指代 query，再用检测器/SAM3 出框、Qwen3-VL 复核、SAM2 出掩码；专门构造“全图复核过的难负例 + 空目标集 → None”；抠图用 BiRefNet/MatAnyone2 产候选 + 7 条准则过滤 + 冻结 SAM2.1-Base+ 的标注器精修 | 模型输出质量的上限由监督信号决定：`<OBJ>` 路径需要“框-掩码-同一 query”三元对齐；拒答能力需要负样本；细边界需要不裁 alpha 的细结构保留与精修标注器 | 简例：候选掩码 B 与粗掩码 S 的 7 条检查——面积≥8、IoU(B,S)≥0.5、覆盖 card(B∩S)/card(S)≥0.5、前景精度 card(B∩S)/card(B)≥0.8、面积比 card(B)/card(S)∈[0.5,2]、框 IoU≥0.7、质心偏移≤0.15×对角线；任一不过则看 IoU(1[M≥τ],S) 是否≥0.9 决定回退 MatAnyone2 还是保留 S（τ=0.5） | 反事实：若负样本只查局部标注，模型会学到“标注漏了”而不是“对象不存在”；若把 alpha 裁到 S 内，细结构（兔须/碎发）被切掉。边界：数据引擎无消融；抠图语料 99.8% 为 WDE 伪标签，无专家标注对照 | 为什么“难负例”要当前模型仍预测才保留？为什么精修时保留连通域但不把 alpha 裁到 S？ | C3、C4、C5 |
| M4 课程与混合任务 RL | 先把 VLM 教会说 token（S1→S2 放开 1,960 tokens/≤500 框），再把解码器接上做 token-像素交替联合训练（S3），再冻结 VLM 用 130M 抠图数据微调解码器，最后用 GRPO 做 178K 混合任务 RL（只奖励框） | 密集长输出需要更大序列与更多框容量；联合训练让 `<OBJ>` 隐状态同时被语言与像素损失塑造；RL 用不确定度筛样本 + IoU³ 奖励强化高 IoU 预测 | RL toy：3 个 GT、2 个预测，匈牙利匹配 2 对；r=2×(0.729+0.125)/(3+2)=1.708/5=0.3416；IoU 0.9→0.95 使 0.729→0.857（+0.128），0.5→0.55 使 0.125→0.166（+0.041）。不确定度 toy：μ=0.5,σ=0.3 → U=0.30；μ=1.0,σ=0.0 → U=0；μ=0.1,σ=0.05 → U=0.018 | 反事实：若不给密框容量（≤500 框/响应）与更大序列，密集计数无法输出足够框；若 RL 用线性 IoU，高 IoU 与低 IoU 的梯度差变小。边界：无阶段消融、无 RL 消融；抠图/分割 RL 只有框奖励；S2/S3 步数正文约 9K 与 Table 11 的 8,995/9,062 需按表；Table 10 与 Table 1 口径不同 | 为什么奖励里是 IoU³ 而不是 IoU？负样本得 1 的条件是什么？RL 会直接提升掩码质量吗？ | C5、C6 |

## 分层 Deck 计划

- 核心收获（主线只服务 3 条）：① 一套 token 语法 + 一个 9.6M 解码器把七类视觉任务收进同一 VLM；② 强项集中在密集计数/检测、拒答与抠图细节（有表可查）；③ 证据缺口同样清楚——没有任何消融、没有延迟/FLOPs、数据与部分基准不可复现。
- 主线（12 页，15分钟，含 cover 与收束）：slide 1 cover（Hook：9.6M + 七类任务，原图 Fig. 1）→ slide 2 问题现场 F1/F2/F3（原图 Fig. 7 计数崩坏）→ slide 3 核心洞察 1：统一 token 语法（原图 Fig. 3 + 语法映射与板书 toy）→ slide 4 核心洞察 2：原文像素解码器 pipeline（原图 Fig. 4）→ slide 5 重绘总览与数据流（`fig1-overview-en` 2× PNG）→ slide 6 模块 A `<OBJ>` 桥可算 toy（`fig3-obj-bridge-en` 2× PNG）→ slide 7 证据 I：对象级 + 拒答（`fig2-evidence-en` 2× PNG）→ slide 8 证据 II：像素级分割与抠图（原图 Fig. 11 + Table 8 关键数字）→ slide 9 数据引擎 WDE（原图 Fig. 2）→ slide 10 训练课程与 RL 奖励 toy（`fig4-training-reward-en` 2× PNG）→ slide 11 边界：Claim vs Evidence 三张卡片 + 证据审计矩阵条带（`fig5-evidence-audit-en` 2× PNG，讲者重绘）→ slide 12 收束：3 条带走 + 3 个可证伪问题 + 边界。
- 追问备份（2 页）：slide 13 定性 case（原图 Fig. 10 指代分割含 “No output” + 原图 Fig. 12 文本提示抠图）；slide 14 完整数字面板（原生 chart：Table 3 RefCOCOg-Rej 拒答率 + 原生 Table 8 选列 + 无消融/无延迟/自建基准披露）。
- 课后附录（1 页）：slide 15 数据与训练配比总账（原生阶段账本表：Table 1 环形样本数 + Table 11 步数/可训模块与学习率 + Table 10 口径差异卡 + 未报告清单）。
- 媒体计划（共 13 张，PPTX 内 `ppt/media/` 13 个图片文件）：4 张英文 SVG 2× PNG（`fig1-overview-en.png`、`fig2-evidence-en.png`、`fig3-obj-bridge-en.png`、`fig4-training-reward-en.png`）+ 8 张原图紧裁（`src-fig1-teaser.png`、`src-fig2-data-engine.png`、`src-fig3-task-formats.png`、`src-fig4-pixel-decoder.png`、`src-fig7-counting.png`、`src-fig10-referring-seg.png`、`src-fig11-box-matting.png`、`src-fig12-text-matting.png`）+ 1 张 slide 11 证据审计矩阵条带（`fig5-evidence-audit-en` 2× PNG，讲者重绘、仅嵌入 deck，不存入 `assets/`）。
- 备注要求：每页备注 ≥40 字符，统一包含 `Board order`、`Check question`、`Teach-back` 三个标记；语言为英文（与 English SVG、仓库已交付 deck 约定一致）。最终 15 页全部具备 notes 页并通过 teaching-guided 检查（15/15）。

## 前因后果卡（备课老师）

| 问题 | 回答 | 来源标签 |
| --- | --- | --- |
| 旧范式是什么 | 两段式：MLLM/VLM 输出文本或坐标框（检测/指向/OCR），像素级任务（分割、抠图）再级联 SAM2/SAM2-Matting/Matte Anything 等专用模型；另一类专用模型（LISA、GSVA、UniPixel、SAM 系列）在固定任务上端到端输出掩码 | [论文原文] Sec. 1–2, Sec. 7（p2–6, p25–26）；[讲者推断] 对领域常见两段式流程的概括 |
| 当初为何合理 | 文本 token 与像素输出模态不同；VLM 擅长语义与指代，分割/抠图模型擅长边界细化；专用模型可独立扩展数据与算力 | [讲者推断]（基于论文 Sec. 7 相关工作的结构划分） |
| 什么条件下暴露瓶颈 | ① 级联误差：框不准/漏框会把错误传给分割模型，且对细结构（围裙孔洞、兔须、碎发、半透明）无力（Fig. 11/12）；② 密集/重复物体场景里 VLM 的坐标输出长度受限，计数与密集检测坍塌（Fig. 7；Table 2 Dense200 15.2，Table 4 MixCount 3.5/4.3）；③ 模型不懂“目标不存在”，对不存在指代仍硬输出框（Table 3 RefCOCOg-Rej 0.5/0.6/18.8） | [论文原文] Tables 2–4, 8, Fig. 7, 11, 12；[讲者推断] 对级联误差的因果表述 |
| 本文改写哪个假设 | 不再假设“像素任务必须由独立分割/抠图模型完成”，而是假设 VLM 的 `<OBJ>` 隐状态 + 预测框已携带足够身份与空间信息，一个 9.6M 解码器即可生成掩码/alpha；并假设用全图复核的难负例与空目标集可以把“拒答”学进同一 token 语法 | [论文原文] Sec. 3.1–3.2, Sec. 2.5–2.6, Fig. 3–4 |
| 为什么是现在 | 大规模数据引擎（>100M 图、~3.6B 框）与开放词汇检测器/SAM 系列可自动产 pseudo-label；VLM 长上下文（8,192）与 1,960 visual tokens 足以承载密集坐标输出；GRPO 等 RL 方法可对可验证的框奖励做优化 | [论文原文] Sec. 2, Sec. 4, Table 1, Table 11；[讲者推断] RL 选型动机来自 Sec. 4.2 |

外部检索来源：本次未使用额外 Web 来源；前因后果与背景均来自 PDF 正文/附录，领域通用背景已标 `[讲者推断]`；博客归档仅用于确认目录索引信息，未作为数字或结论来源。

## 教学可视化选型（备课老师）

- `fig1-overview-{zh,en}.svg`：忠实重绘原文 Fig. 4 的三级解码器与 Eq. 1–8 数据流（保留 $W_l$、$E_l$、$T$ blocks、记忆 $M$、$q_i/p_i/r_i$、$P$/掩码头/精修/alpha），右侧给出 9.6M 数字与边界；作用：把原图难读的小字变成可讲的“输入→操作→输出”。
- `fig2-evidence-{zh,en}.svg`：实验设计可视化——Panel A/B 为按比例绘制的柱状图（RefCOCOg-Rej 拒答率与 P3M MAD），Panel C 用“假设/干预/对照/指标/边界”五块拆实验逻辑并写出“不能证明什么”；不是只贴 SOTA 数字。
- `fig3-obj-bridge-{zh,en}.svg`：几何 + 数学 toy——把 `<box><81><327><394><746>` 解码成归一化坐标、画在 250×170 画布上、算参考框 $r_i$、算 $M=kP+\beta$ 与 $\sigma$ 的 3×3 网格数值，逐步看到“token→框→查询→掩码”的变化。
- `fig4-training-reward-{zh,en}.svg`：流程 + 数学 toy——六阶段流水线（步数/样本/损失/学习率）+ RL 奖励算例（IoU³ 加权与分母 $N_{gt}+N_{pred}$ 的敏感性）+ 不确定度 $U=4\mu(1-\mu)\sigma$ 三组代入 + 178K 任务配比条形图；显式标出“原文缺什么”。
- slide 11 证据审计矩阵条带（`fig5-evidence-audit-en`，英文 SVG 渲染 2× PNG，讲者重绘、仅嵌入 deck）：行 = 证据类型（端到端基准分数 / 逐组件消融 / 数据-阶段-RL 消融 / 延迟-FLOPs-显存 / 公开基准或等数据对照），列 = C1–C6；实心 teal = 直接报告，半圆 navy = 部分或间接，空心橙 = 未报告；右侧三个计数 0 / 0 / 2（0 消融表、0 效率数字、2 个自建基准）。作用：把“缺什么”从三段文字变成一眼可核对的 claim × evidence 矩阵；非原论文图，条带脚注与 slide 11 页脚均已标明 “speaker redrawn; not a paper figure”。

## 五角色审阅

| 角色 | 具体问题（位置） | 修改 / 已落实 |
| --- | --- | --- |
| 学弟（基础较差） | 问题：初稿把“structured next-token prediction”和 `<OBJ>` 当已知术语直接抛出，没说明 VLM 只输出文字 token，也没说掩码不是 LLM 直接画的；读者不知道为什么需要第 2 个模块。 | 修改：在 MD“读前 30 秒”与“问题现场”先解释 VLM/坐标 token/掩码/alpha 四个术语；slide 3–5 按“VLM 写字 → `<OBJ>` 换掩码”顺序讲；slide 7 用 5 步可算 toy 把 `<81><327><394><746>` 一步步算到 0.75/0.43 网格；每页备注加 Check question 检查理解。 |
| 导师 | 问题：原稿容易把“整体 SOTA”讲成“模块 A 有效”和“数据引擎有效”，但原文没有任何消融，也没有延迟/FLOPs；“新机制 vs 工程组合”界限不清；2B 在 P3M/PPM 上反超 4B 未解释。 | 修改：在论证图把 C5 降为“间接证据（讲者推断）”，C2 的模块因果标“间接证据”；slide 8/14/15 与 MD 总账显式写“未报告消融、未报告延迟/FLOPs、无等数据重训”；slide 12 给出 3 个可证伪问题（若去掉难负例，拒答率掉多少？若只用公共数据，P3M MAD 变多少？若解码器换成逐实例大模型，差距消失吗？）；MD 模块 4 与总账写明 2B/4B 排序不一致。 |
| UI 设计师 | 问题：初稿的图 1 右栏 “9.6M” 与说明文字贴边；图 2 的横轴标题与刻度 “60” 重叠；slide 6/7/8/11 若直接放 1280×720 原图会显得信息密、标题与正文层级弱；证据页容易只有大表格没有视觉。 | 修改：重排 `fig1-overview-en/zh.svg`（数字 40pt 右移文字到 x=1020；Panel 1 行缩短），删除 `fig2-evidence-en/zh.svg` 与刻度重叠的轴标题；重渲染 1× 逐张目检 8 张 SVG；slide 6/7/8/11 全幅嵌入 2× PNG 并配 1 行 action title；slide 9 原图 Fig. 11 与 Table 8 选列并排；slide 14 用原生表格承载数字；颜色统一为 teal（本文结果）/蓝灰（基线）/橙色（边界与风险）。 |
| 原作者 | 问题：初稿把 Eq. 3/6/7 写成推测形式；把 Table 10 池大小与 Table 1 环形比例混为同一口径；把 S2/S3 步数按正文约数（~40M/9K、~9,000）写；容易把“seg RL 有掩码奖励”讲错。 | 修改：MD 只给逐字核对的 Eq. 1–2、4–5、8–13 形式，Eq. 3/6/7 以“作用 + 锚点”描述不伪造具体写法；Table 1 与 Table 10 分列表格并注明口径；步数统一用 Table 11 的 8,995/9,062，并注明正文约数；明确写“RL 分割/抠图只用框奖励，无 mask/alpha 奖励（Sec. B.3）”“负样本仅当模型不预测对象时得 1”；坐标符号统一 `<0>`–`<1000>` 与 `<ref>/<box>/<point>/<OBJ>`。 |
| 备课老师 | 问题：初稿把“为什么有效”写成“结构更高效”，缺少可算 toy、反事实与实验设计拆解；证据页只列结果没有“假设→干预→对照→指标→反事实”；备注缺板书顺序与检查题。 | 修改：费曼蓝图与 MD 每个模块都加“人话动作/因果/可算 toy/边界反事实/检查题”；新增 `fig3-obj-bridge` 与 `fig4-training-reward` 两套数值 toy，`fig2-evidence` 加实验设计五块；slide 3 用 Fig. 7 的 GT 4/13/10/42 对基线 8/25/56/537 做问题现场；每页 notes 固定写 Board order / Check question / Teach-back。 |

## 已知缺口与口径冲突（显式披露）

1. **零消融**：原文没有模块级、数据级、训练阶段级或 RL 级消融；任何“某模块带来 +X”的说法都不成立，只能引用整体结果。
2. **零效率数据**：只有“9.6M 参数”一个数字，没有 latency、FLOPs、显存、吞吐；不能把“轻量”讲成“已证明高效”。
3. **2B 反超 4B**：P3M-500-NP MAD 6.6（2B）优于 7.3（4B）；PPM-100 MAD 5.3（2B）优于 6.1（4B）；AM-2K 则由 4B 更好（5.0 vs 5.7）；Ref-ZOM cIoU 2B 73.4 > 4B 72.2 但拒答率 4B 更高（86.0 vs 62.4）。原文未解释。
4. **自建基准与数据**：WeRef-Bench（2,880 条中英 query）与 WeRefMat 为自建；WDE 数据引擎与标注器不可外部复现；抠图训练样本 99.8% 来自 WDE 伪标签（Table 1），PPM-100/AM-2K 等公开评测与训练集的潜在重叠未讨论。
5. **口径差**：Table 10 池规模（Seg Public 171.4M + WDE 288.4M；Matting Public 0.3M + WDE 129.8M）是数据池，不等于 Table 1 的阶段样本数（预热 250M、抠图微调 130M）。
6. **步数表述**：Sec. 4.1 正文用约数（S2 ~40M/~9K steps、S3 ~9,000），以 Table 11 精确值（40.5M/8,995；41.8M/9,062）为准。
7. **RL 边界**：RL 只奖励框（含 OCR 转写奖励），不优化掩码/alpha 像素质量；无法据此说“RL 让抠图更准”。
8. **许可证**：Apache-2.0 来自目录条目的 Hugging Face 集合标注，PDF 内未声明；代码/权重链接未在本次实测可访问性。
9. **未验证**：未做整页视觉预览（无安全全页渲染器）；`check_deck` 只覆盖几何/文本/备注结构。

## 校验与复现记录

- 原图抽取：8 张 `assets/src-figN-<slug>.png`，均为 300 dpi 渲染紧裁（宽 1830–1970 px，≥8000 bytes），逐张 Read 目检无 caption、无裁切。
- SVG 渲染检查：`powershell -NoProfile -ExecutionPolicy Bypass -File .tmp-wevisone/render-svg.ps1 -Names "..." -Scale 1`（无头 Edge，独立 scratch profile `edge-profile-<name>`，仅终止命令行匹配 `*edge-profile-$name*` 的 msedge 进程）；8 张 1280×720 PNG 逐张目检，修正 fig1 右栏贴边与 fig2 轴标题重叠后重渲染通过；另以 `-Scale 2 -OutDir ".tmp-wevisone/ppt-media"` 渲染 4 张英文 SVG 为 2560×1440 PNG 供 PPTX 嵌入。
- slide 11 视觉补强：在 `.tmp-wevisone/` 新建 `fig5-evidence-audit-en.svg`（1168×180，英文无 CJK，讲者重绘、非原论文图），用无头 Edge（独立 profile `.tmp-wevisone/edge-profile-evidence-audit`，`--window-size=1168,180 --force-device-scale-factor=2`，仅终止命令行匹配 `*edge-profile-evidence-audit*` 的 msedge 进程）渲染为 2336×360 PNG（75,896 bytes），Read 目检无重叠、无裁切、无文字溢出；再通过 Office MCP `apply_ops`（revision 25→26：三张卡片缩至 y=136–482，三个正文框缩至 y=184–478、高 294，页脚补 “Evidence audit strip: speaker redrawn; not a paper figure.”）与 `put_image`（revision 26→27：element `e_58f3e6a7`，frame 56,492,1168×180）嵌入；slide 11 原有三段文字与 notes 保持完整未改。修复前 validator 报 `slide 11 ... method/evidence title has no picture, chart, or shape-based visual` 的根因是原三张卡片为含空 `<a:t></a:t>` 的 `<p:sp>`，不被计为 shape-based visual；现由 `<p:pic>` 提供真正的图片视觉。
- PPTX 构建与保存回执：Office MCP 构建（`begin_deck` → `set_plan` → `put_page`/`put_image`/`apply_ops`）；本轮修订后 `check_deck`（revision 27；requirements = slideCount 15、slide 1–15 各需 notes、slide 14 需原生 chart `e_6ef38c72` + table `e_a81f45d8` A1:F5、slide 15 需原生 table `e_a822d7a7` A1:D7）返回 `delivery.status: complete`、`issueCount: 0`，`auditSummary.status: needs_review`（10 页共 11 条，全部是既有小字号 readability advisory，无遮挡/溢出/对比度 issue），`validation: deterministic-layout-and-table-text; visual-review-not-performed`；`save_document`（revision 27→28）返回 `saved: true`、`validation: saved-file-reopened; visual-review-not-performed`、`delivery.status: complete`、`issueCount: 0`。保存后文件：19,043,590 bytes，15 slides，13 embedded media（validator 口径），15 notes pages，15 teaching-guided notes；slide 11 notes 仍为原 Board order / Check question / Teach-back 文本。
- 校验器：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/WeVisOne-VL"` → `OK: WeVisOne-VL-sharing.pptx: 13 embedded media file(s)`、`OK: WeVisOne-VL-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes`、唯一 warning 为 `WARN [VISUAL]`，`Summary: 0 failure(s), 1 warning(s)`。
- 清理：`.tmp-wevisone/` 全部临时文件（渲染 profile、页面 PNG、条带 SVG 与中间 PNG、脚本）已删除；仅保留 `.qoder-office-pptx-locks/` 与既有备份；未改动其他 topic。
- 视觉验收范围：**full-slide visual preview not performed（未做整页视觉预览）**；`check_deck` 与 SVG/条带 PNG 截图不替代整页渲染验收，保留 `WARN [VISUAL]` 并如实披露。

## 交付校验清单

- 产物（均在本 topic 目录）：`WeVisOne-VL-zh.md`、`WeVisOne-VL-en.md`、`REVIEW.md`、`WeVisOne-VL-sharing.pptx`、`assets/`（8 张原图紧裁 + 4 对双语 SVG）。
- Deck 规模：15 slides（主线 12 + backup 2 + appendix 1）；`ppt/media/` 13 个图片文件（4 张英文 SVG 2× PNG + 8 张原图 + 1 张 slide 11 证据审计条带）；15 notes pages、15/15 teaching-guided（Board order / Check question / Teach-back）；原生 chart 1（slide 14）+ 原生 tables 2（slide 14、slide 15）。
- `check_deck` / `save_document`：`delivery.status: complete`、`issueCount: 0`、`saved-file-reopened`（回执见上节）。
- 语义校验器：`Summary: 0 failure(s), 1 warning(s)`；唯一 warning 为 `WARN [VISUAL]`（已披露未做整页视觉预览）。
- 已知未验证项：未做整页视觉预览；未做 PowerPoint 实机放映验证；Apache-2.0 仅来自目录条目；代码/权重链接未实测可访问性。

## 原生公式注入（OMML）（2026-12-18）

- **触发**：全批次把 deck 伪文本换成 PowerPoint 原生公式。`math-inject.mjs --scan --all` 在本 deck 只报第 15 页的两行超参账（都判定保留，见下），5 条真公式是靠 dump 全部 `<a:t>` 对照 `WeVisOne-VL-en.md` 找出来的。
- **包内编号**：`ppt/slides` = `slide1..slide15` 连续，`presentation.xml` 15 个 `sldId`，**文件号 = 放映页码**。
- **注入清单（7 条 / 3 个 shape）**：
  - 第 4 页 `slide4.xml`「One query per …」：`q_i = W_h h_i`、`p_i = MLP(gamma(b_i))`、裸 `r_i`（MD L139、L142）。`W_h` 的下标是**单词** h → `M.up("h")` 正体；`MLP`/`gamma` 用 `m:func` + 正体 `m:fName`，嵌套 `m:d` 圆括号。
  - 第 4 页 `slide4.xml`「Shared map …」：`P = Up(G1) + CNN(I)`（MD L338 的 Eq. 4）、`M_i = k_i P + beta_i`（MD L156 的 Eq. 5）。
  - 第 6 页 `slide6.xml`「Toy values only」：`r_i = [0.2375, 0.5365, 0.313, 0.419]`、`[k_i, beta_i] = [2.0, -0.5]`（MD L161 讲者 toy）。方括号按 `M.raw` 落成字面 run，不用 `m:d` 的 `begChr`。
- **拼写与 MD 的两处刻意不一致**：① deck 把希腊字母写成单词 `gamma` / `beta`，公式里也照 deck 保留正体单词——`asciiFold` 不做 `beta→β` 折叠，改成希腊字母等于改正文（要改得先改 deck/MD 文本）；② MD 写 $G_1$，deck 写 `G1`，公式按 deck 复现，否则 Choice 会比 Fallback 多一个字符，漂移审计就失去意义。
- **刻意保留为文本**：第 4 页裸 `M`（memory）与 `alpha head at 1024`、`(Sec. 3.2.2)`、`(Eq. 3-8)`；第 6 页 `box (0.081, 0.327, 0.394, 0.746)`（坐标字面量）与 `Eq. 1-8`；第 8 页 `MAD x10^-3`、第 14 页 `(x10^-3)`（科学计数法夹在指标注记里，同 LightDecision-1 保留 `1.79×10^-7`）；第 9 页 `tau=0.5`（拼写式阈值 + 该页无其它公式，转了不增加可读性）；第 15 页 `LoRA r=128; VLM 5e-6, Dec 1e-5` / `LLM 1e-6; G=8 rollouts; 160 GPUs`（整条是配方账，只转 `r`、`G` 会把同一张卡切成两种体例）。第 14/15 页的**原生表格单元格**是硬边界，注入器只包 `<p:sp>`。
- **校验尾部**：
  - 干跑 → `OK slide4 eqs=3` / `OK slide4 eqs=2` / `OK slide6 eqs=2`、`xml well-formed: all 75 parts`、无 `!!`
  - `--install --backup …_bak_1.pptx` → `read-back verified, 7 equations`、`equations now on disk: 7`
  - `--verify` → `no prose drift between Choice and Fallback`
  - 逐部件对比 → `entries 107 -> 107 | changed: ppt/slides/slide4.xml, ppt/slides/slide6.xml`（第 14 页原生 chart、第 14/15 页原生表格与全部 notes/media 一字节未动）
  - `deck-guard.mjs` → `native equations: 7 (4:5 6:2); mc:AlternateContent groups 3, fallback-blank 0, empty OMML argument groups 0`、`pseudo-formula runs: 2`（即第 15 页配方账，理由见上）、**`HARD BLOCK`**：本 deck 之后禁止任何 office MCP 写入 + `save_document`
  - `math-proof.mjs --out .tmp-eqproof/wevisone` → 1 张 sheet、`empty-flatten equations: none`；目检 7 条：`W_h`/`h_i`/`q_i`/`p_i`/`k_i`/`beta_i` 下标位置正确，`MLP(gamma(b_i))` 双层函数名正体、括号成对，`Up(G1)` 与 `CNN(I)` 未吞字母，两条方括号列表的 `[` `]` 完整、`-0.5` 负号未丢。
- **未能证明的**：整页版式未渲染（无 headless PPTX 渲染器，且按约束不接管用户交互中的 Office）。请在 PowerPoint 里眼看放映第 **4、6** 页——第 4 页两条卡片各含 2–3 个公式对象，是唯一可能因函数嵌套顶行盒的地方。
- **回滚**：`WeVisOne-VL-sharing_bak_1.pptx` 为改前原件；重做＝还原后 `--install --backup …_bak_2.pptx`。AST 与判据都在 `math-map.mjs` 内可审。

<!-- baseline: slides=15 media=13 eqs=7 notes=15 -->
