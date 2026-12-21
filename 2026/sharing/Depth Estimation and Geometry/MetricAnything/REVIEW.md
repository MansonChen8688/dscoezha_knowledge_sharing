# MetricAnything 原文审阅、论证与交付记录

- **审阅对象**：`MetricAnything-zh.md`、`MetricAnything-en.md`、`REVIEW.md`、`assets/`（12 张原文图 + 4 组双语 SVG）、`MetricAnything-sharing.pptx`（15 页原生 PPTX）。
- **唯一事实源**：`papers/arxiv-2601.22054.pdf`（arXiv:2601.22054v2，ECCV 2026，Li Auto Inc.，共 40 页；含附录与参考文献）。目录行 #30 与归档博客 `2026/articles/h65RkgbE24A4PCN3QZqLuw.md` 仅作线索，逐项以 PDF 复核。
- **交付定位**：15 分钟组内分享，面向基础较弱的学弟学妹；图为主、少术语，每个数字能回到原文 Fig./Table/Eq./Sec./p.。

## 原文全量清点

清点范围：PDF 全 40 页。正文 pp. 1–29 含 Fig. 1–23、Table 1–15；主文公式 Eq. 1–6 分布于 pp. 5–15；附录 pp. 30–33 含 Eq. 7–15；pp. 30 为评测指标说明文字，pp. 34–40 为参考文献，均无新的编号图/表/公式。共清点 23 幅图、15 张表、15 个编号公式，全部在 MD 或 PPT 中有落点；其中 12 幅原文图裁切为 `assets/src-figN-*.png` 并嵌入中英 MD 与 PPTX，其余图以文字/表/论证引用覆盖（非逐页截图）。PPT 页码为交付 PPTX 的 1-based 页码（共 15 页）。

