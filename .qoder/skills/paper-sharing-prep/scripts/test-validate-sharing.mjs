#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const validator = fileURLToPath(new URL('./validate-sharing.mjs', import.meta.url));
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'sharing-validator-'));

function makeFixture(name) {
  const dir = path.join(root, name);
  fs.mkdirSync(path.join(dir, 'assets'), { recursive: true });
  const png = Buffer.alloc(9000);
  png.writeUInt32BE(0x89504e47, 0);
  png.writeUInt32BE(800, 16);
  png.writeUInt32BE(600, 20);
  fs.writeFileSync(path.join(dir, 'assets', 'src-fig1-pipeline.png'), png);
  for (const base of ['fig1-overview', 'fig2-evidence', 'fig3-mechanism']) {
    for (const lang of ['zh', 'en']) {
      const label = lang === 'zh' ? '机制' : 'Mechanism';
      fs.writeFileSync(path.join(dir, 'assets', `${base}-${lang}.svg`), `<svg xmlns="http://www.w3.org/2000/svg"><text>${label}</text></svg>`);
    }
  }
  const images = ['fig1-overview', 'fig2-evidence', 'fig3-mechanism']
    .map((base) => `![figure](assets/${base}-LANG.svg)`).join('\n');
  for (const lang of ['zh', 'en']) {
    const zh = lang === 'zh';
    const text = `${zh ? '# 示例\n\n中文说明 45.9。' : '# Example\n\nEnglish explanation 45.9.'}\n\n![source](assets/src-fig1-pipeline.png)\n${images.replaceAll('LANG', lang)}\n`;
    fs.writeFileSync(path.join(dir, `Sample-${lang}.md`), text);
  }
  fs.writeFileSync(path.join(dir, 'REVIEW.md'), `## 原文全量清点

| 来源 | 内容 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- |
| Table 1, p. 2 | 主结果 | 结果节 | slide 5 |

## 论证图

| Claim ID | 核心主张 | 证据等级 | 证据锚点 | 能证明 | 不能证明/边界 | MD 落点 | PPT 落点 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 新机制改善指标 | 直接证据 | Table 1, p. 2 | 同协议下改善 | 仅单数据集 | 方法节 | 主线 slide 5 |

## 论文类型路由

主导类型：新机制/新模块
路由理由：主要实验隔离了新机制。
证据入口：Table 1, p. 2

## 费曼备课蓝图

toy：1+1=2；边界：仅同协议；检查题：为什么对照公平？

## 分层 Deck 计划

核心收获：C1。
主线：slides 1-10，共 10 页，15 分钟。
追问备份：slides 11-12，回答消融细节。
课后附录：完整超参留在 MD。

## 五角色审阅记录

| 角色 | 问题 | 修改 |
| --- | --- | --- |
| 学弟 | 术语难懂 | 修改术语解释 |
| 导师 | 创新不清 | 修改创新分层 |
| UI 设计师 | 图片过小 | 修改图片尺寸 |
| 原作者 | 边界缺失 | 修改边界声明 |
| 备课老师 | 缺检查题 | 修改讲者备注 |

## 验证记录

整页视觉预览已检查。
`);
  return dir;
}

function run(dir) {
  const result = spawnSync(process.execPath, [validator, '--topic', dir], { encoding: 'utf8' });
  return { ...result, output: `${result.stdout}\n${result.stderr}` };
}

function expect(name, dir, status, pattern) {
  const result = run(dir);
  assert.equal(result.status, status, `${name}: unexpected exit\n${result.output}`);
  if (pattern) assert.match(result.output, pattern, `${name}: missing expected diagnostic\n${result.output}`);
  console.log(`PASS: ${name}`);
}

try {
  const valid = makeFixture('valid');
  expect('valid semantic fixture', valid, 0, /Summary: 0 failure\(s\)/);

  const badRoute = makeFixture('bad-route');
  const routeReview = path.join(badRoute, 'REVIEW.md');
  fs.writeFileSync(routeReview, fs.readFileSync(routeReview, 'utf8').replace('主导类型：新机制/新模块', '主导类型：随意发挥'));
  expect('reject unsupported paper route', badRoute, 1, /FAIL \[ROUTE\]/);

  const badGraph = makeFixture('bad-graph');
  const graphReview = path.join(badGraph, 'REVIEW.md');
  fs.writeFileSync(graphReview, fs.readFileSync(graphReview, 'utf8').replace('Table 1, p. 2 | 同协议下改善', 'unknown | 同协议下改善'));
  expect('reject untraceable claim evidence', badGraph, 1, /FAIL \[ARG\]/);

  const badMath = makeFixture('bad-math');
  fs.appendFileSync(path.join(badMath, 'Sample-zh.md'), '\n派生值：5−2=4。\n');
  expect('reject inconsistent derived arithmetic', badMath, 1, /FAIL \[MATH\]/);

  const missingSvg = makeFixture('missing-svg');
  const enPath = path.join(missingSvg, 'Sample-en.md');
  fs.writeFileSync(enPath, fs.readFileSync(enPath, 'utf8').replace('![figure](assets/fig3-mechanism-en.svg)', ''));
  expect('reject unused generated SVG', missingSvg, 1, /FAIL \[SVG\]/);
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
