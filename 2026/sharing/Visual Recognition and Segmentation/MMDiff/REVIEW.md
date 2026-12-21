# MMDiff 分享包制作复核（REVIEW）

本文件记录 MMDiff（arXiv:2606.16673v2）内部分享包在 `paper-sharing-prep` 技能下的原文清点、论证图、论文类型路由、费曼备课蓝图、15 页分层 Deck 计划、五角色复核与最终校验记录。所有事实以 `papers/arxiv-2606.16673.pdf` 为准；目录第 120 行（#101）与归档博客 `Df5VxWejFk8fkvpyWh5Row` 只作为线索，未用于替代原文数字。

## 原文全量清点

覆盖原文 32 页（正文 pp.1-15、参考文献 pp.16-19、补充材料 pp.20-32）的全部 12 幅图、14 张表、4 个公式、各章节与补充 A-F 小节。主表第一张表为覆盖矩阵；图片取舍与未做成 `src-fig` 的原因在其后说明。

| 编号 / 类型 | 原文位置（PDF p.） | 内容摘要 | 证据 / 用途 | 处理方式（MD / SVG / PPT / 原图） | 覆盖状态或不采用理由 |
| --- | --- | --- | --- | --- | --- |
| Fig. 1 | p.1 | 方法总览：冻结 DiT 特征 + 多模态解码 | 定位问题与核心卖点 | 原图 `src-fig1-teaser.png`；MD 开头；slide 1 | 已覆盖 |
| Fig. 2 | p.4 | 完整流水线：FLUX 特征、聚合、概念流、解码器 | 机制总图，C1 / C3 / C4 | 原图 `src-fig2-pipeline.png`；重绘 `fig1-overview-{zh,en}.svg`；slide 3 | 已覆盖（逐页目视核对原 PDF） |
| Fig. 3 | p.6 | DiT 特征分析：层/时间步激活、相关与 PCA | 时间步互补动机，C2 | 原图 `src-fig3-analysis.png`；MD 分析段；slide 2 | 已覆盖 |
| Fig. 4 | p.12 | PASCAL / DUTS / NYU 定性对比 | 定性结果，C5 | 原图 `src-fig4-qualitative.png`；MD；slide 9 | 已覆盖 |
| Fig. 5 | p.15 | Wan-2.1 视频 DiT 层/时间步分析 | 视频迁移动机，C6 | 未单独裁图；MD 文字说明；slide 14 引用 | 与 Fig. 3 内容同构，版面小，未单独裁图 |
| Fig. 6 | p.24 | 显著性与深度特征图（T=0.52 / T=0 对比 DINO-v3） | 特征互补，C4 | 原图 `src-fig6-feature-maps.png`；MD；slide 8 | 已覆盖 |
| Fig. 7 | p.24 | 概念 attention 可视化 | 概念定位，C3 | 原图 `src-fig7-concept-attention.png`；MD；slide 7 | 已覆盖 |
| Fig. 8 | p.27 | Token Aggregation Module 结构图 | 聚合模块机制与边界，C2 | 原图 `src-fig8-token-aggregation.png`；重绘 `fig3-token-aggregation-{zh,en}.svg`；slide 4-5 | 已覆盖（含图中 3072 与 768 冲突） |
| Fig. 9 | p.29 | 补充定性结果（跨场景） | 定性补充 | 原图 `src-fig9-qualitative-synthetic.png`；MD 附录；slide 13 | 已覆盖 |
| Fig. 10 | p.30 | NYU 深度定性对比 | 补充定性 | MD 提及；未裁图 | 与 Fig. 9 重复展示同类样本，未单独裁图 |
| Fig. 11 | p.31 | DUTS 显著性定性对比 | 补充定性 | MD 提及；未裁图 | 同上，留文字锚点 |
| Fig. 12 | p.32 | PASCAL 分割定性对比 | 补充定性 | MD 提及；未裁图 | 同上，留文字锚点 |
| Table 1 | p.9 | 多模态一致性：200 张/任务，伪真值 | 一致性结果，C5 / C7 | 完整转录 MD；slide 10、slide 11 设计图 | 已覆盖（含 AbsRel/RMSE 异常） |
| Table 2 | p.10 | PASCAL 合成数据逐类 mIoU | 合成数据主结果，C5 | 完整转录 MD 附录；摘要与柱状图；slide 9 | 已覆盖（c1-c8 仅按印刷位置标号） |
| Table 3 | p.11 | DUTS / NYU 合成数据结果 | 合成数据，C5 | MD 完整表；slide 9 摘要 | 已覆盖 |
| Table 4 | p.11 | 真实图像特征质量（含 DINO-v3 / VPD） | 特征质量与互补性，C1 / C4 | MD 完整表；`fig2-evidence` 面板 B；slide 8、11 | 已覆盖（含 84.44 与 84.95 冲突） |
| Table 5 | p.13 | 消融：双流、单流、cross-attention、概念、多时间步 | 主消融链，C2 / C3 | MD 完整表；`fig2-evidence` 面板 A；`fig3` / `fig4`；slide 5、7、11 | 已覆盖（含缺失均匀 4T 对照） |
| Table 6 | p.14 | 视频到 3DGS 迁移（PSNR / SSIM / LPIPS） | 跨模态迁移，C6 | MD 完整表；slide 14 摘要 | 已覆盖 |
| Table 7 | p.21 | 少标注 PASCAL 分割 | 少数据机制，C9 | MD 完整表；slide 13 摘要 | 已覆盖 |
| Table 8 | p.22 | 少标注 DUTS 显著性 | 少数据机制，C9 | MD 完整表；slide 13 摘要 | 已覆盖 |
| Table 9 | p.23 | 少标注 NYU 深度 | 少数据机制，C9 | MD 完整表；slide 13 摘要 | 已覆盖 |
| Table 10 | p.23 | 单任务 vs 统一多任务解码器 | 多任务迁移与深度退化，C8 | MD 完整表；slide 13 摘要 | 已覆盖 |
| Table 11 | p.25 | PASCAL 不同概念集 | 概念集设计，C10 | MD 完整表；slide 7、14 摘要 | 已覆盖 |
| Table 12 | p.25 | DUTS 不同概念集 | 概念集设计，C10 | MD 完整表；slide 7、14 摘要 | 已覆盖 |
| Table 13 | p.26 | NYU 不同概念集（1,159 训练 / 290 测试） | 概念集设计，C10 | MD 完整表；slide 7、14 摘要 | 已覆盖 |
| Table 14 | p.28 | SD 3.5 主干迁移 | 主干迁移，C7 | MD 完整表；slide 14 摘要 | 已覆盖 |
| Eq. (1) | p.5 | 前向扩散加噪公式 | 方法背景 | MD 引用 | 已覆盖 |
| Eq. (2) | p.7 | 多时间步聚合公式（印为残差形式） | 机制 A，C2 | MD 引用；`fig3` 重绘；slide 4 | 已覆盖（与门控跳连描述冲突） |
| Eq. (3) | p.7 | 概念读取图像的单向 attention | 机制 B，C3 | MD 引用；`fig4` 重绘；slide 6 | 已覆盖 |
| Eq. (4) | p.7 | 图像读取概念的亲和度（softmax 轴未说明） | 机制 B，C3 | MD 引用；`fig4` 重绘并标注边界 | 已覆盖 |
| Sec. 1 | pp.1-2 | 引言与贡献 | 问题动机 | MD 前因后果表；slide 2 | 已覆盖 |
| Sec. 2 | pp.2-3 | 相关工作 | 背景定位 | MD 简要；未逐条展开 | 已覆盖摘要级别 |
| Sec. 3 / 3.1 / 3.2 / 3.3 / 3.4 | pp.4-9 | 方法：多时间步、概念流、DINO 互补、解码器 | 机制 A/B/C | MD 三模块；slide 3-8 | 已覆盖 |
| Sec. 4 / 4.1-4.5 | pp.8-15 | 实验设置、一致性、合成数据、真实图、消融 | 实验与证据 | MD 实验设计表；slide 9-12 | 已覆盖 |
| Sec. 5 / Sec. 6 | pp.14-15 | 视频扩展与结论 | 外推与边界 | MD 限制段；slide 12、14 | 已覆盖 |
| References | pp.16-19 | 59 条参考文献 | 溯源 | 未逐条转录 | 仅保留关键引用锚点（refs 54/55 重复 WVD 已记录） |
| Suppl. A | pp.20-23 | 少标注数据实验（Tables 7-9） | C9 | MD 附录与完整表；slide 13 | 已覆盖 |
| Suppl. B | p.23 | 统一多任务解码器（Table 10） | C8 | MD 附录与完整表；slide 13 | 已覆盖 |
| Suppl. C | pp.23-24 | 特征与概念可视化（Figs 6-7） | C3 / C4 | 原图与 MD；slide 7-8 | 已覆盖 |
| Suppl. D | pp.25-26 | 概念集消融（Tables 11-13） | C10 | MD 完整表；slide 7、14 | 已覆盖 |
| Suppl. E | p.27 | Token Aggregation 架构细节（Fig. 8） | 机制 A 实现细节 | MD 引用；`fig3`；slide 4 | 已覆盖（LayerScale 冲突已记录） |
| Suppl. F | pp.28-32 | SD 3.5 迁移（Table 14）与补充定性（Figs 9-12） | C7 与定性补充 | MD 摘要；slide 13-14 | 已覆盖摘要；Fig. 10-12 未裁图 |

