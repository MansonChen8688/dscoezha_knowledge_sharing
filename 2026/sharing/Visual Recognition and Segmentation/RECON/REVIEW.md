# RECON 审阅与备课底稿

- 论文：RECON: A Recover-and-Convert Network for RGBT Tiny Object Detection
- 原文：`papers/arxiv-2612.16106.pdf`（9 页，arXiv:2612.16106v1，2026-12-10；AAAI 2027）
- 作者与单位：Peiran Peng、Zhenghao Hu、Shiqi Huang、Haolin Song、Runqin Xu、Pin Lv；中科院自动化所、国科大人工智能学院、UCL
- 代码：`https://github.com/Troy-peng-0327/RECON-release`
- 本地博客：`2026/articles/Q9IYtOaf2szxgSupyX5jIw.md`
- 备份：`bak/RECON-20261215/`（旧版 REVIEW、双语 MD、PPTX、8 张旧 SVG）
- 本底稿只依据原文 PDF；原文没有单独 Limitations 章节，也没有 supplementary/appendix 文件，相关边界均按原文缺项显式标注。

## 原文全量清点

原文正文 9 页（含参考文献与致谢），无 supplementary/appendix。共有 4 张主图、5 张主表、6 个编号公式、1 组训练配置、1 组定性案例。下表将每个原文要素登记到 Markdown、SVG/原图和 PPT 的具体落点；参考文献与基金致谢不属于论文事实，不做展开。

| 编号 | 来源与页 | 原文内容 | 关键事实、数字与符号 | MD 落点 | 图像资产 | PPT 落点 | 覆盖说明 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fig. 1 | p. 2 | MARF 固定时 CoSFE 放置位置对比：四个主干 stage 后 vs 三个融合点；按尺寸 bin 的 ΔAPs | 融合点恢复总体 +0.4（et +1.3，t -0.8，s -0.5）；主干 stage 恢复总体 +2.8（et +2.2，t +4.2，s +0.7）；同一 concat 基线 | 问题现场、核心洞察、CoSFE 证据 | `assets/src-fig1-size-profile.png`；`assets/fig2-evidence-zh.svg` | 主线 slide 5 | 全量保留两列 profile 与一致/混合符号结论 |
| Fig. 2 | p. 3 | (a) 输入频谱分 7 个径向频带，逐个移除；(b) 四个 stage × 四个特征频带的目标-背景对比度，按 stage-1 同频带归一化 | 移除某个中频带 et 降 8.4、m 仅降 0.1；相邻更低频带 et/m 分别降 9.2/9.7；S3 时最高两频带保留 63%/60%，最低频带保留 82%；t/s 与 et 类似，图(a)省略 | 前因后果、F1、为什么在浅层恢复 | `assets/src-fig2-evidence.png`；`assets/fig3-cosfe-zh.svg` 教学条 | 主线 slide 3 | 三个测量面板全部登记；t/s 省略是原图自身选择，不是漏读 |
| Fig. 3 | p. 4 | 总体 pipeline 与两模块结构：(a) 两流主干 S1-S4、CoSFE、三次 MARF、检测解码器；(b) CoSFE 跨模态引导 + 空域/频域双域选择；(c) MARF 通道重标定 + 空间模态门控 | 两流 ResNet-50；CoSFE 挂在四个主干 stage 后；MARF 挂在三个金字塔融合处；两模块残差零初始化 | 方法总览、CoSFE、MARF | `assets/src-fig3-overview.png`；`assets/fig1-overview-zh.svg`；`assets/fig3-cosfe-zh.svg`；`assets/fig4-marf-zh.svg` | 主线 slide 4、6、8 | 原图进入 slide 4；三张教学 SVG 逐项对应原图分支 |
| Fig. 4 | p. 7 | RGBT-Tiny 白天/夜晚定性对比；可见光显示 GT，其余列在热成像显示检测；绿=匹配，红=漏检 GT，黄=未匹配预测 | 列：GT、RECON、Baseline、QFDet、COXNet；RECON 检出多个 few-pixel 目标与夜间可见光很暗、热成像更明显目标；仅为定性展示 | 问题现场、定性案例、边界讨论 | `assets/src-fig4-qualitative.png` | 主线 slide 2、11 | 定性图只作存在性示例，不能替代统计结果 |
| Eq. (1) | p. 2 | CoSFE 残差嫁接：$F_i^m \leftarrow F_i^m + U_i^m r_i^m$，$m\in\{v,t\}$；$(r_i^v,r_i^t)=B_i(D_i^v F_i^v, D_i^t F_i^t)$ | 逐模态入口投影 $D_i^m$；$N_i$ 个共享跨模态块 $B_i$；零初始化出口投影 $U_i^m$；$d_i$ 为 128/256/384/384；$N_i$ 为 1/1/1/3；通道 $C_i$ 从 256 增至 2048 | CoSFE 怎么做、为什么 | `assets/fig3-cosfe-zh.svg`；`assets/fig1-overview-zh.svg` | 主线 slide 4、6 | 公式与维度链完整保留 |
| Eq. (2) | p. 2 | 跨模态引导：$c_m=\varphi_m([z_v;z_t])$，$m\in\{v,t\}$；1×1 conv 把 $2d_i$ 映到 $d_i$ | 两流各自得到引导特征 $c_v,c_t$；空域/频域单元共享结构但不共享参数；输出加回各自 $z_m$ | CoSFE 怎么做、toy 例子 | `assets/fig3-cosfe-zh.svg` | 主线 slide 6 | 解释“同一套选择单元，两个模态各一份参数” |
| Eq. (3) | p. 3 | 空域选择 SSC：$s_j=\sum_b \alpha_{j,b}\odot(K_{j,b}*c)$；$\alpha_j=\operatorname{softmax}_b(W_{\alpha,j}\operatorname{GAP}(c))\in\mathbb{R}^{3\times d_i}$ | 两个实例 $j=1,2$；$k_j=3,5$；每个实例 3 个深度可分离候选：$k_j\times k_j$、$1\times 7$、$7\times 1$；$\alpha$ 每通道在 3 个候选上归一；$W_{\alpha,j}$ 零初始化使初始选择均匀；两实例拼接后 1×1 投影回 $d_i$ | CoSFE 怎么做、为什么、toy | `assets/fig3-cosfe-zh.svg` | 主线 slide 6 | 含 GAP→softmax→逐通道广播位置、selection 前无激活等原句 |
| Eq. (4) | p. 3 | 频域选择 FSC：2D 实 FFT $\mathcal F$ 后堆实部/虚部 $S\in\mathbb{R}^{2d_i\times H_i\times W'_i}$；$G$ 个候选 $Q_k$；$\beta=\operatorname{softmax}_k(w_\beta(S))\in\mathbb{R}^{G\times H_i\times W'_i}$；$f=z_m+\mathcal F^{-1}(\sum_k\beta_k\odot Q_k)$ | $W'_i$ 为半谱宽度；分组 1×1 conv 每个候选读取一个输入组但跨所有通道；$w_\beta$ 零初始化；$G=4$；$\beta_k$ 在通道维广播；无激活前选择 | CoSFE 怎么做、为什么、toy | `assets/fig3-cosfe-zh.svg` | 主线 slide 6 | 说明每个频率 bin 独立选 4 个候选的混合权重 |
| Eq. (5) | p. 4 | MARF 嫁接残差：$F=\psi([F_v;F_t])+\gamma\odot A(F_v,F_t)$ | $\psi$ 为 concat 基线的 1×1 融合卷积；$\gamma$ 为逐通道零初始化门；$A$ 为模态感知残差分支；初始化时精确复现 concat 基线；三个金字塔层各一个 MARF | MARF 怎么做、为什么 | `assets/fig4-marf-zh.svg`；`assets/fig1-overview-zh.svg` | 主线 slide 8 | 强调“保留 concat 路径，只学输入相关修正” |
| Eq. (6) | p. 4 | MARF 内部门控：$y=\lambda_v\odot(M_v\odot x'_v)+\lambda_t\odot(M_t\odot x'_t)$ | $x'_v,x'_t$ 经联合通道注意力重标定；$M_v,M_t\in\mathbb{R}^{1\times H\times W}$ 为两个单通道空间模态门；$\lambda_v,\lambda_t$ 为可学习逐通道尺度，初值 0.5；两地图由拼接双流共同预测 | MARF 怎么做、toy、为什么 | `assets/fig4-marf-zh.svg` | 主线 slide 8 | toy 门控权重示例与联合预测因果均落位 |
| Table 1 | p. 5 | RGBT-Tiny 主对比；R50；APs/AP50s/AP75s/et/t/s/m/l/ARs/Params | Dual RT-DETR(cat) 77.2M：45.4/63.1/55.2/35.0/49.9/66.2/57.8/90.0/61.9；RECON 102.1M：48.2/67.6/59.1/37.2/54.1/66.9/58.1/100.0/63.1；比上一条最强多模态 37.8 高 10.4；比同基线高 2.8，配对 bootstrap $p<0.001$；比热成像 RT-DETR 43.4 高 4.8；et/t/s 领先最佳已报 4.4/7.2/4.0 | 主结果、总账 | 无原图；`assets/fig2-evidence-zh.svg` 总账条 | 主线 slide 10；附录 slide 15 | 主文表关键行全入；完整行在原文可查 |
| Table 2 | p. 5 | RGBTDronePerson AP50 by size bin：all/tiny/t1/t2/t3/small；保留三个金字塔层 | Dual RT-DETR(cat) 55.2/56.7/21.6/44.3/62.2/32.5；RECON 57.4/58.0/28.5/49.1/62.4/35.0；比已发最佳 50.0 高 7.4；tiny 比最佳已报高 6.2；t1/t2/t3 高 1.1/9.0/5.6；small 35.0 并列最佳 | 主结果、跨数据集 | 无原图；native bar | 主线 slide 10；附录 slide 15 | † 表示 tiny-oriented，∗ 表示使用 P2-P6，需在表注保留 |
| Table 3 | p. 5 | FLIR-aligned 与 LLVIP 通用尺度结果；R50 | Dual RT-DETR(cat)：FLIR 84.4/47.7，LLVIP 97.3/79.7/68.6；RECON：FLIR 86.1/49.4，LLVIP 97.8/81.5/69.8；FLIR 比最佳竞争值高 2.2/4.6；LLVIP 比最佳竞争值高 1.6/9.3/5.5；R50 超过 ViT-B 的 UniRGB-IR；相对同基线在 tiny 主导基准增益最大 | 主结果、代价边界 | 无原图；native bar | 主线 slide 10；附录 slide 15 | 明确 1.6/9.3/5.5 是最佳竞争值口径，不是同基线差 |
| Table 4 | p. 6 | 五 seed 主消融：SSC/FSC/MARF 开关 × APs/et/t/s | 基线 45.2±0.2；仅 SSC 46.2±0.6（et 37.1，t 49.2）；仅 FSC 46.9±0.4（et 37.2，t 50.6）；SSC+FSC 47.1±0.1（et 37.5，t 51.1）；仅 MARF 46.3±0.5（t 51.4）；全模型 48.0±0.2（et 37.3，t 53.5，s 67.1）；恢复独得 et/s 2.9/1.8；tiny 单独 0.6/0.9，合并 3.0，大于任一的三倍 | CoSFE 证据、MARF 证据、实验设计 | `assets/fig2-evidence-zh.svg`；`assets/fig4-marf-zh.svg` | 主线 slide 7、9；备份 slide 14 | 全表 6 行与标准差全部保留；m/l 未在 Table 4 报告 |
| Table 5 | p. 6 | CoSFE 放置/设计消融；保留 MARF；单 seed；Params M/GFLOPs/APs/et/t/s | 全模型 102.1/329.6/48.2/37.2/54.1/66.9；S2-S4 101.8/313.3/46.0；融合点 101.8/313.3/45.8；w/o cross-modal 101.8/328.3/46.8；w/o spatial 99.7/322.6/47.1；w/o frequency 98.9/320.4/46.7；S1-S4 比融合点高 2.4，其中 stride-4 的 S1 贡献 2.2，代价 0.35M 参数与 16.3 GFLOPs；两端点五 seed 48.0±0.2 vs 45.6±0.5 | CoSFE 放置、引导、双域证据、代价 | `assets/src-fig1-size-profile.png`；`assets/fig2-evidence-zh.svg` | 主线 slide 5、7；备份 slide 14 | 全表 6 行 + 参数/GFLOPs 维度完整 |
| Sec. 5.1 | p. 5 | 数据、指标、训练设置、seed 口径 | 四基准；RGBT-Tiny 官方 SAFit，五 bin，et/t 占 83.4%；输入 640×640；两个 tiny 基准原生 640×512 上采样，bin 按原生标注坐标；12 epoch，AdamW，batch 16，weight decay $10^{-4}$；新参数 lr $4\times10^{-4}$、骨干 $1\times10^{-5}$，epoch 8 后乘 0.1；$G=4$；Table 4 五 seed；Table 5 除两端点五 seed 外其余单固定 seed；原文称补充材料含代码与模型，但投稿 PDF 未附补充文件 | 复现、实验设计、边界 | 无 | 主线 slide 12；备份 slide 14；附录 slide 15 | 单 seed vs 五 seed 口径在 MD/PPT 都显式写出 |
| Sec. 3 测量 | p. 2-3 | 冻结已训练两流 RT-DETR(cat) 基线进行频带敲除与跨 stage 对比度测量 | 说明尺寸重分布需按 bin 看；池化 AP 会掩盖 et/t/s 间的混合符号；仅单数据集、单基线；t/s 未在 Fig. 2(a) 画出；对比度是相关性测量，不是因果训练实验 | 前因后果、问题现场、F1 | `assets/src-fig2-evidence.png` | 主线 slide 2、3 | 明确证据等级与边界，避免把测量当训练增益 |
| 定性案例 | p. 7 Fig. 4 | RGBT-Tiny 白天/夜晚 few-pixel 目标检出对比 | 绿=匹配，红=漏检 GT，黄=未匹配预测；夜间可见光弱、热成像明显目标由 RECON 检出；仅定性，无额外统计 | 定性案例、边界 | `assets/src-fig4-qualitative.png` | 主线 slide 2、11 | 不把单个案例外推为总体结论 |
| 结论与致谢 | p. 7-8 | 结论重申 recovery/conversion 分离、位置效应、48.2 APs、四个基准最佳；致谢北京自然科学基金 4264132；参考文献 | 原文无 Limitations 章节；无 inference latency 数字；无 LICENSE 声明；代码仓库 URL 已给出 | 局限、复现、收束 | 无 | 主线 slide 12、13 | 缺项显式写“原文未报告”，不编造 |