| 来源（Fig/Table/Eq/页） | 原文内容 | 关键数字/符号 | 在 MD 哪里讲 | 配图/SVG 或 source figure | 在 PPT 哪页 | 覆盖方式 |
| --- | --- | --- | --- | --- | --- | --- |
| Fig. 1（p. 1） | MetricAnything 总览：聚合开放 3D 数据；Sparse Metric Prompt 解耦空间理解与尺度；教师预训练；蒸馏；下游 | 20M image-depth pairs；10,000+ cameras；流程 I–V | ZH/EN 2–3 分钟、3–5 分钟、5–7 分钟 | `assets/src-fig1-overview.png`；`fig1-overview-{zh,en}.svg` | 第2–3页 | 抽图 + 双语 SVG + PPT 嵌图 |
| Fig. 2（p. 4） | Scaling and Generalization：左图训练数据量 vs Middlebury zero-shot δ1；右图下游任务雷达图 | 数据 0M–20M；MA-2M/8M/12M/16M/20M；KITTI 8× 5% 5.22 → 100% 2.34 | ZH/EN 7–8 分钟、11–13 分钟 | `assets/src-fig2-scaling.png`；`fig2-evidence-{zh,en}.svg` | 第7、14页 | 抽图 + 双语 SVG + PPT 嵌图/原生图表补充 |
| Fig. 3（p. 6） | 七个数据集真实深度与伪标签的深度分位范围对比 | 真实数据偏向近距离；伪标签覆盖近远；提示准备需对齐尺度/偏移 | ZH/EN 0–2 分钟、3–5 分钟、7–8 分钟 | `assets/src-fig3-depthrange.png` | 第4页 | 抽图 + PPT 嵌图 |
| Fig. 4（p. 7） | ViT-DPT 跳连设计对比：Baseline Shallow-to-Deep 与 Ours Deep-to-Deep | 深层 ViT 特征接更深 DPT；浅层接更浅 DPT | ZH/EN 5–7 分钟、11–13 分钟 | `assets/src-fig4-skip.png`；`fig4-student-{zh,en}.svg` | 第8页 | 抽图 + 双语 SVG + PPT 嵌图 |
| Fig. 5（p. 9） | 深度超分/补全可视化：缺失区域与结构恢复 | 定性对比 PromptDA/PriorDA/Lingbot-Depth/Ours；无独立数值 | ZH/EN 7–8 分钟、9–10 分钟 | `assets/src-fig5-completion.png` | 第1、9页 | 抽图 + PPT 封面/结果页嵌图 |
| Fig. 6（p. 12） | 挑战样本零样本视觉对比：细结构与难光照 | 定性；不含表格数字 | ZH/EN 9–10 分钟 | 未抽位图；文字与图注引用 | 第9页 | 文字/论证覆盖 |
| Fig. 7（p. 13） | 单目深度定性对比：MoGe2、UniDepthv2 与蒸馏学生 | 定性；强调细节与几何合理性 | ZH/EN 9–10 分钟 | 未抽位图；文字与图注引用 | 第9页 | 文字/论证覆盖 |
| Fig. 8（p. 14） | 点图定性对比，红箭头为 GT 距离、黄箭头为预测距离 | 定性；跨数据集点图误差示例 | ZH/EN 9–10 分钟 | `assets/src-fig8-pointmaps.png` | 第11页 | 抽图 + PPT 嵌图 |
| Fig. 9（p. 15） | 深度图定性对比：Student-PointMap（由 MoGe-2 微调） | 从预训练教师伪标签微调 MoGe-2 | ZH/EN 9–10 分钟 | 未抽位图；文字与图注引用 | 第11页 | 文字/论证覆盖 |
| Fig. 10（p. 17） | 辅助单目深度输入改善 MapAnything 多视图重建 | 3.45m/4.05m/3.30m 与 73.72cm/84.32cm/76.12cm 示例 | ZH/EN 10–11 分钟 | 未抽位图；文字与 Table 9 引用 | 第11页 | 文字/表格覆盖 |
| Fig. 11（p. 17） | VLA planning：把深度感知蒸馏为 metric-aware depth tokens | LoRA 等配方见附录；定性框架图 | ZH/EN 10–11 分钟 | 未抽位图；文字与附录配方引用 | 第11页 | 文字/论证覆盖 |
| Fig. 12（p. 19） | VSI-Bench 任务示例：物体尺寸、绝对距离、出现顺序、路径规划、房间尺寸 | 定性样例；GT 173 vs Ours 175、0.4 vs 0.4 | ZH/EN 10–11 分钟 | `assets/src-fig12-vsi.png` | 第11页 | 抽图 + PPT 嵌图 |
| Fig. 13（p. 20） | MLLM 空间推理架构：冻结 MetricAnything ViT + cross-attention | 2D token 为 query，3D token 为 key/value | ZH/EN 10–11 分钟 | `assets/src-fig13-mllm.png` | 第11页 | 抽图 + PPT 嵌图 |
| Fig. 14（p. 22） | 测试时分辨率 scaling：1×、3×、9× 定性结果 | 更高分辨率恢复更细细节；无绝对精度保证 | ZH/EN 10–11 分钟、11–13 分钟 | `assets/src-fig14-resolution.png` | 第12页 | 抽图 + PPT 嵌图 |
| Fig. 15（p. 23） | 距离均衡损失分析：不同 C 的训练损失与 D_log 曲线 | C = 50/100/200/400/600；D_log 形状 | ZH/EN 5–7 分钟、11–13 分钟 | `assets/src-fig15-loss.png` | 第12页 | 抽图 + PPT 嵌图 |
| Fig. 16（p. 23） | 夜间行车鲁棒性：LiDAR Prompt 与 Metric Depth | 定性；低光照下仍保持预测 | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10页 | 文字/论证覆盖 |
| Fig. 17（p. 24） | 真实世界测试车传感器配置 | 3 相机（front/left-front/right-front）+ 128-beam 固态 LiDAR；24Hz vs 10Hz | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10页 | 文字/论证覆盖 |
| Fig. 18（p. 25） | 真实传感器配置泛化：Daily Env 下 front/right/left 深度超分/补全 | 未经微调；定性 | ZH/EN 8–9 分钟 | `assets/src-fig18-realworld.png` | 第10页 | 抽图 + PPT 嵌图 |
| Fig. 19（p. 26） | 恶劣天气鲁棒性：雨天/雾天 LiDAR 伪影下深度预测 | 定性；LiDAR 反射退化仍输出可靠深度 | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10页 | 文字/论证覆盖 |
| Fig. 20（p. 27） | 未见视觉域：鱼眼图像零样本深度预测 | 严重径向畸变；无微调；定性 | ZH/EN 8–9 分钟 | `assets/src-fig20-fisheye.png` | 第10页 | 抽图 + PPT 嵌图 |
| Fig. 21（p. 27） | 未见视觉域：多样化 in-the-wild 图像 | 定性；卡通/灰度/艺术渲染等域 | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10、15页 | 文字/论证覆盖 |
| Fig. 22（p. 28） | 未见视觉域：全景图像深度预测 | 球面投影；未训练域；定性 | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10、15页 | 文字/论证覆盖 |
| Fig. 23（p. 29） | 未见视觉域：更多 in-the-wild 可视化 | 定性；补充样例 | ZH/EN 8–9 分钟 | 未抽位图；文字与图注引用 | 第10、15页 | 文字/论证覆盖 |
| Table 1（p. 9） | 零样本深度超分/补全 AbsRel（%）：NYUv2/ETH-3D/KITTI × 8×/16×/LiDAR/Extreme | Ours-Pretrain 12 格：1.53/1.86/1.70/2.08；1.46/2.03/0.87/0.84；2.34/3.53/3.53/3.36；7/12 排名第 1；5 个非第 1 格 | ZH/EN 7–8 分钟、11–13 分钟、局限 | 无位图；PPT 原生表格 `e_8db1f978`、`e_fa8d411f` | 第9、13页 | 原生表格 + 文字 |
| Table 2（p. 10） | nuScenes Radar-Camera 深度估计（mm），0–50/0–70/0–80 m 的 MAE/RMSE | From-Scratch MAE 1335.4/1622.9/2101.7，RMSE 2958.8/3788.1/4033.2；Finetune MAE 651.4/863.6/934.5，RMSE 2084.4/2771.6/3057.5 | ZH/EN 8–9 分钟、11–13 分钟 | 无位图；PPT 原生表格 `e_9d144fd6`、`e_931e3ceb` | 第10、13页 | 原生表格 + 文字 |
| Table 3（p. 11） | Student-DepthMap 单目深度 δ1 准确率（%）与平均排名 | ETH3D 79.9；Booster 59.5；NuScenes 88.1；Sun-RGBD 97.7；Sintel 27.7；Middlebury 65.8；Rank 1.50 | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 4（p. 11） | 六个未见数据集零样本单目深度（AbsRel 等） | ETH3D 0.147；nuScenes 0.152；Sintel 0.792；Sun-RGBD 0.085；Middlebury 0.200；Booster 0.282 | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 5（p. 15） | 无相机内参的单目几何/点图估计 | Student-PointMap 最佳平均排名 1.88；指标 AbsRel/δ1/Avg. Rank | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 6（p. 15） | 提供真值相机内参的单目几何估计对照 | Student-PointMap 显著优于基线度量深度模型；栏为 AbsRel/δ1/Avg. Rank | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 7（p. 16） | 相机标定角度误差（度，Mean/Med.） | Student-PointMap Average Mean Rank 1.50；iBims-1 等列 | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 8（p. 16） | 零样本深度边界 F1（Sintel/Spring/iBims） | Student-DepthMap 0.382/0.1635/0.179；Rank 1.67 | ZH/EN 9–10 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 9（p. 17） | 把 Student 深度接入 MapAnything 的多视图度量重建 | MapAnything Avg AbsRel 29.02 → Ours 12.44；δ1 65.42 → 86.68 | ZH/EN 10–11 分钟 | 无位图；PPT 原生汇总表 `e_7ef5b681` + 文字 | 第11页 | 原生表格 + 文字 |
| Table 10（p. 18） | LIBERO 四类任务成功率（%） | Baseline-DAV2 Avg 86.6；Ours Avg 87.7；Long 77.2 → 78.8 | ZH/EN 10–11 分钟 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 11（p. 18） | VSI-Bench 空间推理多类任务平均分与排名 | Ours Avg 58.3，Rank 1；Appearance Order 29.0 弱项；Room Size 65.0 | ZH/EN 10–11 分钟、局限 | 无位图；PPT 文字/汇总表 | 第11页 | 文字/表格覆盖 |
| Table 12（p. 21） | 网络架构消融：NuScenes/ETH3D × Real/Pseudo，U-Net 跳连 vs Ours Deep-to-Deep | NuScenes Real Abs 0.213 vs 0.235，RMSE 9.631 vs 9.662；NuScenes Pseudo Abs 0.187 vs 0.125，RMSE 7.222 vs 6.267；ETH3D Real Abs 0.327 vs 0.334，RMSE 5.353 vs 5.490；ETH3D Pseudo Abs 0.269 vs 0.182，RMSE 1.44 vs 1.898 | ZH/EN 5–7 分钟、11–13 分钟、局限 | 无位图；PPT 原生表格 `e_8aa14949`、`e_e0a59310`；`fig4-student-{zh,en}.svg` 引用 | 第8、12、13页 | 原生表格 + 双语 SVG + 文字 |
| Table 13（p. 21） | FP32 单帧推理延迟（ms）、参数量、原生分辨率、FLOPs@HD | DepthPro 952M/1536×1536/8848.5G/246.0ms；Ours-PreTrain 993M/1536×1536/19992.6G/285.2ms；Student-PointMap 326M/840×840/4015.7G/29.4ms；Student-DepthMap 877M/1536×1536/21516.4G/278.8ms | ZH/EN 11–13 分钟、成本 | 无位图；PPT 文字与 Table 13 摘要 | 第12页 | 文字/表格覆盖 |
| Table 14（p. 22） | 不同训练目标在各深度区间的 DIODE AbsRel 消融 | 0–10/10–20/10–30/30–40/40–50/>50 m；Ours 0.465/0.480/0.489/0.502/0.537/0.589；Depth 0.574/0.582/0.599/0.622/0.645/0.689 | ZH/EN 5–7 分钟、11–13 分钟 | 无位图；`fig4-student-{zh,en}.svg` 引用；PPT 文字 | 第8、12、14页 | 文字/表格覆盖 |
| Table 15（p. 22） | 提示点数消融（Hypersim）与 C 系数消融（DIODE） | 点数 500–64000：AbsRel 0.043/0.041/0.038/0.036/0.034/0.033/0.032/0.031，时间 224/243/256/266/274/284/299/308ms；C 50/100/200/400/600：0–40m 0.441/0.452/0.454/0.456/0.465，>40m 0.635/0.611/0.565/0.562/0.559 | ZH/EN 3–5 分钟、7–8 分钟、11–13 分钟 | 无位图；PPT 原生折线图 `chart_r4c` + 文字；`fig2-evidence-{zh,en}.svg` 边界提醒 | 第5、14页 | 原生图表 + 文字 |
| Eq. 1（p. 5） | 深度图与二值掩码定义 | `{G, M}`，G∈R^{H×W}，M∈{0,1}^{H×W} | ZH/EN 2–3 分钟、3–5 分钟 | `fig3-prompt-{zh,en}.svg` 概念图 | 第5、6页 | 公式 + 双语 SVG + 文字 |
| Eq. 2（p. 6） | 稀疏度量提示集合：随机采样 N 个有效像素三元组 | P = {(x_i, y_i, d_i)}_{i=1}^N；N∈[2000, 40000]，约 1% 像素 | ZH/EN 3–5 分钟 | `fig3-prompt-{zh,en}.svg` | 第5、6页 | 公式 + 双语 SVG + 文字 |
| Eq. 3（p. 6） | 条件预测：图像 I 与提示 P 预测稠密度量深度 | D = f_θ(I, P)，D∈R^{H×W} | ZH/EN 2–3 分钟、3–5 分钟 | `fig1-overview-{zh,en}.svg`、`fig3-prompt-{zh,en}.svg` | 第3、5、6页 | 公式 + 双语 SVG + 文字 |
| Eq. 4（p. 7） | 教师总损失为 MAE 与 SSI-MAGE 之和 | L_total = L_MAE + L_SSI-MAGE | ZH/EN 3–5 分钟、附录配方 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 双语 SVG + 文字 |
| Eq. 5（p. 8） | 距离均衡对数深度映射，保留远距离相对误差 | D_log = 1 − ln(D)/ln(C)，C = 400 | ZH/EN 5–7 分钟、11–13 分钟 | `fig4-student-{zh,en}.svg` | 第8、14页 | 公式 + 双语 SVG + 文字 |
| Eq. 6（p. 15） | 由点图反解焦距 f 的焦点重投影优化 | f = argmin Σ ((i,j) − f(X_i,j,0, X_i,j,1)/X_i,j,2)^2；Weiszfeld 迭代 | ZH/EN 9–10 分钟 | 无位图；文字与论证引用 | 第11页 | 文字/论证覆盖 |
| Eq. 7（p. 31，附录） | 边界 F1 指标定义 | F1(t) = 2·P(t)·R(t)/(P(t)+R(t)) | ZH/EN 9–10 分钟 | 无位图；文字与 Table 8 引用 | 第11页 | 公式 + 文字 |
| Eq. 8（p. 32，附录） | 鲁棒 MAE：丢弃误差最大的 20% 像素后求平均 | top-20% 丢弃；L_MAE 公式 | ZH/EN 3–5 分钟、附录配方 | `fig3-prompt-{zh,en}.svg` 小例子 | 第6、15页 | 公式 + 双语 SVG + 文字 |
| Eq. 9（p. 32，附录） | 真值深度按中位数归一化 | C~ = C − median(C) | ZH/EN 3–5 分钟 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 文字 |
| Eq. 10（p. 32，附录） | 预测深度按中位数归一化 | C^~ = C^ − median(C^) | ZH/EN 3–5 分钟 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 文字 |
| Eq. 11（p. 32，附录） | 多尺度 Scharr 梯度 L1 损失 | L_{s,p,M}，Scharr，L1，6 尺度 | ZH/EN 3–5 分钟、附录配方 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 文字 |
| Eq. 12（p. 32，附录） | SSI-MAGE：尺度/偏移不变的梯度损失 | L_SSI-MAGE(C^, C) = L_{S,1,6}(C^~, C~) | ZH/EN 3–5 分钟、附录配方 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 文字 |
| Eq. 13（p. 32，附录） | 加权总损失（主文 Eq. 4 的权重形式） | α = 15，β = 5 | ZH/EN 3–5 分钟、附录配方 | `fig3-prompt-{zh,en}.svg` | 第6、15页 | 公式 + 文字 |
| Eq. 14（p. 32，附录） | 学生损失：对 D_log 预测做 L1 蒸馏 | L_Student = (1/N) Σ \|D_log(D^_i) − D_log(D_i)\| | ZH/EN 5–7 分钟、附录配方 | `fig4-student-{zh,en}.svg` | 第8、14页 | 公式 + 双语 SVG + 文字 |
| Eq. 15（p. 33，附录） | 学生总损失：蒸馏项 + SSI-MAGE 辅助项 | L_StudentTotal = L_Student + γ·SSI-MAGE；γ = 10，δ = 2（按原文印刷） | ZH/EN 5–7 分钟、附录配方 | `fig4-student-{zh,en}.svg` | 第8、14页 | 公式 + 双语 SVG + 文字 |