原文图片清单与取舍：共裁剪 8 张 `src-fig*.png`（Fig. 1、2、3、4、6、7、8、9），均 ≥1410 px 宽、≥44 KB，全部在双语 MD 中嵌入；Fig. 5 与 Fig. 10-12 不单独裁图，原因见表内。重绘 5 对双语 SVG：`fig1-overview`、`fig2-evidence`、`fig3-token-aggregation`、`fig4-concept-attention`、`fig5-experiment-design`；英文版零 CJK、无 `data-math`，中文版字体为 Microsoft YaHei。全部 10 个 SVG 均用无头 Edge 在隔离配置目录渲染为 1600×900 PNG 并逐张目视检查，修正了 fig1 文本框溢出、fig2 第 5 步文字贴边、fig3 右列贴边与 Table 6 描述/页码错误、fig4 概念注释遮挡、fig5 协议 B 标签溢出等问题。

## 论证图

下表为 Claim–Evidence 论证图；第一张表即校验器读取的表。证据等级只用「直接证据 / 间接证据 / 讲者推断」；每条主张都写明不能证明的边界。

| Claim ID | 核心主张 | 证据等级 | 证据锚点（PDF 页 / Sec / Fig / Table / Eq） | 能证明 | 不能证明 / 边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 冻结 FLUX.1-dev 的中间特征（仅加轻量解码器）在真实图像上具有竞争力：仅 FLUX 为 78.90 mIoU，加 DINO-v3 为 84.95 mIoU（正文另写 84.44） | 直接证据 | Table 4 p.11；Table 5 p.13；Sec. 4.4 p.12；Fig. 2 p.4 | 冻结编码器 + 约 36M 可训练参数即可在 PASCAL / DUTS / NYU 上接近或超过可训练的 VPD（82.36）与 DINO-v3（83.09） | 并非严格等预算比较：DINO-v3 与 VPD 标为可训练，而 MMDiff 冻结；单种子无方差；84.44 与 84.95 冲突 | 开头 30 秒版、模块 C、总账 | slide 1、slide 8、slide 11 |
| C2 | 多时间步特征聚合（T=4，逐像素 alpha + 时序 transformer + 门控跳连）显著优于单时间步 t=0；表 5 中单流 t=0 为 50.20，多时间步 + 概念为 78.90 | 直接证据 | Table 5 p.13；Eq. (2) p.7；Fig. 3 p.6；Fig. 8 p.27；Suppl. E p.27 | 多时间步整套相对单时间步有大幅增益；从 63.77 到 78.90 的 +15.13 mIoU 同时加入四个时间步与学到的聚合 | 缺少「同四个时间步均匀平均」的消融，不能拆出「多时间步本身」与「学习聚合」各自贡献；式 2 残差形式与门控跳连冲突；LayerScale 10^-4/10^-6 与 Fig. 8 的 3072/768 不一致 | 模块 A、可算 toy、证据段 | slide 4、slide 5、slide 11 |
| C3 | 单向 concept-driven attention 比把文本 token 拼进图像的 cross-attention 更有效：表 5 中 cross-attention 58.31，概念 attention 63.77 | 直接证据 | Table 5 p.13；Eq. (3)-(4) p.7；Fig. 7 p.24；Sec. 3.2 p.7 | 在作者实现中，概念流替换 cross-attention 带来 +5.46 mIoU；概念图可定位物体与部件 | 仅单时间步（t=0）验证；未单独消融内容 token 的 cross-attention 对照；式 4 softmax 轴未说明；概念集手工挑选 | 模块 B、稀释 toy、证据段 | slide 6、slide 7、slide 11 |
| C4 | FLUX 扩散特征与 DINO-v3 语义特征互补：在表 4 中 84.95 - 78.90 = 6.05 mIoU，84.95 - 83.09 = 1.86 mIoU | 直接证据 | Table 4 p.11；Fig. 6 p.24；Sec. 3.3 p.8 | 冻结 FLUX 与冻结/可训练 DINO-v3 组合后高于任一单路；特征图显示扩散特征保留边界细节而 DINO-v3 语义更强 | 训练预算不对称；84.44 文本值会给出 +5.54 与 +1.35；仅真实图设置，合成数据里的模型组成与表 4 不一致 | 模块 C、互补性 toy | slide 8 |
| C5 | 用 MMDiff 生成伪标注合成图可提升下游分割 / 显著性 / 深度：PASCAL 纯合成 78.9、合成 + 真实 87.8 对仅真实 84.8；一致性 72.25 对 62.56 | 直接证据 | Table 1 p.9；Table 2 p.10；Table 3 p.11；Sec. 4.3 p.10；Fig. 4 p.12 | 合成 + 真实在多数设置优于仅真实或对比方法；纯合成在 DUTS / NYU 上优于 DatasetDM 与 DINO-v3 | 伪真值不是人工真值；纯合成几乎都差于仅真实；第 4.3 节说用含 DINO 的完整模型，但表 2 的 78.9 等于表 4 仅 FLUX 的 78.90；每任务单一合成集，无方差 | 总账合成数据段、实验设计表 | slide 9、slide 11 |
| C6 | 多时间步聚合可迁移到视频扩散与 3DGS：表 6 中 PSNR 21.37 到 21.61，SSIM 0.705 到 0.747，LPIPS 0.258 到 0.241 | 间接证据 | Table 6 p.14；Fig. 5 p.15；Sec. 5 p.14 | 在一个视频解码器与 RealEstate10K 低数据设置上，聚合特征优于仅去噪 latent | 只有一个解码器、一个数据集、200 个评估场景；提升幅度小（PSNR 0.24）；未做与单时间步或 DINO 的对照 | 限制与外推段、附录表 6 | slide 14、slide 15 |
| C7 | 方法可迁移到其他 DiT 主干：SD 3.5 仅编码器为 70.14，加 DINO-v3 为 84.09；作者据此推断 FLUX 生成质量更好 | 间接证据 | Table 14 p.28；Suppl. F p.28 | 冻结 SD 3.5 特征同样可被轻量解码器利用，并可与 DINO-v3 组合 | FLUX 与 SD 3.5 的对比并非控制变量实验（模型规模、训练数据、时间步选择均不同）；70.14 对 78.90 的差距不能单独归因于生成器质量，属作者推断 | 限制段、附录表 14 | slide 14 |
| C8 | 一个统一多任务解码器可共享语义任务并保持 mIoU，但深度精度退化：单任务 84.95、VOC + DUTS 84.92、VOC + NYU 85.42、三任务 84.96 mIoU；NYU AbsRel 从 0.116 升到 0.190 / 0.220 | 直接证据 | Table 10 p.23；Suppl. B p.23 | 语义任务可共用解码器且几乎不掉点；几何任务与语义任务存在冲突 | 损失权重按早期 loss 量级启发式设定；只测一次；不能证明多任务普遍优于单任务 | 限制段、附录表 10 | slide 13 |
| C9 | 在少标注真实数据下，加入合成数据有增益，但纯合成不能替代真实数据：PASCAL 1k 设置 +5.9、DUTS 1k +3.2、合成 + 真实整体 85.2 到 87.8 | 直接证据 | Tables 7-9 pp.21-23；Suppl. A pp.20-23 | 合成数据在低标注预算下可补充真实数据；除 DUTS 1k 的 Sm 外，纯合成仍输给仅真实 | 三张表仅三个数据集；合成数据生成依赖 FLUX 与伪标注流程；没有跨种子误差；不能证明数据规模外推 | 限制与总账、附录 Tables 7-9 | slide 13 |
| C10 | 概念集是设计选择而非自动发现：PASCAL 通用集 63.8 略高于完整集 63.3；DUTS Fm 0.914 到 0.921；NYU AbsRel 0.478 到 0.431；NYU 仅用 1,159 训练 / 290 测试子集 | 直接证据 | Tables 11-13 pp.25-26；Suppl. D pp.25-26；Fig. 7 p.24 | 概念集内容会改变结果；在 t=0 单流设置下概念集对 NYU / DUTS 有效 | 概念集手工挑选、未做自动发现；PASCAL 完整集甚至略低于通用集；NYU 子集小；仅单时间步 | 模块 B 边界、附录 Tables 11-13 | slide 7、slide 14 |