### 原图信息清单

| 资产 | 原文图与页 | 输入、模块、箭头、符号、输出 | 分辨率与裁切确认 |
| --- | --- | --- | --- |
| `assets/src-fig1-size-profile.png` | Fig. 1(b)(c)，p. 2 | 输入：同一冻结 concat 基线上的单 seed 消融；模块：左图融合点恢复（灰）vs 右图四个主干 stage 恢复（紫），MARF 固定；轴：x 为 bin（et/t/s），y 为 ΔAPs；输出：融合点混合符号 +0.4 vs stage 后一致正 +2.8；无正文/图注残留 | 1204×1051，高分辨率重裁自页面渲染 |
| `assets/src-fig2-evidence.png` | Fig. 2(a)(b)，p. 3 | 输入：RGBT-Tiny 训练后冻结基线的输入/特征频谱；模块：(a) 7 个径向频带逐一移除，柱为 et 与 m 的 ΔAPs；(b) S1-S4 × 四个特征频带的目标-背景对比度折线，每频带按 S1 归一；输出：中频带移除 et -8.4 / m -0.1；相邻低频带 -9.2/-9.7；S3 最高两带保留 63%/60%、最低频带 82% | 1183×1164，高分辨率重裁，含全部轴/图例/子图标签 |
| `assets/src-fig3-overview.png` | Fig. 3(a)(b)(c)，p. 4 | 输入：可见光/热成像图像；模块：(a) 双主干 S1-S4 → 每 stage 后 CoSFE → 三个金字塔融合处 MARF → RT-DETR 解码；(b) CoSFE 内共享跨模态引导 + 两流各自 SSC/FSC；(c) MARF 联合通道重标定 + 单通道空间门 $M_v,M_t$ + 零初始化残差；输出：多尺度检测框 | 1445×888，完整保留三分图与标签 |
| `assets/src-fig4-qualitative.png` | Fig. 4，p. 7 | 输入：白天/夜晚 RGBT-Tiny 图像；列：GT、RECON、Baseline、QFDet、COXNet；符号：绿框匹配、红框漏检 GT、黄框未匹配预测；输出：RECON 在若干 few-pixel 小目标上补回漏检；原文图注裁掉，保留纯图像对比 | 1445×636，仅图像区，无正文残留 |