## 论证图

主张从原文证据向上组织；每行写清“能证明什么”和“不能证明/结论边界”。证据等级只用直接证据/间接证据/讲者推断；外部目录线索不充当论文事实。

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/结论边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | Sparse Metric Prompt 把“空间结构”和“绝对尺度”拆成两个输入：图像给结构，约 1% 随机有效像素给尺度锚点，3 通道提示进入条件网络 | 直接证据 | PDF p. 1 Fig. 1；p. 6 Eq. 2–3；p. 8 Eq. 5 上下文；p. 22 Table 15；Sec. 3.2 | 提示是 (x,y,d) 稀疏点集，N∈[2000,40000]，约 1%；条件预测 D=fθ(I,P)；增加提示点收益递减 | 不能证明任意真实传感器稀疏模式都等价；论文只做随机采样提示，未验证真实 LiDAR 点型提示；不能证明提示本身就是唯一增益来源 | ZH/EN 2–3 分钟、3–5 分钟 | 第3、5、6页 |
| C2 | 20M image-depth、10,000+ 相机型号的异构数据可通过 Reconstructed/Captured/Rendered 三来源聚合，并用 DepthPro 先验 + PDSA/GMDR 准备提示 | 直接证据 | PDF p. 1 Fig. 1；p. 6 Fig. 3；Sec. 3.1–3.2；p. 4 正文 | 数据规模与相机多样性；提示准备把先验深度对齐到稀疏度量提示；伪标签近远覆盖更均衡 | 不能证明 PDSA/GMDR 各自贡献，原文没有单独消融；提示准备依赖外部 DepthPro 与 See3D 类流程；中心投影限制未覆盖非中心投影 | ZH/EN 0–2 分钟、3–5 分钟、7–8 分钟、局限 | 第2、4、5页 |
| C3 | 数据规模 scaling 明确：训练数据从 5% 到 100% 时 KITTI 8× AbsRel 单调下降；小数据阶段仍落后规则式 PromptDA | 直接证据 | PDF p. 4 Fig. 2a；p. 20 Sec. 5.1；p. 9 Table 1 | 5%/10%/20%/40%/80%/100% 对应 5.22/4.25/3.98/3.02/2.63/2.34；2000 万对数据带来稳定趋势 | 不能证明模型规模 scaling；不能证明 5% 小数据也领先 PromptDA 1.75；不能外推到更大模型/更多数据必然继续线性提升 | ZH/EN 7–8 分钟、11–13 分钟 | 第7、14页 |
| C4 | 零样本深度超分/补全整体强，但不是每格第一：12 格中 7 格排名第 1，5 格被 PromptDA/PriorDA/LingBot-Depth 超过 | 直接证据 | PDF p. 9 Table 1；p. 9 正文 | Ours-Pretrain 值域 0.84–3.53；5 个例外：NYUv2 16× PromptDA 1.75、PriorDA 2.01；ETH-3D 8× LingBot-Depth 1.18、16× 1.54；KITTI Extreme LingBot-Depth 3.26 | 不能证明“全部最优”；不能复现目录所谓“提示超分平均 AbsRel 1.50%”（1.50 实为 Table 3 的 Rank）；结论边界是整体竞争力而非逐格 SOTA | ZH/EN 7–8 分钟、11–13 分钟、局限 | 第9、13页 |
| C5 | 教师训练依靠共享 ViT、条件 DPT 头（约 +5% 参数）、鲁棒 MAE（丢 top-20%）与 SSI-MAGE（Scharr + L1 + 6 尺度）在噪声异构数据上学习 | 直接证据 | PDF p. 7 Sec. 3.3；Eq. 4；p. 32 Eq. 8–13；p. 7 正文 + Fig. 4 | 条件 DPT 头只增加约 5% 参数；鲁棒 MAE 明确丢弃最大 20% 误差；SSI-MAGE 对尺度/偏移不敏感，适合伪标签/异构数据 | 不能证明鲁棒 MAE、SSI-MAGE、条件头各自单独带来多少增益（主表未给 prompt-only 或逐项 loss 消融）；不能证明所有噪声类型都稳健 | ZH/EN 3–5 分钟、附录配方 | 第6、15页 |
| C6 | 蒸馏学生用 D_log 与 Deep-to-Deep 反向跳连接近教师，但只在伪标签上明确改善 AbsRel，真实噪声 RMSE 存在反例 | 直接证据 | PDF p. 7 Fig. 4；p. 8 Eq. 5；p. 21 Table 12；p. 22 Table 14；p. 32–33 Eq. 14–15 | NuScenes Pseudo AbsRel 0.187→0.125、ETH3D Pseudo 0.269→0.182；ETH3D Pseudo RMSE 1.44→1.898；NuScenes Real AbsRel 0.213→0.235；ETH3D Real RMSE 5.353→5.490；C=400，γ=10，δ=2 | 不能证明 Deep-to-Deep 在所有噪声上更好；Table 12 只隔离跳连设计，不是提示注入消融；不能证明 C/γ/δ 已最优 | ZH/EN 5–7 分钟、11–13 分钟 | 第8、12、13页 |
| C7 | Radar 迁移提升明显但口径必须限定：0–50 m MAE 从 1335.4 降到 651.4（约降 51%），RMSE 从 2958.8 降到 2084.4（约降 30%，并非减半） | 直接证据 | PDF p. 10 Table 2；p. 24–25 Fig. 17–18；p. 9 正文“Radar excluded from pretraining” | Finetune 在 0–50/0–70/0–80 m 的 MAE/RMSE 全面低于 From-Scratch；Radar 未参与预训练；真实车采集展示超分/补全 | 不能把“约一半”套到 RMSE；不能把定性真实世界图当量化指标；未报告雷达噪声类型逐项消融 | ZH/EN 8–9 分钟、11–13 分钟 | 第10、13页 |
| C8 | 无提示学生在 10 类下游任务上整体强，但存在弱项（Sintel、VSI Appearance Order、LIBERO 仅小幅提升） | 直接证据 | PDF p. 11 Table 3–4；p. 15–16 Table 5–8；p. 17–18 Table 9–11；pp. 12–22 Fig. 6–14 | Table 3 Rank 1.50；Table 5 无内参 Avg. Rank 1.88；Table 7 标定 Rank 1.50；Table 8 边界 Rank 1.67；Table 9 MapAnything Avg AbsRel 29.02→12.44、δ1 65.42→86.68；Table 10 Avg 86.6→87.7；Table 11 Avg 58.3、Rank 1 | 不能证明每个下游都大胜：Sintel δ1 27.7、AbsRel 0.792 偏弱；VSI Appearance Order 29.0、Room Size 65.0 有短板；LIBERO +1.1 个点需谨慎；部分任务评测协议不同（帧数等） | ZH/EN 9–10 分钟、10–11 分钟、局限 | 第11、15页 |
| C9 | 推理成本与训练成本必须一起讲：Student-PointMap 最轻（326M、29.4ms），Ours-PreTrain 993M、285.2ms，教师/学生训练各 144 张 H200 | 直接证据 | PDF p. 21 Table 13；p. 29–33 Sec. 7 训练细节 | FP32 延迟与参数量；教师 144 H200/100k steps、学生 144 H200/200k steps、PointMap 微调 80 H200/10k steps | 不能证明实际部署端到端吞吐/功耗；FLOPs@HD 与原生分辨率口径不同；不能忽略 144 H200 级训练门槛 | ZH/EN 11–13 分钟、成本 | 第12、15页 |
| C10 | 真实世界与未见域泛化是重要补充证据，但主要是定性展示；论文同时承认中心投影、架构 scaling、提示准备依赖等边界 | 直接证据 | PDF p. 23–29 Fig. 16–23；p. 24 Fig. 17；p. 25 Sec. 6.1；p. 26 Sec. 6.3；p. 29 局限段 | 真实车 3 相机 + 128 线 LiDAR、雨雾夜、鱼眼/全景/风格图均给出零样本或未微调可视化；中心投影与算力边界在原文讨论 | 不能把定性图当定量 SOTA；鱼眼/全景没有报告数值指标；中心投影假设与非中心投影相机仍是未验证边界；未见域定性样例不等于统计泛化 | ZH/EN 8–9 分钟、局限 | 第10、15页 |
| C11 | 原文存在若干版本/排版冲突与未报告项，分享时必须如实标注 | 间接证据 | PDF p. 21 Table 12；p. 22 Table 14；p. 24“MoGo-2”印刷；p. 33 Eq. 15；外部目录行 #30（外部补充，非 PDF） | Table 14 区间写“10-30m”但相邻为 10-20/30-40，疑为 20-30m 排印；训练细节写“MoGo-2”，上下文指 MoGe-2；Eq. 15 的 γ=10、δ=2 按印刷记录；教师骨干完整初始化未逐项展开 | 不能把外部目录“平均 AbsRel 1.50%”当论文事实；不能擅自修改原文数字；不能确认预印本/ECCV 版本差异是否已修正排印 | ZH/EN 局限、版本冲突、一页速查 | 第12、15页 |