补充边界（不单列为 Claim，但同等重要）：全文未报告多种子、置信区间或显著性检验；未报告推理延迟 / 显存开销；Table 1 深度列印刷 AbsRel 大于 RMSE（2.408 对 0.441；1.359 对 0.229），疑似列交换；代码链接与 MIT 许可来自目录元数据，PDF 中只写 "available here"，未印 URL 与许可证；参考文献 54 与 55 为同一篇 WVD。

## 论文类型路由

主导类型：新机制/新模块

次导类型：实证/分析

路由理由：论文的核心贡献不是新任务、新损失或纯系统优化，而是给冻结的 FLUX.1-dev DiT 加两个轻量、可训练的读取模块（Token Aggregation Module 与单向 concept-driven attention）以及任务解码器，并用大量消融与跨任务、跨主干、少数据实验来验证「冻结扩散特征 + 少量训练参数」这一机制主张；因此主路由为新机制/新模块，次路由为实证/分析。论文同时提出合成数据生成应用和多时间步特征表示，但新表示服务于模块机制，且实验章节的篇幅与论证结构明显偏实证。

证据入口：Sec. 3.1-3.2（pp.5-8，Eq. 2-4、Fig. 8）、Table 5（p.13，主消融链 50.20 到 78.90 到 84.95）、Table 4（p.11，特征质量与 DINO 互补）、Tables 1-3（pp.9-11，合成数据与一致性）。

## 费曼备课蓝图

**一句话主线（给零基础听众）**：FLUX 这类生成图片的扩散模型，在去噪的不同时间步和不同层里已经偷偷保存了物体边界、部件和语义信息；MMDiff 不训练这个大模型，只在它旁边接两个很小的模块，把不同时间步的同样位置特征按像素加权融合（机制 A），再让几个「概念 token」单向去图像里找证据（机制 B），最后接三个小解码器做分割、显著性和深度。

**可算小例子 1（机制 A 的 softmax 与融合）**：取一个像素，四个时间步的 logits 为 z = [0, 1, 2, 3]。exp(z) = [1, 2.7183, 7.3891, 20.0855]，总和 31.1929，alpha = [0.0321, 0.0871, 0.2369, 0.6439]。若四个时间步特征 f = [2, 4, 6, 8]，加权融合 = 6.985，而均匀平均 = 5.000；把 logits 反转成 [3, 2, 1, 0] 时融合值变成 3.015。门控跳连在 beta = 0.1、F0 = 2 时加 0.2。请听众当场算另一个像素并判断：alpha 的和必须为 1，alpha 是谁决定的（一个逐像素的 1x1 卷积 + softmax）。