覆盖结论：4 张主图、5 张主表、6 个公式、训练配置与定性案例均有 MD 与 PPT 落点。原文未附 supplementary/appendix，故没有遗漏的补充表；m/l bin 在 Table 4 未报告、推理时延/显存未报告、无独立 Limitations 与 LICENSE，均作为边界显式记录，不补造。

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 小目标证据在浅层高分辨率与较高频带更强；恢复必须发生在证据被进一步下采样衰减之前 | 直接证据（单基线测量） | Fig. 2(a)(b)；Sec. 3；p. 2-3 | 在冻结 RGBT-Tiny concat 基线上，频带移除对 et/t/s/m/l 影响高度异质；高两频带对比度在 S3 衰减到 63%/60%，低于最低频带 82%；说明“在 S1-S4 早期恢复”有测量依据 | 只测了一个基线、一个数据集；Fig. 2(a) 未给 t/s 柱；移除频带是推理时扰动，不是训练因果；不能直接推出具体模块设计一定最优 | 问题现场、前因后果、CoSFE 为什么 | 主线 slide 3；备份 slide 14 |
| C2 | 恢复位置本身决定收益是否一致：放在主干四个 stage 后优于放在三个融合点 | 直接证据（控制 MARF、单 seed + 五 seed 端点复核） | Fig. 1(b)(c)；Table 5；Sec. 5.3；p. 6；p. 2 | MARF 固定、同一基线时，主干 stage 恢复总体 +2.8 且 et/t/s 全正；融合点恢复总体 +0.4 且 t/s 为负；Table 5 中 S1-S4 48.2 vs 融合点 45.8 差 2.4；S2-S4 46.0，说明 stride-4 的 S1 贡献 2.2；两端点五 seed 48.0±0.2 vs 45.6±0.5 | Table 5 单 seed（除两端点）；S1-S4 比融合点多 0.35M 参数与 16.3 GFLOPs，因此“位置”与“分辨率计算量”未完全解耦；作者也承认贡献来自“在首次融合尺度前、衰减前介入”，不等于任意位置都更好；仅 RGBT-Tiny | 核心洞察、CoSFE 放置证据、总账代价 | 主线 slide 5、7；备份 slide 14 |
| C3 | CoSFE 通过跨模态引导的空域+频域双域选择恢复细节；空域与频域互补而非冗余 | 直接证据（五 seed 主消融 + 单 seed 设计消融） | Eq. (1)-(4)；Fig. 3(b)；Table 4；Table 5；p. 2-3；p. 6 | Table 4：SSC 单独 46.2（et +2.5 但 t -1.3），FSC 单独 46.9（t +0.1），二者合 47.1（et +2.9，t +0.6）；Table 5 保留 MARF 时去掉跨模态引导降至 46.8（t -2.1），去掉空域/频域分支且加宽另一支到 4% 参数量内仍只有 47.1/46.7（t 分别 -2.6/-3.3），说明不是单纯参数量；零初始化保证初始化等价基线 | 不能证明 SSC/FSC 的每个候选核都必要（未逐候选消融）；Table 5 设计分支单 seed；无 m/l 报告；跨模态引导具体如何依赖双流未做可视化；不能证明在所有检测器上同样增益 | CoSFE 怎么做/为什么/证据；实验设计 | 主线 slide 6、7；备份 slide 14 |
| C4 | MARF 在融合处做通道重标定与空间模态门控，只学输入相关修正；恢复与转换互补，tiny bin 的交互最关键 | 直接证据（五 seed 主消融） | Eq. (5)-(6)；Fig. 3(c)；Table 4；p. 4；p. 6 | MARF 单独 46.3（+1.1，t 51.4）；全模型 48.0±0.2（+2.8）；tiny bin：CoSFE 单独 +0.6、MARF 单独 +0.9、合并 +3.0（53.5±0.5），超过任一单独的三倍；et/s 主要由恢复贡献（+2.9/+1.8），转换不再额外拉动（et 37.5→37.3，s 67.1→67.1）；各组件零初始化 | MARF 只做了整块开关，没有分别去掉通道注意力或空间门，也没有报告 λ 学习后分布；Table 4 五 seed 但仅 RGBT-Tiny；不能证明 MARF 在非残缺/非配准误差场景同样有效；s bin 的 -0.1 需按噪声理解 | MARF 怎么做/为什么/证据；实验设计 | 主线 slide 8、9；备份 slide 14 |
| C5 | 整体方案在四个 RGBT 基准上取得强结果，且在同基线对照下增益在 tiny 主导基准最大 | 直接证据（主表 + 配对 bootstrap），跨方法比较为原文口径 | Table 1-3；Sec. 5.2；p. 5 | RGBT-Tiny 48.2 vs 同 concat 基线 45.4（+2.8，配对 bootstrap p<0.001），et/t/s 37.2/54.1/66.9 领先最佳已报 4.4/7.2/4.0；RGBTDronePerson 57.4 vs 同基线 55.2（+2.2），比已发最佳 50.0 高 7.4；FLIR 86.1/49.4 vs 同基线 84.4/47.7；LLVIP 97.8/81.5/69.8 vs 同基线 97.3/79.7/68.6 | 不同已发表方法的训练配方/骨干/输入增广不完全一致，跨方法比较不能单独归因于模块；RECON 102.1M 比同基线 77.2M 大约多 24.9M 参数（原文 Table 1 数值相减）；LLVIP 相对同基线仅 +0.5 AP50；没有推理时延/显存，只有 GFLOPs 与参数量；只在 RGBT 四个基准验证 | 总账与代价、跨数据集结果 | 主线 slide 10；附录 slide 15 |
| C6 | 工程代价与适用边界：收益集中在高分辨率恢复，推理计算与适用范围需被明确说明 | 间接证据 + 讲者推断（原文未做完整效率/失败分析） | Table 5；Table 1；Sec. 5.1；p. 5-6；原文无 Limitations 章节 | Table 5 显示完整模型 102.1M/329.6 GFLOPs；S1-S4 比 S2-S4/融合点高 16.3 GFLOPs，只多约 0.35M 参数（原文表述；表中四舍五入为 0.3M）；训练 12 epoch；两个 tiny 基准原生 640×512 被上采样到 640×640；bin 按原生标注；Table 5 多数变体单 seed | 原文未报告推理时延、显存、FLOPs 与 FPS 的实测关系、失败案例统计、模型许可证；不能声称在低算力边缘设备仍划算；GFLOPs 不是时延；无 supplementary 可核对代码/模型交付状态 | 局限与复现、收束、速查 | 主线 slide 12、13；附录 slide 15 |
| C7 | 教学解释中的机制直觉与 toy 数值是对原文公式的可算示例，不替代实验事实 | 讲者推断 | Eq. (1)-(6) 的 toy 数值；Table 4-5 的真实数字 | 可用小数字展示 softmax 权重和为 1、零初始化等价基线、空间门控偏向更可信模态、消融增益归属；帮助听众检查是否真正理解公式 | toy 权重与 toy 特征不是论文实测激活；不能把 toy 示例写成论文观察；真实机制是否按 toy 方式工作需靠原文消融与可视化（原文未给内部激活图） | 各模块 toy、费曼检查题 | 主线 slide 6、8 备注；备份 slide 14 |

最关键三主张的抗攻击检查：
- C2 原作者可能反驳“这只是 S1 高分辨率带来的计算量，不是位置效应”。回答：作者在 Table 5 做了同参数/GFLOPs 的 S2-S4 与融合点（均 101.8M/313.3 GFLOPs）仍差 0.2，并把 2.4 中的 2.2 归给 stride-4 的 S1；但应承认 S1 确实多 16.3 GFLOPs，所以更精确的表述是“在首次融合前、进一步下采样前、以可承受的额外高分辨率计算恢复”，而不是“位置魔法”。
- C3 原作者可能问“双域分支只是参数量更多吗”。回答：去掉任一支并把另一支加宽到全模型参数量 4% 以内仍低 1.1-1.5 APs（t 低 2.6-3.3），说明空域/频域功能互补；但应注明 Table 5 该组是单 seed。
- C4 原作者可能说“MARF 只提升 1.1，是否只是噪声”。回答：Table 4 为五 seed，MARF 单独 46.3±0.5 对基线 45.2±0.2；更关键的是 tiny bin 的互补性（0.6/0.9 → 3.0），这比总均值更难由噪声解释；同时明确 MARF 的通道/空间子模块未拆解，是原文缺口。