## 论文类型路由

主导类型：新机制/新模块

路由理由：论文的核心贡献不是单一新损失或新数据集，而是把“稀疏度量提示”做成跨相机/跨数据的统一条件接口，并配套教师的条件注入机制（共享 ViT + 条件 DPT 头，约 +5% 参数）与学生蒸馏机制（D_log 距离均衡 + Deep-to-Deep 反向跳连）。证据入口是机制定义与消融：Fig. 1、Fig. 3、Fig. 4、Eq. 1–5、Table 12/14/15 及 Sec. 3.2–3.3、Sec. 5.1–5.6。新任务/Benchmark 与系统/效率是次要成分：论文覆盖 10 类下游任务并有成本/延迟表，但新颖性主线仍是条件预测机制与蒸馏模块。

证据入口：Sec. 3.2（Sparse Metric Prompt 与提示准备）、Sec. 3.3（提示注入与教师损失）、Fig. 1–4、Fig. 2、Table 12（架构消融）、Table 14（训练目标按深度区间消融）、Table 15（提示点数与 C 系数）、Sec. 5.1（数据比例 scaling）、Sec. 7（训练配方与成本）。

## 费曼备课蓝图

**一句话先讲清**：普通深度模型只给“近大远小”的相对结构；MetricAnything 在训练时把深度图挖掉 99% 的像素，只留约 1% 带真实米的稀疏锚点作为提示，让模型学“看图补全并听锚点纠正尺度”；部署时再用一个只看 RGB 的学生把这种能力蒸馏走。

**可算 toy 小例子（现场可手算）**

1. **尺度锚点 toy**：一张图有 100×100=10,000 个有效像素；1% 提示就是 N=100 个带 (x,y,d) 的点。若只给模型 1 个锚点 d=4 m，模型只能把相对深度整体缩放到这个尺度；给 100 个带噪锚点，就必须学会“有的锚点错了，要综合判断”。N 从 500 增到 64,000 时，Hypersim AbsRel 只从 0.043 降到 0.031，但时间从 224 ms 增到 308 ms，说明提示点数存在边际收益递减。
2. **鲁棒 MAE toy**：5 个像素误差为 0.02、0.05、0.10、0.20、1.00 m。普通 MAE 按 5 个平均约 0.274 m；丢弃误差最大的 20%（即 1.00 m 那个）后，剩下四个平均 0.0925 m。这样讲解 Eq. 8 的 top-20% 丢弃为什么能抗离群噪声。
3. **D_log toy**：C=400 时，D_log(4)=1−ln(4)/ln(400)≈0.769；若 4 m 处相对误差 10% 变成 4.4 m，D_log(4.4)≈0.753，两值差约 0.016。再看 400 m 变成 440 m：D_log 从 0 变到约 −0.016，差值仍约 0.016。于是同样 10% 相对误差在近处和远处受罚接近，不会像普通逆深度那样远处梯度几乎消失（对应 Eq. 5 与 Fig. 15）。

**边界与反事实（讲清“不成立时”会怎样）**

- **反事实 1（去掉提示）**：教师测试时若把提示拿掉，就失去绝对米制锚点；这正是要蒸馏 RGB-only 学生的原因，不能把学生精度直接归因于教师提示。
- **反事实 2（噪声类型翻转）**：把 Table 12 的 Real 换成 Pseudo，Deep-to-Deep 的 AbsRel 变好；但在 NuScenes Real 上 0.213→0.235 变差、ETH3D Pseudo RMSE 1.44→1.898 变差，所以“更深跳连总是更好”是假命题。
- **反事实 3（提示准备去依赖）**：若不用 DepthPro 先验或去掉 PDSA/GMDR，会怎样？原文没有单独消融，只能诚实说“未报告”，不能宣称任一组件独立有效。
- **边界**：中心投影假设、只测数据比例 scaling 未扫模型规模、训练要 144 张 H200 级算力、雷达未参与预训练、真实世界图多为定性；目录“平均 AbsRel 1.50%”查无实据。

**teach-back 检查题（检查听众是否真的懂）**

1. 为什么稀疏提示不是普通的深度补全任务？检查点：回答必须提到“锚点带绝对米制、模型要同时纠正有噪锚点”，而不是只背“随机掩码”。
2. 在 12 格 Table 1 里，为什么不能说 Ours 全面最优？检查点：至少说出 7/12 第 1、5 个例外，并举出 PromptDA 1.75 或 LingBot-Depth 1.18。
3. Radar 的“降低约一半”指什么？检查点：0–50 m MAE 1335.4→651.4；RMSE 2958.8→2084.4 只降约 30%，不是一半。
4. 为什么 Table 12 不能当成“提示注入消融”？检查点：它比较 U-Net 跳连与 Deep-to-Deep 跳连，提示注入本身没有被单独移除对照。
5. D_log 的 C=400 起什么作用？检查点：把近处和远处相同相对误差拉平，避免远处梯度衰减；若 C 太小/太大，曲线形状改变（Table 15 右、Fig. 15）。
6. 论文的四个重要边界是什么？检查点：中心投影、数据 scaling 非模型 scaling、提示准备依赖外部先验、H200 高算力，以及真实世界定性为主。

## 分层 Deck 计划

**核心收获**：听完只带走三句话——(1) 用约 1% 带米制锚点的稀疏提示，把深度预训练的“尺度问题”变成条件预测接口；(2) 20M 异构数据带来明确数据 scaling，但论文只在 7/12 个 Table 1 格子排名第 1，5 个例外要如实讲；(3) 蒸馏学生的 D_log 与 Deep-to-Deep 主要在伪标签有效，真实噪声、雷达 RMSE 与算力成本都有边界。

**主线（15分钟，第1–12页）**：共 12 页，按“问题 → 机制 → 证据 → 边界”走完，每页 1 个 takeaway，留 30–45 秒缓冲给追问。

