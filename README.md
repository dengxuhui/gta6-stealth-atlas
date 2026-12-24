# GTA 6 战术潜行路线图 | Leonida Stealth Atlas

> 面向《GTA 6》开放世界潜入玩法的**可交互俯视战术路线攻略站**。  
> 优先覆盖 **帮派作业点（40 处）**，并规划扩展至 **发薪日贷款店（7 处）**、**珠宝店/当铺（35 处）**、**小型银行（14 处）** 与 **大型银行/金库（8 处）**。

## 核心特性

为「一边打游戏、一边瞄攻略」设计：抬眼一秒就要知道现在做什么、往哪走、接下来是什么。

- **路线展开图为主、文字为辅**：整条路线按顺序展开成带实机缩略图的节点链，每个关键节点都有图，当前节点原地放大展开；地图同步只画这一步并自动对准，黄色大按钮上写着下一步要做什么。看全图时，地图上的每一步也直接显示为带图的圆形节点，点一下就能跳过去。
- **一套颜色读懂全部标注**：沿用 GTA 任务提示的习惯，文字、地图、图标完全一致。

  | 颜色 | 含义 |
  | --- | --- |
  | 白色箭头 | 你的位置 |
  | 黄色 | 照着走的路线与目的地 |
  | 红色 | 守卫、视野、监控与警报；编号 `#5` 与文字提示一一对应 |
  | 绿色 | 保险箱与战利品 |
  | 蓝色 | 撤离点 |
  | 橙色门 | 锁着，需要开锁枪、炸弹或密码 |

  忘了也不用翻回来：图例就在地图底部，屏幕窄时收成「图例」按钮。

- **到保险箱那一步才放大密码**：固定密码直接显示四位数字，随机密码则告诉你去哪找。
- **多流派对比**：每个据点的准备页可选打法、核对装备，点「播放路线预演」就能在地图上把整条路线自动走一遍。
- **适合放在手边**：手机竖屏、横放和电脑副屏都有对应布局；行动中保持屏幕常亮；切走再回来会停在原来那一步。
- **实机图认准目标**：每一步都有实录截图，要认的门、保险箱、守卫直接在图上圈出来，配一句话说明；凡是击杀/放倒/引怪/关监控的步骤，优先显示动作发生瞬间的截图。当前步骤的实机图在展开节点和全图节点里直接可见，点一下可放大查看。图注和位置在 `src/data/shots.ts`、`src/data/guideShots.ts`、`src/data/actionShots.ts`。
- **中英双语**：界面和全部攻略正文都有简体中文与英文，默认跟随系统语言，点右上角的语言图标可以手动选择。
- **实录联动**：每一步都能打开原视频对应的时间点，并署名原作者。

### 快捷键

| 按键 | 作用 |
| --- | --- |
| `空格` / `→` | 下一步 |
| `←` | 上一步 |
| `M` | 看全图 / 回到这一步 |
| `⌘K` / `Ctrl+K` | 换目标 |
| `Esc` | 关闭选目标页或视频 |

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

## 多语言

攻略数据（`src/data/`）只写中文，英文放在 `src/i18n/content/en.json`，以中文原文为键；没翻译的条目会直接显示中文。界面文案在 `src/i18n/ui.ts`。

```bash
# 新增或改动攻略后运行：列出缺译文、数字和中文对不上、已经没人用的条目
pnpm i18n:check

# 顺手删掉没人用的条目
pnpm i18n:check --prune
```

要加新语言：在 `src/i18n/ui.ts` 加一份界面文案，在 `src/i18n/content/` 加正文词典，再登记到 `src/i18n/index.ts` 的 `LANGS`。`src/lib/text.ts` 里的断句和关键词染色规则也要补一套。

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