## 论文类型路由

主导类型：新机制/新模块

次导类型：实证/分析

路由理由：摘要与引言的主要贡献声明是 CoSFE 与 MARF 两个新模块及其零初始化残差嫁接；同时 Sec. 3 的频率敲除与跨 stage 对比度测量、Fig. 1 与 Table 5 的放置消融构成了“先测量证据位置，再决定模块放哪、怎么设计”的论证骨架。因此现场主线按“测量卡点 → 放置洞察 → 两个机制干预 → 因果与消融 → 总账与边界”组织，不把测量单独拔高成主贡献；次要的实证/分析属性只用于解释位置决策和实验设计，不伪造第三个模块或独立难点 F3。

证据入口：Sec. 3 + Fig. 2（证据衰减测量）；Sec. 4 Eq. (1)-(6) + Fig. 3（CoSFE/MARF 机制）；Sec. 5.3 Table 4-5 + Fig. 1（放置、引导、双域、互补消融）；Sec. 5.2 Table 1-3（主结果）；Fig. 4（定性）。

故事主线的两卡点写法（只保留有原文证据的两个卡点）：
- F1 证据位置与频带衰减：小目标细节留在浅层高分辨率、较高频带，随着下采样快速衰减；在融合点才恢复已经太晚，且不同尺寸 bin 对频带的需求符号不同。回指 Fig. 2 与 Fig. 1。
- F2 恢复之后仍有模态不对称：由于传感器部分覆盖、互补与可靠性不对称，单纯 concat 不能按空间位置分配模态贡献，可能稀释可靠证据。回指 Sec. 3 结尾与 Eq. (5)-(6)。
- CoSFE 对应 F1（在主干 S1-S4 内、下采样前恢复）；MARF 对应 F2（在三个融合处按输入、通道、空间分配模态贡献）。F1→M1→证据（Fig. 1/Table 4/Table 5），F2→M2→证据（Table 4），叙事闭环完整。

## 费曼备课蓝图

### 一句话洞察与全局因果链

一句话：RECON 不在一个地方同时做“补回小目标细节”和“决定信谁”，而是先在主干浅层、下采样前把细节恢复回来（CoSFE），再在三个融合处按通道和空间位置决定可见光/热成像贡献（MARF）；两者都零初始化成残差，所以初始化精确等于 concat 基线。

因果链（`[论文原文]` 与 `[讲者推断]` 区分）：
- `[论文原文]` 目标检测里小目标像素少；RGBT-Tiny 的 et/t 占 83.4% 数据，池化 APs 会被大头主导，需要按 bin 看。
- `[论文原文]` Fig. 2(a) 在冻结基线输入频谱上逐带移除，et 对中频带敏感（-8.4）而 m 几乎不动（-0.1），相邻更低频带对 et/m 是 -9.2/-9.7；说明不同尺度依赖不同频带，固定/单一恢复会顾此失彼。
- `[论文原文]` Fig. 2(b) 高两频带对比度在 S1 最强，到 S3 只剩 63%/60%，最低频带仍有 82%；`[讲者推断]` 细节在下采样中被平滑，等到融合点再补就晚了；`[论文原文]` Fig. 1 与 Table 5 印证：主干 stage 后恢复给出一致正增益，融合点恢复给混合符号且更差。
- `[论文原文]` 复原后仍存在传感器部分/互补、可靠性不对称；concat 没有空间变化模态权重；`[论文原文]` MARF 联合通道重标定 + 空间模态门控 + 零初始化残差；`[论文原文]` Table 4 显示恢复与转换互补，tiny bin 合并增益 3.0 远大于单独 0.6/0.9。
- `[讲者推断]` 零初始化残差让两模块在初始时“什么都不改”，因此可以干净地问“加它/去它”的消融问题；这也是论文实验设计可信的原因之一。

### 前因后果卡（为什么现在这样做）

- 旧范式：RGBT 小目标检测常见两条路线——训练信号/标签分配/检测头改进，或网络设计里加跨模态融合模块；很多方法把恢复与模态融合放在同一个跨模态模块、由架构惯例决定位置（`[论文原文]` 摘要与引言）。
- 当初为何合理：Tiny 目标检测传统上依赖多尺度特征/高分辨率特征图，RGBT 则因传感器互补需要跨模态融合；把两者放一起最省事（`[讲者推断]`）。
- 什么条件下暴露瓶颈：小目标细分角度看，池化 AP 掩盖不同尺寸 bin 的异质频带需求；融合处已经过多次下采样，高频对比度衰减；且恢复与“信谁”是两件事，共用一个模块会让放置位置由架构而非证据决定（`[论文原文]` Sec. 3 + Fig. 1/2）。
- 本文改写哪个假设：把“恢复与模态融合不可分、位置由惯例决定”改为“恢复放在主干内、下采样前；模态转换放在融合处；两者都用零初始化残差解耦”（`[论文原文]` Sec. 4）。
- 为什么现在可行：信号处理层面的 2D FFT 与空间候选核选择都足够轻量，零初始化残差允许在不破坏预训练/基线的前提下插入；原文未展开硬件趋势，不做外部补充（不引用未验证外部来源）。
- 外部背景：未检索外部资料；所有背景句均来自原文摘要/引言/Sec. 3，若课上被问到训练成本趋势，回答“原文未报告，属于讲者推断”。

### 模块 1：CoSFE（解决 F1，放在主干 S1-S4 后）

