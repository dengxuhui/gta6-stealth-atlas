import type { TacticalLocation } from '../../types/tactical';

export const SAN4SAN_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. La Perle Trap House (拉佩尔毒屋) — 1:1 Reconstructed from zJHA0JeDx4o
  // =========================================================================
  {
    id: 's4s-la-perle-trap-house',
    name: { zh: '拉佩尔毒屋', en: 'La Perle Trap House' },
    category: 'gang_hideout',
    faction: 'San4San（三四帮）',
    region: 'La Perle（拉佩尔 · 罪恶城）',
    difficulty: 3,
    rewards: [
      'Wortham Chromium W-10 独特冲锋枪（卧室床尾武器箱）',
      'Pegassi Charred Toros 定制 SUV（前院车道，未上锁无追踪器）',
      '厨房白灶台前松动地砖暗格现金（约 $790，无保险箱勿找密码）',
      '厨房台面与客厅成堆可卡因砖、大麻与散落现金',
    ],
    summary:
      '按 Perfect Score（zJHA0JeDx4o）实录 1:1 复原：位于拉佩尔北区 NW 10th Ave 消防站旁的黄色单层平房（本点无保险箱）。从北侧后巷爬涂鸦楼梯溜进后门，借客厅门框与窗口消音/口哨清掉室内守卫与看门犬，再绕出院外清理前院车道哨兵；随后拿走卧室床尾 Chromium W-10 冲锋枪、掀开红橱柜灶台前松动地砖拿暗格现金，最后开走前院 Pegassi Charred Toros 无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 黄色毒屋平房 · 后巷楼梯与前院车道',
        width: 1100,
        height: 700,
        zones: [
          { id: 'lp-alley', label: '北侧后巷（潜入起点 · 涂鸦墙后楼梯）', x: 50, y: 30, w: 1000, h: 105, kind: 'outdoor' },
          { id: 'lp-bedroom', label: '西侧卧室（床尾 Chromium W-10 武器箱）', x: 140, y: 155, w: 255, h: 255, kind: 'restricted' },
          { id: 'lp-living', label: '中央客厅与餐厅（电视墙 / 餐桌现金与窗位）', x: 395, y: 155, w: 325, h: 255, kind: 'indoor' },
          { id: 'lp-kitchen', label: '东侧红橱柜厨房（灶台松动地砖暗格 + 可卡因）', x: 720, y: 155, w: 240, h: 255, kind: 'restricted' },
          { id: 'lp-front-yard', label: '南侧围栏前院与车道（Charred Toros 停放点）', x: 140, y: 410, w: 820, h: 165, kind: 'outdoor' },
          { id: 'lp-road', label: 'NW 10th Ave 街面（消防站旁撤离主路）', x: 50, y: 585, w: 1000, h: 85, kind: 'road' },
        ],
        walls: [
          // Main yellow bungalow outer shell
          [140, 155, 960, 155],
          [960, 155, 960, 410],
          [140, 410, 960, 410],
          [140, 155, 140, 410],
          // Internal partitions
          [395, 155, 395, 410],
          [720, 155, 720, 410],
          // Front yard chain-link fence
          [140, 410, 140, 575],
          [960, 410, 960, 575],
          [140, 575, 580, 575],
          [750, 575, 960, 575], // Driveway opening
        ],
        doors: [
          { x1: 530, y1: 155, x2: 575, y2: 155 }, // Rear graffiti stairs entrance
          { x1: 395, y1: 250, x2: 395, y2: 295 }, // Living room to bedroom
          { x1: 720, y1: 245, x2: 720, y2: 290 }, // Living room to kitchen
          { x1: 960, y1: 265, x2: 960, y2: 310, locked: true }, // Locked kitchen side entrance
          { x1: 525, y1: 410, x2: 575, y2: 410 }, // Front porch security gate door
        ],
        obstacles: [
          { id: 'lp-bed', x: 175, y: 210, w: 115, h: 95, kind: 'table', label: '双人床（W-10 箱）' },
          { id: 'lp-table', x: 460, y: 245, w: 105, h: 60, kind: 'table', label: '客厅餐桌（现金）' },
          { id: 'lp-tv', x: 655, y: 175, w: 45, h: 85, kind: 'cover', label: '电视柜' },
          { id: 'lp-sofa', x: 445, y: 345, w: 120, h: 42, kind: 'cover', label: '客厅沙发' },
          { id: 'lp-counter', x: 760, y: 175, w: 180, h: 42, kind: 'table', label: '红橱柜与白灶台' },
          { id: 'lp-toros', x: 645, y: 455, w: 110, h: 64, kind: 'vehicle', label: 'Charred Toros SUV' },
          { id: 'lp-yard-car', x: 280, y: 465, w: 96, h: 52, kind: 'vehicle', label: '院内旧轿车' },
        ],
      },
    ],
    pois: [
      { id: 'lp-rear-entry', floor: '1f', type: 'entry', x: 552, y: 120, label: '北侧涂鸦后楼梯入口' },
      { id: 'lp-smg', floor: '1f', type: 'loot_weapon', x: 255, y: 255, label: 'Chromium W-10 冲锋枪' },
      { id: 'lp-floor-stash', floor: '1f', type: 'loot_valuable', x: 855, y: 235, label: '灶台前松动地砖现金 (~$790)', note: '无保险箱，务必蹲下掀开白灶台前地砖' },
      { id: 'lp-coke-table', floor: '1f', type: 'loot_valuable', x: 510, y: 275, label: '客厅与厨房可卡因货品' },
      { id: 'lp-toros-poi', floor: '1f', type: 'vehicle_extract', x: 700, y: 488, label: 'Pegassi Charred Toros 撤离车' },
    ],
    enemies: [
      { id: 'lp-e1', label: '客厅电视旁守卫 #1', floor: '1f', x: 595, y: 265, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'lp-e2', label: '屋内看门犬/走廊巡逻 #2', floor: '1f', x: 485, y: 315, facingDeg: 270, fovDeg: 70, fovRadius: 105, patrolPath: [[435, 315], [610, 315]], role: 'patrol' },
      { id: 'lp-e3', label: '厨房看守 #3', floor: '1f', x: 815, y: 325, facingDeg: 270, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'guard' },
      { id: 'lp-e4', label: '卧室门廊头目 #4', floor: '1f', x: 330, y: 320, facingDeg: 0, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
      { id: 'lp-e5', label: '前院铁门哨兵 #5', floor: '1f', x: 465, y: 475, facingDeg: 90, fovDeg: 70, fovRadius: 120, role: 'lookout' },
      { id: 'lp-e6', label: '前院车道巡逻 #6', floor: '1f', x: 790, y: 485, facingDeg: 180, fovDeg: 65, fovRadius: 120, patrolPath: [[745, 445], [840, 520]], role: 'patrol' },
    ],
    routes: [
      {
        id: 'lp-rear-silenced-stealth',
        title: '后巷涂鸦门潜入 + 室内逐一引杀（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '行李袋'],
        estimatedTimeSec: 362,
        summary:
          'Perfect Score（zJHA0JeDx4o）全流程复原：北侧后巷爬涂鸦楼梯进后门 → 借客厅餐桌与窗口消音点杀室内守卫与看门犬 → 绕出院外清前院车道外围 → 扫空卧室 W-10 与厨房地砖暗格现金 → 开走 Charred Toros。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'zJHA0JeDx4o',
          author: 'Perfect Score',
          title: 'GTA 6 - La Perle Trap House 100% Stealth Raid (Unique Items & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=zJHA0JeDx4o',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '北侧后巷贴墙接近，爬涂鸦楼梯进后门',
            tip: '避开南侧 NW 10th Ave 街面哨兵，从北侧后巷步行至涂鸦墙后楼梯，蹲伏推开未上锁的后门进入客厅北侧暗处。',
            path: [[320, 85], [552, 85], [552, 155], [552, 200]],
            targetPoiId: 'lp-rear-entry',
            videoTimeSec: 30,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '借餐桌与门框掩体，消音清空客厅、厨房与卧室 4 敌',
            tip: '在客厅餐桌后蹲伏，先点杀电视旁 #1 与巡逻犬/哨兵 #2，再透过门框逐一清理东侧厨房 #3 与西侧卧室头目 #4；若敌人背身可轻吹口哨拉至门边解决。',
            path: [[552, 200], [595, 265], [485, 315], [720, 268], [815, 325], [720, 268], [395, 272], [330, 320]],
            targetEnemyIds: ['lp-e1', 'lp-e2', 'lp-e3', 'lp-e4'],
            videoTimeSec: 65,
          },
          {
            step: 3,
            floor: '1f',
            action: 'silenced_kill',
            title: '绕回后院外侧，清除前院车道与铁门外围哨兵',
            tip: '室内清场后从后门绕向东侧或直接透过前门防盗网观察，悄声解决前院铁门 #5 与车道巡逻 #6，确保提车撤离零目击。',
            path: [[395, 272], [550, 410], [465, 475], [790, 485]],
            targetEnemyIds: ['lp-e5', 'lp-e6'],
            videoTimeSec: 215,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '拿卧室 Chromium W-10、掀厨房灶台松动地砖拿暗格现金',
            tip: '返回西侧卧室打开床尾武器箱拿走独特 Chromium W-10 冲锋枪；再到东侧红橱柜厨房收走台面可卡因，千万别漏掉白灶台正前方可掀开的松动地砖（约 $790 现金），顺手清完客厅餐桌货品。',
            path: [[550, 410], [395, 272], [255, 255], [395, 272], [510, 275], [720, 268], [855, 235]],
            targetPoiId: 'lp-floor-stash',
            videoTimeSec: 280,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '拎行李袋出前门，驾驶 Pegassi Charred Toros 撤离',
            tip: '拎满行李袋走出前院，直接坐进前院车道上未上锁、无追踪器的定制 Pegassi Charred Toros SUV，平稳驶上 NW 10th Ave 即可完成全关键物资潜行结算。',
            path: [[855, 235], [720, 268], [550, 410], [700, 488], [670, 625]],
            targetPoiId: 'lp-toros-poi',
            videoTimeSec: 345,
          },
        ],
      },
      {
        id: 'lp-melee-rear-sweep',
        title: '后门纯近战勒晕 + 全收集速清流（实录验证）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 近战', '行李袋'],
        estimatedTimeSec: 309,
        summary:
          'Maxemilio Gaming（UNaz-tzP_uw）潜行路线：同样从北侧后门潜入，优先贴墙背身勒晕室内帮派成员，按「现金毒品 → W-10 冲锋枪 → 院外残敌 → Charred Toros」顺序无声清场。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'UNaz-tzP_uw',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – La Perle Trap House Location - ALL Valuables | Chromium W-10 & Charred Toros (Stealth)',
          url: 'https://www.youtube.com/watch?v=UNaz-tzP_uw',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'melee_kill',
            title: '侦察后门并静步潜入，背身勒晕室内守卫',
            tip: '沿后巷绕至涂鸦后门，等客厅巡逻转身后逐一背身勒晕 #1~#4，全程不开火。',
            path: [[320, 85], [552, 155], [595, 265], [720, 268], [815, 325], [395, 272], [330, 320]],
            targetEnemyIds: ['lp-e1', 'lp-e2', 'lp-e3', 'lp-e4'],
            videoTimeSec: 100,
          },
          {
            step: 2,
            floor: '1f',
            action: 'loot',
            title: '收走客厅厨房现金毒品与卧室 Chromium W-10',
            tip: '先扫空厨房台面、白灶台地砖暗格与客厅现金，再进卧室拿 Chromium W-10 冲锋枪。',
            path: [[330, 320], [255, 255], [395, 272], [510, 275], [720, 268], [855, 235]],
            targetPoiId: 'lp-smg',
            videoTimeSec: 175,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '放倒前院外围哨兵，开走 Charred Toros',
            tip: '趁前院守卫 #5、#6 背身放倒后，驾驶停在车道的 Pegassi Charred Toros 平稳离场。',
            path: [[855, 235], [720, 268], [550, 410], [465, 475], [700, 488], [670, 625]],
            targetEnemyIds: ['lp-e5', 'lp-e6'],
            targetPoiId: 'lp-toros-poi',
            videoTimeSec: 260,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Janjak's Garage (扬雅克修车厂) — 1:1 Reconstructed from 5_1c_crBqM4
  // =========================================================================
  {
    id: 's4s-janjaks-garage',
    name: { zh: '扬雅克修车厂', en: "Janjak's Garage" },
    category: 'gang_hideout',
    faction: 'San4San（三四帮）',
    region: 'La Perle（拉佩尔 · 罪恶城）',
    difficulty: 4,
    safeCode: '4444',
    rewards: [
      '后室密码保险箱（密码 4444，茶水间白色冰箱便签提示）',
      'San4San KZ-59 独特突击步枪（红黑涂装，后室武器点）',
      '粉色 Declasse Gin Tulip 独特肌肉车（车间内部，直接开走）',
      '大麻包装室成箱货品与桌面现金（约 $5,578 + 散钞）',
    ],
    summary:
      '按 Perfect Score（5_1c_crBqM4）实录 1:1 复原：从招牌正面或东侧垃圾桶翻上平顶屋顶，俯瞰围墙后院消音清理外围守卫，随后直接从屋顶天窗跳落修车车间内（粉色 Gin Tulip 旁）；潜入东侧茶水间与后室拿 San4San KZ-59 步枪、看白冰箱便签输入 4444 开保险箱，扫空大麻包装室后直接驾驶粉色 Declasse Gin Tulip 驶出院门撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 修车车间 · 涂鸦围墙后院与后室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'jg-courtyard', label: '西/北侧涂鸦围墙后院（波纹雨棚 / 垃圾箱 / 看门犬）', x: 55, y: 55, w: 365, h: 495, kind: 'outdoor' },
          { id: 'jg-workshop', label: '中央修车车间（轮胎堆 / 屋顶天窗落点 / 粉色 Gin Tulip）', x: 420, y: 120, w: 345, h: 430, kind: 'indoor' },
          { id: 'jg-office', label: '东北茶水间与后室（白冰箱 4444 便签 / 保险箱 / KZ-59）', x: 765, y: 120, w: 270, h: 215, kind: 'restricted' },
          { id: 'jg-weed-room', label: '东南大麻包装储藏室（纸箱与现金长桌）', x: 765, y: 335, w: 270, h: 215, kind: 'restricted' },
          { id: 'jg-road', label: '南侧街面与 JANJAK 招牌院门', x: 55, y: 575, w: 980, h: 95, kind: 'road' },
        ],
        walls: [
          // Compound outer perimeter
          [55, 55, 1035, 55],
          [55, 55, 55, 550],
          [55, 550, 210, 550],
          [340, 550, 1035, 550], // Courtyard vehicle gate gap
          [1035, 55, 1035, 550],
          // Garage workshop & back rooms shell
          [420, 120, 1035, 120],
          [420, 120, 420, 550],
          [765, 120, 765, 550],
          [765, 335, 1035, 335],
        ],
        doors: [
          { x1: 420, y1: 230, x2: 420, y2: 300 }, // Workshop to rear courtyard bay
          { x1: 495, y1: 550, x2: 615, y2: 550 }, // Main front garage shutter
          { x1: 765, y1: 195, x2: 765, y2: 245 }, // Workshop to back office/kitchenette
          { x1: 875, y1: 335, x2: 925, y2: 335 }, // Back office to weed packaging room
          { x1: 765, y1: 415, x2: 765, y2: 460 }, // Workshop to weed room
        ],
        obstacles: [
          { id: 'jg-dumpster', x: 95, y: 95, w: 95, h: 52, kind: 'container', label: '蓝色垃圾箱' },
          { id: 'jg-yard-car1', x: 110, y: 265, w: 105, h: 56, kind: 'vehicle', label: '后院旧车 A' },
          { id: 'jg-yard-car2', x: 255, y: 365, w: 95, h: 54, kind: 'vehicle', label: '后院旧车 B' },
          { id: 'jg-tires', x: 455, y: 155, w: 95, h: 85, kind: 'cover', label: '废旧轮胎堆' },
          { id: 'jg-tulip', x: 525, y: 365, w: 110, h: 64, kind: 'vehicle', label: '粉色 Gin Tulip' },
          { id: 'jg-fridge', x: 825, y: 135, w: 58, h: 36, kind: 'container', label: '白冰箱 (4444)' },
          { id: 'jg-weed-table', x: 845, y: 410, w: 135, h: 68, kind: 'table', label: '大麻打包长桌' },
        ],
      },
      {
        id: 'roof',
        label: '屋顶 · 东侧攀爬高台与车间天窗',
        width: 1100,
        height: 700,
        zones: [
          { id: 'jg-roof-yard', label: '下方围墙后院视野（屋顶女儿墙可消音点杀院内守卫）', x: 55, y: 55, w: 365, h: 495, kind: 'restricted' },
          { id: 'jg-roof-pad', label: '修车厂平顶天台（中央天窗直通 1F 车间）', x: 420, y: 120, w: 615, h: 430, kind: 'outdoor' },
        ],
        walls: [
          [420, 120, 1035, 120],
          [1035, 120, 1035, 550],
          [420, 550, 1035, 550],
          [420, 120, 420, 550],
        ],
        doors: [
          { x1: 685, y1: 550, x2: 755, y2: 550 }, // Front sign / east climb-up edge
          { x1: 1035, y1: 375, x2: 1035, y2: 445 }, // East trash-can climb-up point
        ],
        obstacles: [
          { id: 'jg-skylight', x: 555, y: 245, w: 115, h: 90, kind: 'cover', label: '天窗落口（下 1F）' },
          { id: 'jg-roof-ac', x: 820, y: 215, w: 85, h: 65, kind: 'container', label: '屋顶空调机组' },
        ],
      },
    ],
    pois: [
      { id: 'jg-roof-climb', floor: 'roof', type: 'entry', x: 720, y: 530, label: '招牌/东侧垃圾桶翻上屋顶' },
      { id: 'jg-skylight-poi', floor: 'roof', type: 'stairs', x: 610, y: 290, label: '天窗跳落 1F 车间' },
      { id: 'jg-workshop-drop', floor: '1f', type: 'stairs', x: 610, y: 265, label: '1F 车间天窗落点' },
      { id: 'jg-fridge-note', floor: '1f', type: 'loot_valuable', x: 855, y: 175, label: '白冰箱便签 (密码 4444)' },
      { id: 'jg-safe', floor: '1f', type: 'safe', x: 965, y: 205, label: '后室保险箱 (4444)' },
      { id: 'jg-rifle', floor: '1f', type: 'loot_weapon', x: 815, y: 275, label: 'San4San KZ-59 突击步枪' },
      { id: 'jg-weed-loot', floor: '1f', type: 'loot_valuable', x: 910, y: 445, label: '大麻包装室成箱货品' },
      { id: 'jg-tulip-poi', floor: '1f', type: 'vehicle_extract', x: 580, y: 398, label: '粉色 Declasse Gin Tulip' },
    ],
    enemies: [
      { id: 'jg-e1', label: '后院雨棚哨兵 #1', floor: 'roof', x: 255, y: 185, facingDeg: 90, fovDeg: 70, fovRadius: 120, role: 'lookout' },
      { id: 'jg-e2', label: '后院巡逻与看门犬 #2', floor: 'roof', x: 215, y: 350, facingDeg: 0, fovDeg: 70, fovRadius: 115, patrolPath: [[175, 315], [320, 420]], role: 'patrol' },
      { id: 'jg-e3', label: '后院铁门守卫 #3', floor: '1f', x: 275, y: 490, facingDeg: 90, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'jg-e4', label: '车间轮胎堆守卫 #4', floor: '1f', x: 475, y: 295, facingDeg: 0, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'jg-e5', label: '车间门框头目 #5', floor: '1f', x: 710, y: 235, facingDeg: 180, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
      { id: 'jg-e6', label: '大麻包装室看守 #6', floor: '1f', x: 855, y: 485, facingDeg: 270, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'guard' },
    ],
    routes: [
      {
        id: 'jg-roof-skylight-stealth',
        title: '屋顶狙清后院 + 天窗空降车间（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音步枪 / 消音手枪', '行李袋'],
        estimatedTimeSec: 196,
        summary:
          'Perfect Score（5_1c_crBqM4）高速完美潜行：爬上修车厂招牌屋顶俯瞰消音清掉后院守卫 → 天窗跳进车间近战放倒门框守卫 → 茶水间拿 KZ-59 与 4444 密码开保险箱 → 扫大麻室开走粉色 Gin Tulip。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '5_1c_crBqM4',
          author: 'Perfect Score',
          title: "GTA 6 - Janjak's Garage 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)",
          url: 'https://www.youtube.com/watch?v=5_1c_crBqM4',
        },
        steps: [
          {
            step: 1,
            floor: 'roof',
            action: 'silenced_kill',
            title: '翻上修车厂屋顶女儿墙，俯瞰消音清理后院守卫',
            tip: '沿正门 JANJAK 招牌或东侧杂物翻上平顶，趴在西侧女儿墙边消音点杀后院雨棚与车辆旁巡逻守卫（#1、#2），切勿惊动下方看门犬。',
            path: [[720, 530], [500, 420], [450, 260], [610, 290]],
            targetEnemyIds: ['jg-e1', 'jg-e2'],
            targetPoiId: 'jg-skylight-poi',
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '从天窗跳入 1F 车间，静步清掉轮胎堆与后室门框守卫',
            tip: '经天窗落入车间后借轮胎堆掩体放倒守卫 #4，贴墙蹲守东侧门框背身勒晕/刀杀头目 #5（视频 1:50 经典门框击倒）。',
            path: [[610, 265], [475, 295], [710, 235]],
            targetEnemyIds: ['jg-e4', 'jg-e5'],
            targetPoiId: 'jg-workshop-drop',
            videoTimeSec: 75,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '进茶水间拿 KZ-59、看冰箱便签 4444 开启后室保险箱',
            tip: '穿过东门进入茶水间与后室，先拿起红黑涂装 San4San KZ-59 突击步枪，查看白色冰箱门上的便签确认密码 4444，随后在保险箱键盘输入 4444 搜空现金。',
            path: [[710, 235], [765, 220], [815, 275], [855, 175], [965, 205]],
            targetPoiId: 'jg-safe',
            videoTimeSec: 135,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '清大麻包装室拿满现金，驾粉色 Declasse Gin Tulip 驶离',
            tip: '进入东南侧大麻包装室解决看守 #6 并装满桌面成箱货品与现金（约 $5,578+），清掉院门余敌 #3 后坐进车间内的粉色 Declasse Gin Tulip 直接驶出院门完成潜行结算。',
            path: [[965, 205], [900, 335], [855, 485], [910, 445], [765, 438], [580, 398], [420, 265], [275, 490], [275, 620]],
            targetEnemyIds: ['jg-e6', 'jg-e3'],
            targetPoiId: 'jg-tulip-poi',
            videoTimeSec: 165,
          },
        ],
      },
      {
        id: 'jg-nonlethal-duo-ghost',
        title: '全非致命勒晕 · 零击杀双人天台潜入流（实录验证）',
        style: 'melee_ghost',
        difficulty: 4,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕', '行李袋'],
        estimatedTimeSec: 432,
        summary:
          'Kibbles Gaming（CbeSt1j8u2I）100% 非致命潜行路线：从建筑东侧踩垃圾桶翻上屋顶并带露西娅同步潜入，全程靠背身勒晕放倒所有敌人，拿齐 4444 保险箱、KZ-59 与粉色 Gin Tulip。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'CbeSt1j8u2I',
          author: 'Kibbles Gaming',
          title: "GTA 6 JanJak's Garage Stealth Guide, 100% All Enemies, Key Valuables, Safe Code, Guns, Non-Lethal",
          url: 'https://www.youtube.com/watch?v=CbeSt1j8u2I',
        },
        steps: [
          {
            step: 1,
            floor: 'roof',
            action: 'entry',
            title: '从建筑东侧踩垃圾桶登顶，经天窗无声落入车间',
            tip: '避开正面街道视线，踩东侧垃圾桶翻上平顶后直接从天窗潜入 1F 车间。',
            path: [[1020, 410], [820, 320], [610, 290]],
            targetPoiId: 'jg-skylight-poi',
            videoTimeSec: 45,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '全程背身勒晕车间、后室与大麻房守卫（零击杀）',
            tip: '利用轮胎堆与墙角掩体依次勒晕 #4、#5、#6，再绕入后院将巡逻守卫与看门犬分离后放倒 #3。',
            path: [[610, 265], [475, 295], [710, 235], [765, 220], [900, 335], [855, 485]],
            targetEnemyIds: ['jg-e4', 'jg-e5', 'jg-e6'],
            videoTimeSec: 180,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '输入 4444 开后室保险箱，拿 KZ-59 与粉色 Gin Tulip 撤离',
            tip: '看冰箱便签输入 4444 开保险箱，拿齐 KZ-59 与大麻室货品后，驾粉色 Declasse Gin Tulip 离开。',
            path: [[855, 485], [900, 335], [815, 275], [965, 205], [765, 220], [580, 398], [555, 620]],
            targetPoiId: 'jg-safe',
            videoTimeSec: 340,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Sound4Sound Studio (声浪录音棚) — 1:1 Reconstructed from zHZLOhgKUGk
  // =========================================================================
  {
    id: 's4s-sound4sound-studio',
    name: { zh: '声浪录音棚', en: 'Sound4Sound Studio' },
    category: 'gang_hideout',
    faction: 'San4San（三四帮）',
    region: 'Stockyard（斯托克亚德 · 罪恶城）',
    difficulty: 4,
    rewards: [
      'San4San K17 独特手枪（录音区储藏军火房绿弹药箱旁）',
      '紫光录音配音室保险箱（免密码直接撬开，内含现金）',
      'Buckingham Bourbon Windsor 定制防弹豪车（橙色镀铬涂装，估值约 $22,000）',
      '绿幕摄影棚可卡因砖、休息厅珠宝与 Purple Drank',
    ],
    summary:
      '按 Perfect Score（zHZLOhgKUGk）实录小地图 1:1 复原：从北侧铁丝网后巷推开白色双开后门潜入主摄影棚，清掉绿幕区守卫并借大卷帘门缝消音点杀高架桥外院 SUV 旁哨兵；随后西进绿灯休息厅与紫光配音室，在军火储藏间拿 San4San K17 手枪并免密码撬开配音室保险箱，最后开走东侧白棚内的橙色镀铬 Buckingham Bourbon Windsor 豪车扬长而去。',
    floors: [
      {
        id: '1f',
        label: '1F 绿幕主摄影棚 · 录音配音区与高架桥外院',
        width: 1100,
        height: 700,
        zones: [
          { id: 's4s-alley', label: '北侧铁丝网后巷（潜入起点 · 白色双开后门）', x: 55, y: 30, w: 990, h: 85, kind: 'outdoor' },
          { id: 's4s-armory', label: '西北军火储藏间（绿弹药箱 / San4San K17 手枪）', x: 75, y: 130, w: 205, h: 175, kind: 'restricted' },
          { id: 's4s-booth', label: '西侧紫光录音配音室（免密码撬开保险箱）', x: 75, y: 305, w: 205, h: 195, kind: 'restricted' },
          { id: 's4s-lounge', label: '中西部绿灯录音休息厅（蓝沙发 / 珠宝与现金）', x: 280, y: 130, w: 225, h: 370, kind: 'indoor' },
          { id: 's4s-stage', label: '中央绿幕主摄影棚（航空箱 / 可卡因打包长桌）', x: 505, y: 130, w: 305, h: 370, kind: 'indoor' },
          { id: 's4s-photo-bay', label: '东侧白色无影墙摄影区（橙色 Bourbon Windsor）', x: 810, y: 130, w: 225, h: 370, kind: 'restricted' },
          { id: 's4s-yard', label: '南侧高架桥外院与出口车道（SUV 外围巡逻）', x: 55, y: 515, w: 990, h: 155, kind: 'road' },
        ],
        walls: [
          // Studio warehouse outer shell
          [75, 130, 1035, 130],
          [1035, 130, 1035, 500],
          [75, 500, 1035, 500],
          [75, 130, 75, 500],
          // Internal wing partitions
          [280, 130, 280, 500],
          [75, 305, 280, 305],
          [505, 130, 505, 500],
          [810, 130, 810, 240], // Open stage archway to white photo bay
        ],
        doors: [
          { x1: 615, y1: 130, x2: 675, y2: 130 }, // North white double back doors
          { x1: 505, y1: 270, x2: 505, y2: 325 }, // Main soundstage to recording lounge
          { x1: 280, y1: 195, x2: 280, y2: 240 }, // Lounge to armory storage
          { x1: 280, y1: 370, x2: 280, y2: 420 }, // Lounge to purple vocal booth
          { x1: 585, y1: 500, x2: 745, y2: 500 }, // Wide loading bay shutter to courtyard
          { x1: 865, y1: 500, x2: 985, y2: 500 }, // Photo bay exit gate
        ],
        obstacles: [
          { id: 's4s-crates', x: 105, y: 155, w: 110, h: 55, kind: 'container', label: '绿弹药箱 (K17)' },
          { id: 's4s-console', x: 110, y: 345, w: 85, h: 52, kind: 'table', label: '调音台' },
          { id: 's4s-sofa', x: 320, y: 370, w: 130, h: 48, kind: 'cover', label: '蓝沙发与茶几' },
          { id: 's4s-greenscreen', x: 545, y: 160, w: 120, h: 36, kind: 'wall', label: '绿幕背景墙' },
          { id: 's4s-coke-desk', x: 545, y: 365, w: 115, h: 58, kind: 'table', label: '可卡因打包桌' },
          { id: 's4s-cases', x: 705, y: 245, w: 68, h: 85, kind: 'container', label: '器材航空箱' },
          { id: 's4s-windsor', x: 870, y: 275, w: 120, h: 68, kind: 'vehicle', label: '橙色 Bourbon Windsor' },
          { id: 's4s-suv', x: 460, y: 555, w: 110, h: 56, kind: 'vehicle', label: '外院白色 SUV' },
        ],
      },
    ],
    pois: [
      { id: 's4s-back-entry', floor: '1f', type: 'entry', x: 645, y: 95, label: '北侧后巷白色双开门' },
      { id: 's4s-coke-poi', floor: '1f', type: 'loot_valuable', x: 600, y: 395, label: '绿幕区可卡因砖与珠宝' },
      { id: 's4s-k17', floor: '1f', type: 'loot_weapon', x: 165, y: 215, label: 'San4San K17 独特手枪' },
      { id: 's4s-safe', floor: '1f', type: 'safe', x: 145, y: 445, label: '紫光配音室保险箱（免密码撬开）' },
      { id: 's4s-windsor-poi', floor: '1f', type: 'vehicle_extract', x: 930, y: 310, label: 'Buckingham Bourbon Windsor 豪车' },
    ],
    enemies: [
      { id: 's4s-e1', label: '摄影棚航空箱守卫 #1', floor: '1f', x: 665, y: 240, facingDeg: 90, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 's4s-e2', label: '白棚巡逻哨兵 #2', floor: '1f', x: 835, y: 390, facingDeg: 180, fovDeg: 70, fovRadius: 125, patrolPath: [[775, 390], [885, 420]], role: 'patrol' },
      { id: 's4s-e3', label: '外院 SUV 旁哨兵 #3', floor: '1f', x: 590, y: 575, facingDeg: 270, fovDeg: 70, fovRadius: 125, role: 'lookout' },
      { id: 's4s-e4', label: '外院大门巡逻 #4', floor: '1f', x: 745, y: 580, facingDeg: 180, fovDeg: 65, fovRadius: 120, patrolPath: [[680, 580], [835, 580]], hasRadio: true, role: 'patrol' },
      { id: 's4s-e5', label: '绿灯休息厅头目 #5', floor: '1f', x: 390, y: 280, facingDeg: 0, fovDeg: 70, fovRadius: 125, hasRadio: true, role: 'lieutenant' },
      { id: 's4s-e6', label: '紫光配音室看守 #6', floor: '1f', x: 195, y: 395, facingDeg: 0, fovDeg: 65, fovRadius: 105, role: 'guard' },
    ],
    routes: [
      {
        id: 's4s-alley-silenced-sweep',
        title: '后巷双开门潜入 + 摄影棚与录音区全清（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 消音步枪', '行李袋'],
        estimatedTimeSec: 243,
        summary:
          'Perfect Score（zHZLOhgKUGk）全流程复原：铁丝网后巷进白色双开后门 → 清摄影棚并卡大卷帘门缝点杀外院 SUV 哨兵 → 搜绿幕可卡因 → 西进休息厅与配音室拿 K17 手枪+撬免密码保险箱 → 驾橙色 Bourbon Windsor 驶出。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'zHZLOhgKUGk',
          author: 'Perfect Score',
          title: 'GTA 6 - Sound4Sound Studio 100% Stealth Raid (Safe & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=zHZLOhgKUGk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '沿北侧铁丝网后巷接近，推开白色双开后门潜入主棚',
            tip: '避开南侧高架桥正门视野，绕至北侧铁丝网小门，蹲伏推开白色双开后门滑入绿幕主摄影棚。',
            path: [[430, 75], [645, 75], [645, 130], [645, 185]],
            targetPoiId: 's4s-back-entry',
            videoTimeSec: 35,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '清主棚守卫，卡南侧大卷帘门缝消音点杀外院哨兵',
            tip: '依次放倒航空箱旁 #1 与白棚巡逻 #2，随后蹲在南侧大卷帘门门框阴影处，消音爆头高架桥外院 SUV 旁的 #3、#4，顺手装走绿幕桌上的成堆可卡因砖（+$1,200×3）。',
            path: [[645, 185], [665, 240], [835, 390], [665, 470], [600, 395]],
            targetEnemyIds: ['s4s-e1', 's4s-e2', 's4s-e3', 's4s-e4'],
            targetPoiId: 's4s-coke-poi',
            videoTimeSec: 85,
          },
          {
            step: 3,
            floor: '1f',
            action: 'silenced_kill',
            title: '西进绿灯休息厅与紫光配音室，进军火房拿 San4San K17',
            tip: '穿过中门进入绿灯休息厅解决头目 #5，再推开西侧紫光配音室门放倒看守 #6；随后进入西北角储藏军火间，在绿色弹药箱旁拾取独特 San4San K17 手枪。',
            path: [[600, 395], [505, 295], [390, 280], [280, 395], [195, 395], [280, 395], [280, 215], [165, 215]],
            targetEnemyIds: ['s4s-e5', 's4s-e6'],
            targetPoiId: 's4s-k17',
            videoTimeSec: 155,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '免密码撬开紫光配音室小保险箱，顺手扫净休息厅珠宝',
            tip: '返回紫光配音室，直接对墙角小型保险箱按撬开键（无需输入数字密码）拿走现金，顺手拿齐休息厅蓝沙发茶几上的珠宝与 Purple Drank。',
            path: [[165, 215], [280, 215], [280, 395], [145, 445], [280, 395], [380, 395]],
            targetPoiId: 's4s-safe',
            videoTimeSec: 200,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '坐进白棚橙色 Buckingham Bourbon Windsor 驶出高架桥',
            tip: '回到东侧白色无影墙摄影区，驾驶橙色镀铬涂装的防弹豪车 Buckingham Bourbon Windsor（可自留或折现约 $22,000）直接驶出南侧大卷帘门，沿 Stockyard 高架桥无声撤离。',
            path: [[380, 395], [505, 295], [810, 310], [930, 310], [930, 500], [930, 625]],
            targetPoiId: 's4s-windsor-poi',
            videoTimeSec: 230,
          },
        ],
      },
      {
        id: 's4s-trophytom-ghost',
        title: '优先 K17 军火房 + 零警报顺序扫场流（实录验证）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 消音手枪', '行李袋'],
        estimatedTimeSec: 316,
        summary:
          'Trophy Tom（kTxuYgj95uI）10 万播放经典路线：潜入后优先直取西翼军火房 San4San K17 手枪 → 顺路撬开紫光配音室保险箱 → 最后清主棚并驾 Bourbon Windsor 离场。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'kTxuYgj95uI',
          author: 'Trophy Tom',
          title: 'GTA 6 - Sound4Sound Studio - All Key Valuables - Full Stealth Walkthrough',
          url: 'https://www.youtube.com/watch?v=kTxuYgj95uI',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'loot',
            title: '后门潜入直切西翼，放倒休息厅头目并拿 San4San K17',
            tip: '借航空箱掩体绕过主棚视线，先清休息厅 #5 并进入西北军火房取得 San4San K17。',
            path: [[645, 95], [645, 130], [505, 295], [390, 280], [280, 215], [165, 215]],
            targetEnemyIds: ['s4s-e5'],
            targetPoiId: 's4s-k17',
            videoTimeSec: 120,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '放倒配音室看守，免密码撬开保险箱',
            tip: '背身勒晕紫光配音室 #6 后直接撬开墙角小保险箱。',
            path: [[165, 215], [280, 215], [280, 395], [195, 395], [145, 445]],
            targetEnemyIds: ['s4s-e6'],
            targetPoiId: 's4s-safe',
            videoTimeSec: 223,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '清主棚拿可卡因，驾 Bourbon Windsor 撤离',
            tip: '解决主棚 #1、#2 拿走绿幕可卡因，坐进白棚橙色豪车驶出外院。',
            path: [[145, 445], [280, 395], [505, 295], [600, 395], [930, 310], [930, 625]],
            targetEnemyIds: ['s4s-e1', 's4s-e2'],
            targetPoiId: 's4s-windsor-poi',
            videoTimeSec: 272,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Parlor Apartments (帕勒公寓) — 1:1 Reconstructed from kuay1fuJ6pk
  // =========================================================================
  {
    id: 's4s-parlor-apartments',
    name: { zh: '帕勒公寓', en: 'Parlor Apartments' },
    category: 'gang_hideout',
    faction: 'San4San（三四帮）',
    region: 'Rockridge（罗克里奇 · 罪恶城）',
    difficulty: 4,
    rewards: [
      'San4San Gorse 425 独特霰弹枪（102 室厨房台面武器箱）',
      '102 室客厅小型保险箱（免密码直接撬开，含现金与货品）',
      '102 室成堆可卡因砖与现金（高安保收益约 $8,500~$11,500）',
      '注意：务必在第三章主线 Bricked Up 之前完成，否则大厅右侧走廊门会在第四章锁死',
    ],
    summary:
      '按 Maxemilio Gaming（kuay1fuJ6pk）全非致命零发现实录 1:1 复原：南罗克里奇高安保藏毒公寓（建议第三章 Bricked Up 前完成）。从后院铁栅栏潜入侧后门进入狭长一楼公寓走廊，利用墙角逐一背身勒晕走廊哨兵与巡逻，随后潜入 102 室放倒屋内守卫，在厨房台面拿 San4San Gorse 425 霰弹枪、扫空圆桌可卡因并撬开沙发旁免密码小保险箱，拎满双袋经正面大厅从容走出。',
    floors: [
      {
        id: '1f',
        label: '1F 帕勒公寓走廊 · 102 藏毒套间与前后门厅',
        width: 1100,
        height: 700,
        zones: [
          { id: 'pa-rear-yard', label: '北侧铁栅栏后院（黑 SUV 与蓝皮卡 · 最佳侧后门潜入）', x: 60, y: 35, w: 980, h: 115, kind: 'outdoor' },
          { id: 'pa-room-102', label: '102 室藏毒套间（厨房 Gorse 425 霰弹枪 / 沙发旁小保险箱 / 可卡因）', x: 100, y: 165, w: 465, h: 205, kind: 'restricted' },
          { id: 'pa-east-units', label: '东侧其他住户与杂物间（非任务区）', x: 565, y: 165, w: 435, h: 205, kind: 'indoor' },
          { id: 'pa-corridor', label: '东西向狭长公寓主走廊（重兵巡逻区 · 门牌 102）', x: 100, y: 370, w: 900, h: 95, kind: 'restricted' },
          { id: 'pa-lobby', label: '南侧公寓正面大厅（玻璃大门与休息座椅 · 无声撤离出口）', x: 635, y: 465, w: 365, h: 120, kind: 'indoor' },
          { id: 'pa-road', label: '南罗克里奇街道（摩托/车辆撤离点）', x: 60, y: 595, w: 980, h: 75, kind: 'road' },
        ],
        walls: [
          // Main apartment building shell
          [100, 165, 1000, 165],
          [1000, 165, 1000, 585],
          [635, 585, 1000, 585],
          [635, 465, 635, 585],
          [100, 465, 635, 465],
          [100, 165, 100, 465],
          // Internal partitions
          [100, 370, 1000, 370],
          [565, 165, 565, 370],
          [320, 165, 320, 310], // Room 102 kitchen/living partial divider
          // Rear courtyard iron fence
          [60, 35, 1040, 35],
          [60, 35, 60, 150],
          [1040, 35, 1040, 150],
        ],
        doors: [
          { x1: 910, y1: 165, x2: 960, y2: 165 }, // Rear courtyard side entrance
          { x1: 910, y1: 370, x2: 960, y2: 370 }, // Rear vestibule to main corridor
          { x1: 425, y1: 370, x2: 475, y2: 370 }, // Room 102 doorway
          { x1: 725, y1: 465, x2: 785, y2: 465 }, // Corridor to front lobby (locks after Bricked Up!)
          { x1: 785, y1: 585, x2: 865, y2: 585 }, // Front lobby glass main doors
        ],
        obstacles: [
          { id: 'pa-suv', x: 760, y: 65, w: 110, h: 54, kind: 'vehicle', label: '后院黑色 SUV' },
          { id: 'pa-kitchen', x: 120, y: 185, w: 175, h: 42, kind: 'table', label: '102 厨房台面 (Gorse 425)' },
          { id: 'pa-coke-tbl', x: 385, y: 215, w: 95, h: 55, kind: 'table', label: '可卡因与现金圆桌' },
          { id: 'pa-sofa', x: 475, y: 270, w: 72, h: 82, kind: 'cover', label: '客厅沙发' },
          { id: 'pa-lobby-seat', x: 860, y: 505, w: 100, h: 45, kind: 'cover', label: '大厅休息座椅' },
        ],
      },
    ],
    pois: [
      { id: 'pa-rear-entry', floor: '1f', type: 'entry', x: 935, y: 125, label: '北侧铁栅栏侧后门入口' },
      { id: 'pa-shotgun', floor: '1f', type: 'loot_weapon', x: 210, y: 215, label: 'San4San Gorse 425 霰弹枪' },
      { id: 'pa-coke', floor: '1f', type: 'loot_valuable', x: 432, y: 242, label: '102 室圆桌可卡因砖与现金' },
      { id: 'pa-safe', floor: '1f', type: 'safe', x: 525, y: 205, label: '102 室免密码小型保险箱' },
      { id: 'pa-lobby-exit', floor: '1f', type: 'vehicle_extract', x: 825, y: 625, label: '正面大厅无声撤离点' },
    ],
    enemies: [
      { id: 'pa-e1', label: '后门走廊墙角哨兵 #1', floor: '1f', x: 835, y: 415, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'lookout' },
      { id: 'pa-e2', label: '主走廊中段巡逻 #2', floor: '1f', x: 635, y: 418, facingDeg: 180, fovDeg: 70, fovRadius: 135, patrolPath: [[495, 418], [765, 418]], hasRadio: true, role: 'patrol' },
      { id: 'pa-e3', label: '102 门外守卫 #3', floor: '1f', x: 350, y: 415, facingDeg: 0, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'pa-e4', label: '102 室内头目 #4', floor: '1f', x: 390, y: 315, facingDeg: 270, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
      { id: 'pa-e5', label: '102 厨房看守 #5', floor: '1f', x: 245, y: 285, facingDeg: 0, fovDeg: 65, fovRadius: 105, role: 'guard' },
    ],
    routes: [
      {
        id: 'pa-nonlethal-corridor-ghost',
        title: '后门潜入 + 全非致命勒晕清 102 室（实录 1:1 复原）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕', '行李袋'],
        estimatedTimeSec: 330,
        summary:
          'Maxemilio Gaming（kuay1fuJ6pk）全非致命零发现实录：翻北侧铁栅栏进侧后门 → 狭长走廊卡拐角依次勒晕 3 名守卫 → 潜入 102 室勒晕头目与厨房守卫 → 拿 Gorse 425 霰弹枪、圆桌可卡因与免密码小保险箱 → 经正面大厅玻璃门从容撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'kuay1fuJ6pk',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Parlor Apartments Non-Lethal Undetected Walkthrough - Robbery Opportunity | ALL Valuables',
          url: 'https://www.youtube.com/watch?v=kuay1fuJ6pk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '翻越北侧铁栅栏，由侧后门静步滑入公寓主走廊',
            tip: '骑车停在街旁后绕至后院铁栅栏，避开后院车辆视线推开侧后门进入东端门厅，贴墙观察走廊动静。',
            path: [[935, 85], [935, 165], [935, 370], [910, 415]],
            targetPoiId: 'pa-rear-entry',
            videoTimeSec: 95,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '走廊卡拐角依次勒晕墙角哨兵、巡逻与 102 门卫',
            tip: '先背身勒晕墙角 #1，等走廊巡逻 #2 走到中段转身时尾随勒晕，再悄声放倒西端 102 门外守卫 #3；尸体尽量拖至门凹处防被发现。',
            path: [[910, 415], [835, 415], [635, 418], [450, 418], [350, 415]],
            targetEnemyIds: ['pa-e1', 'pa-e2', 'pa-e3'],
            videoTimeSec: 120,
          },
          {
            step: 3,
            floor: '1f',
            action: 'loot',
            title: '潜入 102 室放倒室内 2 敌，厨房台面拿 Gorse 425 霰弹枪',
            tip: '认准门牌 102 潜入，先背身勒晕客厅头目 #4 与厨房守卫 #5，随后打开厨房台面上的武器箱取得独特 San4San Gorse 425 霰弹枪。',
            path: [[350, 415], [450, 370], [390, 315], [245, 285], [210, 215]],
            targetEnemyIds: ['pa-e4', 'pa-e5'],
            targetPoiId: 'pa-shotgun',
            videoTimeSec: 195,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '搜空圆桌可卡因砖，免密码撬开沙发旁小型保险箱',
            tip: '回到 102 客厅将圆桌上的成堆可卡因与现金装入行李袋，再走到沙发旁直接撬开免密码小型保险箱（总额可达 $9,900 左右）。',
            path: [[210, 215], [355, 330], [432, 242], [525, 205]],
            targetPoiId: 'pa-safe',
            videoTimeSec: 225,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '拎双袋经正面大厅玻璃门从容走出，骑车零通缉离场',
            tip: '提满行李袋沿主走廊东行，穿过通往大厅的木门（主线 Bricked Up 之前敞开），径直走过休息厅玻璃大门上街骑车撤离并存入后备箱。',
            path: [[525, 205], [450, 370], [450, 418], [755, 418], [755, 465], [825, 585], [825, 625]],
            targetPoiId: 'pa-lobby-exit',
            videoTimeSec: 270,
          },
        ],
      },
      {
        id: 'pa-silenced-speedrun',
        title: '消音手枪速清走廊 + 3 分钟全拿流（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '行李袋'],
        estimatedTimeSec: 185,
        summary:
          'GPSOLVED（BqqOtqBiOjE）高效速通路线：使用消音手枪快速点杀走廊与 102 室全部守卫，3 分钟内收齐 Gorse 425、免密码保险箱与可卡因撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'BqqOtqBiOjE',
          author: 'GPSOLVED',
          title: 'GTA 6 - Parlor Apartments 100% Stealth Guide (All Key Valuables)',
          url: 'https://www.youtube.com/watch?v=BqqOtqBiOjE',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '侧后门速进，消音连点清空主走廊 3 敌',
            tip: '用消音手枪依次爆头 #1、#2、#3，无需等待漫长巡逻转身周期。',
            path: [[935, 125], [935, 370], [835, 415], [635, 418], [350, 415]],
            targetEnemyIds: ['pa-e1', 'pa-e2', 'pa-e3'],
            videoTimeSec: 35,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '速清 102 室拿 Gorse 425、可卡因与保险箱',
            tip: '进 102 室消音解决 #4、#5，一口气拿齐霰弹枪、可卡因砖与免密码小保险箱。',
            path: [[350, 415], [450, 370], [390, 315], [210, 215], [432, 242], [525, 205]],
            targetEnemyIds: ['pa-e4', 'pa-e5'],
            targetPoiId: 'pa-safe',
            videoTimeSec: 105,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '经大厅玻璃门快速撤离',
            tip: '原路出 102 室走正面大厅离场即可。',
            path: [[525, 205], [450, 370], [755, 418], [755, 465], [825, 625]],
            targetPoiId: 'pa-lobby-exit',
            videoTimeSec: 160,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. Illegal Sneaker Trade (非法球鞋黑市 · Drip Drops) — 1:1 from UFCNVgZW6OE & pKz8G1MMUdg
  // =========================================================================
  {
    id: 's4s-illegal-sneaker-trade',
    name: { zh: '非法球鞋黑市（Drip Drops）', en: 'Illegal Sneaker Trade' },
    category: 'gang_hideout',
    faction: 'San4San（三四帮）',
    region: 'La Perle（拉佩尔 · 德尔里奥大道）',
    difficulty: 2,
    safeCode: '4124',
    rewards: [
      '1 号保险箱（Drip Drops 球鞋店后仓，免密码撬开 + 4124 密码线索纸条）',
      '2 号隐藏密码保险箱（对街黄色公寓 2F · 12 号房厨房灶台旁，密码 4124，约 $2,290 现金）',
      '后仓与 12 号藏鞋暗室限量球鞋货品与散落现金（总估值 $9,800~$12,900）',
    ],
    summary:
      '按 GPSOLVED（UFCNVgZW6OE）与 Calum Gillam Gaming（pKz8G1MMUdg）双实录 1:1 复原：低安保、高性价比的双建筑隐藏保险箱作业！先从德尔里奥大道 Jules Shopping 旁的后巷蓝色后门潜入 Drip Drops 后仓撬开 1 号免密码保险箱并读纸条获密码 4124，再横穿后巷翻低墙上对面黄色公寓 2F 外廊进 12 号房，放倒厨房与绿墙藏鞋室 2 名守卫后输入 4124 开启厨房隐藏保险箱。',
    floors: [
      {
        id: '1f',
        label: '1F Drip Drops 球鞋店后仓 · 后巷与公寓楼梯',
        width: 1100,
        height: 700,
        zones: [
          { id: 'st-apt-base', label: '北侧黄色公寓 1F 基座（翻低墙上外置楼梯直通 2F 12 号房）', x: 80, y: 35, w: 940, h: 110, kind: 'outdoor' },
          { id: 'st-alley', label: '后巷通道（连接 Drip Drops 蓝色后门与对街黄色公寓）', x: 80, y: 145, w: 940, h: 115, kind: 'road' },
          { id: 'st-backroom', label: 'Drip Drops 球鞋店后仓（蓝球鞋壁画 / 1 号免密码保险箱 + 4124 纸条）', x: 255, y: 260, w: 590, h: 175, kind: 'restricted' },
          { id: 'st-shopfront', label: 'Drip Drops 临街零售门面（店员柜台 / 货架 · 勿从正门硬闯）', x: 255, y: 435, w: 590, h: 145, kind: 'indoor' },
          { id: 'st-road', label: '德尔里奥大道（Del Rio Blvd · Jules Shopping）', x: 80, y: 590, w: 940, h: 80, kind: 'road' },
        ],
        walls: [
          // Drip Drops shop shell
          [255, 260, 845, 260],
          [845, 260, 845, 580],
          [255, 580, 845, 580],
          [255, 260, 255, 580],
          // Partition between front retail and backroom
          [255, 435, 845, 435],
          // Low concrete retaining wall along yellow apartment alley
          [80, 145, 520, 145],
          [600, 145, 1020, 145],
        ],
        doors: [
          { x1: 525, y1: 260, x2: 575, y2: 260 }, // Rear alley blue EXIT door into Drip Drops backroom
          { x1: 685, y1: 435, x2: 735, y2: 435, locked: true }, // Red buzzer door from retail front
          { x1: 515, y1: 580, x2: 585, y2: 580 }, // Retail front entrance
        ],
        obstacles: [
          { id: 'st-counter', x: 430, y: 465, w: 215, h: 36, kind: 'cover', label: '店员收银台' },
          { id: 'st-racks', x: 295, y: 495, w: 95, h: 55, kind: 'table', label: '球鞋展示架' },
          { id: 'st-boxes', x: 315, y: 315, w: 120, h: 65, kind: 'container', label: '后仓鞋盒货堆' },
          { id: 'st-desk1', x: 645, y: 315, w: 110, h: 55, kind: 'table', label: '验货台与纸条' },
          { id: 'st-dumpster', x: 750, y: 165, w: 88, h: 48, kind: 'container', label: '后巷垃圾桶' },
        ],
      },
      {
        id: '2f',
        label: '2F 对街黄色公寓 · 12 号藏鞋暗室（4124 隐藏保险箱）',
        width: 1100,
        height: 700,
        zones: [
          { id: 'st-balcony', label: '2F 外置走廊阳台（楼梯上行直达 12 号房门）', x: 120, y: 485, w: 860, h: 115, kind: 'outdoor' },
          { id: 'st-kitchen12', label: '12 号房厨房隔间（白灶台旁 4124 密码保险箱）', x: 185, y: 145, w: 325, h: 340, kind: 'restricted' },
          { id: 'st-stash12', label: '12 号房绿墙藏鞋暗室（满墙紫鞋盒 / 球鞋洞洞板 / 现金办公桌）', x: 510, y: 145, w: 410, h: 340, kind: 'restricted' },
        ],
        walls: [
          // Room 12 outer shell
          [185, 145, 920, 145],
          [920, 145, 920, 485],
          [185, 485, 920, 485],
          [185, 145, 185, 485],
          // Partition between kitchen and green sneaker stash room
          [510, 145, 510, 485],
          // Balcony railing
          [120, 600, 980, 600],
        ],
        doors: [
          { x1: 315, y1: 485, x2: 375, y2: 485 }, // Door 12 from 2F balcony
          { x1: 510, y1: 270, x2: 510, y2: 330 }, // Kitchen to green sneaker stash room
        ],
        obstacles: [
          { id: 'st-stove', x: 215, y: 175, w: 125, h: 48, kind: 'cover', label: '白灶台与橱柜' },
          { id: 'st-shelf12', x: 425, y: 185, w: 58, h: 120, kind: 'container', label: '厨房鞋盒架' },
          { id: 'st-pegboard', x: 545, y: 165, w: 175, h: 32, kind: 'cover', label: '球鞋洞洞板墙' },
          { id: 'st-purplebox', x: 830, y: 185, w: 68, h: 215, kind: 'container', label: '紫色鞋盒货架' },
          { id: 'st-desk12', x: 645, y: 295, w: 120, h: 72, kind: 'table', label: '球鞋账本现金桌' },
        ],
      },
    ],
    pois: [
      { id: 'st-alley-entry', floor: '1f', type: 'entry', x: 550, y: 225, label: 'Drip Drops 蓝色后巷入口' },
      { id: 'st-safe-1', floor: '1f', type: 'safe', x: 785, y: 310, label: '1 号免密码保险箱 + 4124 纸条' },
      { id: 'st-stairs-up', floor: '1f', type: 'stairs', x: 560, y: 95, label: '翻低墙上黄色公寓 2F 楼梯' },
      { id: 'st-door-12', floor: '2f', type: 'entry', x: 345, y: 525, label: '黄色公寓 2F · 12 号房门' },
      { id: 'st-safe-2', floor: '2f', type: 'safe', x: 375, y: 200, label: '2 号隐藏密码保险箱 (4124)' },
      { id: 'st-stash-loot', floor: '2f', type: 'loot_valuable', x: 705, y: 330, label: '绿墙暗室限量球鞋与现金' },
    ],
    enemies: [
      { id: 'st-e1', label: 'Drip Drops 后仓看守 #1', floor: '1f', x: 520, y: 345, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'st-e2', label: '12 号房厨房看守 #2', floor: '2f', x: 345, y: 310, facingDeg: 90, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'st-e3', label: '12 号绿墙鞋贩头目 #3', floor: '2f', x: 695, y: 255, facingDeg: 90, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'st-alley-double-safe-stealth',
        title: '后巷潜入双保险箱 + 12 号房 4124 完美潜行（实录 1:1 复原）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 近战', '行李袋'],
        estimatedTimeSec: 119,
        summary:
          '结合 GPSOLVED（UFCNVgZW6OE）纯潜行 12 号房实录与 Calum Gillam（pKz8G1MMUdg）双保险箱实录：先经后巷蓝色后门潜入 Drip Drops 后仓撬 1 号保险箱拿 4124 密码，再横穿后巷上对街黄色公寓 2F 进 12 号房勒晕 2 敌，输入 4124 开厨房隐藏保险箱并扫空绿墙鞋仓。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'UFCNVgZW6OE',
          author: 'GPSOLVED',
          title: 'GTA 6 - Illegal Sneaker Trade 100% Stealth Guide (All Key Valuables)',
          url: 'https://www.youtube.com/watch?v=UFCNVgZW6OE',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'crack_safe',
            title: '绕后巷进 Drip Drops 蓝色后门，放倒后仓守卫撬 1 号保险箱',
            tip: '避开正面店员柜台，绕至建筑北侧后巷推开蓝色后门，背身放倒后仓看守 #1；直接撬开墙角 1 号小型保险箱（无需密码），务必阅读旁边写有密码 4124 及对街公寓位置的纸条。',
            path: [[880, 200], [550, 225], [550, 260], [520, 345], [785, 310]],
            targetEnemyIds: ['st-e1'],
            targetPoiId: 'st-safe-1',
            videoTimeSec: 12,
          },
          {
            step: 2,
            floor: '1f',
            action: 'move',
            title: '出后门横穿后巷，翻过低矮水泥墙登黄色公寓 2F 楼梯',
            tip: '从蓝色后门原路退出后巷，径直走向对面黄色公寓楼，翻越低矮水泥挡墙沿外置楼梯跑上二楼外廊。',
            path: [[785, 310], [550, 260], [560, 145], [560, 95]],
            targetPoiId: 'st-stairs-up',
            videoTimeSec: 24,
          },
          {
            step: 3,
            floor: '2f',
            action: 'melee_kill',
            title: '潜入 2F 12 号房，依次放倒厨房与绿墙藏鞋暗室 2 名守卫',
            tip: '沿二楼走廊找到标牌「12」的敞开房门静步潜入，先贴鞋盒架放倒厨房看守 #2，再潜入东侧绿墙鞋仓勒晕坐在账本桌旁的鞋贩头目 #3。',
            path: [[720, 540], [345, 525], [345, 485], [345, 310], [510, 300], [695, 255]],
            targetEnemyIds: ['st-e2', 'st-e3'],
            targetPoiId: 'st-door-12',
            videoTimeSec: 48,
          },
          {
            step: 4,
            floor: '2f',
            action: 'crack_safe',
            title: '输入 4124 开启厨房白灶台旁 2 号隐藏保险箱，扫空鞋仓撤离',
            tip: '先搜走绿墙暗室办公桌现金与限量球鞋货品，再回到厨房白灶台右侧壁橱，在密码盘输入 4124 开启 2 号隐藏保险箱（约 $2,290 现金），沿二楼楼梯回后巷驾车无声撤离。',
            path: [[695, 255], [705, 330], [510, 300], [375, 200], [345, 485], [720, 540]],
            targetPoiId: 'st-safe-2',
            videoTimeSec: 96,
          },
        ],
      },
      {
        id: 'st-front-shop-two-safe',
        title: 'Drip Drops 门面切入 + 双保险箱全流程（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '行李袋'],
        estimatedTimeSec: 247,
        summary:
          'Calum Gillam Gaming（pKz8G1MMUdg）完整双保险箱教学路线：从德尔里奥大道 Drip Drops 正门观察并突破后仓拿 1 号保险箱与 4124 密码，再穿后门上对街黄色公寓 12 号房开启 4124 保险箱。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'pKz8G1MMUdg',
          author: 'Calum Gillam Gaming',
          title: 'GTA 6 Drip Drops illegal sneaker trade operation location and safe code (4124)',
          url: 'https://www.youtube.com/watch?v=pKz8G1MMUdg',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'crack_safe',
            title: '由 Drip Drops 门面切入后仓，开 1 号保险箱并读 4124 线索',
            tip: '进入德尔里奥大道 Drip Drops 门面触发线索后突破红色后门（或绕后巷潜入），清后仓并撬开 1 号免密码保险箱，读纸条解锁 4124 与对街 12 号房标记。',
            path: [[550, 620], [550, 580], [710, 435], [785, 310]],
            targetEnemyIds: ['st-e1'],
            targetPoiId: 'st-safe-1',
            videoTimeSec: 66,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '穿后巷直奔黄色公寓 12 号房，输入 4124 开启 2 号保险箱',
            tip: '出后门穿过后巷上 2F 进 12 号房，清除室内 2 敌后在厨房灶台旁输入 4124 开 2 号隐藏保险箱并扫空绿墙鞋仓。',
            path: [[720, 540], [345, 485], [345, 310], [375, 200], [510, 300], [705, 330]],
            targetEnemyIds: ['st-e2', 'st-e3'],
            targetPoiId: 'st-safe-2',
            videoTimeSec: 168,
          },
        ],
      },
    ],
  },
];