- 第1页 封面：MetricAnything 标题、20M / 10k+ / 10 三个数字、Fig. 5 视觉锚点；Board order 定 15 分钟预期。
- 第2页 为什么跨相机度量深度会坏：三种失败源 + Fig. 1 总览 + core bet，建立“不是再训一个深度模型”的问题感。
- 第3页 一条流水线三招：学生/教师角色与三步总览（`fig1-overview-en.svg`），先给全局地图。
- 第4页 数据引擎：20M、10k+、三来源数据家族 + Fig. 3 深度分位对比，讲清“脏数据为何可用”。
- 第5页 Sparse Metric Prompt：1% 像素、3 通道、Eq. 1–3 与 toy 小例子（`fig3-prompt-en.svg`）。
- 第6页 教师网络与鲁棒损失：共享 ViT + 条件 DPT 头（约 +5% 参数）、鲁棒 MAE top-20% toy table、SSI-MAGE。
- 第7页 数据 scaling：5%→100% 的 KITTI 8× 曲线与 5.22→2.34；同时说清不是每格第一（`fig2-evidence-en.svg`）。
- 第8页 无提示学生：D_log、Deep-to-Deep 反向跳连、Fig. 4 架构图，预告 Table 12/14 的诚实边界（`fig4-student-en.svg`）。
- 第9页 零样本主结果：Table 1 原生表、7/12 第 1 与 5 个例外、Fig. 5 可视化，训练“读表不喊 SOTA”。
- 第10页 Radar 迁移：MAE 1335.4→651.4 与 RMSE 2958.8→2084.4 的区别、Fig. 18 真实车与 Fig. 20 鱼眼。
- 第11页 下游迁移：点图/标定/边界/MapAnything/VLA/VLM 六类汇总与 VSI 弱项，呼应“10 类任务”。
- 第12页 消融与成本：Table 12 四个反例、Fig. 14/15、Table 13 延迟、144 H200 与边界收束。

**追问备份（第13–14页）**：第13页 Backup A 放 Table 1、Table 2、Table 12 完整原生表，供“具体某格多少”的追问；第14页 Backup B 放 Table 15 提示点数折线图（原生可编辑图表）与 Table 14/C 系数文字，供“提示点数/C/区间”追问。主线被问住时直接跳转。

**课后附录（第15页）**：术语表（度量深度、相对深度、Sparse Metric Prompt、PDSA、GMDR、SSI-MAGE、D_log、Deep-to-Deep、Student-DepthMap、Student-PointMap）+ 三问 teach-back + 复现配方与未报告项清单（教师骨干细节、PDSA/GMDR 无单独消融、MoGo-2/10-30m 排印、目录 1.50% 冲突）。

**高频追问与落点**：问“每格都第一吗”跳第9/13页；问“RMSE 也减半吗”跳第10/13页；问“Table 12 不是说 Ours 更差吗”跳第12/13页；问“提示点越多越好吗”跳第14页；问“1.50% 哪来的”跳第12/15页并与 Table 3 Rank 1.50 区分；问“能否真实 LiDAR 当提示”说明是讲者延伸、原文未验证（第15页边界清单）。

## 五角色审阅与落实

### 学弟/基础较差视角

- 问题：metric depth、affine-invariant depth、relative depth 一上来就混；Sparse Metric Prompt 容易被误解成“普通补全”；D_log 与反向跳连容易变成名词背诵。
- 修正/已落实：MD 0–2 分钟先补“绝对米制 vs 尺度不确定”底座；3–5 分钟用“100×100 图取 1% 锚点”与“带 1% 真值米的补全”类比；5–7 分钟加 D_log 的 4 m/400 m 手算 toy；PPT 第5/6/8页放可算小例子与“请学弟复述”notes。仍未完全消除的是 Table 1 四种提示列较密，现场策略是只展开 8× 与 Extreme，其余让听众看第13页备份表。

### 导师视角

- 问题：初稿容易把“数据多”误讲成模型架构 scaling；容易只展示最好看的结果而忽略 5 个例外；容易把 Table 12 的跳连消融当成提示注入消融。
- 修正/已落实：论证图拆出 C3（数据比例 scaling 非模型 scaling）、C4（5 个例外名单）、C6（Table 12 只是跳连对照）；MD 与 PPT 第7/12页明确写“boundary/counterexample”；把“可证伪后续问题”标为讲者延伸而非论文结论。已删除任何“全格 SOTA/平均 AbsRel 1.50%”的表述。

### UI 设计师视角

- 问题：初版 PPT 封面统计数字与标签重叠，Backup A 标题与表格重叠，部分表头深底深字对比不足；第11页右侧多段文字与图注曾发生重叠；Table 12 在 Backup A 与第12页的窄列字号需要压缩。
- 修正/已落实：按 `read_slide` 的几何数据重排封面标签到 y≈432 px、缩短 Backup A 标题并缩小框高、修复幻灯片第11页右侧段落、所有表头统一白字粗体、Backup A 与第12页 Table 12 使用 12.5–13pt；SVG 统一短标签、英文图无 CJK、无公式占位符。`check_deck` 最后一次审计已无 overlap/overflow/低对比度错误，仅保留“preview 字号偏小”的 readability advisory（源字号多为 13–14pt，属提示性建议）。

### 原作者视角

- 问题：Table 1 的 5 个例外必须准确点名；目录“提示超分平均 AbsRel 1.50%”在 PDF 中查不到；Table 2 的“接近减半”仅限 0–50 m MAE；原文排印“MoGo-2”“10-30m”需要标注而不是静默改数。
- 修正/已落实：逐格复核 Table 1（7/12 rank 1；PromptDA 1.75、PriorDA 2.01、LingBot-Depth 1.18/1.54/3.26）；把 1.50 归位到 Table 3 的平均 Rank，并作为外部目录冲突列入局限；Radar 口径限定为 MAE 0–50 m 约降 51%、RMSE 约降 30%；排印冲突按原文保留并加“疑为 MoGe-2/20-30m”说明；Eq. 15 按印刷记录 γ=10、δ=2。

### 备课老师视角（整合四位听审）

- 问题：15 分钟容易在“数据规模 + 机制 + 下游 10 任务 + 消融”之间平均用力，导致学生记不住主线；备份页与主线页的跳转没有写进讲者备注；若被追问“1.50%”容易现场卡壳。学弟反馈术语密度高，导师要求边界前置，UI 反馈备份页偏挤，原作者要求逐格口径准确。
- 修正/已落实：主线压到第1–12页共 15 分钟，固定“问题→机制→证据→边界”节奏；第13–14页只做追问备份、第15页做课后附录；每页讲者备注统一包含 Board order、Check question、Teach-back 三个教学支架（共 15 页 notes）；把“1.50% 冲突、Table 12 反例、雷达 RMSE、144 H200”四张高频问答卡写进 MD 与第12/15页；开讲前用第15页三问做 2 分钟 teach-back 预演，若听众答不出“5 个例外/雷达 RMSE 不半减”就回到第9/10页。

## 局限、冲突与未报告项