**可算小例子 2（机制 B 的稀释为什么发生）**：假设一个细粒度图像 token 的证据分数为 0.60，旁边五个粗粒度文本 token 各 0.08。若直接把文本 token 拼进图像流变成 6 个 token，细 token 的分母变大，只剩 0.60 / 6 = 0.100；而让概念 token 单向读取原图像 token，峰值可达 0.696，峰值比 0.696 / 0.100 = 6.96。再用一个 4 概念 toy（相似度 [4, 3, 1, 0]，exp 和为 78.402）说明 softmax 如何把最大分量推到 0.696。注意强调这是说明性算术，不是论文实测。

**可算小例子 3（张量维度链）**：输入特征 [B, T=4, L=4, 3072, H/16, W/16] → 选同一层 → [B, 4, 3072, H/16, W/16] → 每个 t 做 LayerNorm + 1x1 卷积 3072 到 768 → token 序列 (B·H/16·W/16) × 4 × 768 → 3 层时序 transformer（8 头，hidden 768）→ 逐像素 alpha 头（768 到 1，softmax over T）→ 加权和 + 来自 t=0 的门控跳连（初始 0.1）+ CBAM → F_fused。听众练习：B=2、图像 400 px 时 token 数是多少（H/16=25，25×25=625，×B=1250）。

**边界与反事实（必须一起讲）**：
- 表 5 没有「四个时间步均匀平均」这一行，所以 +15.13 不能全归因于「学到了好的权重」，也不能把 +28.70 全归因于「多时间步」；它捆住了概念路径（+13.57）和多时间步整套（+15.13）。
- 概念 attention 只在 t=0 单流上消融，不能说它在多时间步上也同样有效；没有「只用内容 token 的 cross-attention」反事实。
- 表 4 的 DINO-v3 / VPD 行是可训练编码器，而 MMDiff + DINO-v3 是冻结的，所以 +1.86 不是等预算胜出；正文 84.44 与表 4 / 5 / 10 的 84.95 冲突，+0.011 与表差 0.022 冲突。
- 表 1 深度列 AbsRel > RMSE，不能照字面解读；合成纯数据几乎都输给真实数据，不能讲成「合成替代真实」。
- 单次运行、无误差棒，任何小于约 1 个 mIoU 点的差异都应谨慎；推理延迟未报告。

**反事实提问（讲完或中途都能问）**：如果去掉门控跳连或把 3 层 transformer 换成恒等映射，78.90 会掉吗？如果时间步更多或更少（如 2 或 8 个），收益单调吗？如果换一个生成器（SD 3.5）仍用同样 4 个时间步与层，代际差距还在吗？

**检查题 / teach-back（让听众用自己的话讲回）**：
1. 不看图，讲清「为什么冻结 FLUX 也能做分割」，以及约 36M 参数训练在哪里。
2. 用一句话解释单向性：图像 token 能不能读取概念 token？为什么这样设计能避免文本稀释？
3. 说出 Table 5 的 50.20、58.31、63.77、78.90、84.95 各自加了什么，并指出哪两个数字之间的差值不能直接归因。
4. 说出至少三处论文内部不一致或未报告项，以及它们会如何改变你对结论的信任度。
5. 让听众设计一个缺失对照：把四个时间步特征直接取平均、其余保持不变；预测结果并说明它能回答什么、不能回答什么。

**常见误解与纠正（备课老师用）**：误解一「84.44 和 84.95 只是四舍五入」——不是，表格与正文的差距是 0.51 mIoU，且所有派生差值都对应 84.44；误解二「+28.7% 是多时间步带来的百分比提升」——原文写 "+28.7%" 但它是 78.90 - 50.20 = 28.70 个 mIoU 点，不是相对百分比；误解三「纯合成已经超过真实数据」——除 DUTS 1k 的个别指标外，纯合成仍差于仅真实；误解四「alpha 是每个时间步一个标量」——它是每个像素每个时间步一个权重（逐像素 1x1 卷积 + softmax over T）。

## 分层 Deck 计划

核心收获（15 分钟分享后听众应能带走）：
1. MMDiff 不改 FLUX 主干，只训练约 36M 参数的聚合模块、概念流和任务解码器，就把冻结扩散特征变成可用的分割 / 显著性 / 深度特征；仅 FLUX 在 PASCAL 上为 78.90 mIoU，加 DINO-v3 为 84.95（正文 84.44）。
2. 机制 A 是逐像素、跨 4 个时间步的 softmax 加权融合（时序 transformer + 门控跳连 + CBAM）；机制 B 是单向 concept attention（概念读取图像，图像不读取概念）。
3. 表 5 的 50.20 到 78.90 是两个机制叠加的结果（概念路径 +13.57，多时间步整套 +15.13），但没有均匀平均 4T 对照，不能拆出单一原因。
4. 应用侧最扎实的是「合成 + 真实」提升下游（PACSAL 87.8 对 84.8），以及少标注设置下的补充作用；纯合成不能替代真实。
5. 读这篇论文要带着四类怀疑：缺少关键对照、内部数字冲突（84.44 / 84.95、0.011 / 0.022、表 1 深度列）、单种子无方差、概念集手工设计。

主线（15 分钟，共 12 页，slide 1-12；其中 slide 1-2 约 2 分钟、slide 3-7 约 7 分钟、slide 8-11 约 4 分钟、slide 12 约 2 分钟）：

