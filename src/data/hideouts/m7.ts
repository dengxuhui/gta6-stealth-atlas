import type { TacticalLocation } from '../../types/tactical';

export const M7_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. Nova Auto Junkyard / M7 Compound (诺瓦废车场 / M7 基地) — 1:1 from iwfeMTYvcRk
  // =========================================================================
  {
    id: 'm7-nova-auto-junkyard',
    name: { zh: '诺瓦废车场 / M7 基地', en: 'Nova Auto Junkyard' },
    category: 'gang_hideout',
    faction: 'M7',
    region: 'Hamlet（哈姆雷特）',
    difficulty: 3,
    safeCode: '7777',
    rewards: [
      '黄色办公楼保险箱（密码 7777，墙面涂鸦与车牌同号，约 $6,848+ 现金）',
      'Marabunta Grande KZ-59 独特突击步枪（北侧铁皮雨棚武器箱）',
      'Albany Teniente Manana 定制敞篷低底盘车（正门涂鸦车位）',
      '办公楼冰毒包裹、散落现金（总计约 $14,118+）与砍刀',
    ],
    summary:
      '按 Perfect Score（iwfeMTYvcRk）实录与小地图 1:1 复原：位于哈姆雷特东侧（Layin\' Ink 纹身店旁）的围墙废车场。踩东侧围墙外垃圾箱翻入，先潜入北侧铁皮雨棚清掉扎堆帮众、打开武器箱拿 Marabunta Grande KZ-59 步枪；再沿废弃校车与碎石掩体绕至西侧黄色办公楼，清敌后输入 7777 开保险箱触发 Stealth Bonus 并扫空冰毒与现金；最后直奔正门涂鸦车位开走 Albany Teniente Manana 低底盘车无声驶离。',
    floors: [
      {
        id: '1f',
        label: '1F 诺瓦废车场全区 · 北雨棚、西办公楼与正门车位',
        width: 1100,
        height: 700,
        zones: [
          { id: 'nj-road-s', label: '南侧哈姆雷特主路（Layin\' Ink 纹身店方向）', x: 35, y: 585, w: 1030, h: 85, kind: 'road' },
          { id: 'nj-north-awning', label: '北侧铁皮雨棚与修车棚（KZ-59 武器箱）', x: 340, y: 75, w: 560, h: 175, kind: 'restricted' },
          { id: 'nj-tool-booth', label: '东北角暗工具间（贴墙潜伏位）', x: 900, y: 75, w: 135, h: 175, kind: 'indoor' },
          { id: 'nj-scrap-yard', label: '中央废车堆与集装箱掩体区', x: 340, y: 250, w: 695, h: 310, kind: 'outdoor' },
          { id: 'nj-yellow-office', label: '西侧黄色办公楼（7777 保险箱 / 冰毒与现金）', x: 75, y: 120, w: 235, h: 250, kind: 'restricted' },
          { id: 'nj-garage-bay', label: '西南正门涂鸦车位（Albany Teniente Manana）', x: 75, y: 390, w: 235, h: 170, kind: 'indoor' },
        ],
        walls: [
          // Compound perimeter concrete wall
          [75, 75, 1035, 75],
          [1035, 75, 1035, 560],
          [75, 560, 1035, 560],
          [75, 75, 75, 560],
          // Yellow office building (west)
          [75, 120, 310, 120],
          [310, 120, 310, 370],
          [75, 370, 310, 370],
          // Office internal partition
          [75, 245, 310, 245],
          // North-east tool booth
          [900, 75, 900, 250],
          [900, 250, 1035, 250],
          // South-west graffiti garage bay walls
          [75, 390, 310, 390],
          [310, 390, 310, 560],
        ],
        doors: [
          { x1: 1035, y1: 270, x2: 1035, y2: 330 }, // East perimeter wall dumpster climb-over!
          { x1: 900, y1: 155, x2: 900, y2: 205 }, // Tool booth doorway
          { x1: 310, y1: 175, x2: 310, y2: 220 }, // Yellow office north/side entry door
          { x1: 185, y1: 245, x2: 235, y2: 245 }, // Office internal door to safe/meth room
          { x1: 310, y1: 435, x2: 310, y2: 520 }, // Graffiti garage open bay
          { x1: 345, y1: 560, x2: 455, y2: 560 }, // South main sliding compound gate
        ],
        obstacles: [
          { id: 'nj-dumpster-e', x: 1045, y: 275, w: 36, h: 52, kind: 'cover', label: '翻墙垃圾箱' },
          { id: 'nj-green-car', x: 765, y: 275, w: 105, h: 48, kind: 'vehicle', label: '绿色低底盘掩体' },
          { id: 'nj-blue-cont', x: 560, y: 280, w: 115, h: 58, kind: 'container', label: '蓝色集装箱' },
          { id: 'nj-blocks', x: 425, y: 345, w: 85, h: 70, kind: 'cover', label: '混凝土石块堆' },
          { id: 'nj-school-bus', x: 355, y: 185, w: 58, h: 130, kind: 'vehicle', label: '废旧黄校车' },
          { id: 'nj-oil-drums', x: 650, y: 120, w: 72, h: 48, kind: 'container', label: '雨棚蓝油桶' },
          { id: 'nj-manana', x: 135, y: 445, w: 120, h: 56, kind: 'vehicle', label: 'Teniente Manana' },
          { id: 'nj-safe-desk', x: 120, y: 285, w: 85, h: 44, kind: 'table', label: '冰毒/现金桌' },
        ],
      },
    ],
    pois: [
      { id: 'nj-east-climb', floor: '1f', type: 'entry', x: 1035, y: 300, label: '东墙外垃圾箱翻入点' },
      { id: 'nj-kz59', floor: '1f', type: 'loot_weapon', x: 545, y: 135, label: 'Marabunta Grande KZ-59 武器箱' },
      { id: 'nj-safe', floor: '1f', type: 'safe', x: 130, y: 165, label: '黄色办公楼保险箱 (7777)' },
      { id: 'nj-meth-loot', floor: '1f', type: 'loot_valuable', x: 162, y: 305, label: '冰毒包裹与现金桌' },
      { id: 'nj-manana-poi', floor: '1f', type: 'vehicle_extract', x: 195, y: 472, label: 'Albany Teniente Manana (车牌 7777)' },
      { id: 'nj-main-gate', floor: '1f', type: 'entry', x: 400, y: 560, label: '废车场南侧主铁门' },
    ],
    enemies: [
      { id: 'nj-e1', label: '东侧废车巡逻 #1', floor: '1f', x: 895, y: 360, facingDeg: 180, fovDeg: 65, fovRadius: 115, patrolPath: [[820, 360], [965, 360]], role: 'patrol' },
      { id: 'nj-e2', label: '北雨棚扎堆帮众 #2', floor: '1f', x: 645, y: 190, facingDeg: 180, fovDeg: 70, fovRadius: 115, role: 'guard' },
      { id: 'nj-e3', label: '北雨棚油桶哨兵 #3', floor: '1f', x: 575, y: 185, facingDeg: 90, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'guard' },
      { id: 'nj-e4', label: '中院集装箱巡逻 #4', floor: '1f', x: 515, y: 390, facingDeg: 270, fovDeg: 65, fovRadius: 120, patrolPath: [[455, 440], [585, 365]], role: 'patrol' },
      { id: 'nj-e5', label: '黄色办公楼入口看守 #5', floor: '1f', x: 245, y: 195, facingDeg: 0, fovDeg: 65, fovRadius: 105, role: 'guard' },
      { id: 'nj-e6', label: '办公楼保险箱副手 #6', floor: '1f', x: 215, y: 295, facingDeg: 270, fovDeg: 65, fovRadius: 105, hasRadio: true, role: 'lieutenant' },
      { id: 'nj-e7', label: '正门铁门哨兵 #7', floor: '1f', x: 465, y: 525, facingDeg: 90, fovDeg: 70, fovRadius: 115, role: 'guard' },
    ],
    routes: [
      {
        id: 'nj-east-wall-stealth',
        title: '东墙垃圾箱翻入 + 7777 保险箱 + 低底盘车撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音军用手枪（Quarter Mile E55）'],
        estimatedTimeSec: 242,
        summary:
          'Perfect Score（iwfeMTYvcRk）实录 4 分钟全收集：东侧踩垃圾箱翻墙 → 借绿色低底盘车与蓝油桶速清北雨棚拿 KZ-59 步枪 → 绕混凝土堆与黄校车进西侧黄色办公楼开 7777 保险箱拿冰毒现金 → 坐正门涂鸦车位 Teniente Manana 开门驶离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'iwfeMTYvcRk',
          author: 'Perfect Score',
          title: 'GTA 6 - Nova Auto Junkyard 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=iwfeMTYvcRk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '踩东墙外垃圾箱翻入废车场，借暗工具间与绿车绕向北雨棚',
            tip: '在东侧围墙外踩上垃圾箱翻进废车场，切换消音手枪（Quarter Mile E55），先解决东侧巡逻 #1，借绿色低底盘车与东北工具间靠近北侧铁皮雨棚。',
            path: [[1060, 300], [1035, 300], [895, 360], [820, 260], [935, 180], [855, 180]],
            targetEnemyIds: ['nj-e1'],
            targetPoiId: 'nj-east-climb',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '消音速清北雨棚帮众 #2、#3，开箱拿 KZ-59 独特步枪',
            tip: '在北侧铁皮雨棚边缘趁帮众背身或交谈时连续消音爆头解决 #2、#3，打开雨棚北侧的黑色武器箱拾取 Marabunta Grande KZ-59 突击步枪。',
            path: [[855, 180], [645, 190], [575, 185], [545, 135]],
            targetEnemyIds: ['nj-e2', 'nj-e3'],
            targetPoiId: 'nj-kz59',
            videoTimeSec: 80,
          },
          {
            step: 3,
            floor: '1f',
            action: 'move',
            title: '借蓝集装箱、混凝土块与废校车掩体，潜向西侧黄色办公楼',
            tip: '贴蓝色集装箱与混凝土石块堆解决中院巡逻 #4，沿废旧黄校车西侧潜行至黄色办公楼侧门。',
            path: [[545, 135], [515, 390], [420, 320], [330, 198], [310, 198]],
            targetEnemyIds: ['nj-e4'],
            videoTimeSec: 125,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '清黄色办公楼双哨，输 7777 开保险箱并扫空冰毒现金',
            tip: '进门无声放倒 #5 与副手 #6，在北室保险箱输入 7777（墙面与目标车牌均标有 7777）拿走 $6,848+ 并弹出 Stealth Bonus，再到南室桌面扫光冰毒包裹与散落现金（总计 $14,118+）。',
            path: [[310, 198], [245, 195], [130, 165], [210, 245], [215, 295], [162, 305]],
            targetEnemyIds: ['nj-e5', 'nj-e6'],
            targetPoiId: 'nj-safe',
            videoTimeSec: 175,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '顺手解决门哨 #7，开走涂鸦车位 Albany Teniente Manana 撤离',
            tip: '背上行李袋出办公楼，解决正门铁门哨兵 #7 后步入西南涂鸦车位，坐上白色敞篷 Albany Teniente Manana，打开主铁门平稳驶出废车场即可 100% 潜行结算。',
            path: [[162, 305], [210, 245], [310, 198], [335, 475], [465, 525], [310, 475], [195, 472], [400, 560], [400, 635]],
            targetEnemyIds: ['nj-e7'],
            targetPoiId: 'nj-manana-poi',
            videoTimeSec: 225,
          },
        ],
      },
      {
        id: 'nj-trophy-tom-fast',
        title: '三件套速收潜行流（11.7 万播放实录验证）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 近战背刺'],
        estimatedTimeSec: 286,
        summary:
          'Trophy Tom（dYP_lbAaytw）高人气实录路线，严格按 0:00 KZ-59 步枪 → 2:16 保险箱 7777 → 3:28 载具撤离三段式推进，适合新手无压力速刷全部 3 项 Key Valuables。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'dYP_lbAaytw',
          author: 'Trophy Tom',
          title: 'GTA 6 - M7 Nova Auto Junkyard - All Key Valuables - Full Stealth Walkthrough',
          url: 'https://www.youtube.com/watch?v=dYP_lbAaytw',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'loot',
            title: '0:00 潜入北雨棚，先取 Key Valuable 1/3：KZ-59 突击步枪',
            tip: '从东侧翻入废车场直奔北侧铁皮雨棚，清理雨棚帮众后第一时间拿走 Marabunta Grande KZ-59。',
            path: [[1035, 300], [820, 260], [645, 190], [545, 135]],
            targetEnemyIds: ['nj-e2', 'nj-e3'],
            targetPoiId: 'nj-kz59',
            videoTimeSec: 5,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '2:16 潜入黄色办公楼，输入 7777 开启 Key Valuable 2/3 保险箱',
            tip: '视频 2:16 阶段：绕过中院进入黄色办公楼，放倒室内守卫后输入 7777 开保险箱。',
            path: [[545, 135], [420, 320], [310, 198], [130, 165]],
            targetEnemyIds: ['nj-e5', 'nj-e6'],
            targetPoiId: 'nj-safe',
            videoTimeSec: 136,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '3:28 取走 Key Valuable 3/3 目标载具并驶离废车场',
            tip: '视频 3:28 阶段：直奔正门车位夺取目标车辆，驶出南铁门完成全部收集。',
            path: [[130, 165], [310, 198], [310, 475], [195, 472], [400, 560], [400, 635]],
            targetPoiId: 'nj-manana-poi',
            videoTimeSec: 208,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. M7 Weed Grow (M7 大麻种植园) — 1:1 from 4PFGYe6w0Rw (LunarGaming No Kills)
  // =========================================================================
  {
    id: 'm7-weed-grow',
    name: { zh: 'M7 大麻种植园', en: 'M7 Weed Grow' },
    category: 'gang_hideout',
    faction: 'M7',
    region: 'Lummox County（拉莫克斯县 · 塔拉洛科湖东）',
    difficulty: 4,
    rewards: [
      '1号无密码保险箱（绿色主种植仓左侧办公室，直接撬开）',
      '2号无密码保险箱（北侧林地枣红色房车内，直接撬开）',
      'Marabunta Grande Type 9 独特冲锋枪（主种植仓后办公室防弹衣旁）',
      'Albany Verdant Buccaneer 定制绿色肌肉车（中院泥地停车场）',
      '大麻包装桌与货仓额外货品（总价值 $17,600 - $36,200）',
    ],
    summary:
      '按 LunarGaming（4PFGYe6w0Rw）零击杀全收集实录 1:1 复原：位于米尔波特（Millport）以北、塔拉洛科湖东侧的偏远大麻农场，两只保险箱均无需密码（直接破拆/撬开）。全程不开枪，从东侧无铁丝网绿布围栏翻入直达大型绿色主种植仓，扫桌拿大麻、进办公室撬 1 号保险箱并拿 Type 9 冲锋枪；随后经中院潜入储藏棚勒晕守卫收货，先把装满的行李袋塞进绿色 Verdant Buccaneer 后备箱，再贴北侧树林摸进枣红色房车撬 2 号保险箱，最后返回驾车冲过土坡无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 大麻种植园全区 · 绿主仓、中院储藏棚与北侧房车',
        width: 1100,
        height: 700,
        zones: [
          { id: 'wg-woods-n', label: '北侧密林与枣红色房车营地（2号无密码保险箱）', x: 55, y: 45, w: 990, h: 175, kind: 'grass' },
          { id: 'wg-rv-interior', label: '枣红色房车内部（狭长单通道 · 2号保险箱）', x: 225, y: 80, w: 205, h: 68, kind: 'restricted' },
          { id: 'wg-storage-barn', label: '西侧开放式绿铁皮储藏棚（额外大麻货架）', x: 75, y: 245, w: 225, h: 205, kind: 'indoor' },
          { id: 'wg-dirt-yard', label: '中央泥地大院（绿色 Verdant Buccaneer 与蓝皮卡）', x: 300, y: 220, w: 345, h: 365, kind: 'outdoor' },
          { id: 'wg-main-warehouse', label: '东侧绿色主种植大仓（照明大麻桌 / Type 9 冲锋枪 / 1号保险箱）', x: 645, y: 245, w: 365, h: 325, kind: 'restricted' },
          { id: 'wg-south-exit', label: '南侧低矮土坡与出口土路（驾车翻坡撤离）', x: 55, y: 585, w: 990, h: 85, kind: 'road' },
        ],
        walls: [
          // Compound perimeter fence (unbarbed green tarp section on east y: 290..350)
          [55, 45, 1045, 45],
          [1045, 45, 1045, 290],
          [1045, 350, 1045, 585],
          [55, 585, 380, 585],
          [500, 585, 1045, 585],
          [55, 45, 55, 585],
          // East Main Green Warehouse (rectangular interior matching dense_minimap_grid.jpg)
          [645, 245, 1010, 245],
          [1010, 245, 1010, 570],
          [645, 570, 1010, 570],
          [645, 245, 645, 570],
          // Warehouse back offices (south/east end: left office = safe 1, back office = Type 9 SMG)
          [645, 445, 1010, 445],
          [825, 445, 825, 570],
          // West Storage Barn
          [75, 245, 300, 245],
          [300, 245, 300, 450],
          [75, 450, 300, 450],
          [75, 245, 75, 450],
          // Northern Maroon RV
          [225, 80, 430, 80],
          [430, 80, 430, 148],
          [225, 148, 430, 148],
          [225, 80, 225, 148],
        ],
        doors: [
          { x1: 1045, y1: 290, x2: 1045, y2: 350 }, // East unbarbed green tarp fence climb-over
          { x1: 1010, y1: 295, x2: 1010, y2: 345 }, // Main warehouse east dumpster side door
          { x1: 645, y1: 310, x2: 645, y2: 385 }, // Main warehouse west roll-up yard door
          { x1: 715, y1: 445, x2: 765, y2: 445 }, // Left office door (Safe #1)
          { x1: 895, y1: 445, x2: 945, y2: 445 }, // Back office door (Type 9 SMG)
          { x1: 300, y1: 315, x2: 300, y2: 390 }, // West storage barn wide doorway
          { x1: 365, y1: 148, x2: 405, y2: 148 }, // RV south side entry door
          { x1: 380, y1: 585, x2: 500, y2: 585 }, // South low dirt mound / gate exit
        ],
        obstacles: [
          { id: 'wg-grow-t1', x: 705, y: 280, w: 120, h: 46, kind: 'table', label: '照明大麻桌 A' },
          { id: 'wg-grow-t2', x: 855, y: 280, w: 120, h: 46, kind: 'table', label: '照明大麻桌 B' },
          { id: 'wg-ibc-tote', x: 675, y: 365, w: 72, h: 52, kind: 'container', label: '白色液箱/绿油桶掩体' },
          { id: 'wg-pallets', x: 205, y: 310, w: 58, h: 95, kind: 'cover', label: '木托盘堆' },
          { id: 'wg-blue-pickup', x: 425, y: 345, w: 98, h: 48, kind: 'vehicle', label: '中院蓝皮卡' },
          { id: 'wg-buccaneer', x: 430, y: 475, w: 112, h: 52, kind: 'vehicle', label: 'Verdant Buccaneer' },
          { id: 'wg-dirt-mound', x: 395, y: 545, w: 90, h: 35, kind: 'cover', label: '低矮土坡' },
          { id: 'wg-dumpster-e', x: 1014, y: 255, w: 26, h: 38, kind: 'cover', label: '仓外垃圾箱' },
        ],
      },
    ],
    pois: [
      { id: 'wg-fence-climb', floor: '1f', type: 'entry', x: 1045, y: 320, label: '东侧无铁丝网绿围栏翻入点' },
      { id: 'wg-weed-tables', floor: '1f', type: 'loot_valuable', x: 765, y: 303, label: '主仓照明大麻包装桌' },
      { id: 'wg-safe-wh', floor: '1f', type: 'safe', x: 695, y: 515, label: '1号无密码保险箱（主仓左办公间）' },
      { id: 'wg-type9-smg', floor: '1f', type: 'loot_weapon', x: 945, y: 515, label: 'Marabunta Grande Type 9 冲锋枪' },
      { id: 'wg-barn-loot', floor: '1f', type: 'loot_valuable', x: 135, y: 350, label: '西储藏棚大麻货架' },
      { id: 'wg-buccaneer-poi', floor: '1f', type: 'vehicle_extract', x: 485, y: 500, label: 'Albany Verdant Buccaneer（可装后备箱）' },
      { id: 'wg-safe-rv', floor: '1f', type: 'safe', x: 265, y: 112, label: '2号无密码保险箱（北侧房车内）' },
    ],
    enemies: [
      { id: 'wg-e1', label: '主仓卷帘门守卫 #1', floor: '1f', x: 625, y: 345, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'wg-e2', label: '主仓门口交谈哨兵 #2', floor: '1f', x: 585, y: 375, facingDeg: 0, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'guard' },
      { id: 'wg-e3', label: '西储藏棚守卫 #3', floor: '1f', x: 255, y: 365, facingDeg: 0, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'wg-e4', label: '西储藏棚巡逻 #4', floor: '1f', x: 185, y: 280, facingDeg: 90, fovDeg: 65, fovRadius: 110, patrolPath: [[145, 280], [265, 280]], role: 'patrol' },
      { id: 'wg-e5', label: '中院泥地巡逻 #5', floor: '1f', x: 475, y: 285, facingDeg: 270, fovDeg: 70, fovRadius: 125, patrolPath: [[360, 285], [565, 285]], hasRadio: true, role: 'patrol' },
      { id: 'wg-e6', label: '北侧房车哨兵 #6', floor: '1f', x: 465, y: 155, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'lookout' },
      { id: 'wg-e7', label: '北林地巡逻 #7', floor: '1f', x: 265, y: 185, facingDeg: 0, fovDeg: 65, fovRadius: 115, patrolPath: [[180, 185], [355, 185]], role: 'patrol' },
    ],
    routes: [
      {
        id: 'wg-nokills-full-loot',
        title: '零击杀全非致命 + 后备箱转运流（实录 1:1 复原）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手非致命勒晕', '无需火器'],
        estimatedTimeSec: 340,
        summary:
          'LunarGaming（4PFGYe6w0Rw）实录 100% 零击杀流程：翻东侧绿围栏进主仓拿大麻、Type 9 冲锋枪与 1 号无密码保险箱 → 借白色液箱溜出中院勒晕西储藏棚双哨收货 → 将行李袋存入绿色 Verdant Buccaneer 后备箱 → 贴林地摸进北侧枣红色房车撬 2 号保险箱 → 驾车驶离，锁满 Non-Lethal + Undetected + Professional 三重奖励。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '4PFGYe6w0Rw',
          author: 'LunarGaming',
          title: 'GTA 6 - M7 Weed Grow 100% Stealth Guide (All Valuables & No Kills)',
          url: 'https://www.youtube.com/watch?v=4PFGYe6w0Rw',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '翻越东侧无铁丝网绿围栏，潜入绿色主种植大仓',
            tip: '从东侧林地贴近围栏，直接翻过无铁丝网的绿色帆布围栏段，蹲伏绕过仓外垃圾箱从侧门潜入大型绿色主种植仓。',
            path: [[1075, 320], [1045, 320], [1010, 320], [920, 320]],
            targetPoiId: 'wg-fence-climb',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '主仓搜照明大麻桌，撬 1 号无密码保险箱并拿 Type 9 冲锋枪',
            tip: '趁仓内无人先扫空照明桌上的大麻包裹（每捆 +$400），进入南侧左办公室直接撬开 1 号保险箱（无需密码），再进相邻后办公室防弹衣旁拾取 Marabunta Grande Type 9 独特冲锋枪。',
            path: [[920, 320], [765, 303], [740, 445], [695, 515], [740, 445], [920, 445], [945, 515]],
            targetPoiId: 'wg-safe-wh',
            videoTimeSec: 50,
          },
          {
            step: 3,
            floor: '1f',
            action: 'melee_kill',
            title: '借白色液箱绕过/勒晕卷帘门哨兵，潜入西储藏棚非致命放倒 #3、#4',
            tip: '蹲在主仓西门白色液箱与绿油桶后观察卷帘门双哨（#1、#2）动向，放倒落单者后贴蓝皮卡穿越中院潜入西侧开放储藏棚，利用木托盘逐一勒晕 #3、#4 并收走棚内额外大麻。',
            path: [[945, 515], [920, 445], [710, 390], [645, 345], [625, 345], [460, 395], [300, 355], [255, 365], [185, 280], [135, 350]],
            targetEnemyIds: ['wg-e1', 'wg-e3', 'wg-e4'],
            targetPoiId: 'wg-barn-loot',
            videoTimeSec: 110,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '将沉重战利品袋存入绿色 Verdant Buccaneer 后备箱，轻装绕向北侧房车',
            tip: '走到中院停放的定制绿色 Albany Verdant Buccaneer 车尾，打开后备箱把满载的行李袋存入车内以腾出容量，随后贴北侧灌木树林悄悄摸向枣红色房车。',
            path: [[135, 350], [300, 355], [485, 500], [565, 420], [565, 195], [435, 170]],
            targetPoiId: 'wg-buccaneer-poi',
            videoTimeSec: 220,
          },
          {
            step: 5,
            floor: '1f',
            action: 'crack_safe',
            title: '溜进北侧枣红色房车，撬开 2 号无密码保险箱',
            tip: '避开/勒晕房车外哨兵 #6，从房车南侧车门钻入狭长车厢，直接撬开前端的 2 号小型保险箱（无需密码），4 项核心贵重品至此齐备。',
            path: [[435, 170], [385, 148], [265, 112], [385, 148]],
            targetPoiId: 'wg-safe-rv',
            videoTimeSec: 270,
          },
          {
            step: 6,
            floor: '1f',
            action: 'extract',
            title: '借灌木林折返中院，驾驶 Verdant Buccaneer 冲过南土坡撤离',
            tip: '出房车沿灌木丛迅速折返中院坐上绿色 Albany Verdant Buccaneer，直接驶过南侧低矮土坡与出口土路无声脱身，解锁三项满额潜行奖金。',
            path: [[385, 148], [345, 230], [485, 500], [440, 585], [440, 645]],
            targetPoiId: 'wg-buccaneer-poi',
            videoTimeSec: 320,
          },
        ],
      },
      {
        id: 'wg-north-rv-first',
        title: '北侧房车起手 + 消音清场顺扫流（13.5 万播放实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 消音步枪'],
        estimatedTimeSec: 759,
        summary:
          'Perfect Score（lVl4y3Mnex0）13.5 万播放实录路线：由北向南单向推进——先翻北侧无铁丝网围栏直撬房车 2 号箱，再沿树线南下清主仓拿 Type 9 冲锋枪与 1 号箱，最后装车驾 Verdant Buccaneer 翻土坡撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'lVl4y3Mnex0',
          author: 'Perfect Score',
          title: 'GTA 6 - M7 Weed Grow 100% Stealth Raid (Safes & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=lVl4y3Mnex0',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'crack_safe',
            title: 'Step 1：翻北围栏清房车哨兵 #6/#7，先撬房车无密码保险箱',
            tip: '从北侧无铁丝网段翻入，消音解决房车旁 #6、#7 后进入枣红色房车撬开第一只保险箱。',
            path: [[180, 65], [265, 185], [465, 155], [385, 148], [265, 112]],
            targetEnemyIds: ['wg-e6', 'wg-e7'],
            targetPoiId: 'wg-safe-rv',
            videoTimeSec: 95,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: 'Step 2：沿东侧树线南下进绿色主仓，拿 Type 9 冲锋枪并撬 1 号保险箱',
            tip: '沿林地边缘接近东侧大绿仓，清掉门口守卫 #1、#2 后入仓取走 Type 9 冲锋枪与左办公间保险箱。',
            path: [[385, 148], [625, 220], [625, 345], [645, 345], [945, 515], [695, 515]],
            targetEnemyIds: ['wg-e1', 'wg-e2'],
            targetPoiId: 'wg-type9-smg',
            videoTimeSec: 340,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: 'Step 3：扫空照明桌大麻装入后备箱，开 Verdant Buccaneer 翻南土坡撤离',
            tip: '收齐主仓大麻桌与院外货车大麻，装入绿色 Verdant Buccaneer 后备箱后翻过南侧低矮土坡完美撤离。',
            path: [[695, 515], [765, 303], [645, 345], [485, 500], [440, 585], [440, 645]],
            targetPoiId: 'wg-buccaneer-poi',
            videoTimeSec: 620,
          },
        ],
      },
    ],
  },
];