1. **不是每格 SOTA**：Table 1 中 Ours-Pretrain 在 12 格只有 7 格排第 1；5 个非第 1 格为 NYUv2 16× PromptDA 1.75、NYUv2 LiDAR PriorDA 2.01、ETH-3D 8× LingBot-Depth 1.18、ETH-3D 16× LingBot-Depth 1.54、KITTI Extreme LingBot-Depth 3.26。Ours 的 12 格 AbsRel 范围为 0.84–3.53。
2. **目录数字冲突**：目录行 #30 写“提示超分平均 AbsRel 1.50%”，但 PDF 没有该平均 AbsRel；1.50 是 Table 3 中 Student-DepthMap 的平均 Rank。按“外部目录线索错误/待核对”处理，不作为论文事实。
3. **Radar 口径**：0–50 m MAE 从 1335.4 降到 651.4（约 51% 降幅），但同口径 RMSE 从 2958.8 降到 2084.4（约 30% 降幅，并非减半）；0–70/0–80 m 同样不是统一“减半”。预训练明确排除 Radar，真实车/雨雾/夜视图主要为定性展示。
4. **Table 12 真实噪声反例**：NuScenes Real AbsRel U-Net 0.213 优于 Ours 0.235；ETH3D Real AbsRel 0.327 优于 Ours 0.334；ETH3D Real RMSE 5.353 优于 Ours 5.490；ETH3D Pseudo RMSE 1.44 优于 Ours 1.898。优势只在 NuScenes Pseudo AbsRel（0.187→0.125）、ETH3D Pseudo AbsRel（0.269→0.182）等格成立。
5. **不是提示注入消融**：Table 12 只比较经典 U-Net 跳连与 Deep-to-Deep 跳连，没有单独移除 Sparse Metric Prompt 或条件头；不能拿来证明“提示注入单独有效”。
6. **缺失的消融/报告**：没有 PDSA、GMDR、提示准备流程、DepthPro 先验、鲁棒 MAE 单独消融；没有模型规模/架构 scaling sweep（仅数据比例 5%–100%）；教师骨干完整初始化与细节未逐项展开（附录只给部分训练超参），PPT 第15页按“未报告项”列出。
7. **中心投影边界**：论文明确假设/主要验证中心投影；Fig. 20/22 虽展示鱼眼/全景定性泛化，但没有报告这些域的定量指标，不能宣称已解决非中心投影。
8. **算力门槛**：教师 144 张 H200、100k steps/10k warmup；学生从头 144 张 H200、200k steps/5k warmup；Student-PointMap 微调 MoGe-2 需 80 张 H200、10k steps；VLM/VLA 适配也使用多节点多卡。单卡复现教师/学生从头训练不现实，分享时必须标注。
9. **弱项与小幅提升**：Table 3 Sintel δ1 27.7、Table 4 Sintel AbsRel 0.792 偏弱；Table 11 VSI-Bench Appearance Order 29.0、Room Size 65.0 为弱项；Table 10 LIBERO 平均 87.7 仅比 Baseline-DAV2 86.6 高 1.1 个点；解读时避免“全面碾压”。
10. **原文排印/版本疑点**：训练细节写“MoGo-2”，上下文应为“MoGe-2”；Table 14 的“10-30m”与相邻“10-20m/30-40m”不连续，疑为“20-30m”；Eq. 15 按原文印刷为 γ=10、δ=2；这些不改数字，只在 MD/REVIEW 标注。
11. **提示与真实传感器差距**：全部主实验提示来自随机采样像素（N∈[2000,40000]），真实 LiDAR/Radar 稀疏性、线束模式、错位噪声只通过 Radar 迁移与真实车定性展示间接涉及；用在线真实稀疏点替代随机提示是讲者延伸，未经论文验证。
12. **数据规模与质量**：20M 对和 10,000+ 相机型号是聚合规模，但各数据源质量/分布不平衡；论文的 scaling 是数据比例消融，不是对“更多相机/更多噪声类型”的因子控制实验。

## 校验与复现记录

**1) 语义校验器（最终运行）**

命令：

`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Depth Estimation and Geometry/MetricAnything"`

实际结果摘要：退出码 0；`Summary: 0 failure(s), 1 warning(s)`；唯一 warning 为 `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`。OK 项覆盖：英文 MD 无 CJK；中英 MD 本地链接、表格列数与算术检查通过；`bilingual decimal multisets match`；`REVIEW.md` 论证图可追溯主张 11 条；论文类型路由识别为“新机制/新模块”；`assets` 12 张 source figures、4 组双语 SVG；`MetricAnything-sharing.pptx` 15 页、16 个嵌入媒体文件、15 个 notes、15 个 teaching-guided notes；`check_deck` 的 planProgress count-aligned（planned 15/actual 15）。

**2) PPTX 构建与交付回执（Office MCP Presentations:pptx）**

- 构建方式：只用 Office MCP `begin_deck` / `set_plan` / `put_page` / `apply_ops` / `check_deck` / `save_document`，未启动或结束任何 Microsoft Office/PowerPoint/WPS 进程。
- 画布：1280×720 px（EMU/px 9525），15 页 = 12 页主线 + 2 页追问备份 + 1 页课后附录。
- 原生对象：原生可编辑表格 10 个（含 Table 1、Table 2、Table 12、glossary 等），原生可编辑折线图 1 个 `chart_r4c`（Table 15 提示点数，含 embedded XLSX，`editableData: true`）。
- 嵌入媒体：`unzip -Z1` 实查 `ppt/media/` 共 16 个文件（`image1.png` + `merged1.png`–`merged15.png`），含全部 4 张英文 SVG 的 1280×720 PNG 渲染（`fig1-overview-en`、`fig2-evidence-en`、`fig3-prompt-en`、`fig4-student-en`）与 12 张 source figures，满足 ≥4 与 ≥（EN SVG 数 + 1）。
- notes：15 个 notes 页对应 15 页幻灯片；每页 notes ≥40 字符，且每页均包含 `Board order`、`Check question`、`Teach-back` 三个教学支架。
- 最后 `check_deck`（revision 26，dirty true）：`validation: deterministic-layout-and-table-text; visual-review-not-performed`；`planProgress.status: count-aligned`（planned 15 / actual 15）；`auditSummary.status: needs_review`，14 页仅有“Readability advisory: small paragraph text … median 17.3–19.3px”提示（源字号 12.5–14pt，属提示性建议；无 overlap、无 text overflow、无低对比度/空表问题）；`delivery.status: complete`，`issueCount: 0`，`issues: []`。
- 最后 `save_document`（expectedRevision 26）：返回 revision 27、`dirty: false`、`saved: true`、`validation: saved-file-reopened; visual-review-not-performed`、`slideCount: 15`、`delivery.status: complete`、`issueCount: 0`。保存后复查 `unzip -Z1`：slides 15、notesSlides 15、media 16（另有 `ppt/media/` 目录项本身不计入媒体）。

**3) 视觉与 SVG 检查（诚实披露）**

- 4 组双语 SVG 均用 headless Edge + 隔离 scratch profile 渲染为 1280×720 PNG 并逐张目视检查（在 `.tmp-metricanything/svgcheck/` 生成 8 张渲染，无重叠/溢出/文字截断；英文 SVG 无 CJK、无 `data-math`）。4 张英文 SVG 的 PNG 渲染已嵌入 PPTX。
- 12 张 source figures 均经 PDF 页面渲染后裁切，PNG 宽度 1520–2020 px、大小 45KB–4.7MB，均 ≥800px 且 ≥8000 bytes；未使用整页原样截图。
- 对最终 PPTX 未逐页渲染导出 PNG 进行检查；**full-slide visual preview not performed**。上述 `check_deck` 是确定性的对象几何/文本审计，不等于整页视觉预览；因此保留 `WARN [VISUAL]` 警告，不伪造视觉通过证据。PPTX 的实际投影/播放器兼容性仍建议在交付后由人工打开快速翻页确认。

**4) 清理记录**

- 交付完成后删除仓库根目录 `.tmp-metricanything/`（含 `full.txt`、页面渲染、SVG 渲染、Edge scratch profile）与空目录 `2026/sharing/Depth Estimation and Geometry/MetricAnything/.qoder-office-pptx-locks/`。
- 若发现仅占用 `.tmp-metricanything/` scratch profile 的 headless Edge 进程，仅终止该任务自有进程；未触碰 `bak/` 或其它主题目录；`bak/MetricAnything-20261215/` 保留。

---

## 2026-12-18 原生公式（OMML）注入轮

### 触发

上一节交付后 deck 仍有 7 个伪文本 run（`deck-guard` 报 `pseudo-formula runs: 7`、`native equations: 0`）：第 8 页的 `D_log = 1 - ln(D)/ln(C)` 在 15pt 加粗卡里会被读成 `Dlog=1-ln(D)/ln(C)`，下划线与斜杠都是纯文本，讲者只能临场口头更正。本轮把这些伪文本转成 PowerPoint 原生公式对象，只在 OOXML 层操作（`math-inject.mjs`），**全程未调用任何 office MCP 写入/保存工具**（`apply_ops`/`put_page`/`execute_slide_script`/`begin_deck`/`save_document`/`put_image`），也未启动、接管或结束任何 Office/WPS 进程。映射文件 `math-map.mjs` 与本节同级，deck 可从备份重建。

### 页码映射（重要）

包内没有 `ppt/slides/slide11.xml`，`--scan` 与 `deck-guard` 打印的是**文件号**，不是放映页号：

| 文件 | slide1–slide10 | slide12 | slide13 | slide14 | slide15 | slide16 |
| --- | --- | --- | --- | --- | --- | --- |
| 放映页 | 第 1–10 页 | 第 11 页 | 第 12 页 | 第 13 页 | 第 14 页 | 第 15 页 |

所以 `--scan` 的 `p16` 是放映最后一页（第 15 页课后附录），`p8` 才是第 8 页。

### 每页公式清单（12 条 / 5 个 slide 部件 / 7 组 AlternateContent）