| 页码 | 层次 | 标题（拟定） | 目的、素材与备注 |
| --- | --- | --- | --- |
| slide 1 | 主线 | MMDiff：冻结 FLUX 也能做分割、显著性与深度 | 封面；视觉锚点 `src-fig1-teaser.png`；三个大字数字 78.90 / 84.95 / ~36M；备注用 Board order 引题 |
| slide 2 | 主线 | 问题与洞见：生成模型的副产物能不能读？ | 讲 F1-F3 与 Fig. 3 两个时间步特征差异；素材 `src-fig3-analysis.png` 或 `fig1-overview-en.png` 局部；提问 check question |
| slide 3 | 主线 | 一页看懂流水线：冻结主干 + 两个轻模块 + 三解码器 | 素材 `src-fig2-pipeline.png` + `fig1-overview-en.png`；强调蓝色 FLUX、橙色概念、青色聚合、紫色解码器 |
| slide 4 | 主线 | 机制 A：跨四个时间步的逐像素聚合 | 素材 `fig3-token-aggregation-en.png`（或局部）+ 可算 toy alpha；备注含 Teach-back 追问 |
| slide 5 | 主线 | 机制 A 的证据与边界：+13.57 与 +15.13 能说明什么？ | 素材 `src-fig8-token-aggregation.png` + 原生条形图/表（Table 5 子集）；点名缺失均匀 4T 对照与 LayerScale/Eq.2/Fig.8 冲突 |
| slide 6 | 主线 | 机制 B：单向 concept attention | 素材 `fig4-concept-attention-en.png`；讲 Eq. 3/4 与稀释 toy 0.60/6 = 0.100 |
| slide 7 | 主线 | 机制 B 的证据：概念图定位与概念集选择 | 素材 `src-fig7-concept-attention.png` + 原生表格（Table 5 概念段 58.31 → 63.77；Tables 11-13 摘要） |
| slide 8 | 主线 | 机制 C：冻结 FLUX 与 DINO-v3 的互补性 | 素材 `src-fig6-feature-maps.png` + 原生条形图/表（Table 4 子集 41.19 / 67.57 / 82.36 / 78.90 / 83.09 / 84.95）；注明可训练不对称 |
| slide 9 | 主线 | 应用：合成数据生成到底提升了多少？ | 素材 `src-fig4-qualitative.png` + 原生表/图（Table 2 摘要 65.9 / 54.7 / 68.2 / 75.2 / 78.9；合成 + 真实 87.8 对仅真实 84.8）；点出 78.9 与 78.90 冲突 |
| slide 10 | 主线 | 一致性与总账：72.25 对 62.56，以及成本与伪真值 | 原生表（Table 1 与成本行：200 张/任务、约 24 小时/任务、两张 48GB GPU）；点名 AbsRel > RMSE 异常 |
| slide 11 | 主线 | 证据地图：哪些被证明、哪些仍是缺口 | 素材 `fig2-evidence-en.png` + `fig5-experiment-design-en.png`（或其中一张）；原生表列 3 个协议与缺失对照 |
| slide 12 | 主线 | 限制、三问与结论 | 原生形状/表列 3 个可证伪问题与 5 条边界；结束语；不留新概念 |

追问备份（2 页，slide 13-14，只在提问或时间富余时展开）：
- slide 13：少标注数据与统一多任务解码器（Tables 7-10；素材 `src-fig9-qualitative-synthetic.png` + 原生表）；回答「合成数据能否替代真实」「多任务共享是否掉点」。
- slide 14：概念集与跨主干 / 视频迁移（Tables 11-14、Table 6；实际为两张原生表：概念集摘要与 SD 3.5 / 视频 3DGS 迁移摘要，不重复放图）；回答「概念从哪来」「能否换主干 / 换模态」。

课后附录（1 页，slide 15，不主动讲，供带走）：
- slide 15：复现清单、证据锚点与原文覆盖索引（实际为纯原生表格 + 文字卡片，不含图片：原文覆盖索引表、4 步复现检查、证据锚点与代码入口、三问与五条边界；表格 11-11.5pt、卡片正文 12.5-13pt）。

页数预算核对：主线 12 页 + 追问备份 2 页 + 课后附录 1 页 = 15 页，与 `MMDiff-sharing.pptx` 实际页数一致；所有 slide 编号均不超过 15。每页备注均包含 Board order、Check question、Teach-back 三个字段，单页备注不少于 40 字符。

## 前因后果卡

| 环节 | 内容（含原文锚点） |
| --- | --- |
| 前因：此前怎么做 | 视觉感知通常微调一个视觉编码器（VPD、DINO-v3 等），或把文本提示拼进 cross-attention 图（Sec. 2，pp.2-3；Table 4 的 DatasetDM 41.19 与 Diffusion Hyperfeatures 67.57） |
| 转折：生成了但没用好 | 扩散 / DiT 模型很强，但把它的特征用于稠密预测要么需要训练大主干，要么只用单一时间步 / 单层，且文本 token 会稀释图像 token（Sec. 1 p.1；Sec. 3 pp.4-8） |
| 做法：MMDiff 接了什么 | 冻结 FLUX.1-dev；从 T = {0.78, 0.52, 0.26, 0.001}、L = {4, 15, 26, 37} 取特征；机制 A 跨时间步逐像素聚合；机制 B 单向概念流；机制 C 可选冻结 DINO-v3；三个解码器输出分割 / 显著性 / 深度（Sec. 3.1-3.4；Fig. 2 p.4） |
| 结果：数字上发生什么 | 冻结 FLUX 单路 PASCAL mIoU 78.90，加 DINO-v3 84.95（正文 84.44）；一致性 72.25 对 62.56；纯合成 78.9，合成 + 真实 87.8 对仅真实 84.8（Table 1 / 2 / 4 / 5） |
| 后因：边界在哪里 | 缺少均匀 4T 对照与多种子方差；84.44 / 84.95 与 0.011 / 0.022 冲突；表 1 深度列异常；概念集手工挑选、NYU 子集很小；视频 3DGS 与 SD 3.5 迁移为单点 / 间接证据（Sec. 4-5；Suppl. A-F） |

## 五角色复核