- 输入输出与维度链：第 i 个 stage 可见/热特征 $F_i^v,F_i^t\in\mathbb{R}^{C_i\times H_i\times W_i}$，$C_i$ 由 256 增至 2048；$d_i$ 为 128/256/384/384；入口投影 $D_i^v,D_i^t$ 到宽度 $d_i$ 得 $z_v,z_t$；共享跨模态块 $B_i$ 含 $N_i$ 个单元（1/1/1/3）。每个模态的 cell 先由 $c_m=\varphi_m([z_v;z_t])$ 得到跨模态引导特征（1×1 conv 把 $2d_i$ 映到 $d_i$），两模态共享结构不共享参数；空域选择 SSC 与频域选择 FSC 的输出拼回、通道注意力、1×1 投影 + conv FFN，加回各自 $z_m$，再经零初始化出口 $U_i^m$ 形成残差加到原始 $F_i^m$（Eq. (1)-(2)）。
- SSC 人话与公式：给每个通道在 3 个深度可分离卷积核里软选择：$k_j\times k_j$（$k_1=3,k_2=5$）与两个条形核 $1\times7$、$7\times1$；两个实例 $j=1,2$ 各自输出后再拼接。$\operatorname{GAP}(c)$ 每个通道得到一个标量摘要，$W_{\alpha,j}$ 给出 3 个 logits，softmax 在 3 个候选上归一得到 $\alpha_{j,b}$，同一通道内所有空间位置共享这组权重；$W_{\alpha,j}$ 零初始化 → 初始 $\alpha$ 均匀为 1/3；选择前无激活（Eq. (3)）。
- FSC 人话与公式：对 $c$ 做 2D 实 FFT，取半谱并将实部/虚部堆成 $2d_i$ 通道张量 $S$；分组 1×1 conv 产生 $G=4$ 个候选 $Q_k$；逐点的 $w_\beta$ 在 $G$ 个候选上 softmax 得到每个频率 bin 的权重 $\beta_k$，再逐通道广播；$f=z_m+\mathcal F^{-1}(\sum_k\beta_k\odot Q_k)$；$w_\beta$ 零初始化 → 初始每个 bin 的 $\beta$ 为 0.25（Eq. (4)）。
- toy 小例子（可算，`[讲者推断]` 的示例数值）：把某个 stage 的某个通道想成一个 $80\times80$ 特征图（对应 640 输入、stride-8），先看 SSC：某通道的三个 logits 经 softmax 若得到 $\alpha=[0.6,0.3,0.1]$，三者相加为 1，输出是 $0.6\times$ 3×3 卷积响应 + $0.3\times$ 1×7 响应 + $0.1\times$ 7×1 响应；初始时 $\alpha=[1/3,1/3,1/3]$，等于三种候选平均。再看 FSC：取某一个频率 bin，4 个候选的权重若为 $\beta=[0.4,0.3,0.2,0.1]$，四者相加为 1，该 bin 得到 $0.4Q_1+0.3Q_2+0.2Q_3+0.1Q_4$ 的复数调制；同一 bin 的所有通道共用这组权重，不同 bin 可以有不同权重。初始 $\beta=[0.25,0.25,0.25,0.25]$，等价于均匀混合四个候选。
- 为什么能解决 F1：Fig. 2(a) 说明不同尺寸 bin 需要不同频带，固定频带恢复会在 et 上涨、t 上跌；FSC 的逐 bin softmax 允许某些 bin 放大、某些 bin 抑制，SSC 的逐通道核选择允许窄目标（竖条/横条）与小块目标用不同形状；跨模态引导让可见光/热成像互补，在可见光弱纹理或热成像弱边缘时提供另一路线索；放在 S1-S4 且在 stride-4 阶段也恢复，是在高频对比度未进一步衰减前介入；零初始化让新增模块初始不扰动基线，训练只学修正。反事实：若去掉 FSC 只留 SSC，Table 4 中 t 从 50.5 降到 49.2；若在融合点才恢复，Fig. 1 总体仅 +0.4 且 t/s 为负。
- 证据与增益归属：Table 4 五 seed：SSC 单独总体 46.2（et 37.1、t 49.2）；FSC 单独 46.9（et 37.2、t 50.6）；SSC+FSC 47.1（et 37.5、t 51.1、s 67.1）。原文将恢复对 et/s 的贡献写为 +2.9/+1.8。Table 5 单 seed（MARF 保留）：全模型 48.2；去掉跨模态 46.8（t 52.0）；去掉空域 47.1（t 51.5）；去掉频域 46.7（t 50.8）。实验设计：假设=空域/频域与跨模态引导各司其职；干预=开关 SSC/FSC/引导；对照=同数据同 schedule 同基线；指标=APs 与分 bin et/t/s；反事实=去掉后应向基线回落或出现符号反转；confound/边界：Table 5 为单 seed、分支加宽比较只控制到 4% 参数量、m/l 未报告。
- 检查题（teach-back）：问 1“为什么 SSC 单独会 et 提高但 t 下降，而加上 FSC 后 t 回到 50.5 以上？”（答案要点：不同尺寸/方向依赖不同频带与核形状，频域按 bin 选择补了 t 需要的成分，避免空间分支的单向偏置）；问 2“如果只在融合点做逐 bin 选择，会缺什么？”（答案要点：高频对比度在 S1-S4 下采样中已大幅衰减，融合点可恢复的信息变少，Fig. 1 显示不一致且更差）。常见误解纠正：softmax 不是“选一个 hard argmax”而是软混合；初始均匀不表示最终均匀；零初始化不是不训练，而是让训练从基线出发。

### 模块 2：MARF（解决 F2，放在三个金字塔融合处）

- 输入输出与公式：三个金字塔层各一个 MARF；输入 $F_v,F_t$ 为 CoSFE 增强后的同层特征。Eq. (5)：$F=\psi([F_v;F_t])+\gamma\odot A(F_v,F_t)$。$\psi$ 就是 concat 基线的 1×1 merge conv；$\gamma$ 是逐通道零初始化门；$A$ 是模态感知残差分支。初始化 $\gamma=0$，所以 $F=\psi([F_v;F_t])$ 精确复现基线融合；训练学“往哪里、往多大改”。
- $A$ 内部：两路先投影到 encoder width 得 $x_v,x_t$；对拼接特征做 GAP+GMP 得到联合通道统计，经通道注意力产生逐通道权重重标定为 $x'_v,x'_t$（两路互相看对方的统计，所以权重由两模态证据共同决定）；再经 pointwise-depthwise-pointwise 卷积栈 + sigmoid 预测两个单通道空间门 $M_v,M_t\in\mathbb{R}^{1\times H\times W}$；Eq. (6)：$y=\lambda_v\odot(M_v\odot x'_v)+\lambda_t\odot(M_t\odot x'_t)$，$\lambda_v,\lambda_t$ 是逐通道可学习尺度，初值 0.5；随后轻量卷积块精炼并投影成 $A(F_v,F_t)$。concat 路径保持完整，残差只学输入相关修正。
- toy 小例子（可算，`[讲者推断]`）：某个像素位置上，经过通道重标定后取某通道，假设 $x'_v=1.0$、$x'_t=3.0$，空间门为 $M_v=0.2$、$M_t=0.8$（热成像该位置更清晰），初始 $\lambda_v=\lambda_t=0.5$；则可见光贡献为 $0.5\times0.2\times1.0=0.1$，热成像贡献为 $0.5\times0.8\times3.0=1.2$，合计 $y=1.3$；热成像占输出的 1.2/1.3，约 92%，而初始 $\gamma=0$ 时分支输出尚未接入，整体仍是 $\psi([F_v;F_t])$。边界：$M_v$ 与 $M_t$ 是两个独立 sigmoid，不强制相加为 1；$\lambda$ 是逐通道标量，不是全局固定；这两个 toy 数不是论文实测激活。
- 为什么能解决 F2：恢复只能补细节，不能解决“同一位置到底更信谁”；联合通道注意力捕捉跨模态一致的通道可靠性差异，空间门 $M_v,M_t$ 处理局部条件差异（例如可见光过暗、热成像目标明显）；因为两地图由拼接双流共同预测，赋予某一流的权重会参考另一流证据；零初始化残差保持基线 concat 路径，降低插入破坏的风险。反事实：若是固定平均/固定偏好，则不能解释 Table 4 中 MARF 对 t 的单独提升以及和 CoSFE 的强互补。
- 证据与增益归属：Table 4 五 seed：MARF 单独 46.3±0.5（比基线 45.2 总体 +1.1，t 51.4 比基线 50.5 高 0.9；et 36.1 比 34.6 高 1.5；s 65.2 与 65.3 基本持平）；CoSFE 单独（SSC+FSC）47.1±0.1（t 51.1）；全模型 48.0±0.2（t 53.5±0.5）。tiny bin 互补：单独 0.6/0.9，合并 3.0（大于任一的三倍）；et/s 主要由恢复贡献（+2.9/+1.8），转换不再额外提升（全模型 et 37.3 对 CoSFE 37.5，s 67.1 对 67.1，均在噪声/持平范围）。实验设计：假设=转换负责 tiny bin 中恢复不能单独解决的模态取舍；干预=只放 MARF、只放 CoSFE、两者都放；对照=同五 seed 协议与同基线；指标=APs 与 et/t/s；反事实=若只加 MARF，tiny 只 +0.9；若只加 CoSFE，tiny 只 +0.6；同时加 3.0。边界：未拆解 MARF 内部通道 vs 空间子模块；五 seed 但是单一数据集；没有 m/l；不能把 +1.1 全部归给空间门。
- 检查题（teach-back）：问 1“为什么 MARF 的零初始化门 $\gamma$ 重要？如果随机初始化会怎样？”（要点：初始化精确等价 concat 基线，消融差异干净；随机初始化会让初始模型偏离基线，增益归属混入初始化效应）；问 2“用 toy 例子解释为什么 $M_v$ 与 $M_t$ 不要求和为 1，这对多模态融合意味着什么？”（要点：两个独立门可同时小或同时大，表示该位置可能都不信/都信，由后续通道尺度与残差决定；不是零和分配）。常见误解纠正：MARF 不是简单相加或平均；$\lambda$ 初值 0.5 不是最终固定 0.5；Sigmoid 门是逐位置空间图，不是全局标量。

### 实验设计可视化教案（5 步）