| 文件（页） | 条数 | 转换的原文 | MD 依据（中英同行） |
| --- | --- | --- | --- |
| `slide4.xml`（第 4 页） | 1 | `{G, M}`（Eq. 1 监督对，花括号为字面 run） | L59 |
| `slide5.xml`（第 5 页） | 1 | `M'`（提示掩码；撇号沿用 deck 的 ASCII `'`） | L94 |
| `slide8.xml`（第 8 页） | 4 | 标题 `D_log`；卡片 `D_log = 1 − ln(D)/ln(C)`（`m:type="lin"` 线性分式）；`C = 400`；绝对值句 `delta D_log ~ 0.016`（原文两侧为竖线）里的 `D_log` | L127（Eq. 5）、L135、L173 |
| `slide15.xml`（第 14 页） | 3 | `C = 400`、`C = 50`、`C = 600`（Table 15 右 C 扫描） | L129、L166–171 |
| `slide16.xml`（第 15 页） | 3 | `D_log`、`D = 4`、`D = 400`（复述题 2；单位 m 留在文本里） | L133、L135、L173 |

`ln` 走 `m:func`＋正体 `fName`，`log` 下标走正体 run（MD 的 `D_log` 即论文的 $D_{\log}$），变量 `D/C/G/M` 走数学斜体字母，数字与 `= − , ' { }` 保持原字符。结构自检：7 组 `AlternateContent` 的 `p:cNvPr id/name` 与 `a16:creationId` GUID 在 Choice/Fallback 两支**完全一致**（7/7、7/7），40 个 `m:r` **全部带 `<a:solidFill>`**（继承宿主卡片色，不会退回主题色）。deck 正文里组合附加符（U+0300–030F / U+20D0–20DC）计数为 **0**，本轮不需要 `M.acc`；也没有 `∑ ∫ √`，`M.nary` 与根号缺口本轮未触及。

### 刻意保持文本的 run（含理由）

1. **未做（表格内）**——注入器只包 `<p:sp>`，`<a:tbl>` 单元格无法注入，且不手改 XML 强行包装 `p:graphicFrame`：
   - `slide6.xml`（第 6 页）鲁棒 MAE 表：`mean = 1.44`、`mean = 0.55`、`(0.2 + 0.3 + ... + 1.0 + 9.0) / 10`、`Remove 9.0 and 1.0; sum 4.4 / 8`、`1.44 -> 0.55 (almost 3x)`；
   - `slide16.xml`（第 15 页）术语表：`D_log`、`1 - ln(D)/ln(C), C = 400`、`Deep ViT features -> deep decoder`。
   这 8 个单元格是全 deck 剩下的真公式伪文本；`validate-sharing` 的 `WARN [EQ]` 报的 `slide(s) 6=2 16=2` 正是其中被 `--scan` 看见的两个（`mean = 1.44`、`mean = 0.55`）。第 6 页因此**一个公式都没有**：它唯一的公式内容全在表里。
2. **第 6 页流程图标签** `RGB image I`、`Sparse prompt P`、`Validity mask M'`、`Metric depth D`、`H x W`：散文式裸单字母（保持清单），且注入器的 `find` 是 `indexOf` 而非词边界——`find: "P"` 会命中 "prompt" 里的 P，四个标签无法一致处理；只转其中三个会把同一张流程图劈成两种体例，故整组留作文本。
3. **第 8 页 `|delta D_log| ~ 0.016` 的竖线、`delta`、`~`**：deck 拼的是英文单词 "delta"，MD L135 写 `|ΔD_log| ≈ 0.016`。把拼写改成希腊字母是改正文而不是改排版（`asciiFold` 刻意不折它），所以只把带下标的 `D_log` 转成公式，其余留在散文里。
4. **`N in [2,000, 40,000]`（第 3、5、14 页）**：deck 用单词 "in"，MD L94 用 `∈`；方括号又必须写成字面 run（`asciiFold` 不剥 `[` `]`，`m:dPr` 排在 `m:e` 之前会被漂移审计当成吞字）。它是取值范围，与保留清单里的尺寸/数量模板同类。
5. **尺寸与规模模板**：`H x W x 3`、`H x W`、`1536 x 1536`、`4x4`、`20M`、`10,000+`、`144 H200`、`80 H200`、`20M pairs · 10k+ camera models`。
6. **读数串（箭头是散文，不是关系算子）**：第 7 页 `5.22 → 4.25 → 3.98 → 3.02 → 2.63 → 2.34`、第 10 页 `1335.4 → 651.4` / `2958.8 → 2084.4`、第 12 页 `0.187 → 0.125`、第 13 页 `5% 5.22 → 100% 2.34`、第 14 页 `Depth 0.574 → 0.689; Log …` 与 `500 → 0.043 (224 ms)`、第 15 页 `1.44 → 1.898`。
7. **`total alpha = 15, beta = 5`（第 6 页）**：deck 与 MD L315 都拼英文单词，写成 α/β 就是改正文。
8. **计算机记法超参**：`lr 1e-6 ViT / 1e-5 DPT + prompt`、`2e-6 / 2e-5`、`2.5e-6 / 2.5e-5`、`AdamW 1e-5`、`AdamW 5e-4`——`1e-6` 是代码写法，不是 MD 的 `10^{-6}`，改成上标等于替换文本。
9. **文献引用与列头**：`Eq. 1`、`Fig. 5`、`Table 12`、`Sec. 3.2–3.3`、`Table 14: DIODE AbsRel by distance`、`8x / 16x / LiDAR / Extreme`、`0-50 m`。
10. **模型与代码名**：`DINOv3 ViT-H+/16`、`MoGe-2`、`DepthPro`、`See3D`、`PDSA`、`GMDR`、`SSI-MAGE`、`LLaVA-NeXT-Video-7B`、`FlashAttention + ZeRO-2 + BF16`、`VQ-VAE`、`LoRA`。
11. **百分比、序数与装饰分隔**：`~1%`、`top-20%`、`~5%`、`51%`、`5th/95th percentiles`、`Data engine → sparse metric prompt → teacher → distilled student`、卡片标题里的 `·`。

### 校验与复现命令（全部实跑，结果尾部照抄）

1. 改前 `deck-guard.mjs --deck MetricAnything-sharing.pptx` → `native equations: 0; mc:AlternateContent groups 0, fallback-blank 0, empty OMML argument groups 0` / `pseudo-formula runs: 7` / `baseline: slides=15 media=16 eqs=0 notes=15` / **CLEAR**（此时 MCP 写入尚不危险，注入后转为 HARD BLOCK）。
2. `math-inject.mjs --deck … --scan --all` → `per slide: p6=2 p8=2 p16=3`、`candidate runs: 7`（文件号）。
3. 干跑 `math-inject.mjs --deck … --map math-map.mjs` → 7 行 `OK slideN eqs=k "…"`，**无一行 `!!`**；尾部 `xml well-formed: all 75 parts`、`equations per slide: slide4=1 slide5=1 slide8=4 slide15=3 slide16=3`、`(dry run: no --out given, nothing written)`。
4. 副本试写 `… --out "$TEMP/ma-eqtest.pptx"` → `wrote C:/Users/chenma16/AppData/Local/Temp/ma-eqtest.pptx (22278974 bytes, read-back verified, 12 equations)`；对该副本 `--verify` → `no prose drift between Choice and Fallback`；对该副本 `deck-guard` → `empty OMML argument groups 0`（没有 `[]` 造成的空槽，不会出现"修复此文件"）。
5. 原位安装 `… --install --backup MetricAnything-sharing_bak_1.pptx`（`_bak_1` 此前不存在，`ls` 返回 no match，故用 1）→ `installed over MetricAnything-sharing.pptx; backup at MetricAnything-sharing_bak_1.pptx; equations now on disk: 12`。
6. 装后 `--verify` → `equations per slide: slide4=1 slide5=1 slide8=4 slide15=3 slide16=3` / `no prose drift between Choice and Fallback`（Choice 与 Fallback 按文档顺序展平、ASCII 折叠后逐字符相等，无吞字/重字）。
7. 逐部件比对备份与成品（110 条目）→ `identical: 105`、`changed: 5`（仅 `slide4/5/8/15/16.xml`）、`entry ORDER identical: true`、`name mismatch: 0`；**其余 105 个部件与备份逐字节相同**。体积 22,441,283 → 22,278,974 B 来自重打包压缩级别，`pptx-zip.mjs` 已逐条目回读比对。
8. `pptx-zip.mjs verify MetricAnything-sharing.pptx` → `verified 110 entries, 15 slides, 16 media`。
9. 装后 `deck-guard.mjs --deck …` → `native equations: 12 (4:1 5:1 8:4 15:3 16:3); mc:AlternateContent groups 7, fallback-blank 0, empty OMML argument groups 0` / `pseudo-formula runs: 4` / `baseline: slides=15 media=16 eqs=12 notes=15` / **HARD BLOCK**：12 个公式只存在于 `mc:Choice`（MCP 读取器只看 `mc:Fallback`），今后对本 deck 的任何写入都只能走 `math-inject.mjs` 的 OOXML 路径。
10. `math-proof.mjs --deck … --out .tmp-eqproof/metricanything` → `MetricAnything-sharing: 12 native equation(s) across 5 slide(s) -> 2 sheet(s)`、`empty-flatten equations: none`、构造普查 `oMath=12 r=12 rPr=12 sty=12 t=12 sSub=4 sSubPr=4 … f=1 fPr=1 type=1 num=1 func=1 funcPr=1 fName=1 d=1 dPr=1 den=1`（每式只计一次）。
11. `validate-sharing.mjs --topic "2026/sharing/Depth Estimation and Geometry/MetricAnything"`（写本节之前）→ 尾部 `Summary: 0 failure(s), 6 warning(s)`；6 条为：`WARN [EQ]` 残留 4 个伪文本 run（`slide(s) 6=2 16=2`，即上表第 1 类表格单元格）、`WARN [EQ]` REVIEW 未记录原生公式、`WARN [EQ]` 12 式属 `mc:Choice` 独有、`WARN [DENSITY]` `1 slide(s) over 1400 body chars (slide16=1406), 1 more slide(s) at 1000-1400`、`WARN [BASELINE]` 缺 baseline 行、`WARN [VISUAL]` 整页视觉预览未取证。
12. 写完本节后再跑同一命令（**最终状态**）→ `OK: EQ: … has 12 native equation(s) on slide(s) 4=1 5=1 8=4 15=3 16=3`、`OK: BASELINE: … matches the recorded baseline (slides=15 media=16 eqs=12 notes=15)`、`Summary: 0 failure(s), 4 warning(s)`；剩余 4 条即下一节逐条披露者。中途曾因表格里写了裸竖线触发一次 `FAIL [BASE] REVIEW.md:241: table column mismatch (expected 4, got 6)`，已改写该行消除（这是记录文件的排版问题，与 deck 无关）。

