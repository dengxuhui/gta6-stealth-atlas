import type { TacticalLocation } from '../../types/tactical';

export const INDEPENDENT_PART2_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. Chatfield Storage & Logistics (查特菲尔德仓储物流) — 1:1 from j8XCz3222pM
  // =========================================================================
  {
    id: 'ind-chatfield-storage',
    name: { zh: '查特菲尔德仓储物流', en: 'Chatfield Storage & Logistics' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（高端走私仓储）',
    region: 'Waxman Island（瓦克斯曼岛 · 罪恶城东）',
    difficulty: 3,
    safeCode: '5800',
    rewards: [
      '二楼办公室大型保险箱（密码 5800，由红色集装箱内笔记本邮件获取）',
      'Quarter Mile ES9 传奇消音手枪（二楼办公室桌角武器盒）',
      'Progen Purple Drank Emerus 独特紫色超跑（无追踪器，开放集装箱内）',
      '货场桌台与办公区零散现金及违禁品',
    ],
    summary:
      '按 Perfect Score（j8XCz3222pM）实录 1:1 复原：位于瓦克斯曼岛喷漆店北侧滨海货场。从无铁丝网围栏缺口翻入，先潜入绿帐篷旁红色集装箱查看笔记本获取 5800 密码，再经中央户外铁梯上二楼现场办公室拿 Quarter Mile ES9 传奇消音手枪并开 5800 保险箱，最后在正门岗亭解锁大门，驾走集装箱内的紫色 Emerus 超跑无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 滨海集装箱货场与大门岗亭',
        width: 1100,
        height: 700,
        zones: [
          { id: 'cs-water', label: '西侧海湾水域（正对罪恶城天际线）', x: 30, y: 60, w: 140, h: 580, kind: 'water' },
          { id: 'cs-road', label: '东侧 Bowsprit 街主路', x: 960, y: 60, w: 110, h: 580, kind: 'road' },
          { id: 'cs-yard', label: '查特菲尔德集装箱主货场', x: 170, y: 60, w: 790, h: 580, kind: 'outdoor' },
          { id: 'cs-red-cont', label: '开放红色集装箱（笔记本密码 5800）', x: 230, y: 110, w: 170, h: 90, kind: 'restricted' },
          { id: 'cs-office-base', label: '中央现场办公楼底层（含外置铁梯）', x: 470, y: 240, w: 230, h: 165, kind: 'indoor' },
          { id: 'cs-emerus-bay', label: '西南超跑集装箱泊位（Emerus）', x: 220, y: 450, w: 195, h: 115, kind: 'restricted' },
          { id: 'cs-booth', label: '正门安保岗亭（大门解锁电脑）', x: 830, y: 265, w: 110, h: 110, kind: 'restricted' },
        ],
        walls: [
          // Compound perimeter fence
          [170, 60, 960, 60],
          [960, 60, 960, 640],
          [170, 640, 960, 640],
          [170, 60, 170, 640],
          // Red laptop container shell (east end open)
          [230, 110, 400, 110],
          [230, 110, 230, 200],
          [230, 200, 400, 200],
          // Central site office 1F shell
          [470, 240, 700, 240],
          [700, 240, 700, 405],
          [470, 405, 700, 405],
          [470, 240, 470, 405],
          // Emerus container shell (east end open)
          [220, 450, 415, 450],
          [220, 450, 220, 565],
          [220, 565, 415, 565],
          // Security booth
          [830, 265, 940, 265],
          [940, 265, 940, 375],
          [830, 375, 940, 375],
          [830, 265, 830, 375],
        ],
        doors: [
          { x1: 680, y1: 60, x2: 745, y2: 60 }, // Unbarbed fence climb-over spot
          { x1: 960, y1: 385, x2: 960, y2: 475, locked: true }, // Main vehicle compound gate
          { x1: 830, y1: 300, x2: 830, y2: 340 }, // Security booth door
          { x1: 470, y1: 300, x2: 470, y2: 345 }, // Office base exterior stairs access
        ],
        obstacles: [
          { id: 'cs-tent', x: 430, y: 115, w: 120, h: 75, kind: 'cover', label: '绿色遮阳棚' },
          { id: 'cs-c1', x: 215, y: 260, w: 155, h: 70, kind: 'container', label: '蓝/红堆叠货柜' },
          { id: 'cs-c2', x: 520, y: 505, w: 185, h: 75, kind: 'container', label: 'Chatfield 货柜' },
          { id: 'cs-car1', x: 725, y: 485, w: 95, h: 48, kind: 'vehicle', label: '货场轿跑掩体' },
          { id: 'cs-barrier', x: 745, y: 175, w: 70, h: 28, kind: 'cover', label: '红色水马路障' },
          { id: 'cs-emerus', x: 255, y: 482, w: 120, h: 52, kind: 'vehicle', label: '紫色 Emerus 超跑' },
        ],
      },
      {
        id: '2f',
        label: '2F 中央现场办公室（手枪与 5800 保险箱）',
        width: 1100,
        height: 700,
        zones: [
          { id: 'cs-2f-catwalk', label: '二楼外置金属走廊（1 名哨兵巡逻）', x: 350, y: 200, w: 120, h: 245, kind: 'outdoor' },
          { id: 'cs-2f-office', label: '二楼现场办公室（ES9 手枪 + 5800 保险箱）', x: 470, y: 200, w: 290, h: 245, kind: 'restricted' },
        ],
        walls: [
          [470, 200, 760, 200],
          [760, 200, 760, 445],
          [470, 445, 760, 445],
          [470, 200, 470, 445],
          // Catwalk railing
          [350, 200, 470, 200],
          [350, 200, 350, 445],
          [350, 445, 470, 445],
        ],
        doors: [
          { x1: 470, y1: 295, x2: 470, y2: 345 }, // Site Office entrance door
          { x1: 390, y1: 445, x2: 435, y2: 445 }, // Exterior stairs landing
        ],
        obstacles: [
          { id: 'cs-2f-desk', x: 540, y: 245, w: 145, h: 65, kind: 'table', label: '办公桌（ES9 武器盒）' },
          { id: 'cs-2f-rack', x: 540, y: 375, w: 110, h: 40, kind: 'cover', label: '文件柜与杂物' },
        ],
      },
    ],
    pois: [
      { id: 'cs-entry-fence', floor: '1f', type: 'entry', x: 710, y: 65, label: '北侧无刺围栏翻越点' },
      { id: 'cs-laptop-code', floor: '1f', type: 'security_panel', x: 265, y: 155, label: '货柜笔记本（密码 5800）' },
      { id: 'cs-stairs-up', floor: '1f', type: 'stairs', x: 445, y: 370, label: '办公楼外置铁梯' },
      { id: 'cs-es9-pistol', floor: '2f', type: 'loot_weapon', x: 615, y: 278, label: 'Quarter Mile ES9 消音手枪' },
      { id: 'cs-safe', floor: '2f', type: 'safe', x: 720, y: 385, label: '办公室保险箱 (5800)' },
      { id: 'cs-gate-laptop', floor: '1f', type: 'security_panel', x: 885, y: 320, label: '岗亭大门解锁电脑' },
      { id: 'cs-emerus-poi', floor: '1f', type: 'vehicle_extract', x: 315, y: 508, label: 'Progen Emerus 超跑撤离' },
    ],
    enemies: [
      { id: 'cs-g1', label: '绿帐篷餐桌守卫 #1', floor: '1f', x: 580, y: 155, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'cs-g2', label: '北侧货柜巡逻 #2', floor: '1f', x: 410, y: 225, facingDeg: 270, fovDeg: 70, fovRadius: 125, patrolPath: [[360, 225], [460, 225]], role: 'patrol' },
      { id: 'cs-g3', label: '正门水马岗哨 #3', floor: '1f', x: 775, y: 245, facingDeg: 90, fovDeg: 65, fovRadius: 120, hasRadio: true, role: 'lookout' },
      { id: 'cs-g4', label: '二楼走廊哨兵 #4', floor: '2f', x: 410, y: 265, facingDeg: 90, fovDeg: 65, fovRadius: 125, patrolPath: [[410, 230], [410, 385]], role: 'patrol' },
      { id: 'cs-g5', label: '滨海货柜看守 #5', floor: '1f', x: 255, y: 385, facingDeg: 0, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'cs-g6', label: '南侧轿跑守卫 #6', floor: '1f', x: 735, y: 445, facingDeg: 270, fovDeg: 70, fovRadius: 120, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'cs-perfect-stealth',
        title: '围栏翻入 + 拿 5800 密码 + 开超跑撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪或步枪'],
        estimatedTimeSec: 239,
        summary:
          'Perfect Score（j8XCz3222pM）实录全流程：北侧围栏翻入清外围 → 红色集装箱读邮件得 5800 → 登二楼办公室拿 Quarter Mile ES9 并开保险箱 → 岗亭解锁大门驾驶紫色 Emerus 静音撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'j8XCz3222pM',
          author: 'Perfect Score',
          title: 'GTA 6 - Chatfield Storage & Logistics 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=j8XCz3222pM',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '翻越北侧无刺围栏，清掉帐篷与货柜巡逻',
            tip: '在瓦克斯曼岛喷漆店北侧翻过无铁丝网围栏落至红货柜顶，借绿帐篷与白餐桌掩体消音点杀守卫 #1、#2。',
            path: [[710, 65], [640, 120], [580, 155], [440, 195]],
            targetEnemyIds: ['cs-g1', 'cs-g2'],
            targetPoiId: 'cs-entry-fence',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'disable_security',
            title: '钻入开放红色集装箱，查看笔记本邮件获取密码 5800',
            tip: '蹲伏进入绿帐篷旁的开放红色集装箱，在最内侧笔记本电脑上查看邮件解锁保险箱密码 5800，随后顺手解决滨海货柜与水马旁守卫 #3、#5。',
            path: [[440, 195], [405, 155], [265, 155], [415, 220], [445, 370]],
            targetEnemyIds: ['cs-g3', 'cs-g5'],
            targetPoiId: 'cs-laptop-code',
            videoTimeSec: 50,
          },
          {
            step: 3,
            floor: '2f',
            action: 'silenced_kill',
            title: '沿外置铁梯上二楼走廊，解决哨兵并进入 Site Office',
            tip: '爬上中央办公楼外置金属楼梯，背身放倒二楼走廊哨兵 #4，推开 Site Office 门进入办公室。',
            path: [[412, 445], [410, 320], [470, 320], [560, 320]],
            targetEnemyIds: ['cs-g4'],
            videoTimeSec: 110,
          },
          {
            step: 4,
            floor: '2f',
            action: 'crack_safe',
            title: '桌角拿 Quarter Mile ES9 传奇手枪，输入 5800 开保险箱',
            tip: '先打开办公桌角武器盒收下传奇消音手枪 Quarter Mile ES9，再在后角黑色大保险箱输入 5800 扫空现金与桌面钞票。',
            path: [[560, 320], [615, 278], [720, 385], [470, 320], [412, 445]],
            targetPoiId: 'cs-safe',
            videoTimeSec: 170,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '清南侧残敌、岗亭解锁大门，驾紫色 Emerus 超跑撤离',
            tip: '下楼解决南侧轿跑旁头目 #6，进正门安保岗亭操作电脑打开主大门；最后跑进西南集装箱开走无追踪器的 Progen Purple Drank Emerus 超跑无声离场。',
            path: [[445, 370], [735, 445], [830, 320], [885, 320], [830, 320], [740, 440], [420, 508], [315, 508], [860, 430], [1010, 430]],
            targetEnemyIds: ['cs-g6'],
            targetPoiId: 'cs-emerus-poi',
            videoTimeSec: 215,
          },
        ],
      },
      {
        id: 'cs-full-sweep',
        title: '全货场稳健清图 · 零警报全收集流（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音步枪 / 手枪'],
        estimatedTimeSec: 390,
        summary:
          'Maxemilio Gaming（JBRUQw47ZKw）实录稳健路线：先沿货场边缘将全部巡逻清零，再从容进办公楼与红货柜拿齐 ES9、5800 保险箱与紫色 Emerus。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'JBRUQw47ZKw',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Chatfield Storage & Logistics Undetected Guide | ALL Valuables & Hidden Safe Code',
          url: 'https://www.youtube.com/watch?v=JBRUQw47ZKw',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '沿货场外圈逆时针肃清全部地面守卫',
            tip: '翻入围栏后先不急进货柜，借蓝色货柜与轿跑掩体逐个清掉 #1~#3、#5、#6，彻底消除背后漏人风险。',
            path: [[710, 65], [580, 155], [410, 225], [255, 385], [735, 445], [775, 245]],
            targetEnemyIds: ['cs-g1', 'cs-g2', 'cs-g3', 'cs-g5', 'cs-g6'],
            videoTimeSec: 50,
          },
          {
            step: 2,
            floor: '1f',
            action: 'disable_security',
            title: '回红色集装箱拿 5800 密码并顺路开岗亭大门',
            tip: '地面安全后进红货柜读邮件拿 5800，同时在正门岗亭提前把大门解锁。',
            path: [[775, 245], [405, 155], [265, 155], [830, 320], [885, 320], [445, 370]],
            targetPoiId: 'cs-laptop-code',
            videoTimeSec: 253,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '登二楼拿 5800 保险箱与 ES9，下楼开走 Emerus',
            tip: '解决二楼哨兵 #4 后依次开 5800 保险箱与桌角 ES9 武器盒，随后直接下楼开超跑驶出已开启的大门。',
            path: [[412, 445], [410, 265], [470, 320], [720, 385], [615, 278], [412, 445]],
            targetEnemyIds: ['cs-g4'],
            targetPoiId: 'cs-es9-pistol',
            videoTimeSec: 290,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Mill Station Radar Base (磨坊站雷达基地) — 1:1 from osKeT3puFsA
  // =========================================================================
  {
    id: 'ind-mill-station-radar-base',
    name: { zh: '磨坊站雷达基地', en: 'Mill Station Radar Base' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（秘密雷达实验站）',
    region: 'Grassrivers（草河湿地 · 沃森湾北）',
    difficulty: 4,
    rewards: [
      '地下实验室撬开式保险箱（无需密码，总预估收益 $12,900 - $25,800）',
      'Hostile Super400 蓝迷彩传奇霰弹枪（地堡主建筑枪架）',
      'Experimental Drug 实验药物 ×2（永久提升最大生命值上限！）',
      '地下制毒台大批药片（Pills）、Boomer 榴弹发射器与 Sanchez 越野摩托',
    ],
    summary:
      '按 Perfect Score（osKeT3puFsA）实录 1:1 复原：位于草河湿地沃森湾北侧的废弃雷达站，守卫均穿重甲必须用消音爆头。先从铁丝网缺口潜入地表废墟清场并拿 Hostile Super400 蓝迷彩霰弹枪，再进入核心地下白色制毒实验室，扫空压片机药片、撬开免密保险箱，并务必带走橱柜上的实验药物以永久提升最大生命值。',
    floors: [
      {
        id: '1f',
        label: '1F 废弃雷达站地表废墟与地堡入口',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ms-marsh', label: '外围草河湿地与泥路', x: 30, y: 540, w: 1040, h: 120, kind: 'grass' },
          { id: 'ms-yard', label: '雷达基地围栏主院落（重甲巡逻）', x: 90, y: 70, w: 920, h: 470, kind: 'outdoor' },
          { id: 'ms-bunker-w', label: '西侧涂鸦废墟与橙墙窄巷', x: 130, y: 120, w: 280, h: 250, kind: 'indoor' },
          { id: 'ms-garage', label: '北侧车棚与 Sanchez 摩托库', x: 460, y: 95, w: 250, h: 145, kind: 'indoor' },
          { id: 'ms-hatch-house', label: '东侧主雷达地堡（枪架 + 地下入口）', x: 740, y: 130, w: 230, h: 280, kind: 'restricted' },
        ],
        walls: [
          // Perimeter fence
          [90, 70, 1010, 70],
          [1010, 70, 1010, 540],
          [90, 540, 1010, 540],
          [90, 70, 90, 540],
          // West graffiti ruin
          [130, 120, 410, 120],
          [410, 120, 410, 370],
          [130, 370, 410, 370],
          [130, 120, 130, 370],
          // East main bunker
          [740, 130, 970, 130],
          [970, 130, 970, 410],
          [740, 410, 970, 410],
          [740, 130, 740, 410],
        ],
        doors: [
          { x1: 160, y1: 540, x2: 220, y2: 540 }, // Broken fence stealth entry
          { x1: 410, y1: 215, x2: 410, y2: 265 }, // Alley exit to courtyard
          { x1: 195, y1: 370, x2: 250, y2: 370 }, // West bunker south doorway
          { x1: 740, y1: 245, x2: 740, y2: 300 }, // Main bunker double doors
        ],
        obstacles: [
          { id: 'ms-suv', x: 525, y: 310, w: 110, h: 55, kind: 'vehicle', label: '黑色 SUV 掩体' },
          { id: 'ms-pipes', x: 615, y: 420, w: 115, h: 65, kind: 'container', label: '大型混凝土管' },
          { id: 'ms-drums', x: 440, y: 415, w: 65, h: 55, kind: 'cover', label: '油桶堆' },
          { id: 'ms-pickup', x: 265, y: 435, w: 100, h: 48, kind: 'vehicle', label: '红色皮卡' },
          { id: 'ms-quad', x: 865, y: 455, w: 68, h: 42, kind: 'vehicle', label: '撤离四轮越野车' },
        ],
      },
      {
        id: 'b1',
        label: 'B1 地下白色制毒实验室（依实录 2D/3D 蓝图复原）',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ms-b1-entry', label: '西侧地下通道与俯瞰高台', x: 80, y: 270, w: 230, h: 170, kind: 'restricted' },
          { id: 'ms-b1-main', label: '中央白色制毒主厅（压片机与实验台）', x: 310, y: 150, w: 410, h: 370, kind: 'restricted' },
          { id: 'ms-b1-hp', label: '东北实验药物室（永久加血药）', x: 720, y: 150, w: 260, h: 185, kind: 'restricted' },
          { id: 'ms-b1-safe', label: '东南储藏间（免密撬开保险箱）', x: 720, y: 335, w: 260, h: 185, kind: 'restricted' },
        ],
        walls: [
          // Entry tunnel
          [80, 270, 310, 270],
          [80, 270, 80, 440],
          [80, 440, 310, 440],
          // Main lab outer shell
          [310, 150, 980, 150],
          [980, 150, 980, 520],
          [310, 520, 980, 520],
          [310, 150, 310, 270],
          [310, 440, 310, 520],
          // East room dividers
          [720, 150, 720, 520],
          [720, 335, 980, 335],
        ],
        doors: [
          { x1: 310, y1: 320, x2: 310, y2: 385 }, // Catwalk stairs to main lab
          { x1: 720, y1: 215, x2: 720, y2: 270 }, // Main lab to Experimental Drug room
          { x1: 720, y1: 395, x2: 720, y2: 450 }, // Main lab to Safe storage room
        ],
        obstacles: [
          { id: 'ms-b1-press', x: 400, y: 195, w: 190, h: 55, kind: 'table', label: '压片机与药片堆' },
          { id: 'ms-b1-bench', x: 420, y: 370, w: 220, h: 65, kind: 'table', label: '中央玻璃器皿实验台' },
          { id: 'ms-b1-cab', x: 785, y: 175, w: 155, h: 42, kind: 'table', label: '白色药物橱柜' },
          { id: 'ms-b1-boxes', x: 845, y: 365, w: 105, h: 55, kind: 'container', label: '纸箱与蓝色货架' },
        ],
      },
    ],
    pois: [
      { id: 'ms-fence-entry', floor: '1f', type: 'entry', x: 190, y: 535, label: '西南铁丝网缺口潜入点' },
      { id: 'ms-shotgun', floor: '1f', type: 'loot_weapon', x: 810, y: 210, label: 'Hostile Super400 蓝迷彩霰弹枪' },
      { id: 'ms-stairs-down', floor: '1f', type: 'stairs', x: 905, y: 280, label: '地下制毒实验室入口' },
      { id: 'ms-b1-spawn', floor: 'b1', type: 'stairs', x: 130, y: 355, label: '地下通道楼梯口' },
      { id: 'ms-pills', floor: 'b1', type: 'loot_valuable', x: 495, y: 222, label: '压片机大批药片' },
      { id: 'ms-exp-drug', floor: 'b1', type: 'loot_valuable', x: 860, y: 205, label: '实验药物（永久+最大血量）' },
      { id: 'ms-safe', floor: 'b1', type: 'safe', x: 895, y: 455, label: '储藏室免密保险箱（直接撬开）' },
      { id: 'ms-quad-exit', floor: '1f', type: 'vehicle_extract', x: 895, y: 475, label: '湿地四轮越野车撤离' },
    ],
    enemies: [
      { id: 'ms-g1', label: '涂鸦墙重甲哨兵 #1', floor: '1f', x: 255, y: 325, facingDeg: 90, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'ms-g2', label: '红色皮卡重甲巡逻 #2', floor: '1f', x: 410, y: 445, facingDeg: 180, fovDeg: 70, fovRadius: 125, patrolPath: [[360, 445], [510, 445]], hasRadio: true, role: 'patrol' },
      { id: 'ms-g3', label: 'SUV 旁重甲守卫 #3', floor: '1f', x: 590, y: 270, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'ms-g4', label: '主地堡门口重甲 #4', floor: '1f', x: 710, y: 325, facingDeg: 220, fovDeg: 65, fovRadius: 120, hasRadio: true, role: 'lieutenant' },
      { id: 'ms-b1-e1', label: '地下主厅巡逻 #5', floor: 'b1', x: 455, y: 315, facingDeg: 180, fovDeg: 70, fovRadius: 130, patrolPath: [[390, 315], [630, 315]], role: 'patrol' },
      { id: 'ms-b1-e2', label: '压片机看守 #6', floor: 'b1', x: 635, y: 235, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'ms-b1-e3', label: '药物室门口守卫 #7', floor: 'b1', x: 685, y: 425, facingDeg: 180, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'ms-perfect-stealth',
        title: '重甲爆头清地表 + 地下室全搜刮（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪或消音步枪（必须爆头破重甲）'],
        estimatedTimeSec: 265,
        summary:
          'Perfect Score（osKeT3puFsA）实录全流程：西南围栏缺口潜入 → 消音爆头清重甲守卫并拿蓝迷彩 Super400 → 下 B1 白色制毒室清敌、拿永久加血实验药物、扫空药片并撬开免密保险箱 → 湿地无声撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'osKeT3puFsA',
          author: 'Perfect Score',
          title: 'GTA 6 - Mill Station Radar Base 100% Stealth Raid (Safe & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=osKeT3puFsA',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '西南铁丝网缺口潜入，消音爆头清涂鸦墙重甲',
            tip: '基地守卫均穿重型护甲，身体中弹无法一击毙命。从西南缺口蹲入，借橙墙窄巷与涂鸦墙掩体精准爆头 #1、#2。',
            path: [[190, 535], [220, 370], [255, 325], [375, 240], [410, 240]],
            targetEnemyIds: ['ms-g1', 'ms-g2'],
            targetPoiId: 'ms-fence-entry',
            videoTimeSec: 30,
          },
          {
            step: 2,
            floor: '1f',
            action: 'loot',
            title: '清 SUV 与地堡门口重甲，拿 Hostile Super400 霰弹枪',
            tip: '贴着黑色 SUV 与混凝土管掩体爆头 #3、#4；穿过双开门进入东侧主地堡，从墙边枪架拿走蓝迷彩 Hostile Super400 传奇霰弹枪，随后进入地下通道。',
            path: [[410, 240], [515, 270], [670, 270], [740, 270], [810, 210], [905, 280]],
            targetEnemyIds: ['ms-g3', 'ms-g4'],
            targetPoiId: 'ms-shotgun',
            videoTimeSec: 120,
          },
          {
            step: 3,
            floor: 'b1',
            action: 'silenced_kill',
            title: '地下通道高台架枪，消音点杀 B1 制毒室 3 名守卫',
            tip: '沿楼梯下至 B1 入口高台，利用居高临下视野逐个爆头主厅巡逻 #5、压片机旁 #6 及储藏室门口 #7。',
            path: [[130, 355], [270, 355], [310, 355], [455, 315], [635, 235]],
            targetEnemyIds: ['ms-b1-e1', 'ms-b1-e2', 'ms-b1-e3'],
            targetPoiId: 'ms-b1-spawn',
            videoTimeSec: 165,
          },
          {
            step: 4,
            floor: 'b1',
            action: 'loot',
            title: '东北房拿永久加血实验药物，扫空主厅压片机药片',
            tip: '先进入东北房间，在白色橱柜台面上拾取 Experimental Drug 永久提升最大生命值上限；再回到主厅将压片机与实验台上的药片全部装袋。',
            path: [[635, 235], [720, 242], [860, 205], [720, 242], [495, 222]],
            targetPoiId: 'ms-exp-drug',
            videoTimeSec: 195,
          },
          {
            step: 5,
            floor: 'b1',
            action: 'crack_safe',
            title: '撬开东南储藏室免密保险箱，原路返回湿地撤离',
            tip: '进入东南储藏室直接撬开铁柜上的深灰保险箱（无需密码），拿走现金并触发 Key Valuables Found；随后沿通道返回地表，驾四轮越野车横穿草河湿地无声撤离。',
            path: [[495, 222], [680, 422], [720, 422], [895, 455], [720, 422], [310, 355], [130, 355]],
            targetPoiId: 'ms-safe',
            videoTimeSec: 235,
          },
        ],
      },
      {
        id: 'ms-maxemilio-full-loot',
        title: '全收集深度搜刮流（含榴弹发射器 + 摩托库）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音突击步枪'],
        estimatedTimeSec: 417,
        summary:
          'Maxemilio Gaming（pLGm-TSALdA）实录全要素路线：除核心保险箱与蓝迷彩霰弹枪外，顺路搜刮北侧车棚 Sanchez 摩托、Boomer 榴弹发射器及双份永久加血实验药物。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'pLGm-TSALdA',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Mill Station Radar Base Guide | ALL Valuables & Health Buff Location (Experimental Drugs)',
          url: 'https://www.youtube.com/watch?v=pLGm-TSALdA',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '缺口潜入清地表，搜北侧摩托库与 Boomer 榴弹炮',
            tip: '用消音步枪清空地表重甲守卫后，先搜刮北侧车棚的 Sanchez 摩托与隐藏榴弹发射器，再进东侧主地堡拿 Super400。',
            path: [[190, 535], [220, 370], [410, 240], [560, 175], [740, 270], [810, 210], [905, 280]],
            targetEnemyIds: ['ms-g1', 'ms-g2', 'ms-g3', 'ms-g4'],
            videoTimeSec: 90,
          },
          {
            step: 2,
            floor: 'b1',
            action: 'crack_safe',
            title: '突袭地下制毒室，拿齐免密保险箱与 2 份实验药物',
            tip: '清完 B1 守卫后优先撬开储藏室保险箱并收走全部药片，再进东北房拿齐实验药物永久加血，最后返回地表趁警方抵达前静音撤离。',
            path: [[130, 355], [310, 355], [720, 422], [895, 455], [720, 242], [860, 205], [130, 355]],
            targetEnemyIds: ['ms-b1-e1', 'ms-b1-e2', 'ms-b1-e3'],
            targetPoiId: 'ms-exp-drug',
            videoTimeSec: 280,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Exotic Animals Front (珍稀动物黑店) — 1:1 from ALclw-maBYA
  // =========================================================================
  {
    id: 'ind-exotic-animals-front',
    name: { zh: '珍稀动物黑店', en: 'Exotic Animals Front' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（珍稀动物走私）',
    region: 'Key Lento（伦托礁 · Three Sheets 酒铺后院）',
    difficulty: 2,
    rewards: [
      '后方办公室绿色壁挂保险箱（直接撬开，约 $1,073~$1,173，核心贵重品）',
      '会说话的鹦鹉彩蛋暗格现金（与笼中鹦鹉对话触发，约 $1,334~$1,380）',
      'Three Sheets Liquor 酒铺前台收银机与走私货品（总评级 $9,000 - $10,000）',
      '零杀伤无声完成可获得职业罪犯（Professional）绿色侧写加成',
    ],
    summary:
      '按 Astewir（ALclw-maBYA）非致命纯潜行实录 1:1 复原：隐藏在伦托礁 Three Sheets Liquor 酒铺后方（建议先完成雪莉朗姆酒任务再询问店员鸟叫声解锁）。全程不开一枪，仅靠捡酒瓶二连引怪与惊动看门犬调虎离山，逐一勒晕并藏匿尸体，进室内撬开绿保险箱并与笼中鹦鹉对话拿走隐藏暗格现金。',
    floors: [
      {
        id: '1f',
        label: '1F Three Sheets 酒铺与后院动物走私库',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ea-alley', label: '东侧夜间小巷（翻围栏起点）', x: 920, y: 70, w: 140, h: 560, kind: 'road' },
          { id: 'ea-yard', label: '北侧装卸后院（厢货 / 货盘 / 看门犬）', x: 110, y: 70, w: 810, h: 255, kind: 'outdoor' },
          { id: 'ea-office', label: '西侧后方办公室（绿色壁挂保险箱）', x: 110, y: 325, w: 255, h: 270, kind: 'restricted' },
          { id: 'ea-cages', label: '中央珍稀动物铁笼大厅（鹦鹉与暗格）', x: 365, y: 325, w: 335, h: 270, kind: 'restricted' },
          { id: 'ea-shop', label: '东南 Three Sheets 酒铺前店', x: 700, y: 325, w: 220, h: 270, kind: 'indoor' },
        ],
        walls: [
          // Compound outer fence
          [110, 70, 920, 70],
          [920, 70, 920, 595],
          [110, 595, 920, 595],
          [110, 70, 110, 595],
          // Main building north wall
          [110, 325, 920, 325],
          // Internal partitions
          [365, 325, 365, 595],
          [700, 325, 700, 595],
          // Wooden yard gate divider
          [700, 145, 700, 325],
        ],
        doors: [
          { x1: 920, y1: 160, x2: 920, y2: 215 }, // Side fence jump-over point
          { x1: 700, y1: 185, x2: 700, y2: 240 }, // Wooden inner gate
          { x1: 230, y1: 325, x2: 280, y2: 325 }, // Rear door to back office
          { x1: 365, y1: 430, x2: 365, y2: 480 }, // Office to animal cages hall
          { x1: 700, y1: 440, x2: 700, y2: 490 }, // Cages hall to Three Sheets Liquor
          { x1: 780, y1: 595, x2: 845, y2: 595 }, // Liquor store front exit
        ],
        obstacles: [
          { id: 'ea-van', x: 255, y: 115, w: 120, h: 55, kind: 'vehicle', label: '白色厢货' },
          { id: 'ea-pallets', x: 525, y: 175, w: 95, h: 65, kind: 'container', label: '木货盘掩体' },
          { id: 'ea-dogpen', x: 145, y: 105, w: 75, h: 75, kind: 'cover', label: '看门犬区' },
          { id: 'ea-cages-blk', x: 470, y: 400, w: 130, h: 95, kind: 'container', label: '大型动物铁笼' },
          { id: 'ea-desk', x: 145, y: 420, w: 90, h: 55, kind: 'table', label: '办公桌' },
          { id: 'ea-counter', x: 755, y: 465, w: 120, h: 40, kind: 'cover', label: '酒铺收银台' },
        ],
      },
    ],
    pois: [
      { id: 'ea-fence-jump', floor: '1f', type: 'entry', x: 920, y: 188, label: '东侧翻围栏潜入点' },
      { id: 'ea-bottle-1', floor: '1f', type: 'body_hide', x: 765, y: 145, label: '酒瓶拾取点 & 藏尸角' },
      { id: 'ea-dog-spot', floor: '1f', type: 'security_panel', x: 185, y: 145, label: '惊动看门犬调虎离山位' },
      { id: 'ea-safe', floor: '1f', type: 'safe', x: 155, y: 545, label: '办公室绿色壁挂保险箱' },
      { id: 'ea-parrot', floor: '1f', type: 'loot_valuable', x: 545, y: 375, label: '会说话的鹦鹉（触发暗格线索）' },
      { id: 'ea-secret-stash', floor: '1f', type: 'loot_valuable', x: 645, y: 545, label: '发电机/角落隐藏暗格现金' },
      { id: 'ea-register', floor: '1f', type: 'loot_valuable', x: 815, y: 485, label: 'Three Sheets 收银机' },
    ],
    enemies: [
      { id: 'ea-g1', label: '木门旁守卫 #1', floor: '1f', x: 655, y: 215, facingDeg: 0, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'ea-g2', label: '后院货盘巡逻 #2', floor: '1f', x: 445, y: 235, facingDeg: 270, fovDeg: 70, fovRadius: 120, patrolPath: [[390, 235], [520, 235]], role: 'patrol' },
      { id: 'ea-g3', label: '厢货旁守卫 #3', floor: '1f', x: 320, y: 265, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'ea-g4', label: '办公室看守 #4', floor: '1f', x: 245, y: 455, facingDeg: 180, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'ea-g5', label: '铁笼大厅守卫 #5', floor: '1f', x: 465, y: 535, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'ea-g6', label: '鹦鹉笼旁守卫 #6', floor: '1f', x: 615, y: 435, facingDeg: 180, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'ea-nonlethal-bottle-ghost',
        title: '双酒瓶引怪 + 全非致命勒晕 + 鹦鹉暗格（实录 1:1 复原）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕（无需武器，就地捡酒瓶）'],
        estimatedTimeSec: 184,
        summary:
          'Astewir（ALclw-maBYA）实录零杀伤路线：翻围栏捡酒瓶二连引怪勒晕并藏尸 → 惊动看门犬调开后院余敌 → 潜入办公室撬开绿保险箱 → 勒晕铁笼厅最后 2 人 → 与鹦鹉对话拿隐藏暗格现金，完美保留职业罪犯侧写。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'ALclw-maBYA',
          author: 'Astewir',
          title: 'GTA 6 - Exotic Animals Front (Strange Noises) | Full Stealth Walkthrough (Undetected & Non-Lethal)',
          url: 'https://www.youtube.com/watch?v=ALclw-maBYA',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'whistle_lure',
            title: '翻越东侧围栏，捡酒瓶引出并勒晕木门守卫 #1 并藏尸',
            tip: '夜间翻越东侧围栏，捡起铁门旁玻璃瓶投掷到角落引来 #1，背身勒晕后立即扛起尸体藏到围栏盲区，防止被后续巡逻发现。',
            path: [[975, 188], [920, 188], [765, 145], [700, 212], [655, 215], [765, 145]],
            targetEnemyIds: ['ea-g1'],
            hideBodyAt: 'ea-bottle-1',
            targetPoiId: 'ea-fence-jump',
            videoTimeSec: 18,
          },
          {
            step: 2,
            floor: '1f',
            action: 'whistle_lure',
            title: '捡第二只酒瓶二连抛投，孤立勒晕后院巡逻 #2、#3',
            tip: '在货盘旁再捡一只酒瓶，等敌人走到第一次落点后再补投第二瓶（即使双人站位也只会有一人跟过来），逐一安全勒晕。',
            path: [[765, 145], [700, 212], [520, 150], [445, 235], [320, 265]],
            targetEnemyIds: ['ea-g2', 'ea-g3'],
            videoTimeSec: 65,
          },
          {
            step: 3,
            floor: '1f',
            action: 'move',
            title: '靠近西北犬舍惊动看门犬，趁后院换防溜入办公室',
            tip: '若后院仍有远处守卫，可短暂靠近犬舍引狗吠把守卫注意力调走，自己顺势从北侧后门潜入西侧办公室。',
            path: [[320, 265], [220, 185], [255, 325], [245, 455]],
            targetPoiId: 'ea-dog-spot',
            videoTimeSec: 105,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '勒晕办公室守卫 #4，撬开绿保险箱并清铁笼厅 2 人',
            tip: '背身放倒办公室 #4，先撬开墙上绿色保险箱拿走核心贵重品；捡走廊最后一只酒瓶引开并连续勒晕铁笼厅 #5、#6。',
            path: [[245, 455], [155, 545], [365, 455], [465, 535], [615, 435]],
            targetEnemyIds: ['ea-g4', 'ea-g5', 'ea-g6'],
            targetPoiId: 'ea-safe',
            videoTimeSec: 130,
          },
          {
            step: 5,
            floor: '1f',
            action: 'loot',
            title: '与笼中鹦鹉对话触发隐藏暗格，拿完现金后无声离场',
            tip: '走到铁笼前与会说话的鹦鹉互动（触发 “Secret Stash!” 语音），随即到东南角落发电机旁暗格搜出额外 $1,380 现金；最后经酒铺或原路安静撤离。',
            path: [[615, 435], [545, 375], [645, 545], [700, 465], [815, 595]],
            targetPoiId: 'ea-secret-stash',
            videoTimeSec: 155,
          },
        ],
      },
      {
        id: 'ea-gamerpillar-fast',
        title: '极速全贵重品 + 鹦鹉暗格速通流（实录验证）',
        style: 'silenced_precision',
        difficulty: 1,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 131,
        summary:
          'Gamerpillar（AMldV4xkKVU）实录速通路线：在 Three Sheets 酒铺触发 Strange Noises 后直切后室，消音速清并依次拿走鹦鹉秘密现金与绿色壁挂保险箱。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'AMldV4xkKVU',
          author: 'Gamerpillar',
          title: 'GTA 6: Exotic Animals Front - Secret Cash & Key Valuable Location',
          url: 'https://www.youtube.com/watch?v=AMldV4xkKVU',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '由酒铺侧门直入铁笼厅，消音清场并与鹦鹉对话',
            tip: '触发后室异常声响后迅速点杀 #6、#5，与笼中鹦鹉交互直取角落隐藏现金（1:01）。',
            path: [[815, 595], [700, 465], [615, 435], [545, 375], [645, 545]],
            targetEnemyIds: ['ea-g5', 'ea-g6'],
            targetPoiId: 'ea-secret-stash',
            videoTimeSec: 61,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '直取西侧办公室绿色保险箱后原路撤离',
            tip: '清理办公室 #4 并撬开绿色壁挂保险箱拿走 Key Valuable（1:51），随后经前店或后院迅速撤离。',
            path: [[645, 545], [365, 455], [245, 455], [155, 545], [255, 325], [920, 188]],
            targetEnemyIds: ['ea-g4'],
            targetPoiId: 'ea-safe',
            videoTimeSec: 111,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Carter Mining Boathouse (卡特矿业船屋) — 1:1 from LbYuURpJXSg
  // =========================================================================
  {
    id: 'ind-carter-mining-boathouse',
    name: { zh: '卡特矿业船屋', en: 'Carter Mining Boathouse' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（矿业船坞黑帮）',
    region: 'Bonanza（博南扎北海岸 · 卢莫克斯县）',
    difficulty: 3,
    safeCode: '随机4位（工作台绿色便签，实录为 9036）',
    rewards: [
      '船屋角落大型保险箱（每次随机 4 位密码，见木工作台绿色便签；实录 9036）',
      '停泊走私快艇船头现金袋（约 $4,800，务必先灭船员防逃跑！）',
      '木工作台多堆可卡因砖与桌面现金（总预估收益 $18,000 - $37,000）',
    ],
    summary:
      '按 Perfect Score（LbYuURpJXSg）实录 1:1 复原：位于地图最北端博南扎海岸的废弃红砖矿业船屋。沿矿车铁轨长堤借锈蚀矿车掩体清掉码头哨兵，务必第一时间绕至西侧木栈道狙杀停泊快艇上的 2 名船员（否则会带走 $4,800 现金袋开船逃跑），随后清船屋内部、下水拿船头袋、爬水侧梯回主厅看工作台绿色便签开随机密码保险箱。',
    floors: [
      {
        id: '1f',
        label: '1F 矿车铁轨码头与红砖工业船屋',
        width: 1100,
        height: 700,
        zones: [
          { id: 'cm-bay-e', label: '东侧圣马洛湾海域', x: 770, y: 50, w: 300, h: 600, kind: 'water' },
          { id: 'cm-bay-w', label: '西侧灯塔水域（停泊走私快艇）', x: 40, y: 50, w: 260, h: 420, kind: 'water' },
          { id: 'cm-pier', label: '南侧矿车铁轨长堤码头', x: 300, y: 400, w: 470, h: 250, kind: 'outdoor' },
          { id: 'cm-wood-dock', label: '西侧木栈道狙击点与攀爬梯', x: 250, y: 185, w: 95, h: 215, kind: 'outdoor' },
          { id: 'cm-boathouse', label: '红砖工业船屋主厅（可卡因台与保险箱）', x: 345, y: 75, w: 425, h: 325, kind: 'restricted' },
        ],
        walls: [
          // Red-brick boathouse shell
          [345, 75, 770, 75],
          [770, 75, 770, 400],
          [345, 400, 770, 400],
          [345, 75, 345, 400],
          // Safe corner partition
          [595, 75, 595, 200],
        ],
        doors: [
          { x1: 520, y1: 400, x2: 595, y2: 400 }, // Main front pier doorway
          { x1: 345, y1: 155, x2: 345, y2: 245 }, // Water-level boat bay opening
          { x1: 345, y1: 305, x2: 345, y2: 360 }, // West side wooden dock access
        ],
        obstacles: [
          { id: 'cm-cart1', x: 475, y: 530, w: 68, h: 48, kind: 'cover', label: '锈蚀矿车 #1' },
          { id: 'cm-cart2', x: 475, y: 445, w: 68, h: 48, kind: 'cover', label: '锈蚀矿车 #2' },
          { id: 'cm-pickup', x: 645, y: 485, w: 95, h: 50, kind: 'vehicle', label: '码头皮卡' },
          { id: 'cm-utv', x: 565, y: 455, w: 65, h: 42, kind: 'vehicle', label: '全地形车' },
          { id: 'cm-boat', x: 115, y: 155, w: 125, h: 55, kind: 'vehicle', label: '走私快艇（船头现金袋）' },
          { id: 'cm-tables', x: 410, y: 195, w: 155, h: 85, kind: 'table', label: '可卡因包装台（绿色便签）' },
          { id: 'cm-barrels', x: 675, y: 265, w: 65, h: 75, kind: 'container', label: '绿油桶堆' },
        ],
      },
    ],
    pois: [
      { id: 'cm-pier-start', floor: '1f', type: 'entry', x: 525, y: 625, label: '矿车铁轨长堤起点' },
      { id: 'cm-dock-vantage', floor: '1f', type: 'entry', x: 295, y: 270, label: '西侧木栈道（先灭快艇船员）' },
      { id: 'cm-boat-bag', floor: '1f', type: 'loot_valuable', x: 175, y: 182, label: '快艇船头现金袋 ($4,800)' },
      { id: 'cm-ladder', floor: '1f', type: 'stairs', x: 345, y: 200, label: '水侧金属攀爬梯' },
      { id: 'cm-note-coke', floor: '1f', type: 'security_panel', x: 485, y: 235, label: '绿色密码便签 & 可卡因砖' },
      { id: 'cm-safe', floor: '1f', type: 'safe', x: 705, y: 135, label: '角落大保险箱（随机4位）' },
    ],
    enemies: [
      { id: 'cm-g1', label: '海边红衣哨兵 #1', floor: '1f', x: 735, y: 555, facingDeg: 0, fovDeg: 65, fovRadius: 115, role: 'lookout' },
      { id: 'cm-g2', label: '矿车轨道守卫 #2', floor: '1f', x: 590, y: 415, facingDeg: 90, fovDeg: 70, fovRadius: 125, role: 'guard' },
      { id: 'cm-g3', label: '快艇船员 A #3', floor: '1f', x: 165, y: 175, facingDeg: 270, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'cm-g4', label: '快艇船员 B #4', floor: '1f', x: 205, y: 188, facingDeg: 180, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'guard' },
      { id: 'cm-g5', label: '船屋包装台守卫 #5', floor: '1f', x: 470, y: 310, facingDeg: 90, fovDeg: 65, fovRadius: 120, patrolPath: [[420, 310], [560, 310]], role: 'patrol' },
      { id: 'cm-g6', label: '保险箱看守头目 #6', floor: '1f', x: 655, y: 185, facingDeg: 180, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'cm-perfect-stealth',
        title: '长堤推进 + 先锁快艇防逃 + 随机便签开箱（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪（Quarter Mile E55 等）'],
        estimatedTimeSec: 196,
        summary:
          'Perfect Score（LbYuURpJXSg）实录全流程：沿矿车轨道清码头 → 西侧木栈道先击毙船上 2 人保住快艇现金袋 → 进红砖船屋清敌扫可卡因 → 下水拿船头袋爬梯返回 → 读木桌绿色便签开随机密码保险箱无声撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'LbYuURpJXSg',
          author: 'Perfect Score',
          title: 'GTA 6 - Carter Mining Boathouse 100% Stealth Raid (Safe Code & All Loot Walkthrough)',
          url: 'https://www.youtube.com/watch?v=LbYuURpJXSg',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '借矿车掩体推进长堤，消音点杀海边红衣哨兵与门口守卫',
            tip: '沿双轨矿车长堤蹲行，躲在锈蚀矿车后先爆头右侧面海的红衣哨兵 #1，再清掉船屋大门前皮卡/全地形车旁的 #2。',
            path: [[525, 625], [510, 560], [510, 480], [560, 425]],
            targetEnemyIds: ['cm-g1', 'cm-g2'],
            targetPoiId: 'cm-pier-start',
            videoTimeSec: 30,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '绕至西侧木栈道，抢先击毙停泊快艇上 2 名船员',
            tip: '关键操作：在惊动室内之前先绕到西侧木栈道，对着海面白色快艇连续点杀 #3、#4，防止他们受惊后直接开船带走船头 $4,800 现金袋。',
            path: [[560, 425], [340, 425], [295, 330], [295, 270]],
            targetEnemyIds: ['cm-g3', 'cm-g4'],
            targetPoiId: 'cm-dock-vantage',
            videoTimeSec: 90,
          },
          {
            step: 3,
            floor: '1f',
            action: 'loot',
            title: '进船屋主厅清残敌，扫空木工作台可卡因砖',
            tip: '从正面或西侧门潜入红砖船屋，依次爆头巡逻 #5 与头目 #6，把木制工作台上的可卡因砖全部装入行李袋。',
            path: [[295, 270], [345, 332], [470, 310], [655, 185], [485, 235]],
            targetEnemyIds: ['cm-g5', 'cm-g6'],
            videoTimeSec: 115,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '下水拿快艇船头现金袋，爬水侧铁梯回大厅看绿色便签',
            tip: '由西侧船坞口跳至快艇船头拾取隐藏现金袋，游回墙边爬水侧金属梯回到工作台旁，阅读碗旁绿色便签获取本局随机 4 位密码（实录为 9036）。',
            path: [[485, 235], [345, 200], [175, 182], [345, 200], [485, 235]],
            targetPoiId: 'cm-boat-bag',
            videoTimeSec: 145,
          },
          {
            step: 5,
            floor: '1f',
            action: 'crack_safe',
            title: '输入随机密码开启角落大保险箱，沿长堤无声撤离',
            tip: '走到东北角涂鸦墙下的大保险箱输入便签密码拿走现金与 Key Valuable，随后从正面大门沿矿车长堤步行或驾车撤离，收获 Stealth Bonus。',
            path: [[485, 235], [640, 220], [705, 135], [560, 400], [525, 625]],
            targetPoiId: 'cm-safe',
            videoTimeSec: 175,
          },
        ],
      },
      {
        id: 'cm-100pguides-fast',
        title: '直取便签 + 保险箱速刷流（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 102,
        summary:
          '100% Guides（aI_tY1Ob2hk）实录极速路线：直插船屋主厅读取工作台绿色随机密码便签（0:00），迅速打开主保险箱拿到核心贵重品（1:03）后沿海岸脱离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'aI_tY1Ob2hk',
          author: '100% Guides',
          title: 'GTA 6 Carter Mining Boathouse Safe Code Location & All Key Valuables (Robbery Opportunity)',
          url: 'https://www.youtube.com/watch?v=aI_tY1Ob2hk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '正面潜入船屋直奔工作台查看随机密码便签',
            tip: '快速清理长堤与主厅守卫后直接查看工作台绿色便签，记录本局专属 4 位密码。',
            path: [[525, 625], [555, 400], [485, 235]],
            targetEnemyIds: ['cm-g2', 'cm-g5'],
            targetPoiId: 'cm-note-coke',
            videoTimeSec: 5,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '速开东北角大保险箱并沿长堤脱离',
            tip: '输入便签密码拿走保险箱现金完成 Key Valuable，顺手带走桌台可卡因即可快速撤离。',
            path: [[485, 235], [705, 135], [555, 400], [525, 625]],
            targetEnemyIds: ['cm-g6'],
            targetPoiId: 'cm-safe',
            videoTimeSec: 63,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. Walker Farm (沃克畜牧农场) — 1:1 from tHBNRT63NhI
  // =========================================================================
  {
    id: 'ind-walker-farm',
    name: { zh: '沃克畜牧农场', en: 'Walker Farm' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（农场制毒团伙）',
    region: 'Frogswater（蛙水镇 · 凯利县）',
    difficulty: 4,
    rewards: [
      '二层监控办公室隐藏保险箱（核心贵重品，总预估收益 $6,900 - $7,900+）',
      '谷仓底层致幻蘑菇培育室大批蘑菇包（Shroom Packs，可运出高价销赃）',
      '外部车棚四轮越野车（Verus ATV）与货车/集装箱内散装现金',
    ],
    summary:
      '按 Maxemilio Gaming（tHBNRT63NhI）与 HorizoN.（nABZjnRRcJ0）实录 1:1 复原：位于凯利县蛙水镇 US-70 公路旁的隐蔽畜牧农场，实为大型致幻蘑菇种植窝点。翻过外围铁丝网进入红白主谷仓，先清一楼不锈钢发酵罐厅，沿室内铁梯上二层监控室开隐藏保险箱，再下楼扫空整排多层菌桶架的蘑菇包，骑车棚 Verus 四轮车迅速脱身。',
    floors: [
      {
        id: '1f',
        label: '1F 农场院落与主谷仓蘑菇培育室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'wf-field', label: '外围牧场草地与 US-70 岔路', x: 30, y: 530, w: 1040, h: 130, kind: 'grass' },
          { id: 'wf-yard', label: '农场围栏院落（干草堆 / 筒仓 / 拖拉机）', x: 80, y: 70, w: 940, h: 460, kind: 'outdoor' },
          { id: 'wf-carport', label: '西侧车棚（Verus 四轮越野车）', x: 115, y: 120, w: 175, h: 170, kind: 'outdoor' },
          { id: 'wf-vat-bay', label: '主谷仓西厅（装卸区与不锈钢发酵罐）', x: 350, y: 120, w: 295, h: 330, kind: 'restricted' },
          { id: 'wf-shroom-room', label: '主谷仓东厅（白墙致幻蘑菇培育室）', x: 645, y: 120, w: 325, h: 330, kind: 'restricted' },
        ],
        walls: [
          // Perimeter fence
          [80, 70, 1020, 70],
          [1020, 70, 1020, 530],
          [80, 530, 1020, 530],
          [80, 70, 80, 530],
          // Main barn shell
          [350, 120, 970, 120],
          [970, 120, 970, 450],
          [350, 450, 970, 450],
          [350, 120, 350, 450],
          // Partition between vat bay and mushroom grow room
          [645, 120, 645, 450],
        ],
        doors: [
          { x1: 185, y1: 530, x2: 245, y2: 530 }, // Perimeter fence breach
          { x1: 455, y1: 450, x2: 525, y2: 450 }, // Barn main south roll-up bay
          { x1: 350, y1: 245, x2: 350, y2: 300 }, // Barn west side door to carport
          { x1: 645, y1: 260, x2: 645, y2: 315 }, // Vat bay to mushroom grow room
          { x1: 970, y1: 355, x2: 970, y2: 405 }, // East barn side exit
        ],
        obstacles: [
          { id: 'wf-hay', x: 255, y: 415, w: 70, h: 75, kind: 'cover', label: '干草垛' },
          { id: 'wf-tractor', x: 560, y: 465, w: 110, h: 48, kind: 'vehicle', label: '拖拉机/皮卡' },
          { id: 'wf-vats', x: 385, y: 155, w: 120, h: 95, kind: 'container', label: '大型不锈钢罐' },
          { id: 'wf-rack1', x: 700, y: 165, w: 215, h: 52, kind: 'table', label: '蘑菇菌桶架 A' },
          { id: 'wf-rack2', x: 700, y: 340, w: 215, h: 52, kind: 'table', label: '蘑菇菌桶架 B' },
          { id: 'wf-verus', x: 160, y: 185, w: 80, h: 48, kind: 'vehicle', label: 'Verus 越野车' },
        ],
      },
      {
        id: '2f',
        label: '2F 谷仓钢格栅走廊与监控保险箱室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'wf-2f-catwalk', label: '二层钢格栅走廊（俯瞰谷仓加工台）', x: 350, y: 270, w: 320, h: 180, kind: 'restricted' },
          { id: 'wf-2f-office', label: '二层监控办公室（隐藏保险箱）', x: 670, y: 150, w: 300, h: 300, kind: 'restricted' },
        ],
        walls: [
          [350, 270, 670, 270],
          [350, 270, 350, 450],
          [350, 450, 970, 450],
          [670, 150, 970, 150],
          [970, 150, 970, 450],
          [670, 150, 670, 450],
        ],
        doors: [
          { x1: 670, y1: 325, x2: 670, y2: 380 }, // Catwalk to security office
          { x1: 420, y1: 450, x2: 475, y2: 450 }, // Stairs landing from 1F
        ],
        obstacles: [
          { id: 'wf-2f-cctv', x: 720, y: 185, w: 185, h: 55, kind: 'table', label: '多屏监控工作台' },
          { id: 'wf-2f-shelf', x: 870, y: 315, w: 65, h: 90, kind: 'cover', label: '服务器机柜' },
        ],
      },
    ],
    pois: [
      { id: 'wf-fence-entry', floor: '1f', type: 'entry', x: 215, y: 525, label: '西南铁丝网翻越点' },
      { id: 'wf-stairs-up', floor: '1f', type: 'stairs', x: 445, y: 395, label: '谷仓室内金属楼梯' },
      { id: 'wf-safe', floor: '2f', type: 'safe', x: 765, y: 385, label: '二层监控室隐藏保险箱' },
      { id: 'wf-shrooms-a', floor: '1f', type: 'loot_valuable', x: 805, y: 190, label: '蘑菇培育架 A（Shroom Packs）' },
      { id: 'wf-shrooms-b', floor: '1f', type: 'loot_valuable', x: 805, y: 365, label: '蘑菇培育架 B（Shroom Packs）' },
      { id: 'wf-verus-exit', floor: '1f', type: 'vehicle_extract', x: 200, y: 208, label: '车棚 Verus 四轮越野车撤离' },
    ],
    enemies: [
      { id: 'wf-g1', label: '院落干草堆守卫 #1', floor: '1f', x: 315, y: 470, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'wf-g2', label: '谷仓大门巡逻 #2', floor: '1f', x: 515, y: 485, facingDeg: 90, fovDeg: 70, fovRadius: 125, patrolPath: [[430, 485], [640, 485]], hasRadio: true, role: 'patrol' },
      { id: 'wf-g3', label: '发酵罐厅守卫 #3', floor: '1f', x: 530, y: 295, facingDeg: 90, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'wf-g4', label: '蘑菇培育室看守 #4', floor: '1f', x: 770, y: 275, facingDeg: 180, fovDeg: 65, fovRadius: 115, patrolPath: [[705, 275], [885, 275]], role: 'patrol' },
      { id: 'wf-g5', label: '二层监控室头目 #5', floor: '2f', x: 790, y: 285, facingDeg: 270, fovDeg: 70, fovRadius: 120, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'wf-maxemilio-raid',
        title: '谷仓强突清场 + 二层保险箱 + 蘑菇全装袋（实录 1:1 复原）',
        style: 'loud_speedrun',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['突击步枪 / 冲锋枪', '防弹衣与止痛药'],
        estimatedTimeSec: 351,
        summary:
          'Maxemilio Gaming（tHBNRT63NhI）实录全流程：突破外围围栏速清院落与谷仓武装 → 登二层监控室开隐藏保险箱 → 下楼扫空全部致幻蘑菇包 → 骑车棚 Verus 四轮越野车甩开警方并前往销赃。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'tHBNRT63NhI',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Walker Livestock Farm | ALL Valuables, Hidden Safe & Mushroom Farm (Illegal Operation)',
          url: 'https://www.youtube.com/watch?v=tHBNRT63NhI',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '西南围栏突破，借干草垛与拖拉机清院落武装',
            tip: '从 US-70 岔路抵达农场，翻过西南围栏借干草堆与拖拉机掩体迅速压制守卫 #1、#2，推进至主谷仓南侧卷帘大门。',
            path: [[215, 525], [315, 470], [490, 485], [490, 450]],
            targetEnemyIds: ['wf-g1', 'wf-g2'],
            targetPoiId: 'wf-fence-entry',
            videoTimeSec: 60,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '肃清主谷仓发酵罐厅与白墙蘑菇培育室',
            tip: '推入谷仓一楼，解决不锈钢罐旁守卫 #3 与东侧白墙蘑菇室巡逻 #4，控制整栋谷仓后沿室内金属楼梯上二层。',
            path: [[490, 450], [530, 295], [645, 288], [770, 275], [645, 288], [445, 395]],
            targetEnemyIds: ['wf-g3', 'wf-g4'],
            videoTimeSec: 115,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '进二层多屏监控室，解决头目并开启隐藏保险箱',
            tip: '沿二层钢格栅走廊进入监控办公室放倒头目 #5，打开隐藏保险箱拿走核心贵重品现金（3:00）。',
            path: [[448, 450], [448, 352], [670, 352], [790, 285], [765, 385], [670, 352], [448, 450]],
            targetEnemyIds: ['wf-g5'],
            targetPoiId: 'wf-safe',
            videoTimeSec: 180,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '返回一楼蘑菇培育室，装满 Shroom Packs 蘑菇包',
            tip: '下楼回到东侧白墙培育室，将双排多层铁架及菌桶上的蘑菇包逐一装入行李袋（3:35）。',
            path: [[445, 395], [645, 288], [805, 190], [805, 365], [645, 288], [350, 272]],
            targetPoiId: 'wf-shrooms-a',
            videoTimeSec: 215,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '西侧门溜至外部车棚，骑 Verus 越野车高速撤离',
            tip: '由谷仓西侧门出至外部车棚，跨上 Verus 四轮越野车直接冲上公路摆脱通缉，随后将蘑菇运往黑市销赃。',
            path: [[350, 272], [200, 208], [130, 450], [215, 585]],
            targetPoiId: 'wf-verus-exit',
            videoTimeSec: 290,
          },
        ],
      },
      {
        id: 'wf-horizon-stealth',
        title: '消音精准潜行 · 零通缉偷箱搜菇流（实录验证）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音突击步枪 / 消音手枪'],
        estimatedTimeSec: 261,
        summary:
          'HorizoN.（nABZjnRRcJ0）实录静默清场路线：全程消音逐一拔除农场哨兵，无警报拿走二层隐藏保险箱（2:42）与一楼全套蘑菇包（3:00）。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'nABZjnRRcJ0',
          author: 'HorizoN.',
          title: 'GTA 6 – Walker Farm (All Key Valuables & Hidden Loot) | Illegal Operation Guide & Location',
          url: 'https://www.youtube.com/watch?v=nABZjnRRcJ0',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '消音清院落与谷仓底层，避免触发火拼报警',
            tip: '贴西侧车棚阴影逐一点杀 #1、#2，再从西侧门悄悄进入谷仓解决 #3、#4，保持零警报。',
            path: [[215, 525], [200, 290], [350, 272], [530, 295], [645, 288], [770, 275], [445, 395]],
            targetEnemyIds: ['wf-g1', 'wf-g2', 'wf-g3', 'wf-g4'],
            videoTimeSec: 10,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '二层监控室开隐藏保险箱，下楼搜空蘑菇包离场',
            tip: '背身解决二层 #5 并开保险箱（2:42），随后回一楼从容搜空蘑菇培育室（3:00）无声撤离。',
            path: [[448, 450], [670, 352], [790, 285], [765, 385], [670, 352], [448, 450]],
            targetEnemyIds: ['wf-g5'],
            targetPoiId: 'wf-safe',
            videoTimeSec: 162,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. Cigar Import Front (雪茄进口黑店) — 1:1 from 9K-dXCvIBfs
  // =========================================================================
  {
    id: 'ind-cigar-import-front',
    name: { zh: '雪茄进口黑店', en: 'Cigar Import Front' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（走私雪茄店）',
    region: 'La Perle（拉佩尔 · 罪恶城 Del Rio 大道）',
    difficulty: 1,
    safeCode: '1426',
    rewards: [
      '后室绿文件柜上的保险箱（直接撬开免密码；后室密码门为 1426，总收益 $4,700 - $10,500）',
      '后室办公桌现钞堆 + Palmis Liquor 酒铺前台收银机',
      '成架走私盒装雪茄与拉菲草巴拿马帽（Raffia Panama Hat）',
    ],
    summary:
      '按 HorizoN.（9K-dXCvIBfs）实录复原：藏在拉佩尔 Palmis Liquor 酒铺后方的红色雪茄暗室。不用惊动前台，直接绕到后巷在密码盘输入 1426 推门潜入。屋里一共 4 人：办公桌旁 1 人、右侧沙发边 2 人，撬保险箱时还会有 1 人从洗手间白门出来。拿桌上现金，撬开进门左手边的绿色保险箱，再搜雪茄与巴拿马帽即可撤离。',
    floors: [
      {
        id: '1f',
        label: '1F Palmis Liquor 酒铺与 L 型后室雪茄仓库',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ci-street', label: '前店外人行道', x: 60, y: 70, w: 980, h: 110, kind: 'road' },
          { id: 'ci-liquor', label: 'Palmis Liquor 酒铺前店', x: 330, y: 180, w: 400, h: 160, kind: 'indoor' },
          { id: 'ci-safe-nook', label: '保险箱角', x: 170, y: 340, w: 110, h: 190, kind: 'restricted' },
          { id: 'ci-backroom', label: '红色雪茄暗室', x: 280, y: 340, w: 450, h: 190, kind: 'restricted' },
          { id: 'ci-restroom', label: '洗手间', x: 80, y: 390, w: 90, h: 100, kind: 'indoor' },
          { id: 'ci-alley', label: '后巷（免走前台直接输 1426）', x: 60, y: 530, w: 980, h: 120, kind: 'outdoor' },
        ],
        walls: [
          // 暗室外墙
          [170, 340, 730, 340],
          [170, 530, 730, 530],
          [170, 340, 170, 530],
          [730, 180, 730, 530],
          // 前店
          [330, 180, 730, 180],
          [330, 180, 330, 340],
          // 洗手间
          [80, 390, 170, 390],
          [80, 390, 80, 490],
          [80, 490, 170, 490],
        ],
        doors: [
          { x1: 285, y1: 530, x2: 345, y2: 530, locked: true }, // 后门（密码 1426）
          { x1: 170, y1: 430, x2: 170, y2: 480 }, // 洗手间白门
          { x1: 460, y1: 340, x2: 510, y2: 340, locked: true }, // 通往前店的内门
          { x1: 555, y1: 180, x2: 625, y2: 180 }, // 酒铺正门
        ],
        obstacles: [
          { id: 'ci-desk', x: 350, y: 352, w: 90, h: 42, kind: 'table', label: '办公桌（现金）' },
          { id: 'ci-sofa', x: 540, y: 346, w: 130, h: 40, kind: 'cover', label: '红皮沙发' },
          { id: 'ci-shelf1', x: 375, y: 492, w: 150, h: 34, kind: 'table', label: '雪茄货架' },
          { id: 'ci-case', x: 535, y: 480, w: 110, h: 46, kind: 'table', label: '玻璃柜与边桌' },
          { id: 'ci-rack', x: 212, y: 345, w: 62, h: 28, kind: 'container', label: '白色储物架' },
          { id: 'ci-counter', x: 400, y: 250, w: 160, h: 36, kind: 'cover', label: '酒铺收银台' },
        ],
      },
    ],
    pois: [
      { id: 'ci-back-keypad', floor: '1f', type: 'entry_lockpick', x: 315, y: 530, label: '后门密码盘（输入 1426）' },
      { id: 'ci-desk-cash', floor: '1f', type: 'loot_valuable', x: 410, y: 378, label: '办公桌现金' },
      { id: 'ci-safe', floor: '1f', type: 'safe', x: 192, y: 392, label: '绿保险箱（免密直接撬开）' },
      { id: 'ci-cigars', floor: '1f', type: 'loot_valuable', x: 570, y: 492, label: '走私雪茄' },
      { id: 'ci-hat', floor: '1f', type: 'loot_valuable', x: 575, y: 372, label: '巴拿马帽' },
      { id: 'ci-register', floor: '1f', type: 'loot_valuable', x: 480, y: 268, label: 'Palmis Liquor 收银机' },
    ],
    enemies: [
      { id: 'ci-g1', label: '办公桌女守卫 #1', floor: '1f', x: 335, y: 395, facingDeg: 90, fovDeg: 65, fovRadius: 100, role: 'guard' },
      { id: 'ci-g3', label: '沙发旁守卫 #2', floor: '1f', x: 640, y: 430, facingDeg: 180, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'ci-g4', label: '沙发旁守卫 #3', floor: '1f', x: 695, y: 408, facingDeg: 180, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'ci-g2', label: '洗手间冲出的守卫 #4', floor: '1f', x: 130, y: 455, facingDeg: 0, fovDeg: 65, fovRadius: 100, patrolPath: [[130, 455], [225, 455]], role: 'patrol' },
      { id: 'ci-clerk', label: '前店酒铺收银员', floor: '1f', x: 480, y: 308, facingDeg: 270, fovDeg: 65, fovRadius: 95, role: 'lookout' },
    ],
    routes: [
      {
        id: 'ci-horizon-backdoor',
        title: '后巷直输 1426 破门 + 速撬绿保险箱（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 1,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪或近战武器'],
        estimatedTimeSec: 102,
        summary:
          'HorizoN.（9K-dXCvIBfs）实录极速路线：绕到 Palmis Liquor 后巷输入 1426 打开密码门 → 在门口解决桌旁 1 人与沙发边 2 人，拿现金 → 撬绿保险箱并放倒洗手间冲出的 1 人 → 拿雪茄与帽子，可顺带打劫前店收银机。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '9K-dXCvIBfs',
          author: 'HorizoN.',
          title: 'GTA 6 – Cigar Import Front (All Key Valuables & Safe) | Illegal Operation Guide & Location',
          url: 'https://www.youtube.com/watch?v=9K-dXCvIBfs',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '绕至酒铺后巷停车区，输入门禁密码 1426',
            tip: '先不进 Palmis Liquor 前店，直接绕到建筑背面的后巷，在蓝门左边的密码盘输入 1426，解锁红色雪茄暗室。',
            path: [[110, 600], [315, 600], [315, 545]],
            targetPoiId: 'ci-back-keypad',
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '在门口解决 #1、#2、#3，再拿桌上现金',
            tip: '推门先别往里走：#1 就坐在正前方办公桌旁，右侧沙发边还站着 #2、#3。先消音打 #1，马上转右打另外两人，清完再拿桌上的现金。',
            path: [[315, 545], [315, 470], [410, 430], [410, 396]],
            targetEnemyIds: ['ci-g1', 'ci-g3', 'ci-g4'],
            targetPoiId: 'ci-desk-cash',
            videoTimeSec: 45,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '撬开左侧绿保险箱，放倒白门冲出的 #4',
            tip: '保险箱在进门左手边的角落，放在绿文件柜上，直接撬开（无需密码）。撬的时候 #4 会从旁边的洗手间白门出来，先把他放倒再继续撬。',
            path: [[410, 430], [300, 440], [208, 402]],
            targetEnemyIds: ['ci-g2'],
            targetPoiId: 'ci-safe',
            videoTimeSec: 58,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '拿雪茄和巴拿马帽，可顺带打劫前台收银机',
            tip: '往里走，雪茄在窗边的玻璃柜和边桌上，巴拿马帽在对面红沙发上。想多拿一点，就从办公桌右边的黄绿色内门进前店，威慑收银员清空收银机。随后从后巷或正门离场。',
            path: [[208, 402], [330, 445], [570, 470], [575, 392], [485, 400], [485, 318], [590, 310], [590, 125]],
            targetPoiId: 'ci-cigars',
            videoTimeSec: 80,
          },
        ],
      },
      {
        id: 'ci-front-intimidation',
        title: '前台威慑拿密码 1426 · 正门直推流（实录验证）',
        style: 'melee_ghost',
        difficulty: 1,
        patchVersion: 'v1.02',
        requiredGear: ['近战或手枪威慑'],
        estimatedTimeSec: 121,
        summary:
          'Game Guides Channel（_8KV0Y_cFAo）实录经典流程：先从正门进入 Palmis Liquor 威慑店员交出 1426 门禁密码，由收银台后方内门直入暗室拿走全套贵重品。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '_8KV0Y_cFAo',
          author: 'Game Guides Channel',
          title: 'Cigar Import Front – GTA 6 – All Key Valuables',
          url: 'https://www.youtube.com/watch?v=_8KV0Y_cFAo',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '进 Palmis Liquor 威慑收银员拿到 1426，推开内门',
            tip: '正门入店拔枪或近战威慑收银员获取密码 1426，顺手清空收银机后推开柜台后方密码门进入暗室。',
            path: [[590, 120], [590, 215], [480, 232], [590, 235], [590, 312], [485, 318], [485, 375]],
            targetPoiId: 'ci-register',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '清后室 4 人、撬开绿保险箱并从后巷撤离',
            tip: '进内门后，右手边办公桌旁是 #1，左手边沙发旁是 #2、#3，先清掉再拿桌上现金与雪茄。然后撬开右侧角落的绿保险箱（无需密码），撬时留意 #4 从洗手间白门出来。最后从后门离开。',
            path: [[485, 375], [410, 430], [300, 440], [208, 402], [300, 465], [315, 530], [315, 600]],
            targetEnemyIds: ['ci-g1', 'ci-g3', 'ci-g4', 'ci-g2'],
            targetPoiId: 'ci-safe',
            videoTimeSec: 75,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 7. Ocean Beach Lab (海洋海滩实验室) — 1:1 from Ev4qs9lejPg
  // =========================================================================
  {
    id: 'ind-ocean-beach-lab',
    name: { zh: '海洋海滩实验室', en: 'Ocean Beach Lab' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（海滩制毒实验室）',
    region: 'Ocean Beach（海洋海滩 · 罪恶海滩中段）',
    difficulty: 3,
    rewards: [
      'Zodiac Nipper .38 独特手枪（绿色前厅桌架区，核心贵重品 #1）',
      '后方监控办公室保险箱（莱奥尼达地图旁，免密撬开，核心贵重品 #2）',
      '紫光摇头丸制毒台大批成品药片与现金（总预估收益 $13,000 - $21,800）',
    ],
    summary:
      '按 Ape Knight Gaming（Ev4qs9lejPg）实录 1:1 复原：隐藏在罪恶海滩中段 GW 商铺旁小巷车库门后的摇头丸制毒实验室。将皮卡停在巷口便于装袋撤离，进绿色前厅先收下独特手枪 Zodiac Nipper .38，清掉前厅巡逻并把尸体拖到货架后藏好，随后潜入紫光主实验室与电脑室逐一点杀，撬开莱奥尼达地图旁保险箱并扫空紫光制毒台无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 隐蔽车库前厅 · 紫光实验室与后方办公室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ob-alley', label: 'GW 商铺旁窄巷（撤离皮卡停放处）', x: 60, y: 120, w: 145, h: 460, kind: 'road' },
          { id: 'ob-front-bay', label: '绿色前厅储藏区（Zodiac Nipper .38）', x: 205, y: 120, w: 285, h: 460, kind: 'indoor' },
          { id: 'ob-uv-lab', label: '紫光摇头丸主实验室（蒸馏与压片台）', x: 490, y: 120, w: 345, h: 460, kind: 'restricted' },
          { id: 'ob-office', label: '东侧后方电脑办公室（保险箱与地图）', x: 835, y: 120, w: 205, h: 460, kind: 'restricted' },
        ],
        walls: [
          // Main lab outer shell
          [205, 120, 1040, 120],
          [1040, 120, 1040, 580],
          [205, 580, 1040, 580],
          [205, 120, 205, 580],
          // Internal partitions
          [490, 120, 490, 580],
          [835, 120, 835, 580],
        ],
        doors: [
          { x1: 205, y1: 455, x2: 205, y2: 515 }, // Hidden garage side entry from alley
          { x1: 490, y1: 260, x2: 490, y2: 320 }, // Front storage to purple UV lab
          { x1: 835, y1: 310, x2: 835, y2: 370 }, // Purple UV lab to rear computer office
        ],
        obstacles: [
          { id: 'ob-truck', x: 85, y: 465, w: 72, h: 95, kind: 'vehicle', label: '撤离皮卡' },
          { id: 'ob-shelves', x: 240, y: 165, w: 85, h: 175, kind: 'container', label: '金属货架（藏尸盲区）' },
          { id: 'ob-steps', x: 375, y: 155, w: 85, h: 65, kind: 'cover', label: '木台阶与蓝油桶' },
          { id: 'ob-uv-table1', x: 555, y: 180, w: 195, h: 65, kind: 'table', label: '紫光蒸馏与化学台 A' },
          { id: 'ob-uv-table2', x: 555, y: 420, w: 195, h: 75, kind: 'table', label: '紫光压片成品台 B' },
          { id: 'ob-pc-desk', x: 880, y: 185, w: 120, h: 65, kind: 'table', label: '电脑监控桌' },
        ],
      },
    ],
    pois: [
      { id: 'ob-alley-entry', floor: '1f', type: 'entry', x: 205, y: 485, label: 'GW 窄巷车库潜入口' },
      { id: 'ob-zodiac', floor: '1f', type: 'loot_weapon', x: 365, y: 455, label: 'Zodiac Nipper .38 独特手枪' },
      { id: 'ob-body-spot', floor: '1f', type: 'body_hide', x: 280, y: 255, label: '货架后藏尸点' },
      { id: 'ob-uv-loot', floor: '1f', type: 'loot_valuable', x: 650, y: 455, label: '紫光制毒台成品药片' },
      { id: 'ob-safe', floor: '1f', type: 'safe', x: 965, y: 485, label: '办公室免密保险箱（地图旁）' },
      { id: 'ob-truck-exit', floor: '1f', type: 'vehicle_extract', x: 120, y: 510, label: '窄巷皮卡装袋撤离' },
    ],
    enemies: [
      { id: 'ob-g1', label: '绿色前厅巡逻 #1', floor: '1f', x: 395, y: 315, facingDeg: 180, fovDeg: 65, fovRadius: 120, patrolPath: [[340, 315], [450, 315]], role: 'patrol' },
      { id: 'ob-g2', label: '蓝油桶旁守卫 #2', floor: '1f', x: 425, y: 215, facingDeg: 90, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'ob-g3', label: '紫光实验室化学师 #3', floor: '1f', x: 635, y: 315, facingDeg: 270, fovDeg: 70, fovRadius: 125, patrolPath: [[560, 315], [750, 315]], role: 'patrol' },
      { id: 'ob-g4', label: '紫光成品台看守 #4', floor: '1f', x: 745, y: 440, facingDeg: 180, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'guard' },
      { id: 'ob-g5', label: '后方电脑室头目 #5', floor: '1f', x: 935, y: 275, facingDeg: 270, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'ob-apeknight-stealth',
        title: '窄巷潜入 + 前厅藏尸 + 全搜刮无声撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪（或徒手勒晕）', '皮卡车停巷口'],
        estimatedTimeSec: 217,
        summary:
          'Ape Knight Gaming（Ev4qs9lejPg）实录 100% 潜行流程：皮卡停 GW 旁巷口 → 进绿色前厅先拿 Zodiac Nipper .38 并清敌藏尸 → 逐一解决紫光实验室与电脑室守卫 → 撬开地图旁保险箱并扫空紫光制毒台回皮卡装袋撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'Ev4qs9lejPg',
          author: 'Ape Knight Gaming',
          title: 'GTA 6 Ocean Beach Lab Stealth 100% Guide. Ocean Beach Lab Robbery All Key Valuables and All Loot',
          url: 'https://www.youtube.com/watch?v=Ev4qs9lejPg',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'loot',
            title: 'GW 旁窄巷潜入绿色前厅，先收 Zodiac Nipper .38 独特手枪',
            tip: '先将皮卡停在 GW 商铺旁窄巷口备用，推开隐蔽车库侧门进绿色前厅，在入口桌椅旁直接拿走核心贵重品 #1——Zodiac Nipper .38 独特手枪。',
            path: [[120, 510], [205, 485], [365, 455]],
            targetPoiId: 'ob-zodiac',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '用专注视觉摸清走位，放倒前厅 2 人并拖尸至货架后',
            tip: '透过墙壁观察巡逻节奏，依次无声放倒前厅 #1 与蓝油桶旁 #2，将两具尸体拖至西侧金属货架后藏匿，防止紫光厅门缝暴露。',
            path: [[365, 455], [395, 315], [425, 215], [280, 255]],
            targetEnemyIds: ['ob-g1', 'ob-g2'],
            hideBodyAt: 'ob-body-spot',
            videoTimeSec: 75,
          },
          {
            step: 3,
            floor: '1f',
            action: 'silenced_kill',
            title: '推门切入紫光主实验室，消音清场并解决电脑室头目',
            tip: '从前厅中门潜入紫光摇头丸主实验室，借蒸馏台掩体消音点杀 #3、#4；随后轻推东侧办公室门，背身击倒坐在发光电脑桌前的头目 #5。',
            path: [[280, 255], [490, 290], [635, 315], [745, 440], [835, 340], [935, 275]],
            targetEnemyIds: ['ob-g3', 'ob-g4', 'ob-g5'],
            videoTimeSec: 120,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '撬开莱奥尼达地图旁保险箱，拿走核心贵重品 #2',
            tip: '在电脑室南侧文件柜顶部直接撬开灰色保险箱（无需密码），拿到第二件 Key Valuable 现金。',
            path: [[935, 275], [965, 485]],
            targetPoiId: 'ob-safe',
            videoTimeSec: 162,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '扫空紫光制毒台药片装满行李袋，回窄巷皮卡无声撤离',
            tip: '返回紫光主厅将两张制毒台上的摇头丸与现金全部扫进大行李袋，沿原路走出 GW 窄巷将行李袋放入皮卡车斗无声撤离。',
            path: [[965, 485], [835, 340], [650, 455], [490, 290], [205, 485], [120, 510]],
            targetPoiId: 'ob-truck-exit',
            videoTimeSec: 185,
          },
        ],
      },
      {
        id: 'ob-guidinglight-fast',
        title: '双核心贵重品极速速通流（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 84,
        summary:
          'GuidingLight（fFecrVupceU）实录 84 秒速刷路线：不拖尸不贪散货，进门速拿 Zodiac Nipper .38 后直线穿透紫光厅直取后室保险箱快速完工。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'fFecrVupceU',
          author: 'GuidingLight',
          title: 'GTA 6 - OCEAN BEACH LAB All key valuables Locations (How to clear) | Safe Code combo',
          url: 'https://www.youtube.com/watch?v=fFecrVupceU',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'loot',
            title: '直入绿色前厅秒拿 Zodiac Nipper .38 并清通道',
            tip: '巷口进门先拿桌面独特手枪，顺手点杀挡路的 #1、#3 直线推进至东侧办公室。',
            path: [[120, 510], [205, 485], [365, 455], [490, 290], [635, 315], [835, 340]],
            targetEnemyIds: ['ob-g1', 'ob-g3'],
            targetPoiId: 'ob-zodiac',
            videoTimeSec: 15,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '速清电脑室撬开保险箱并原路闪人',
            tip: '放倒 #5 后直接撬开墙边灰色保险箱触发 All Key Valuables Found，立即原路撤出窄巷。',
            path: [[835, 340], [935, 275], [965, 485], [835, 340], [490, 290], [205, 485], [120, 510]],
            targetEnemyIds: ['ob-g5'],
            targetPoiId: 'ob-safe',
            videoTimeSec: 55,
          },
        ],
      },
    ],
  },
];