| 角色与视角 | 检查了什么 | 发现的问题 | 修改与落实 |
| --- | --- | --- | --- |
| 学弟 / 基础较差（第一次听扩散与分割） | 能否不看公式讲清「冻结主干 + 小模块」；toy 能不能跟上；术语是否解释 | 初稿直接进入 Eq. 2 与概念 attention，未解释「时间步」「token」「逐像素 alpha」；表格数字太多，容易只记 84.95 而不知道它和 78.90 的关系 | 在 MD 开头、模块 A/B 各加入可算 toy 与张量维度链；每个术语首次出现给一句白话；Deck 用 slide 2 的 F1-F3 与 slide 3 的流水线先立直觉，备注要求先问「你猜冻结特征能不能分割」再给数 |
| 导师（选题价值、工作量与可推广性） | 贡献是否足够、实验是否撑得起结论、是否值得组内跟进 | 原论文缺少均匀 4T 对照与误差棒，+28.70 被写成 "+28.7%"；仅 36M 可训练参数但推理成本未报告；合成数据纯用不如真实，不能夸大应用价值 | MD 的限制段逐条点名，并把 C2 的边界写进论证图；Deck slide 5、9、12 明说缺失对照与单种子；三问设计成可证伪实验（均匀 4T、仅内容 token 的 cross-attention、冻结 DINO 等预算对比） |
| UI 设计师（版式、可读性、配色与图表） | 10 个 SVG 的网格、对齐、溢出、对比度；幻灯片配色与字号 | 初版 SVG 存在文字溢出（fig1 概念行贴边、fig2 第 5 步贴边、fig3 右列贴边、fig5 协议 B 中文标签被面板裁切）、fig4 概念注释与概念框重叠、fig3 把 Table 6 误写成 saliency Fm 与 p.21；旧版 SVG 为低质量占位 | 逐张用无头 Edge 渲染 1600×900 PNG 目视检查并修正：缩短/移动注释、扩展 Eq. 框高度、重排 fig4 标注、把 fig5 标签改成 `65.9 / 85.2` 并调整头部说明；统一配色（bg #f8fafc、主蓝 #2563eb、橙 #ea580c、青 #0d9488、紫 #7c3aed、红 #b91c1c）；Deck 正文 ≥13pt，图片优先、原生表/图避免截图表格 |
| 原作者（被分享论文的作者，攻击关键主张与数字） | 我们的转述是否忠实；是否把作者推断当直接证据；内部不一致有没有被说清 | ① 正文 84.44 与表 4 / 5 / 10 的 84.95 不一致，作者的 +5.54 / +2.08 / +16.87 只匹配 84.44；② 正文 "+0.011 S-measure" 与表 4 的 0.934 - 0.912 = 0.022 不一致；③ 表 1 深度列 AbsRel 大于 RMSE，疑似列交换；④ 表 4 中 DINO / VPD 可训练而 MMDiff 冻结；⑤ 第 4.3 节称合成用完整模型，但表 2 的 78.9 等于表 4 仅 FLUX 的 78.90；⑥ Eq. 2 印成残差形式、正文与 Fig. 8 描述门控跳连；LayerScale 10^-4 与 10^-6；Fig. 8 的 F_fused 3072 与 768；⑦ Eq. 4 未说明 softmax 轴；⑧ 代码 URL / MIT 许可只在目录中出现 | 在 MD 的「限制与冲突」「附录」逐条列出并保留原值（不擅自重排表 1 深度列）；C4 的 note 写明 84.44 与 84.95 两套；图 1 SVG 脚注与 slide 11 的冲突面板并列展示；slide 14 对 SD 3.5 对比明确标为「作者推断」；MD 元信息里说明代码链接来自目录、PDF 未印 |
| 备课老师（负责 15 分钟课堂与听众理解） | 15 分钟能否讲完；每页有无板书顺序、检查题与 teach-back；时间分配是否合理 | 初稿 12 页主线在 15 分钟内信息过载，缺少让听众算一笔的停顿；概念 attention 与时间步聚合容易混；没有为提问准备备份页 | 把主线压到 12 页，每页备注固定 Board order / Check question / Teach-back；在 slide 4 和 slide 6 各留一次 30 秒 toy 计算；slide 12 用 3 个可证伪问题收尾；另备 slide 13-14 追问备份与 slide 15 课后附录；费曼蓝图里写入 3 类常见误解与纠正话术 |

五角色复核对齐：`学弟 / 基础较差`、`导师`、`UI 设计师`、`原作者`、`备课老师` 均给出具体问题与已落实修改；最关键的四条风险是：缺少均匀 4T 对照、84.44 / 84.95 冲突、伪真值与表 1 异常、单种子无方差。这些问题在 MD、SVG、PPT 与备注中均显式披露，未以"已解决"掩盖。

## 校验与复现记录

校验命令：`node .qoder/skills/paper-sharing-prep/scripts/validate-sharing.mjs --topic "2026/sharing/Visual Recognition and Segmentation/MMDiff"`

校验输出摘要（实际最终运行）：`OK: MMDiff-sharing.pptx: 13 embedded media file(s)`；`OK: MMDiff-sharing.pptx: 15 slides, 15 notes pages, 15 teaching-guided notes`；唯一警告为 `WARN [VISUAL]: REVIEW.md: full-slide visual preview is not evidenced; check_deck and SVG previews do not replace rendered-slide inspection`；汇总 `Summary: 0 failure(s), 1 warning(s)`。

Deck 统计（实际最终回执）：
- 页数：15 页（主线 slide 1-12 + 追问备份 slide 13-14 + 课后附录 slide 15），画布 1280×720。
- 嵌入媒体：13 个（全部 5 张英文 SVG 的 2x PNG 渲染 + 8 张原始论文图，包含原图 Fig. 2 流水线与 teaser）。英文 SVG 渲染方式：无头 Edge，1600×900 视口、`--force-device-scale-factor=2`，输出 3200×1800 PNG，使用 `.tmp-mmdiff/` 下隔离 profile（未使用 Firefox 回退）。
- 原生对象：2 个可编辑柱状图（slide 5 表 5 消融链；slide 9 合成数据下游），7 张原生表格（slide 10 一致性总账；slide 11 证据协议地图；slide 13 少标注与统一解码器 2 张；slide 14 概念集与迁移 2 张；slide 15 原文覆盖索引）。
- 备注：15 页均有 notes（15 notes pages），每条备注长度 190+ 字符且均包含字面量 `Board order`、`Check question`、`Teach-back`，经解包逐页核对已附着到正确幻灯片。
- `check_deck` 回执：`revision=43`、`slideCount=15`、`validation="deterministic-layout-and-table-text; visual-review-not-performed"`、`delivery.scope="deck"`、`delivery.status="complete"`、`issueCount=0`、`issues=[]`；`auditSummary.status="needs_review"` 仅为 18 条可读性/小字号提示（advisory），无硬性问题。requirements 覆盖 15 页 notes、2 个原生 chart（kind=bar）与 7 张原生表的非空单元格范围。
- `save_document` 回执：`saved=true`、`revision=44`、`dirty=false`、`slideCount=15`、`validation="saved-file-reopened; visual-review-not-performed"`、`delivery.status="complete"`、`issueCount=0`。保存后文件 7,019,046 字节（约 7.02 MB）；`unzip -t` 无错误；解包统计为 15 个 `ppt/slides/slideN.xml`、15 个 `ppt/notesSlides/notesSlideN.xml`、13 个 `ppt/media/*` 文件、2 个 chart XML。
- 构建方式：仅使用 Office MCP `Presentations:pptx` 工作流（`read_context`、`set_plan`、`put_page`、`apply_ops`、`check_deck`、`save_document`），未直接编辑 PPTX 内部 XML，未启动或结束任何用户 Office/PowerPoint/WPS 进程。

视觉预览披露：full-slide visual preview not performed（整页视觉预览未做）。原因：当前环境没有安全的全页幻灯片渲染器；已做的是逐个 SVG 的无头 Edge 渲染与目视检查（见上），以及 PPTX 结构 / 文本 / 媒体检查，未对整页幻灯片做渲染截图检查，因此保留 `[VISUAL]` 警告并如实披露。

## 交付校验清单

