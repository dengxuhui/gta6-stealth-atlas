import type { TacticalLocation } from '../../types/tactical';

export const POLILLA_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. Palmer Fishing Warehouse (帕尔默渔业仓库) — 1:1 from FsJA36k9Wd0
  // =========================================================================
  {
    id: 'lpn-palmer-fishing-warehouse',
    name: { zh: '帕尔默渔业仓库', en: 'Palmer Fishing Warehouse' },
    category: 'gang_hideout',
    faction: 'La Polilla Negra（黑蛾帮）',
    region: 'Watson Bay（沃森湾 · 山猫礁）',
    difficulty: 4,
    safeCode: '1886',
    rewards: [
      '2F 主楼壁挂保险箱（密码 1886，约 $6,474 现金）',
      'La Polilla Negra KZ-59 黄金独特突击步枪（2F 办公室）',
      "Crowex Octane 'Elite' 奢华腕表（2F 办公室）",
      '免费榴弹发射器（1F 楼梯旁）+ 东货仓与货车可卡因违禁品（总计约 $18,000+）',
    ],
    summary:
      '按 Perfect Score（FsJA36k9Wd0）实录 3D 地图与小地图 1:1 复原：山猫礁（Bobcat Key）半岛南北临水，内设西侧两层渔业加工主楼与东侧货运大仓。从西侧围栏缺口潜入，沿北侧木栈道清掉外围哨兵后潜入西主楼 1F 查电脑拿密码 1886，上 2F 红光办公室无声清敌拿齐黄金 KZ-59、Elite 腕表与 1886 保险箱；随后可顺路搜空东货仓与 Saber 货车违禁品（切勿发动白货车），原路从西侧缺口无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 渔业半岛主楼 · 东货仓与临水栈道',
        width: 1100,
        height: 700,
        zones: [
          { id: 'pf-road-nw', label: 'Ockola Way 跨海公路（西侧停放撤离车）', x: 25, y: 25, w: 360, h: 95, kind: 'road' },
          { id: 'pf-water-n', label: '北侧沃森湾水道与木栈码头（可水路绕行/撤离）', x: 385, y: 25, w: 690, h: 125, kind: 'water' },
          { id: 'pf-water-s', label: '南侧浅海湾水域', x: 25, y: 585, w: 1050, h: 90, kind: 'water' },
          { id: 'pf-west-yard', label: '西侧沙地院落与围栏缺口（潜入/撤离通道）', x: 45, y: 150, w: 235, h: 410, kind: 'outdoor' },
          { id: 'pf-main-1f', label: '西侧渔业加工主楼 1F（中央电脑 1886 / 楼梯旁榴弹炮）', x: 280, y: 170, w: 325, h: 220, kind: 'restricted' },
          { id: 'pf-center-bay', label: '中央装卸区（Saber 白色货运卡车）', x: 605, y: 170, w: 120, h: 245, kind: 'outdoor' },
          { id: 'pf-east-wh', label: '东侧货运大仓（卷帘门 + 额外可卡因违禁品）', x: 725, y: 170, w: 295, h: 220, kind: 'indoor' },
          { id: 'pf-south-sheds', label: '南侧拱棚与垃圾箱掩体区', x: 280, y: 415, w: 740, h: 145, kind: 'outdoor' },
        ],
        walls: [
          // Compound perimeter fence (with gap on west side y: 210..270)
          [45, 150, 1020, 150],
          [1020, 150, 1020, 560],
          [45, 560, 1020, 560],
          [45, 150, 45, 210],
          [45, 270, 45, 560],
          // West Main Building 1F shell
          [280, 170, 605, 170],
          [605, 170, 605, 390],
          [280, 390, 605, 390],
          [280, 170, 280, 390],
          // East Warehouse shell
          [725, 170, 1020, 170],
          [1020, 170, 1020, 390],
          [725, 390, 1020, 390],
          [725, 170, 725, 390],
        ],
        doors: [
          { x1: 45, y1: 210, x2: 45, y2: 270 }, // West fence gap entry
          { x1: 280, y1: 225, x2: 280, y2: 270 }, // West main building dock/side door
          { x1: 420, y1: 170, x2: 475, y2: 170 }, // North pier wooden doorway
          { x1: 420, y1: 390, x2: 470, y2: 390 }, // South main door
          { x1: 725, y1: 240, x2: 725, y2: 310 }, // East warehouse roll-up loading dock
          { x1: 850, y1: 390, x2: 910, y2: 390 }, // East warehouse south roll-up door
        ],
        obstacles: [
          { id: 'pf-greenhouse', x: 165, y: 310, w: 95, h: 115, kind: 'container', label: '西侧白拱棚' },
          { id: 'pf-dumpsters', x: 315, y: 455, w: 120, h: 48, kind: 'cover', label: '双联垃圾箱掩体' },
          { id: 'pf-pc-desk', x: 425, y: 260, w: 72, h: 42, kind: 'table', label: '中央电脑桌 (1886)' },
          { id: 'pf-fish-table', x: 315, y: 295, w: 78, h: 45, kind: 'table', label: '鱼货分拣台' },
          { id: 'pf-saber-truck', x: 625, y: 220, w: 76, h: 145, kind: 'vehicle', label: 'Saber 货车（勿开）' },
          { id: 'pf-east-crates', x: 780, y: 215, w: 92, h: 55, kind: 'container', label: '可卡因货箱' },
          { id: 'pf-pier-w', x: 350, y: 95, w: 170, h: 55, kind: 'cover', label: '北侧木栈码头' },
          { id: 'pf-pier-e', x: 760, y: 95, w: 165, h: 55, kind: 'cover', label: '东侧装船栈桥' },
        ],
      },
      {
        id: '2f',
        label: '2F 西主楼红光办公室 · 1886 保险箱与黄金 KZ-59',
        width: 1100,
        height: 700,
        zones: [
          { id: 'pf-2f-office', label: '2F 帮派红光主办公室（黄金 KZ-59 / Elite 腕表 / 1886 保险箱）', x: 280, y: 170, w: 325, h: 220, kind: 'restricted' },
          { id: 'pf-2f-balcony', label: '2F 北侧临水观景廊道', x: 280, y: 115, w: 325, h: 55, kind: 'outdoor' },
        ],
        walls: [
          [280, 170, 605, 170],
          [605, 170, 605, 390],
          [280, 390, 605, 390],
          [280, 170, 280, 390],
          // Partition separating stairwell and inner safe office
          [435, 170, 435, 315],
        ],
        doors: [
          { x1: 435, y1: 315, x2: 435, y2: 365 }, // Office doorway from stairwell landing
          { x1: 340, y1: 170, x2: 385, y2: 170 }, // Balcony door
        ],
        obstacles: [
          { id: 'pf-2f-desk', x: 470, y: 225, w: 95, h: 48, kind: 'table', label: '副手桌（腕表+黄金AK）' },
          { id: 'pf-2f-couch', x: 310, y: 215, w: 85, h: 38, kind: 'cover', label: '沙发休息角' },
        ],
      },
    ],
    pois: [
      { id: 'pf-west-gap', floor: '1f', type: 'entry', x: 45, y: 240, label: '西侧围栏缺口' },
      { id: 'pf-pc-code', floor: '1f', type: 'security_panel', x: 460, y: 280, label: '1F 中央电脑（密码 1886）' },
      { id: 'pf-gl-rack', floor: '1f', type: 'loot_weapon', x: 545, y: 220, label: '免费榴弹发射器' },
      { id: 'pf-stairs-1f', floor: '1f', type: 'stairs', x: 555, y: 340, label: '室内木梯上 2F' },
      { id: 'pf-stairs-2f', floor: '2f', type: 'stairs', x: 555, y: 340, label: '返回 1F 主楼' },
      { id: 'pf-gold-ak', floor: '2f', type: 'loot_weapon', x: 505, y: 250, label: 'La Polilla Negra KZ-59 黄金步枪' },
      { id: 'pf-watch', floor: '2f', type: 'loot_valuable', x: 545, y: 250, label: "Crowex Octane 'Elite' 腕表" },
      { id: 'pf-safe', floor: '2f', type: 'safe', x: 330, y: 345, label: '2F 壁挂保险箱 (1886)' },
      { id: 'pf-east-loot', floor: '1f', type: 'loot_valuable', x: 865, y: 265, label: '东货仓与货车可卡因' },
      { id: 'pf-car-exit', floor: '1f', type: 'vehicle_extract', x: 140, y: 72, label: 'Ockola Way 撤离车' },
    ],
    enemies: [
      { id: 'pf-e1', label: '西侧拱棚哨兵 #1', floor: '1f', x: 225, y: 245, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'pf-e2', label: '北侧木栈码头哨兵 #2', floor: '1f', x: 425, y: 125, facingDeg: 270, fovDeg: 65, fovRadius: 120, patrolPath: [[360, 125], [495, 125]], role: 'patrol' },
      { id: 'pf-e3', label: '西主楼 1F 巡逻 #3', floor: '1f', x: 365, y: 240, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'pf-e4', label: '2F 红光室双哨 #4', floor: '2f', x: 485, y: 305, facingDeg: 270, fovDeg: 65, fovRadius: 105, hasRadio: true, role: 'lieutenant' },
      { id: 'pf-e5', label: '2F 窗口看守 #5', floor: '2f', x: 375, y: 285, facingDeg: 0, fovDeg: 65, fovRadius: 105, role: 'guard' },
      { id: 'pf-e6', label: '南院垃圾箱哨兵 #6', floor: '1f', x: 470, y: 475, facingDeg: 180, fovDeg: 70, fovRadius: 125, patrolPath: [[360, 475], [585, 475]], hasRadio: true, role: 'patrol' },
      { id: 'pf-e7', label: 'Saber 货车装卸哨兵 #7', floor: '1f', x: 675, y: 410, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'pf-e8', label: '东货仓巡逻 #8', floor: '1f', x: 845, y: 320, facingDeg: 180, fovDeg: 65, fovRadius: 120, patrolPath: [[790, 320], [935, 320]], role: 'patrol' },
    ],
    routes: [
      {
        id: 'pf-silenced-full-raid',
        title: '西缺口潜入 + 1886 速开 + 东货仓满载流（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 消音步枪', '行李袋'],
        estimatedTimeSec: 465,
        summary:
          'Perfect Score（FsJA36k9Wd0）实录全流程：西侧围栏缺口入场清 #1/#2 → 进西主楼 1F 查电脑拿 1886 与榴弹炮 → 上 2F 红光室点杀双人拿黄金 KZ-59、Elite 腕表与 1886 保险箱 → 绕 Saber 货车清东货仓装满可卡因 → 原路西缺口驾车无声撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'FsJA36k9Wd0',
          author: 'Perfect Score',
          title: 'GTA 6 - Palmer Fishing Warehouse 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=FsJA36k9Wd0',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '从西侧围栏缺口潜入，沿北栈道清掉 #1、#2',
            tip: '把车停在 Ockola Way 西侧路边，钻过西侧围栏缺口，借白拱棚与木桩掩体消音点杀 #1，再绕至北侧木栈码头解决面朝水面的 #2。',
            path: [[140, 72], [25, 240], [45, 240], [225, 245], [225, 130], [425, 125]],
            targetEnemyIds: ['pf-e1', 'pf-e2'],
            targetPoiId: 'pf-west-gap',
            videoTimeSec: 22,
          },
          {
            step: 2,
            floor: '1f',
            action: 'disable_security',
            title: '潜入西主楼 1F，查中央电脑拿密码 1886 并顺手拿榴弹炮',
            tip: '从北侧码头木门潜入西主楼 1F，解决鱼货台旁守卫 #3，查看房间中央电脑屏幕获取保险箱密码 1886，随后在楼梯旁拾取免费榴弹发射器并上 2F。',
            path: [[425, 125], [445, 170], [365, 240], [460, 280], [545, 220], [555, 340]],
            targetEnemyIds: ['pf-e3'],
            targetPoiId: 'pf-pc-code',
            videoTimeSec: 99,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '2F 红光室速清双人，拿黄金 KZ-59、Elite 腕表与 1886 保险箱',
            tip: '上 2F 后趁两名守卫（#4、#5）交谈背身时连续消音爆头。先在办公桌拿走 La Polilla Negra KZ-59 黄金步枪与 Crowex Octane Elite 腕表，再输入 1886 开壁挂保险箱（约 $6,474），3 项 Key Valuables 至此全齐。',
            path: [[555, 340], [485, 305], [375, 285], [505, 250], [545, 250], [435, 340], [330, 345], [555, 340]],
            targetEnemyIds: ['pf-e4', 'pf-e5'],
            targetPoiId: 'pf-safe',
            videoTimeSec: 154,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '经南院垃圾箱绕过 Saber 货车，清东货仓装满可卡因（切勿开车）',
            tip: '下 1F 从南门出院，借双联垃圾箱掩体清掉巡逻兵 #6 与装卸口 #7；贴 Saber 白色货运卡车侧身钻进东货仓（切勿上车触发强行逃离机制），解决 #8 后扫空货仓与车厢内可卡因（总计 $18,000+）。',
            path: [[555, 340], [445, 390], [470, 475], [675, 410], [725, 275], [845, 320], [865, 265]],
            targetEnemyIds: ['pf-e6', 'pf-e7', 'pf-e8'],
            targetPoiId: 'pf-east-loot',
            videoTimeSec: 275,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '沿南侧通道原路退回西侧缺口，驾车无声撤离',
            tip: '背满行李袋后从东货仓南卷帘门溜出，贴南侧围栏经垃圾箱一路潜回西侧围栏缺口，坐上停在 Ockola Way 路边的撤离车驶离即可达成 100% 完美潜行。',
            path: [[865, 265], [880, 390], [880, 515], [140, 515], [140, 240], [45, 240], [140, 72]],
            targetPoiId: 'pf-car-exit',
            videoTimeSec: 440,
          },
        ],
      },
      {
        id: 'pf-nonlethal-ghost',
        title: '零击杀全非致命 + 清白脱身流（实录验证）',
        style: 'melee_ghost',
        difficulty: 4,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 口哨引怪', '无需火器'],
        estimatedTimeSec: 551,
        summary:
          'LunarGaming（XA0-ngGPkPs）实录零击杀路线：全程不开枪，利用口哨与掩体逐个勒晕西主楼守卫，直取 2F 全部 3 件关键贵重品后直接从西缺口/水域无声脱身，拿满 Clean Getaway 与 Non-Lethal 奖励。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'XA0-ngGPkPs',
          author: 'LunarGaming',
          title: 'GTA 6 - Palmer Fishing Warehouse 100% Stealth Guide (All Valuables & No Kills)',
          url: 'https://www.youtube.com/watch?v=XA0-ngGPkPs',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'whistle_lure',
            title: '西侧缺口潜入，口哨引出并勒晕 #1 与 #3',
            tip: '不开火，在西侧白拱棚后用口哨将 #1 引至视线死角徒手勒晕，再贴墙溜进西主楼 1F 放倒 #3 并查看中央电脑密码 1886。',
            path: [[45, 240], [225, 245], [280, 248], [365, 240], [460, 280], [555, 340]],
            targetEnemyIds: ['pf-e1', 'pf-e3'],
            targetPoiId: 'pf-pc-code',
            videoTimeSec: 85,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '2F 逐一勒晕 #4、#5，速收黄金 AK、腕表与 1886 保险箱',
            tip: '上 2F 在楼梯转角用口哨分批拉出两名守卫勒晕，随后无压力拿齐黄金 KZ-59、Crowex Elite 腕表并开启 1886 保险箱。',
            path: [[555, 340], [485, 305], [375, 285], [505, 250], [330, 345], [555, 340]],
            targetEnemyIds: ['pf-e4', 'pf-e5'],
            targetPoiId: 'pf-safe',
            videoTimeSec: 265,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '避开东货仓重兵，从北栈道跳水或西缺口无声脱身',
            tip: '3 件核心贵重品全在 2F，拿到后可直接走 1F 北侧木栈道跳入沃森湾潜泳脱身（或原路出西缺口），零击杀锁定 Clean Getaway 奖励。',
            path: [[555, 340], [445, 170], [445, 80], [140, 72]],
            targetPoiId: 'pf-car-exit',
            videoTimeSec: 475,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Watson Bay Safehouse (沃森湾安全屋) — 1:1 from 2x45EOgHo5M + t0140s map
  // =========================================================================
  {
    id: 'lpn-watson-bay-safehouse',
    name: { zh: '沃森湾安全屋', en: 'Watson Bay Safehouse' },
    category: 'gang_hideout',
    faction: 'La Polilla Negra（黑蛾帮）',
    region: 'Watson Bay（沃森湾）',
    difficulty: 3,
    safeCode: '1819',
    rewards: [
      '2F 监控室大型保险箱（密码 1819，约 $6,000+ 现金）',
      'La Polilla Negra VF-G1 独特突击步枪（2F 东南窗边桌）',
      'B&G Ark Royal Quantum 奢华腕表（2F 监控室三联屏桌）',
      'Canis Black Moth Kamacho 定制越野皮卡（1F 西侧未上锁车库）',
    ],
    summary:
      '按 Perfect Score（2x45EOgHo5M）实录与游戏内暂停平面图（t=140s）1:1 精确复原：沃森湾临水两层高脚木屋别墅，西侧濒临海湾，配有前院石墙铁门、后院泳池与西侧独立车库。从东南林地绕过正门清掉门哨，借前院白皮卡掩体沿东侧爬入 2F 绿色百叶窗直抵东南房拿 VF-G1 步枪，再入东北监控室拿 Quantum 腕表、查右侧电脑得密码 1819 开保险箱并扫空可卡因，最后经后院烧烤露台下泳池清掉泳池守卫，开走西侧车库里的 Black Moth Kamacho 无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 庭院车道 · 后院泳池与西侧车库',
        width: 1100,
        height: 700,
        zones: [
          { id: 'wb-water-w', label: '西侧沃森湾水域与林地边缘', x: 25, y: 25, w: 145, h: 650, kind: 'water' },
          { id: 'wb-pool-yard', label: '北侧后院泳池与红木棚区（下楼清哨）', x: 185, y: 45, w: 720, h: 175, kind: 'outdoor' },
          { id: 'wb-garage', label: '西侧独立车库（未上锁 · Black Moth Kamacho）', x: 215, y: 245, w: 175, h: 195, kind: 'restricted' },
          { id: 'wb-house-base', label: '主屋 1F 架空底层与东侧外楼梯', x: 390, y: 220, w: 430, h: 245, kind: 'indoor' },
          { id: 'wb-driveway', label: '南侧砂石前院车道（白色皮卡掩体）', x: 185, y: 465, w: 720, h: 135, kind: 'outdoor' },
          { id: 'wb-south-road', label: '南侧石墙铁门与外部丛林小路', x: 185, y: 600, w: 870, h: 75, kind: 'road' },
        ],
        walls: [
          // Perimeter stone wall & iron gate on south
          [185, 600, 520, 600],
          [630, 600, 905, 600],
          [905, 45, 905, 600],
          [185, 45, 905, 45],
          // West garage walls
          [215, 245, 390, 245],
          [390, 245, 390, 440],
          [215, 440, 390, 440],
          [215, 245, 215, 440],
          // Main house 1F footprint
          [390, 220, 820, 220],
          [820, 220, 820, 465],
          [390, 465, 820, 465],
        ],
        doors: [
          { x1: 520, y1: 600, x2: 630, y2: 600 }, // South main iron gate
          { x1: 255, y1: 440, x2: 350, y2: 440 }, // Garage white roll-up door (unlocked)
          { x1: 820, y1: 355, x2: 820, y2: 410 }, // East exterior veranda access
          { x1: 550, y1: 220, x2: 615, y2: 220 }, // North pool patio stairs
        ],
        obstacles: [
          { id: 'wb-pool', x: 435, y: 80, w: 230, h: 100, kind: 'lane', label: '后院泳池' },
          { id: 'wb-red-shed', x: 245, y: 95, w: 95, h: 85, kind: 'container', label: '红木工具棚' },
          { id: 'wb-white-pickup', x: 565, y: 500, w: 120, h: 52, kind: 'vehicle', label: '前院白皮卡掩体' },
          { id: 'wb-kamacho', x: 265, y: 280, w: 78, h: 125, kind: 'vehicle', label: 'Black Moth Kamacho' },
        ],
      },
      {
        id: '2f',
        label: '2F 临水主屋平面（1:1 实机地图 · 1819 保险箱）',
        width: 1100,
        height: 700,
        zones: [
          // Exact 1:1 layout from t0140s.jpg in-game map!
          { id: 'wb-2f-west-rooms', label: '2F 西翼三间连通起居室（西北/中/西南）', x: 260, y: 155, w: 175, h: 350, kind: 'indoor' },
          { id: 'wb-2f-hall', label: '2F 中央大厅与斜角隔断走廊', x: 435, y: 155, w: 195, h: 350, kind: 'indoor' },
          { id: 'wb-2f-cctv', label: '2F 东北监控室（三联屏 PC 1819 / Quantum 腕表 / 大型保险箱）', x: 630, y: 155, w: 205, h: 185, kind: 'restricted' },
          { id: 'wb-2f-rifle-room', label: '2F 东南百叶窗潜入房（VF-G1 独特突击步枪）', x: 630, y: 340, w: 205, h: 165, kind: 'restricted' },
          { id: 'wb-2f-bbq-deck', label: '2F 北侧户外烧烤露台（下泳池撤离通道）', x: 435, y: 75, w: 400, h: 80, kind: 'outdoor' },
        ],
        walls: [
          // Outer shell matching t0140s.jpg
          [260, 155, 835, 155],
          [835, 155, 835, 505],
          [260, 505, 835, 505],
          [260, 155, 260, 505],
          // West wing vertical partition + 3 rooms
          [435, 155, 435, 505],
          [260, 270, 435, 270],
          [260, 385, 435, 385],
          // East wing partition (CCTV north / Rifle room south)
          [630, 155, 630, 505],
          [630, 340, 835, 340],
          // Central angled partition observed in t0140s.jpg
          [515, 240, 575, 285],
        ],
        doors: [
          { x1: 835, y1: 405, x2: 835, y2: 455 }, // SE green-shuttered window climb-in!
          { x1: 630, y1: 395, x2: 630, y2: 445 }, // SE rifle room to central hall
          { x1: 630, y1: 235, x2: 630, y2: 285 }, // Central hall to NE CCTV/safe room
          { x1: 710, y1: 340, x2: 755, y2: 340 }, // Direct door between SE room & NE CCTV room
          { x1: 530, y1: 155, x2: 585, y2: 155 }, // Hall to north outdoor BBQ balcony
          { x1: 435, y1: 205, x2: 435, y2: 245 }, // West wing NW room door
          { x1: 435, y1: 315, x2: 435, y2: 355 }, // West wing mid room door
        ],
        obstacles: [
          { id: 'wb-cctv-desk', x: 675, y: 185, w: 125, h: 44, kind: 'table', label: '三联监控电脑桌 (1819)' },
          { id: 'wb-coke-table', x: 755, y: 265, w: 58, h: 48, kind: 'table', label: '可卡因桌' },
          { id: 'wb-rifle-table', x: 685, y: 420, w: 105, h: 44, kind: 'table', label: 'VF-G1 步枪桌' },
          { id: 'wb-bbq-grill', x: 690, y: 95, w: 95, h: 36, kind: 'cover', label: '露台烧烤炉' },
        ],
      },
    ],
    pois: [
      { id: 'wb-south-entry', floor: '1f', type: 'entry', x: 745, y: 615, label: '东南林地翻墙点' },
      { id: 'wb-window-climb', floor: '1f', type: 'stairs', x: 835, y: 382, label: '东侧外梯/绿百叶窗上 2F' },
      { id: 'wb-window-2f', floor: '2f', type: 'entry', x: 835, y: 430, label: '2F 东南绿百叶窗入口' },
      { id: 'wb-vfg1', floor: '2f', type: 'loot_weapon', x: 735, y: 442, label: 'La Polilla Negra VF-G1 突击步枪' },
      { id: 'wb-watch', floor: '2f', type: 'loot_valuable', x: 710, y: 207, label: 'B&G Ark Royal Quantum 腕表' },
      { id: 'wb-pc-code', floor: '2f', type: 'security_panel', x: 770, y: 207, label: '右侧监控 PC（密码 1819）' },
      { id: 'wb-safe', floor: '2f', type: 'safe', x: 655, y: 185, label: '2F 监控室保险箱 (1819)' },
      { id: 'wb-balcony-stairs', floor: '2f', type: 'stairs', x: 558, y: 115, label: '北侧烧烤露台下泳池' },
      { id: 'wb-garage-car', floor: '1f', type: 'vehicle_extract', x: 304, y: 342, label: 'Canis Black Moth Kamacho' },
    ],
    enemies: [
      { id: 'wb-e1', label: '正门石墙哨兵 #1', floor: '1f', x: 655, y: 585, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'wb-e2', label: '前院白皮卡巡逻 #2', floor: '1f', x: 475, y: 525, facingDeg: 0, fovDeg: 65, fovRadius: 120, patrolPath: [[380, 525], [545, 525]], role: 'patrol' },
      { id: 'wb-e3', label: '东侧走廊守卫 #3', floor: '1f', x: 845, y: 445, facingDeg: 180, fovDeg: 60, fovRadius: 105, role: 'guard' },
      { id: 'wb-e4', label: '2F 中央大厅巡逻 #4', floor: '2f', x: 520, y: 345, facingDeg: 0, fovDeg: 65, fovRadius: 115, patrolPath: [[520, 220], [520, 440]], hasRadio: true, role: 'patrol' },
      { id: 'wb-e5', label: '2F 监控室头目 #5', floor: '2f', x: 710, y: 265, facingDeg: 270, fovDeg: 65, fovRadius: 105, hasRadio: true, role: 'lieutenant' },
      { id: 'wb-e6', label: '北侧泳池看守 #6', floor: '1f', x: 560, y: 185, facingDeg: 270, fovDeg: 65, fovRadius: 120, patrolPath: [[445, 185], [665, 185]], role: 'patrol' },
    ],
    routes: [
      {
        id: 'wb-window-stealth-kamacho',
        title: '东南百叶窗翻入 + 1819 保险箱 + 车库越野撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '徒手背刺'],
        estimatedTimeSec: 246,
        summary:
          'Perfect Score（2x45EOgHo5M）实录 4 分钟速通全收集：林地绕过正门清门哨 → 借白皮卡掩体沿东侧翻进 2F 绿百叶窗拿 VF-G1 步枪 → 进东北监控室拿 Quantum 腕表与密码 1819 开保险箱 → 经北侧烧烤露台下泳池清掉泳池守卫 → 开西侧车库 Black Moth Kamacho 无声驶离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '2x45EOgHo5M',
          author: 'Perfect Score',
          title: 'GTA 6 - Watson Bay Safehouse 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=2x45EOgHo5M',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'melee_kill',
            title: '东南林地潜近铁门解决 #1，借白皮卡绕至东侧攀上 2F 窗台',
            tip: '沿南侧林地蹲伏贴近石墙，背刺解决正门铁门哨兵 #1；借前院白色皮卡躲开 #2 视线，绕到主屋东侧避开/解决 #3，沿外廊爬上 2F 绿色百叶窗。',
            path: [[745, 615], [655, 585], [610, 520], [845, 485], [845, 445], [835, 382]],
            targetEnemyIds: ['wb-e1', 'wb-e3'],
            targetPoiId: 'wb-window-climb',
            videoTimeSec: 40,
          },
          {
            step: 2,
            floor: '2f',
            action: 'loot',
            title: '翻入 2F 东南绿百叶窗，拿取 La Polilla Negra VF-G1 独特步枪',
            tip: '直接从绿色百叶窗翻入 2F 东南房间，在窗边桌子上拾取散落现金与 La Polilla Negra VF-G1 独特突击步枪。',
            path: [[835, 430], [735, 442]],
            targetPoiId: 'wb-vfg1',
            videoTimeSec: 130,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '进东北监控室清 #5，拿 Quantum 腕表并输入 1819 开大保险箱',
            tip: '推门进入相邻的东北监控室，无声解决 #5（留意走廊巡逻 #4），在三联屏桌面拿 B&G Ark Royal Quantum 腕表并查看右侧电脑解锁密码 1819；输入 1819 开启旁侧大型保险箱并扫空相邻桌面可卡因。',
            path: [[735, 442], [732, 340], [710, 265], [710, 207], [770, 207], [655, 185]],
            targetEnemyIds: ['wb-e5'],
            targetPoiId: 'wb-safe',
            videoTimeSec: 160,
          },
          {
            step: 4,
            floor: '2f',
            action: 'move',
            title: '穿过中央大厅出北侧烧烤露台，下外梯直奔后院泳池',
            tip: '从监控室西门出中央大厅（必要时消音解决 #4），推开北门步出户外烧烤露台，沿露台楼梯下至 1F 泳池区。',
            path: [[655, 185], [630, 260], [520, 345], [558, 155], [558, 115]],
            targetEnemyIds: ['wb-e4'],
            targetPoiId: 'wb-balcony-stairs',
            videoTimeSec: 190,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '绕红木棚放倒泳池守卫 #6，开走西侧车库 Black Moth Kamacho',
            tip: '下至 1F 后借红木工具棚掩体解决泳池旁看守 #6，径直推开西侧未上锁的白色车库门，坐上 Canis Black Moth Kamacho 越野皮卡撞开/驶出南铁门无声撤离。',
            path: [[580, 220], [560, 185], [370, 160], [304, 455], [304, 342], [304, 485], [575, 570], [575, 645]],
            targetEnemyIds: ['wb-e6'],
            targetPoiId: 'wb-garage-car',
            videoTimeSec: 220,
          },
        ],
      },
      {
        id: 'wb-easiest-stealth',
        title: '全收集最简保姆潜行流（实录验证）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪或近战勒晕'],
        estimatedTimeSec: 426,
        summary:
          'LeprinceAce（UiituM3D8JQ）实录最稳妥新手潜行流：逐步清理庭院与 2F 守卫，稳定收齐 VF-G1 步枪、Quantum 腕表、1819 保险箱与 Black Moth Kamacho，零翻车完成 100% 清点。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'UiituM3D8JQ',
          author: 'LeprinceAce',
          title: 'GTA 6 Watson Bay Safehouse Easiest Stealth Guide, 100% Completion All Valuables',
          url: 'https://www.youtube.com/watch?v=UiituM3D8JQ',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '林地绕进前院清 #1、#2，沿外梯稳步上 2F',
            tip: '逐个放倒前院守卫 #1、#2 以确保撤离路线绝对安全，再经东侧走廊进入 2F。',
            path: [[745, 615], [655, 585], [475, 525], [835, 382]],
            targetEnemyIds: ['wb-e1', 'wb-e2'],
            videoTimeSec: 70,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '2F 逐房清理，收齐 VF-G1、Quantum 腕表与 1819 保险箱',
            tip: '先拿东南房 VF-G1，再进监控室放倒 #5 拿腕表并输入 1819 开保险箱。',
            path: [[835, 430], [735, 442], [732, 340], [710, 207], [655, 185]],
            targetEnemyIds: ['wb-e4', 'wb-e5'],
            targetPoiId: 'wb-safe',
            videoTimeSec: 215,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '下楼进西侧车库，开走 Black Moth Kamacho 完美离场',
            tip: '前院已清空，直接进入西侧车库开走 Canis Black Moth Kamacho 即可。',
            path: [[580, 220], [560, 185], [304, 455], [304, 342], [575, 645]],
            targetEnemyIds: ['wb-e6'],
            targetPoiId: 'wb-garage-car',
            videoTimeSec: 360,
          },
        ],
      },
    ],
  },
];
