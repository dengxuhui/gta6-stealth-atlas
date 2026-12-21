# GTA 6 战术潜行路线图 | Leonida Stealth Atlas

> 面向《GTA 6》开放世界潜入玩法的**可交互俯视战术路线攻略站**。  
> 优先覆盖 **帮派作业点（40 处）**，并规划扩展至 **发薪日贷款店（7 处）**、**珠宝店/当铺（35 处）**、**小型银行（14 处）** 与 **大型银行/金库（8 处）**。

## 核心特性

- **Clean-Room 矢量俯视战术蓝图（SVG）**：不搬运任何官方解包贴图，采用高对比度战术蓝图风格，无限缩放清晰、单图极轻量、原生支持多层建筑切换（`1F` / `2F` / `3F` / `顶层天台`）。
- **分步潜行演示与动态敌人模拟**：
  - 支持键盘 `←` / `→` 逐步切换与 `Space` 自动演示；
  - 随着步骤推进，已被击杀的守卫自动变为灰色 `×` 并消除其视野锥，当前步骤目标守卫脉冲高亮，辅助玩家一眼看懂击杀顺序与视野盲区。
- **单据点多流派对比**：同一据点支持自由切换不同完成方法（如 `纯近战刀杀幽灵流` vs `消音精准速清流` vs `双人协同双杀流` vs `道具逃课流`）。
- **视频时间戳联动**：每一步可绑定 B站（`&t=秒数`）或 YouTube（`start=`）实录视频秒数，不搬运视频，一键直达对应操作片段并署名引流原作者。
- **内置 Route Studio 可视化标注台**：支持在网页上直接点击蓝图画路径节点、摆放守卫与调整视野锥朝向、绑定视频秒数，并一键导出标准 JSON 数据。

## 当前 MVP 首批收录据点

1. **霸道保龄球馆（Kingpin Bowling）** — Kolt & Associates · 2 层 · 保险箱密码 `0300` · 2 套潜行流派
2. **布鲁克斯船厂（Brooks Boatworks）** — Kolt & Associates · 2 层 · 保险箱密码 `6823` · 2 套潜行流派
3. **拉卡斯卡拉汽车旅馆（La Cascara Motel）** — Kolt & Associates · 3 层 · 2 套潜行流派

## 本地开发

```bash
pnpm install
pnpm dev
```

## 部署到 Cloudflare Pages

本项目为纯静态前端架构（Vite + React + TypeScript + Tailwind CSS），可直接零成本部署至 **Cloudflare Pages**：

1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**；
2. 选择本仓库；
3. 构建配置：
   - **Build command**: `pnpm build`
   - **Build output directory**: `dist`
4. 点击部署即可，支持免费无限静态带宽。

## 免责声明

本项目为非官方粉丝开源攻略工具，与 Rockstar Games 及 Take-Two Interactive 无任何隶属或授权关系。站内所有战术平面图均为独立绘制的抽象矢量示意图，不包含任何游戏解包资产。