- [x] `MMDiff-zh.md`、`MMDiff-en.md`、`REVIEW.md` 通过内容、链接、表格与显式算术校验。
- [x] 8 张原始论文图与 5 组双语 SVG 齐全，双语数值多重集一致。
- [x] `MMDiff-sharing.pptx` 为 15 页原生 1280×720 Deck，覆盖主线 12 页、备份 2 页、附录 1 页。
- [x] 嵌入媒体 13 个（5 张英文 SVG 渲染 + 8 张原始论文图），满足校验器下限 6。
- [x] 方法 / 证据页均含原图、原生图表或原生表格，不以纯文字墙代替证据。
- [x] 15 页备注齐全，每条含 `Board order`、`Check question`、`Teach-back`。
- [x] `check_deck` 与 `save_document` 均返回 `delivery.status=complete`、`issueCount=0`。
- [x] 保存后 PPTX 通过 `unzip -t`，可解包出 15 页、15 个备注页与 13 个媒体文件。
- [x] 校验器汇总为 `Summary: 0 failure(s), 1 warning(s)`，唯一警告为已披露的 `[VISUAL]`。
- [x] 整页视觉预览未执行（full-slide visual preview not performed），未伪造截图或视觉审查证据。
- [ ] 可选后续：若环境提供安全的全页渲染器，再补做逐页渲染目视检查并消除 `[VISUAL]` 警告。

## 原生公式注入（OMML）（2026-12-18）

- **触发**：deck 里的数学是 Unicode 伪文本（`t=0`、`T=4`、`10^-4`、`F_fused`、`L={4,15,26,37}`），13–14.5pt 卡片上会被读成 `F_fused`、`10^-4` 这类串而不是数学对象。按用户要求改用 Microsoft 自有数学格式（Office Math / OMML），只动被点名的公式 run，其余正文冻结。全程 OOXML 直改，未调用任何 office / PPTX MCP 写入工具，未启动 PowerPoint 或 WPS。
- **文件号 ≠ 页码（`--scan` 打印文件号，务必按此换算）**：本包 `ppt/slides` 无 3/4/5/8/13.xml，`presentation.xml` 顺序为 slide1→第1页、slide2→2、**slide14→3**、**slide6→4**、**slide7→5**、**slide9→6**、**slide10→7**、slide11→8、slide12→9、slide15→10、slide16→11、slide17→12、slide18→13、**slide19→14**、**slide20→15**（各页页脚 `MMDiff 分享 · N / 15` 已逐页核对一致）。
- **注入范围与数量（21 个公式 / 7 个文件页 / 14 个 shape）**：slide6（第4页）6 个 = `T=4`、`beta = 0.1`、`F₀ = 2`、`10⁻⁴`、`10⁻⁶`、`F_fused`；slide7（第5页）2 个 = 两处 `t=0`；slide9（第6页）1 个 = `t=0`；slide10（第7页）2 个 = 两处 `t=0`；slide14（第3页）3 个 = `T=4`、`T={0.78,0.52,0.26,0.001}`、`L={4,15,26,37}`；slide19（第14页）2 个 = 两处 `t=0`；slide20（第15页）5 个 = `10⁻⁴`×2、`10⁻⁶`×2、`F_fused`。符号、下标与集合写法逐条对齐 `MMDiff-zh.md` 第 69–96 行与 `MMDiff-en.md` 第 74–82、240–241、258 行（`$F_0=2$`、`$F_{\text{fused}}$`、`T={0.78, 0.52, 0.26, 0.001}`、`L={4, 15, 26, 37}`、LayerScale `10^-4`/`10^-6`），未新增 MD 之外的公式。
- **关键发现（为什么只有 21 条短式，没有 ε_θ / x_{t-1} / √(1−ᾱ) / KL）**：全 15 页 `a:t` 扫描 `epsilon|theta|alpha|abar|√|Σ|KL|ᾱ` 命中 **0**——式 (1) 前向加噪、式 (2) `F_fused = CBAM(Σ_{t∈T} α_t F_t^proj) + F_0^proj`、式 (3) `o_c = softmax(q_c k_xc^T) v_xc`、式 (4) `φ(o_x,o_c) = softmax(o_x o_c^T)` 只存在于重绘机制图里（`assets/fig1-overview-*.svg`、`fig3-token-aggregation-*.svg`、`fig4-concept-attention-*.svg`，已 raster 进 `ppt/media`），deck 文本层没有可包裹的 run。按"不得新增 deck 之外内容"的约束本轮不补写；若要让这四式成为可编辑公式，需作者先指定落在哪张卡片以文本形式出现（属内容改动，超出本轮范围）。
- **刻意保留为文本（判定顺序：引用/单位/排版符号 → 可求值表达式）**：① 引用与锚点 `式 2`、`式 3-4`、`Table 5`、`Fig. 8`、`Sec. 3.1`、页码与页脚 `MMDiff 分享 · N / 15`、`arXiv:2606.16673v2`；② 维度与形状模板 `FLUX [B,T=4,L=4,3072,H/16,W/16]`、`→ 同层 → 1×1 conv 3072→768 → 4×768 token`、`1024 tokens（1024² 输入）`、`F_fused 768/3072` 的通道尾巴、`12B`、`~36M`、`48GB`、`hidden 768`（`[` `]` 在 `asciiFold` 里不被剥离，被 `m:dPr` 吞掉会误报丢字，保持原样最稳）；③ 纯算术 toy 行 `z = [0, 1, 2, 3] → exp = [1, 2.7183, …] → 和 31.1929`、`alpha = [0.0321, …]`、`f = [2, 4, 6, 8] → 加权和 6.985`、`亲和力 [4, 3, 1, 0] → exp 和 78.402 → 权重 […]`、`1.00 → 0.60/6 = 0.100；峰值 0.696 对 0.100 为 6.96x`、`0.934 − 0.912 = 0.022`（第9页；试点 RECON 与 Jag/MoLT 同族判据）；④ 结果与差值链 `50.20 → 58.31（+8.11）`、`Fm 0.914 → 0.921`、`delta1 0.780 → 0.820`、`PSNR +0.24、SSIM +0.042、LPIPS −0.017`、`78.90 / 84.95 / 84.44`；⑤ 指标名与散文符号 `Fm`、`Sm`、`delta1`、`AbsRel`、`mIoU`、`alpha 逐像素`、`softmax`、`EMA 0.999`、`AdamW 1e-4`——MD 从不把它们写进 `$…$`，且 `delta1 → δ₁` 会改变字符、必过不了 Choice/Fallback 审计；⑥ 散文式比较 `差距 <10 mIoU`、`84.44 vs 84.95`、`均值±标准差`、`2× 渲染`。唯一折中：`beta = 0.1` 用**正体 "beta"**（`M.up`）而非 β 包进公式——`asciiFold` 没有 beta→β 规则，写 β 会直接被判 `Choice/Fallback text drift — DO NOT INSTALL`；同句的 `F₀ = 2` 在 MD 里确为 `$F_0=2$`，有真下标，故一并转以免同一句两种体例。
- **未做（表格单元格内，硬边界）**：注入器只包 `<p:sp>`，`<a:tbl>` 内的伪公式无法安全转换（把 `p:graphicFrame` 包进 `AlternateContent` 未实测，静默丢整表的风险大于收益），未手改 XML。涉及：第10页 slide15 表头 `Δ (MMDiff−DM)`；第11页 slide16 单元格 `伪真值非人工；深度列 AbsRel>RMSE 疑似列交换` 与 `第 4.3 节称用完整模型，但 78.9 = 表 4 仅 FLUX 的 78.90`；第13页 slide18 与第14页 slide19 的裸 `Δ` 列头；第14页 slide19 `全部冻结；作者把 FLUX 78.90 > SD 3.5 70.14 解读为生成器质量` 与 `−8.76 mIoU`。这些即便可注入也多为散文比较／列标签，按 §3 仍属文本。
- **验证命令与结果尾部**：
  - 干跑 `math-inject.mjs --deck … --map …` → `OK slide6 eqs=3` / `OK slide6 eqs=2` / `OK slide6 eqs=1` / `OK slide7 eqs=1 ×2` / `OK slide9 eqs=1` / `OK slide10 eqs=1 ×2` / `OK slide14 eqs=2` / `OK slide14 eqs=1` / `OK slide19 eqs=1 ×2` / `OK slide20 eqs=2` / `OK slide20 eqs=3`，`xml well-formed: all 77 parts`，**无 `!!` 行**（无 not-found / 无 ambiguous / 无 `<a:fld>` 冲突——本包 15 页均无域代码）。
  - 测试副本 `--out $TEMP/mmdiff-test.pptx` → `wrote C:/Users/…/Temp/mmdiff-test.pptx (6862008 bytes, read-back verified, 21 equations)`；副本 `--verify` → `no prose drift between Choice and Fallback`。
  - 原位安装 `--install --backup …/MMDiff-sharing_bak_1.pptx`（`_1` 此前不存在）→ `installed over …/MMDiff-sharing.pptx; backup at …/MMDiff-sharing_bak_1.pptx; equations now on disk: 21`。
  - 安装后 `--verify` → `equations per slide: slide6=6 slide7=2 slide9=1 slide10=2 slide14=3 slide19=2 slide20=5` + `no prose drift between Choice and Fallback`。
  - `pptx-zip.mjs verify` → `verified 110 entries, 15 slides, 13 media`。
  - `deck-guard.mjs` → `native equations: 21 (6:6 7:2 9:1 10:2 14:3 19:2 20:5); mc:AlternateContent groups 14, fallback-blank 0`，状态转 **HARD BLOCK**（今后任何 MCP 写入 + `save_document` 都会删掉这 21 个公式）；`pseudo-formula runs: 3`（即刻意保留的 slide11 算术行、slide14 维度模板、slide14 `1024²`）。
  - `math-proof.mjs --out .tmp-eqproof/mmdiff --per-sheet 6` → `21 native equation(s) across 7 slide(s) -> 4 sheet(s)`，`empty-flatten equations: none`，构造计数 `oMath=21 r=21 t=21 sty=21 ctrlPr=11 sSup=6 sSub=3 d=2 begChr=2 endChr=2`。
  - `validate-sharing.mjs --topic …/MMDiff` → `OK: EQ: MMDiff-sharing.pptx has 21 native equation(s) on slide(s) 6=6 7=2 9=1 10=2 14=3 19=2 20=5`；`WARN [EQ]: 3 pseudo-formula run(s) remain on slide(s) 11=1 14=2`（即上文刻意保留的算术行与维度模板）；`WARN [EQ]: 21 equation(s) are mc:Choice-only…`；`WARN [DENSITY]: 6 run(s) under 12pt carrying >60 chars, 2 more slide(s) at 1000-1400`——**该告警与本轮注入无关**：对 `MMDiff-sharing_bak_1.pptx` 用同一套统计复算得 `tiny=6 / maxRun=138 / heavy=0 / moderate=2`，与注入后完全相同（注入只让正文字符 10948 → 10795）；`OK: BASELINE: MMDiff-sharing.pptx matches the recorded baseline (slides=15 media=13 eqs=21 notes=15)`；`WARN [VISUAL]` 为既有披露项；汇总 `Summary: 0 failure(s), 4 warning(s)`。