- 假设：恢复（CoSFE）与转换（MARF）解决不同卡点；恢复应放在下采样前；恢复内部空域/频域与跨模态引导各有作用。
- 干预：Table 4 开关 SSC/FSC/MARF；Table 5 移动 CoSFE 到融合点/S2-S4，去掉跨模态引导，去掉空域或频域分支并加宽另一支；对比同一主干/数据/训练 schedule。
- 对照：同一两流 RT-DETR concat 基线；Table 4 五 seed 均值±标准差；Table 5 除两端点外单 seed；两端点五 seed 复核。
- 指标：RGBT-Tiny 官方 SAFit 的 APs 与分 bin et/t/s（et/t 占 83.4%）；主结果跨数据集 AP50/AP 与 COCO 风格 AP。
- 反事实/边界：去掉模块后应回落到基线或出现 t 降；若只是参数量，加宽单支应追平（实际仍低 1.1-1.5）；单 seed 方向性说明需五 seed 复核；S1 多 16.3 GFLOPs 不可忽略；m/l 与推理时延未报告。
- 可视化方案：`assets/fig2-evidence-zh.svg` 用真实 Table 4/Table 5 数字画实验设计条、增益瀑布、控制条；`assets/fig4-marf-zh.svg` 画 MARF 门控 toy 与互补柱；`assets/fig3-cosfe-zh.svg` 画 SSC/FSC 的 softmax 和为 1 的 toy 与维度链；`assets/fig1-overview-zh.svg` 画两模块位置与残差路径。

## 前因后果与教学可视化

- 几何原型：Fig. 2(b) 的 4×4 stage × 频带网格就是一张“对比度随深度衰减”的几何图：以 S1 同频带为 1.00，S3 高两带只剩 0.63/0.60，最低带还有 0.82；听众可以直接读出“高带掉得快，所以要在 S1-S4 早恢复”。
- 数学原型：softmax 归一化在 SSC 的 3 个候选与 FSC 的 4 个频率候选上；用和为 1 的可算权重展示“软选择”不是硬切换；零初始化让 Eq. (1)/Eq. (5) 在初始时退化为基线。
- 物理/直观类比：把双流想象成两盏不同波段的灯照同一小块区域；恢复阶段是在光还没被多次缩小采样前把细节补回，转换阶段是在每个位置决定哪盏灯更可信；类比必须回到变量：$M_v,M_t$ 是空间图，$\beta_k$ 是频率 bin 的权重，$\gamma,U_i^m$ 是零初始化残差。
- 图上数字要求：SVG 中出现的 8.4、0.1、9.2、9.7、63%、60%、82%、48.2、45.4、47.1、48.0、45.8、46.0、16.3、329.6、313.3、0.35 等均来自原文；toy 权重明确标“toy/示例”。

## 分层 Deck 计划

核心收获：一句话——RECON 把“小目标细节恢复”前移到主干浅层高分辨率 stage（CoSFE，空域+频域按通道/频率 bin 软选择、跨模态引导），把“模态可信度分配”留在三个融合点（MARF，通道重标定+空间门控+零初始化残差），在 RGBT-Tiny 上把同 concat 基线 45.4 APs 提到 48.2 APs（+2.8，p<0.001），并在四个 RGBT 基准上取得最佳或并列最佳结果；代价是 102.1M 参数、329.6 GFLOPs 的高分辨率恢复计算。

主线（15 分钟，slide 1-13，共 13 页；追问备份 slide 14；课后附录 slide 15）：

| 页 | 时间 | 标题（结论句） | 核心信息与证据 | 嵌入视觉 | 讲者备注/检查题/过渡 |
| --- | --- | --- | --- | --- | --- |
| slide 1 | 0:00-0:45 | RECON: recover early, convert late | 封面；48.2 APs（+2.8 vs 同基线）；RGBT-Tiny / DronePerson / FLIR / LLVIP | `assets/fig1-overview-en.svg` 渲染 PNG 或原图总览 | 开场问：如果只允许改一个位置，你会把恢复放哪？Board order：先画两流与两个位置 |
| slide 2 | 0:45-2:00 | 池化 AP 藏住了小目标的失败 | 小目标 few-pixel；et/t 占 83.4%；恢复与模态信任常被塞进同一模块、由架构惯例定位置；旧路线训练信号或网络设计 | `assets/src-fig4-qualitative.png` | 指着夜检图说明漏检；Check question：为什么总体 APs 不能替代分 bin 报告？过渡：先看证据在哪里衰减 |
| slide 3 | 2:00-3:15 | 证据留在浅层、较高频带 | Fig. 2(a) 频带移除：et -8.4 vs m -0.1；相邻带 -9.2/-9.7；Fig. 2(b) S3 最高两带 63%/60% vs 最低 82% | `assets/src-fig2-evidence.png` | Board order：画 4×4 stage×频带衰减网格；Check question：为什么不是所有频带都同样重要？边界：冻结单基线测量 |
| slide 4 | 3:15-4:30 | 一个网络，两个位置 | 原论文总览：CoSFE 在 S1-S4 后，MARF 在三个金字塔融合；两模块零初始化残差 | `assets/src-fig3-overview.png` | 按 (a)→(b)→(c) 顺序指图；Teach-back：能用一句话说出两个模块分别解决哪个卡点吗？ |
| slide 5 | 4:30-6:00 | 位置决定增益是否一致 | Fig. 1 融合点 +0.4 混合符号 vs 主干 stage +2.8 一致正；Table 5 48.2 vs 45.8；S2-S4 46.0；stride-4 贡献 2.2，代价 0.35M 参数、16.3 GFLOPs；五 seed 端点 48.0±0.2 vs 45.6±0.5 | `assets/src-fig1-size-profile.png` | 讲清 confound：不是纯位置魔法，是“首次融合前、下采样前”；Check question：为什么 S2-S4 同 GFLOPs 仍差 0.2？ |
| slide 6 | 6:00-7:45 | CoSFE：双域软选择，跨模态引导 | Eq. (1)-(4)：共享引导 c_m、SSC 3 候选（3×3/1×7/7×1）、FSC G=4 候选逐 bin softmax；维度 d_i=128/256/384/384、N_i=1/1/1/3；toy α=[0.6,0.3,0.1]、β=[0.4,0.3,0.2,0.1] 和为 1 | `assets/fig3-cosfe-en.svg` 渲染 PNG | Board order：先画两流→引导→SSC/FSC→残差；Teach-back：SSC 初始 α 为什么是均匀 1/3，FSC 初始 β 为什么是 0.25？ |
| slide 7 | 7:45-9:15 | 消融把每个部件与位置对上账 | Table 4：SSC 46.2（et +2.5，t -1.3），FSC 46.9，SSC+FSC 47.1（t 51.1）；Table 5 去掉跨模态 46.8（t -2.1），去掉空域 47.1（t -2.6），去掉频域 46.7（t -3.3）；实验设计：假设/干预/对照/指标/反事实 | `assets/fig2-evidence-en.svg` 渲染 PNG | Check question：如果双域只是参数量，加宽单支应该追平，为什么没有？注：Table 5 单 seed |
| slide 8 | 9:15-11:00 | MARF：在融合处决定信谁 | Eq. (5)-(6)：concat 路径 ψ + 零初始化 γ 残差；联合通道注意力、空间门 M_v/M_t、λ 初值 0.5；toy x'_v=1.0, x'_t=3.0, M_v=0.2, M_t=0.8 → 热成像贡献 1.2，合计 1.3 | `assets/fig4-marf-en.svg` 渲染 PNG | Board order：画 concat 主路径、旁路 γ=0、两个空间门；Check question：为什么 γ 零初始化使消融更干净？ |
| slide 9 | 11:00-12:15 | 恢复与转换互补，tiny bin 最明显 | Table 4：MARF 单独 46.3（t 51.4）；CoSFE 单独 47.1（t 51.1）；全模型 48.0（t 53.5）；tiny 单独 0.6/0.9，合并 3.0；et/s 主要由恢复贡献 | 原生 bar chart（Table 4 数值，graphicFrame/形状） | 指着三条柱讲“1+1>2”的 bin 互补；Check question：为什么 et/s 加了 MARF 几乎不变，而 t 大幅上升？ |
| slide 10 | 12:15-13:15 | 四个基准全面领先，且同基线增益在 tiny 主导基准最大 | Table 1：48.2/67.6/59.1/37.2/54.1/66.9/58.1/100.0/63.1；比同基线 +2.8，p<0.001；Table 2：57.4 AP50（+2.2 vs 基线，+7.4 vs 最佳已发）；Table 3：FLIR 86.1/49.4，LLVIP 97.8/81.5/69.8 | 原生跨基准增益条形（形状） | 区分同基线公平对照与跨方法引用；Check question：为什么 Table 1 的 +2.8 比跨方法 +10.4 更适合归因于模块？ |
| slide 11 | 13:15-14:00 | 定性案例：补回漏检的小目标 | Fig. 4 白天/夜晚；绿匹配、红漏检 GT、黄未匹配；RECON 检出若干 few-pixel 目标与夜间热成像明显目标 | `assets/src-fig4-qualitative.png` | 说明这是存在性案例、不是统计证明；Check question：为什么不能用一个成功案例证明整体提升？ |
| slide 12 | 14:00-14:35 | 代价与边界：高分辨率恢复不是免费午餐 | 102.1M/329.6 GFLOPs；S1-S4 比 S2-S4/融合多 16.3 GFLOPs；训练 12 epoch；原生 640×512 上采样；无时延/显存；无 Limitations；仓库链接与未声明 LICENSE（catalog 标注未提供） | 原生成本条形（形状） | 诚实说明 Table 5 单 seed 与五 seed 差异；Check question：如果部署在边缘设备，你会先砍哪一部分？ |
| slide 13 | 14:35-15:00 | 收束：三个结论、三个可证伪问题 | 三句总结：位置、双域、互补；三个问题：同 GFLOPs 下 S1 恢复是否仍优于 S2-S4？跨模态引导能否在单模态缺失时保持？在非 RT-DETR/非 R50 上是否同样成立？ | 原生大数字/问题卡（形状） | 留一个 teach-back：用 30 秒向没读过论文的人解释 CoSFE 与 MARF 的分工；过渡到 Q&A |
| slide 14 | 备份 | Backup: complete ablation tables, controls, and caveats | Table 4 全 6 行（均值±标准差）；Table 5 全 6 行（Params/GFLOPs/APs/et/t/s）；口径：Table 4 五 seed、Table 5 除两端点单 seed；Table 1 基线 45.4 vs Table 4 基线 45.2 vs Table 5 单 seed 基线 45.4 | 原生表格（graphicFrame） | 追问备份；Board order：先讲行/列口径再读数字；可能被问：为什么 48.2 与 48.0±0.2 不一致？ |
| slide 15 | 课后附录 | Appendix: protocol, training details, full comparison rows, license status | Sec. 5.1 训练配置；Table 1-3 完整对比行（关键基线/最强对比/我们）；SAFit 五 bin 与 83.4%；原图来源与 SVG 资产索引；仓库链接；catalog 标注 license 未提供 | 原生表格（graphicFrame） | 课后自读；注：原文无 supplementary 文件，代码与模型交付状态仅按原文声明与 catalog 记录 |

