# GTA 6 战术潜行路线图 | Leonida Stealth Atlas

> 面向《GTA 6》开放世界潜入玩法的**可交互俯视战术路线攻略站**。  
> 优先覆盖 **帮派作业点（40 处）**，并规划扩展至 **发薪日贷款店（7 处）**、**珠宝店/当铺（35 处）**、**小型银行（14 处）** 与 **大型银行/金库（8 处）**。

## 核心特性

- **Clean-Room 矢量俯视战术蓝图（SVG）**：不搬运任何官方解包贴图，采用高对比度战术蓝图风格，无限缩放清晰、单图极轻量、原生支持多层建筑切换（`1F` / `2F` / `3F` / `顶层天台`）。
- **分步潜行演示与动态敌人模拟**：
  - 支持键盘 `←` / `→` 逐步切换与 `Space` 自动演示；
  - 随着步骤推进，已被击杀的守卫自动变为灰色 `×` 并消除其视野锥，当前步骤目标守卫脉冲高亮。
- **单据点多流派对比**：同一据点支持自由切换不同完成方法（如 `屋顶车警报引怪流` vs `双人非致命潜行流` vs `13 步消音精准清场流`）。
- **视频实录自动采集与时间戳联动**：每条攻略均由内置的 B站/YouTube 采集与抽帧分析管线（`scripts/video_pipeline.py`）核对实录视频与室内小地图，点击任意步骤即可一键直达原视频对应秒数并署名原作者。

## 当前首批实录校验据点

1. **霸道保龄球馆（Kingpin Bowling）** — Kolt & Associates · 2 层 · 保险箱密码 `0300` · 绑定 Perfect Score (`EzGSXnFuvQ0`) & LunarGaming (`pku92f5JFMk`) 实录
2. **布鲁克斯船厂（Brooks Boatworks）** — Kolt & Associates · 2 层 · 保险箱密码 `6823` · 绑定 LunarGaming (`ibfjrQE1_F4`) & Dopamine Hunter (`aVmJQJgAFYs`) 实录
3. **拉卡斯卡拉汽车旅馆（La Cascara Motel）** — Kolt & Associates · 3 层 · 保险箱密码 `6969` · 绑定 LunarGaming (`r5Gm_H7c_Jc`) & Ardee Artoo (`ymUlidVy-5c`) 实录

## 视频采集与实录分析管线

参考 `gta6-sentiment-research` 的 B站/YouTube 采集能力，项目内置 `scripts/video_pipeline.py`（自动读取 `.env` 或同级 `../gta6-sentiment-research/.env` 中的 `BILIBILI_COOKIE` 与 `YOUTUBE_API_KEY`）：

```bash
# 1. 自动搜索 B站 + YouTube 候选潜行视频
uv run --with httpx python scripts/video_pipeline.py search \
  --location kingpin-bowling \
  --bili "GTA6 霸道保龄球馆 潜行" \
  --yt "GTA 6 Kingpin Bowling stealth"

# 2. 拉取指定视频、字幕，并自动生成带时间序列的 storyboard 与左下角室内小地图拼图
uv run --with httpx python scripts/video_pipeline.py inspect \
  --location kingpin-bowling \
  --platform youtube \
  --id EzGSXnFuvQ0 \
  --interval 12
```

## 本地开发与 Cloudflare Pages 部署

```bash
# 本地开发
pnpm install
pnpm dev

# 一键构建并部署至 Cloudflare Pages（已配置 wrangler.toml）
pnpm deploy
```

## 免责声明

本项目为非官方粉丝开源攻略工具，与 Rockstar Games 及 Take-Two Interactive 无任何隶属或授权关系。站内所有战术平面图均为独立绘制的抽象矢量示意图，不包含任何游戏解包资产。