### 证据表（proof sheet）能证明什么、不能证明什么

已逐张打开 `.tmp-eqproof/metricanything/math-proof-1.png`（第 1–8 式）与 `math-proof-2.png`（第 9–12 式）目检：12 条全部渲染成功，无躺平在基线上的式子。逐条核对结论——`{G, M}` 的左右花括号与斜体 G/M 齐全（浏览器 MathML 给字面括号加了空隙，PowerPoint 里是 Cambria Math 的字面字符，会更紧）；`M'` 的斜体 M 与撇号在位；`D_log` 三处的 `log` 是**正体**下标、基字母斜体且随宿主加粗；`D_log = 1 − ln(D)/ln(C)` 的减号、`ln` 正体函数名、两组圆括号、分子 D 与分母 C 全部齐全，没有少算子；`C = 400 / 50 / 600`、`D = 4 / 400` 数字未缺位。proof sheet 里那条分式画成**堆叠式**，而盘上 OMML 写的是 `m:type="lin"`（普查 `type=1`）——`math-proof.mjs` 不读 `m:type`，这是渲染器口径，不是 deck 缺陷。

**proof sheet 不能证明版式**：本机没有 headless PPTX 渲染器，proof sheet 是在浏览器里用 MathML 重排的，只能证明公式**内容与结构**，不能证明"公式在 13.5–15pt 卡片里没有把行盒顶出去"。本轮**未做整页 PPTX 版式渲染（page layout not visually verified）**，行高安全只由结构性论证支撑：分式用 `type="lin"`、无 `undOvr` 堆叠极限、无 `m:rad`、公式 run 的 `sz` 逐字继承宿主 run。

**请在 PowerPoint 里眼检第 4、5、8、14、15 页**（文件 `slide4/5/8/15/16.xml`），重点：① 第 8 页 30pt 加粗标题里的 `D_log` 有没有把标题行顶高、15pt 加粗卡里 `ln(D)/ln(C)` 线性分式是否与同行文字基线对齐；② 第 14、15 页各有一条 13.5pt 密集正文里塞了三个小式子（`C = 400/50/600`、`D_log`＋`D = 4`＋`D = 400`），确认没有异常换行或行距跳动；③ 公式字色与同卡片正文一致（40 个 `m:r` 均带宿主 `solidFill`）；④ 第 4 页 `{G, M}` 的括号间距是否可接受。第 6 页与第 15 页的表格单元格仍是伪文本，属已知未做项。

### 本轮遇到的工具链限制（未修改 `.qoder/skills/**` 任何文件，全部在 map 里绕行）

1. `--scan` 只捞到 7 个 run，而本轮实际注入 12 式分布在 7 个段落里——**它漏掉 4 个真候选**：`slide4` 的 `{G, M}, Eq. 1.` 被 `eqcite` 拒绝规则（`/(?:Eq|Equation|Formula)\s*\.?\s*\(?\d/i`）整段毙掉，尽管卡片正文正是那条式子；`slide5` 的 `mask M'` 没有任何 STRONG/MEDIUM 信号（撇号不在表内）；`slide8` 的 `|delta D_log| ~ 0.016.` 只有 `underscore` 一条 medium 信号但长度 100 > 60 字符被闸门挡掉；`slide15` 的 `C = 400: … C = 600 …` 同理（单条 `relation` + 96 字符）。本轮是逐段导出全部 `<a:t>` 再对照 MD 公式清单补齐的，**不能只信 `--scan`**。
2. `--scan` / `deck-guard` 打印的是 slide **文件号**，本包缺 `slide11.xml`，`p16` 实为放映第 15 页；不做 `presentation.xml` 的 `sldIdLst` 映射就会报错误页码。
3. `math-inject.mjs` 的注释写段落定位符"会先做 ASCII 折叠"，但 `inject()` 里实际是 `p.text.includes(job.para)`（无折叠），所以 `para` 必须是 deck 里的字面文本；本轮全部改用字面子串（如 `both give |delta`、`gives 0.441`）。
4. `find` 用 `indexOf` 而非词边界，短符号（单个 `P`）会命中同段更靠前的同名字母；无法安全定位的标签一律留作文本（见第 2 类保留项）。
5. `asciiFold` 剥 `(){}^_/` 但**不剥** `[]`、`‖`，且 `flatAll` 不读 `m:dPr` 的 `begChr/endChr`，所以方括号/双竖线只能写成字面 `m:t` run——这是 `N in [2,000, 40,000]` 与 `|delta …|` 保持文本的直接原因。
6. `omml.mjs` 无 `m:rad` 构造（根号缺口），本 deck 文本层没有 `√`，本轮未触及。
7. `<a:tbl>` 单元格不可注入（注入器只包 `<p:sp>`），已在上面按"未做（表格内）"记录，没有为清零警告而手改 XML。
8. 本轮无含 `<a:fld>` 的段落（15 页 fld 计数均为 0），未触发域代码边界。

### 遗留警告逐条披露

- `WARN [EQ] 4 pseudo-formula run(s) remain on slide(s) 6=2 16=2`：全部是 `<a:tbl>` 单元格（`mean = 1.44`、`mean = 0.55`、`D_log`、`1 - ln(D)/ln(C), C = 400`），属硬边界，非遗漏。
- `WARN [EQ] 12 equation(s) are mc:Choice-only`：原生公式的固有代价；今后本 deck 禁止 office MCP 写入 + `save_document`，只能走 `math-inject.mjs`。
- `WARN [DENSITY] slide16=1406 body chars`：第 15 页是课后附录（复现清单 + 术语表），注入前该页正文即 1432 字符（本轮统计口径含 XML 实体），注入后段落文本量只降不升（`slide16` 1432→1415、`slide8` 726→686），**该警告是既有内容密度，非本轮引入**；按 deck 计划第 15 页本就是"追问备份/课后附录"，不拆分。
- `WARN [VISUAL] full-slide visual preview is not evidenced`：与上一节同源，本机无 PPTX 渲染器，本轮同样没有做整页渲染，见上面"请在 PowerPoint 里眼检"清单。

### 产物与回滚

`MetricAnything-sharing.pptx`（22,278,974 B，110 条目，12 个原生公式，7 组 `AlternateContent`）、`math-map.mjs`（本轮 AST 与逐条 MD 行号注释）、`MetricAnything-sharing_bak_1.pptx`（改前原件）。回滚＝把备份改名为 `MetricAnything-sharing.pptx`；重做＝`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck MetricAnything-sharing.pptx --map math-map.mjs --install --backup MetricAnything-sharing_bak_2.pptx`（同一份 map 幂等：已注入段落会报 `!! already injected` 跳过）。临时产物留在 `.tmp-eqproof/metricanything/`（2 张 proof PNG 与本轮只读检查脚本），未写入 `.qoder/skills/**`。

<!-- baseline: slides=15 media=16 eqs=12 notes=15 -->