追问备份（slide 14）：Table 4/Table 5 完整表；口径差异（Table 1 基线 45.4；Table 4 五 seed 基线 45.2；Table 5 单 seed 基线 45.4，端点五 seed 48.0±0.2 vs 45.6±0.5）；常见追问：为什么 S1 多 16.3 GFLOPs、为什么 Table 5 单 seed、为什么 m/l 未报告、为什么 MARF 不拆通道/空间、为什么没时延、为什么没有 LICENSE 声明。

课后附录（slide 15）：训练细节（12 epoch、AdamW、batch 16、weight decay $10^{-4}$、lr $4\times10^{-4}$/$1\times10^{-5}$、epoch 8 后乘 0.1、$G=4$）；数据协议（640×640；RGBT-Tiny 官方 SAFit；et/t 83.4%；原生坐标分 bin）；完整对比行与表注（†、∗）；代码仓库 URL；原文致谢/资助；SVG 与源图资产索引。

视觉与排版规范：主色采用可见光蓝 `#2563eb`、热成像橙 `#ea580c`、恢复青 `#0d9488`、转换紫 `#7c3aed`，背景 `#f8fafc`，主文字 `#0f172a`，次文字 `#475569`；英文字体 Arial/Segoe UI，中文字体 Microsoft YaHei；16:9/1280×720；每页一个 action title；关键数字用大字号，来源图放 caption 并标“该看什么”；方法/证据页全部含嵌入图或原生图表/形状；原图与教学 SVG 的模块名、箭头、维度、公式保持一致。

## 五角色审阅

- 学弟/基础较差：问题——原稿容易一上来堆公式，听不懂“为什么恢复要放前面、为什么还要 MARF”。修改/已落实——加入一句话洞察、两卡点 F1/F2、toy softmax 权重与 MARF 像素门控 toy、每节检查题与板书顺序；MD 与 slide 6/8 备注均放入可算示例。
- 导师：问题——不能让听众把相关测量当因果、把跨方法比较当模块贡献、把单 seed 当定论；需说明 Table 1/4/5 基线差异与 GFLOPs 代价。修改/已落实——论证图 C1-C7 标注证据等级与边界；REVIEW 与 MD 总账显式写出 45.4/45.2/45.4 口径、p<0.001、102.1M/329.6 GFLOPs、Table 5 单 seed；slide 10/12/14 专门处理。
- UI/设计师：问题——旧版页面以文字和卡片为主、原图缺失、颜色语义不统一。修改/已落实——4 张原文图紧裁入 MD 与 PPT；4 组双语教学 SVG 统一蓝/橙/青/紫色语义；13 页主线每页有 Figure/SVG/原生图形锚点；标题写结论句，避免“标题+三张卡片”连排。
- 原作者：问题——不要夸大机制、不要遗漏原文的负结果和缺项（SSC 单独 t -1.3、et/s 由恢复主导、MARF 未拆子模块、S1 多 16.3 GFLOPs、无时延与 Limitations）。修改/已落实——REVIEW 清点表、论证图边界、MD 各模块证据段和 slide 7/9/12 逐项写入；toy 明确标“示例/讲者推断”，不写成论文实测。
- 备课老师：问题——只念 bullet 不能保证听懂；需要前因后果、几何/数学/物理原型、实验设计可视化和 teach-back 检查。修改/已落实——完成前因后果卡、Fig. 2 衰减网格原型、softmax 与零初始化 toy、五步实验设计、CoSFE/MARF/实验设计各 2 个检查题；讲者备注含 Board order/Teach-back/Check question，SVG 与 MD 同步。

## 校验与复现记录

- 复现命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/RECON"`；`node .qoder/skills/paper-sharing-prep/scripts/test-validate-sharing.mjs`。
- 语义校验结果：0 failure / 1 warning。通过项包括中英双语无 CJK、链接/表格/显式算术、双语小数 multiset 一致、REVIEW 论证图 7 条可追溯 claim、路由合法、4 张源图分辨率（1204×1051、1183×1164、1445×888、1445×636）、4 组双语 SVG、PPTX 15 页 / 15 条 notes / 15 条教学型备注 / 8 个嵌入媒体（4 张英文教学图 PNG + 4 张源图）。
- 回归测试：`test-validate-sharing.mjs` 5 项全部 PASS（合法 fixture、非法路由、不可追溯 claim、算术不一致、未使用生成 SVG）。
- 人工修正记录：重裁 Fig. 1/Fig. 2 提高源图清晰度；对 8 张双语 SVG 做图像预览并修正 fig1 顶部/要点与 fig4 加号/γ 布局；按 REVIEW 的 15 页分层计划制作原生 PPTX，含 slide 9 原生 bar chart、slide 14/15 原生表格（Table 4、Table 5、跨基准对比表），并修复封面文字重叠、slide 12 卡片溢出、附录协议卡溢出与页脚重叠。
- 视觉验证范围：已检查 8 张 SVG 渲染结果、4 张源图与 4 张英文教学图 PNG；PPTX 通过 Office `check_deck` 几何/表格/备注确定性与排版检查（delivery complete，仅剩小字号 readability advisory），但本环境未用安全的整页渲染器做 PowerPoint 整页视觉预览（full-slide visual preview not performed），因此 `[VISUAL]` 警告按实际范围保留并披露。

## Deck 伪文本改原生 OMML 公式（2026-12-18）