- **证明 PNG 逐张目检**（`.tmp-eqproof/mmdiff/math-proof-1..4.png`，全部 21 条已看）：`T = 4` 斜体 T、`beta = 0.1` 正体单词、`F₀ = 2` 下标 0 落位、`10⁻⁴ / 10⁻⁶` 上标为真减号＋数字且明显抬高、`F_fused` 下标为正体 "fused"、`t = 0` ×7 一致、`T = {0.78,0.52,0.26,0.001}` 与 `L = {4,15,26,37}` 的花括号为真定界符（非字面 TeX 括号）、逗号与小数完整；无算子缺失、无空 flatten。**未涉及**的构造：本 deck 文本里没有帽号/横线（ᾱ、b̂）、根号、范数、⊙、′、求和/积分限，因此 `M.acc`/`M.rad`/`M.nary`/`M.frac` 本轮未被使用——`omml.mjs` 缺 `rad`（根号）这一事实对本 deck 无影响，但批量清单里若别的 deck 需要 √ 则仍是缺口。
- **版式披露（未做）**：proof PNG 是浏览器内由盘上 OMML 经独立解析器重排，只证明公式**内容与结构**；本机无 headless PPTX 渲染器，**整页 PPTX 版式未渲染验证**。请在 PowerPoint 里眼看放映第 **3、4、5、6、7、14、15** 页（文件 `slide14/6/7/9/10/19/20.xml`）：确认 13–14.5pt 卡片注入后行盒没被顶开、公式字色与卡片正文一致（本轮 run 已复制宿主 `<a:solidFill>`，抽查 slide6 为 `#475569`）、以及 `beta` 正体写法在演讲时可接受。
- **产物与回滚**：交付 `MMDiff-sharing.pptx` 6,862,008 B（原 7,019,046 B；仅 7 个 slide 部件内容变化，条目顺序沿用原包）；改前原件保存为 `MMDiff-sharing_bak_1.pptx`。回滚＝备份改名回 `MMDiff-sharing.pptx`；重做＝`node .qoder/skills/paper-sharing-prep/scripts/math-inject.mjs --deck MMDiff-sharing.pptx --map math-map.mjs --install --backup MMDiff-sharing_bak_2.pptx`，每条公式的 AST 与判据都在 `math-map.mjs` 头部注释里可审。

<!-- baseline: slides=15 media=13 eqs=21 notes=15 -->