- **触发**：本 topic 作为 20 份 deck 批量改造的试点——deck 里的数学是 Unicode 伪文本（`F_i^m`、`softmax_b(W_α,j GAP(c))`、`x'_v = 1.0`），12–13pt 卡片上会读成 `F_i^m` 一类的串，讲者只能临场口头更正。目标是把**真正属于公式**的那几处换成 Microsoft Office 原生数学对象（OMML），其余保持纯文本。
- **工具链（全程 OOXML 直改，未调用任何 office MCP 读写）**：`scripts/deck-guard.mjs`（改前 `native equations: 0` → 改后 `12 (5:2 7:5 9:5)`，现已转为 HARD BLOCK，后续任何 MCP 保存都会删掉这 12 个公式）；`scripts/math-inject.mjs --scan --all` 列出 17 个候选 run；`scripts/omml.mjs` 是唯一构造函数（`M.t/up/raw/sSub/sSup/del/fn/nary/frac/bar`）；映射文件 `math-map.mjs`（与 REVIEW.md 同级，可复现）；打包校验 `scripts/pptx-zip.mjs`；语义校验 `scripts/validate-sharing.mjs`。改前先在 `%TEMP%` 写副本 `recon-test.pptx` 跑审计，确认无误再 `--install --backup`。
- **注入范围与数量**：3 个页面（`slide5/7/9.xml`，即放映第 4/6/8 页——本包没有 `slide2.xml`，**文件号比放映页码大 1**）、9 张卡片、**12 个原生公式**：slide5 2 个（Eq.1 零初始化残差嫁接 `F_i^m ← F_i^m + U_i^m r_i^m`、Eq.5 融合主式）；slide7 5 个（Eq.2 引导 `c_m = φ_m([z_v; z_t])`、Eq.3 `α_j = softmax_b(W_α,j·GAP(c))`、Eq.4 `β = softmax_k(w_β(S))`，以及 `d_i = 128/256/384/384`、`N_i = 1/1/1/3` 两个 stage 参数式）；slide9 5 个（Eq.5 全式、init 态 `F = ψ([F_v;F_t])`、Eq.6 `y = λ_v⊙(M_v⊙x'_v) + λ_t⊙(M_t⊙x'_t)`、toy 像素的 6 条"符号=值"赋值、`γ = 0`）。符号与上下标逐条对齐 `RECON-zh.md`/`RECON-en.md` 的 Eq.1–6，未新增 MD 之外的公式。
- **刻意保留为文本的候选（7 项，判定顺序：引用/单位/排版符号 → 可求值表达式）**：① `Eq. (1)–(4)`、`Fig. 3, p. 4`、`Table 4/5`、`Sec. 5.1` 一类文献引用；② 核尺寸与维度串 `k_j×k_j`、`1×7`、`7×1`、`1×1 conv`、`1×H×W`、`S (2d_i)`、`1024` 类分辨率与 `329.6 GFLOPs`、`93.9%`、`48ms` 一类单位数值（`k_j = 3,5` 与它同族，单独转会把一组核尺寸拆成两种体例）；③ 装饰性分隔符 `3 · FSC: G = 4 candidates per frequency bin`（卡片标题，转其中片段会破坏同排四张标题的一致性）与正文箭头 `2D real FFT → stack real/imag`、`Zero-init W_α,j → α = …`；④ 散文里裸出现的符号名 `D_i`、`B_i`、`Q_k`、`M_v/M_t`、`λ init 0.5`（不是算式）；⑤ 数值向量 `α = [1/3, 1/3, 1/3]`、`β = [0.25, …]`、toy 权重行（扫描器甚至没标出 `Toy weights …` 那行，两处成对的展示串保持同一种体例更利于对照）；⑥ toy 算术 `visible 0.5×0.2×1.0 = 0.1; … → y = 1.3 (thermal ≈92%)`：纯数字＋英文词＋百分号，`×` 与 `≈` 本来就渲染正常，塞进公式反而无法整段复制；⑦ slide12 图例 `• Green = match; red = missed GT;`——这里的 `=` 是英文系动词。
- **四项离线校验（全部通过）**：① 102 个条目（75 个 `.xml/.rels`）逐个标签栈解析，无非法部件；② 重打包后 `readPackage` 回读逐字节比对（`pptx-zip.mjs verify`：102 entries / 15 slides），条目顺序沿用原包，无反斜杠条目名；③ 逐页 `<m:oMath>` 计数 `slide5=2 slide7=5 slide9=5` 共 12，与注入计划一致，未点名页面一字节未动；④ 被包 shape 的 Choice 与 Fallback 按文档顺序展平（含 `m:t` 与 `m:nary` 的 `m:chr`）做 ASCII 折叠比对：**no prose drift between Choice and Fallback**，无 `!!` 行，无 ambiguous / not-found / `<a:fld>` 定位问题。`validate-sharing.mjs` 复跑 **0 failure(s), 6 warning(s)**：新增 `EQ` 门通过（`OK: EQ: … 12 native equation(s) on slide(s) 5=2 7=5 9=5`），披露项为 24 个残留伪文本 run（含被刻意保留者）、12 个公式属 `mc:Choice` 独有（MCP 写入即删）、整页视觉预览未做，以及本文件此前没有 baseline 行（已补）。
- **本轮踩到的工具链缺陷（已在 `%TEMP%\recon-omml\` 用 module hook 内存内绕过，共享脚本磁盘文件未改动）**：① `math-inject.mjs` 用 `await import(path.resolve(map))`，Windows 上 `E:\…` 被当成 scheme 为 `e:` 的 URL 直接抛错；② 第 257 行 `for (const { range, items } of perShape)` 迭代的是 Map 的 `[key,value]` 条目，`range` 恒为 undefined；③ `checkXml()` 既不弹出结束标签、属性正则也无法跳过属性前的空格，对 `<a><b/></a>` 这种合法片段都报 "unclosed"。三者叠加使 `--map` 路径在本机根本无法跑通，批量做 20 份之前必须先修脚本（临时 shim 已随本轮删除，不留存）。另注意 `deck-guard`/`validate-sharing` 的伪文本计数会把 `mc:Fallback` 里的原文也算进去，注入后从 17 升到 24 属预期，不是回退。
- **未做的检查（重要）**：**未做整页视觉渲染验收**（full-slide visual rendering not verified）——本机没有 headless PPTX 渲染器，且按约束不接管用户交互中的 Office，因此没有像素级证据。分式一律 `m:type="lin"`、求和/积分限一律 `m:limLoc="subSup"`、公式 run 继承宿主 `sz`/`b`，这些只是**不让行盒变高的结构性论证**。还有一点必须眼检：注入 run 的 `a:rPr` 只写 `lang/sz/b/i`，**不带原 run 的 `<a:solidFill>` 颜色**，所以公式字色会落到主题默认色而非卡片原来的 `#0F172A/#334155/#475569`。请在 PowerPoint 里逐页看过放映第 **4、6、8** 页（文件 `slide5/7/9.xml`）：确认公式没有把卡片顶溢出、上下标与 `⊙ ← ψ γ λ α β φ` 字形正常、以及公式颜色是否与周围文字协调。
- **产物与回滚**：交付文件 `RECON-sharing.pptx` 3,032,792 B（原 3,118,363 B，部件内容仅 3 个 slide 改变）；改前的原始文件保存为 `RECON-sharing_bak_1.pptx`。回滚＝把该备份改名为 `RECON-sharing.pptx`；重做＝`node scripts/math-inject.mjs --deck RECON-sharing.pptx --map math-map.mjs --install --backup RECON-sharing_bak_2.pptx`，AST 与判据全部在 `math-map.mjs` 内可审。

- **补记（同日，工具链修好后重注入）**：`omml.mjs` 原先不复制宿主 run 的 `<a:solidFill>`，注入的 12 条公式会退回主题色，和同卡片正文不是一个颜色。修好后从 `RECON-sharing_bak_1.pptx` 重跑同一份 `math-map.mjs`：144 个 `m:r` 全部带上卡片自身色值（0F172A/334155/475569），公式数与页面分布不变（`slide5=2 slide7=5 slide9=5`），`--verify` 无文字漂移，`pptx-zip.mjs verify` 给出 102 条目/15 页。安装前的那一版保留为 `RECON-sharing_bak_2.pptx`。
- **新增视觉证据**：`math-proof.mjs` 把包内 OMML 反解成 MathML 并用 headless Edge 出图，逐条确认 `F_i^m ← F_i^m + U_i^m r_i^m`、`α_j = softmax_b(W_{α,j} GAP(c))`、`β = softmax_k(w_β(S))`、`d_i = 128/256/384/384` 的算子、上下标与 `← ⊙ ‖ ′` 字形都没有缺失。仍**未做**整页 PPTX 版式渲染，卡片行高是否被顶开需要用户在 PowerPoint 里看第 5、7、9 页。

<!-- baseline: slides=15 media=8 eqs=12 notes=15 -->
