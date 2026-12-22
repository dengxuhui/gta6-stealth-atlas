import type { TacticalLocation } from '../../types/tactical';

export const FINAL_CHAPTER_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. Farm Fix Meth Lab (农场修理冰毒实验室) — 1:1 Reconstructed from jagBMdN6ydU
  // =========================================================================
  {
    id: 'fc-farm-fix-meth-lab',
    name: { zh: '农场修理冰毒实验室', en: 'Farm Fix Meth Lab' },
    category: 'gang_hideout',
    faction: 'Final Chapter MC（终章摩托帮）',
    region: 'Belville（贝尔维尔 · 伦纳德县）',
    difficulty: 3,
    safeCode: '2121',
    rewards: [
      '2F 角落办公室桌下保险箱（密码 2121，关键贵重品 #1，约 $1,764+ 现金）',
      'Throttler Verro 独特霰弹枪（2F 走廊工作台武器箱，关键贵重品 #2）',
      'Western Searing Zombie Bobber 定制摩托（1F 车库位，关键贵重品 #3）',
      '后院制毒棚与 1F 制毒工作台成批冰毒与现金（单趟总计约 $4,480+）',
    ],
    summary:
      '按 Perfect Score（jagBMdN6ydU）实录 1:1 复原：从贝尔维尔大院后侧围栏缺口潜入，先摸进东侧独立制毒棚勒晕制毒员并查看记事本拿到密码 2121；出棚后踩墙边的蓝色集装箱爬上屋顶、从天窗跳进 2F，开 2121 保险箱并拿 Throttler Verro 霰弹枪；最后下 1F 扫空冰毒工作台，骑车库内的 Western Searing Zombie Bobber 沿排水渠撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 农场主仓库 · 后院制毒棚与车库',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ff-rear-yard', label: '北侧围栏缺口与货柜空地（Navitrak 蓝柜）', x: 50, y: 40, w: 990, h: 170, kind: 'outdoor' },
          { id: 'ff-lab-shed', label: '东侧独立制毒棚（密码 2121 记事本 / 冰毒架）', x: 750, y: 230, w: 260, h: 195, kind: 'restricted' },
          { id: 'ff-west-alley', label: '西侧外墙空地', x: 50, y: 230, w: 120, h: 310, kind: 'outdoor' },
          { id: 'ff-main-floor', label: '主仓库 1F 制毒工作台区（办公室正下方）', x: 170, y: 230, w: 320, h: 310, kind: 'restricted' },
          { id: 'ff-garage-bay', label: '主仓库 1F 车库位（Searing Zombie Bobber）', x: 490, y: 230, w: 220, h: 310, kind: 'indoor' },
          { id: 'ff-drain-exit', label: '南侧农场院道与混凝土排水渠撤离口', x: 50, y: 540, w: 990, h: 120, kind: 'road' },
        ],
        walls: [
          // Main Farm Fix warehouse outer shell
          [170, 230, 710, 230],
          [710, 230, 710, 540],
          [170, 540, 710, 540],
          [170, 230, 170, 540],
          // Warehouse internal divider (meth tables vs garage bay)
          [490, 230, 490, 540],
          // Detached rear lab shed outer shell
          [750, 230, 1010, 230],
          [1010, 230, 1010, 425],
          [750, 425, 1010, 425],
          [750, 230, 750, 425],
          // North perimeter fence
          [50, 40, 1040, 40],
        ],
        doors: [
          { x1: 230, y1: 40, x2: 285, y2: 40 }, // Rear fence gap
          { x1: 750, y1: 300, x2: 750, y2: 345 }, // Lab shed side door
          { x1: 490, y1: 355, x2: 490, y2: 405 }, // Warehouse to garage bay
          { x1: 545, y1: 540, x2: 655, y2: 540 }, // Garage bay wide roller door
          { x1: 300, y1: 540, x2: 345, y2: 540 }, // Warehouse south personnel door
        ],
        obstacles: [
          { id: 'ff-tank1', x: 340, y: 85, w: 120, h: 42, kind: 'container', label: '立式储油罐' },
          { id: 'ff-navitrak', x: 520, y: 72, w: 175, h: 58, kind: 'container', label: 'Navitrak 集装箱' },
          { id: 'ff-barrier', x: 420, y: 155, w: 110, h: 24, kind: 'cover', label: '混凝土掩体墙' },
          { id: 'ff-container', x: 590, y: 182, w: 110, h: 46, kind: 'container', label: '蓝色集装箱（踩它上屋顶）' },
          { id: 'ff-meth-t1', x: 220, y: 315, w: 155, h: 52, kind: 'table', label: '1F 冰毒包装工作台 A' },
          { id: 'ff-meth-t2', x: 220, y: 410, w: 155, h: 52, kind: 'table', label: '1F 冰毒提纯工作台 B' },
          { id: 'ff-shed-freezer', x: 895, y: 265, w: 85, h: 125, kind: 'container', label: '蓝光冷藏制毒架' },
          { id: 'ff-shed-bench', x: 785, y: 260, w: 80, h: 42, kind: 'table', label: '记事本工作台 (2121)' },
          { id: 'ff-bobber', x: 575, y: 390, w: 55, h: 95, kind: 'vehicle', label: 'Searing Zombie Bobber' },
        ],
      },
      {
        id: '2f',
        label: '2F 屋顶天窗 · 上层铁架廊桥与角落办公室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ff-roof-north', label: '北侧屋顶（从集装箱爬上来 → 开着的天窗）', x: 320, y: 50, w: 410, h: 110, kind: 'outdoor' },
          { id: 'ff-catwalk', label: '2F 铁架过道与工作台区（Throttler Verro 霰弹枪）', x: 320, y: 160, w: 410, h: 170, kind: 'restricted' },
          { id: 'ff-office', label: '2F 角落主办公室（2121 桌下保险箱）', x: 320, y: 330, w: 245, h: 210, kind: 'restricted' },
          { id: 'ff-void', label: '1F 仓库挑空区（下方即制毒桌与车库）', x: 565, y: 330, w: 165, h: 210, kind: 'indoor' },
        ],
        walls: [
          [320, 160, 730, 160],
          [730, 160, 730, 540],
          [320, 540, 730, 540],
          [320, 160, 320, 540],
          // Office partition
          [320, 330, 565, 330],
          [565, 330, 565, 540],
        ],
        doors: [
          { x1: 415, y1: 160, x2: 465, y2: 160 }, // Skylight drop onto upper catwalk
          { x1: 425, y1: 330, x2: 470, y2: 330 }, // Catwalk to 2F corner office
          { x1: 635, y1: 330, x2: 685, y2: 330 }, // Interior stairs down to 1F
        ],
        obstacles: [
          { id: 'ff-skylight', x: 405, y: 90, w: 70, h: 62, kind: 'cover', label: '开放式屋顶天窗' },
          { id: 'ff-office-desk', x: 355, y: 425, w: 130, h: 55, kind: 'table', label: '黑色立柜保险箱 (2121)' },
          { id: 'ff-gun-counter', x: 525, y: 185, w: 145, h: 48, kind: 'table', label: '武器箱工作台（Verro 霰弹枪）' },
          { id: 'ff-boxes', x: 365, y: 265, w: 48, h: 42, kind: 'container', label: '纸箱掩体' },
        ],
      },
    ],
    pois: [
      { id: 'ff-fence-entry', floor: '1f', type: 'entry', x: 258, y: 55, label: '北侧围栏缺口潜入点' },
      { id: 'ff-code-note', floor: '1f', type: 'loot_valuable', x: 825, y: 282, label: '制毒棚记事本 (2121)', note: '查看桌上记事本获取保险箱密码 2121' },
      { id: 'ff-shed-meth', floor: '1f', type: 'loot_valuable', x: 870, y: 365, label: '制毒棚冰毒货架' },
      { id: 'ff-container-climb', floor: '1f', type: 'stairs', x: 645, y: 205, label: '踩蓝集装箱上屋顶' },
      { id: 'ff-skylight-drop', floor: '2f', type: 'entry', x: 440, y: 121, label: '天窗跳进 2F' },
      { id: 'ff-safe', floor: '2f', type: 'safe', x: 405, y: 455, label: '2F 办公室黑保险箱 (2121)' },
      { id: 'ff-shotgun', floor: '2f', type: 'loot_weapon', x: 595, y: 215, label: 'Throttler Verro 霰弹枪' },
      { id: 'ff-stairs-2f', floor: '2f', type: 'stairs', x: 660, y: 355, label: '下 1F 室内楼梯' },
      { id: 'ff-stairs-1f', floor: '1f', type: 'stairs', x: 445, y: 260, label: '室内楼梯口' },
      { id: 'ff-floor-meth', floor: '1f', type: 'loot_valuable', x: 300, y: 385, label: '1F 制毒台冰毒与现金' },
      { id: 'ff-bike-extract', floor: '1f', type: 'vehicle_extract', x: 602, y: 440, label: 'Western Searing Zombie Bobber' },
    ],
    enemies: [
      { id: 'ff-e1', label: '油罐区外围哨兵 #1', floor: '1f', x: 390, y: 175, facingDeg: 250, fovDeg: 65, fovRadius: 120, role: 'lookout' },
      { id: 'ff-e2', label: '棚屋走廊巡逻 #2', floor: '1f', x: 650, y: 150, facingDeg: 180, fovDeg: 70, fovRadius: 125, patrolPath: [[580, 150], [730, 150]], role: 'patrol' },
      { id: 'ff-e3', label: '制毒棚操作员 #3', floor: '1f', x: 830, y: 318, facingDeg: 270, fovDeg: 60, fovRadius: 95, role: 'guard' },
      { id: 'ff-e4', label: '2F 办公室看守 #4', floor: '2f', x: 495, y: 440, facingDeg: 210, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
      { id: 'ff-e5', label: '1F 院门巡逻 #5', floor: '1f', x: 355, y: 585, facingDeg: 0, fovDeg: 70, fovRadius: 125, patrolPath: [[275, 585], [470, 585]], role: 'patrol' },
      { id: 'ff-e6', label: '车库外侧哨兵 #6', floor: '1f', x: 745, y: 510, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
    ],
    routes: [
      {
        id: 'ff-roof-skylight-stealth',
        title: '制毒棚取码 + 集装箱上房跳天窗全收集（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '徒手近战'],
        estimatedTimeSec: 277,
        summary:
          'Perfect Score（jagBMdN6ydU）实录全流程：北围栏缺口清外围哨兵 → 进东侧独立制毒棚勒晕操作员拿 2121 密码与冰毒 → 踩棚边蓝集装箱上屋顶、跳天窗入 2F → 开 2121 保险箱 + 拿 Throttler Verro 霰弹枪 → 下 1F 扫毒台并骑 Searing Zombie Bobber 沿水渠逃离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'jagBMdN6ydU',
          author: 'Perfect Score',
          title: 'GTA 6 - Farm Fix Meth Lab 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=jagBMdN6ydU',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '北侧围栏缺口潜入，清外围哨兵并摸进独立制毒棚',
            tip: '从北侧铁丝网缺口蹲伏绕过储油罐，借混凝土矮墙掩体消音解决哨兵 #1 与巡逻 #2，沿集装箱外侧进入东侧独立制毒棚侧门。',
            path: [[258, 55], [320, 155], [450, 175], [720, 185], [725, 322], [750, 322]],
            targetEnemyIds: ['ff-e1', 'ff-e2'],
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '勒晕制毒员，读记事本取 2121 密码并扫空蓝光货架',
            tip: '背身贴近正对着工作台的制毒员 #3 无声勒晕，查看桌面记事本获取保险箱密码 2121，并顺手收走蓝光架与推车上的成批冰毒。',
            path: [[750, 322], [830, 318], [825, 282], [870, 365], [750, 322]],
            targetEnemyIds: ['ff-e3'],
            targetPoiId: 'ff-code-note',
            videoTimeSec: 80,
          },
          {
            step: 3,
            floor: '1f',
            action: 'move',
            title: '出棚踩蓝色集装箱，爬上主仓库屋顶',
            tip: '出制毒棚就能看到靠墙的蓝色集装箱。爬上箱顶，翻上旁边的低屋顶，再攀一层到主屋顶，找掀开的那扇天窗。',
            path: [[750, 322], [728, 280], [728, 205], [645, 205]],
            targetPoiId: 'ff-container-climb',
            videoTimeSec: 120,
          },
          {
            step: 4,
            floor: '2f',
            action: 'crack_safe',
            title: '跳天窗进 2F，清办公室守卫并输 2121 开保险箱',
            tip: '从天窗落到堆纸箱的 2F，推门进角落办公室解决看守 #4，在靠墙的黑色保险箱输入 2121，拿走首件关键贵重品与桌面现金。实录里下午 1 点左右 #4 正开着保险箱，放倒他就不用输密码。',
            path: [[645, 85], [440, 121], [440, 160], [448, 248], [448, 330], [495, 440], [405, 455]],
            targetEnemyIds: ['ff-e4'],
            targetPoiId: 'ff-safe',
            videoTimeSec: 170,
          },
          {
            step: 5,
            floor: '2f',
            action: 'loot',
            title: '折返上层工作台拿 Throttler Verro 霰弹枪并下 1F',
            tip: '离开办公室回到北侧 2F 廊桥工作台，打开武器箱取得独特霰弹枪 Throttler Verro（关键贵重品 #2），随后沿东侧室内楼梯下到 1F。',
            path: [[405, 455], [448, 330], [448, 235], [595, 215], [660, 245], [660, 355]],
            targetPoiId: 'ff-shotgun',
            videoTimeSec: 205,
          },
          {
            step: 6,
            floor: '1f',
            action: 'extract',
            title: '清 1F 冰毒台与院门巡逻，骑 Searing Zombie Bobber 撤离',
            tip: '下到 1F 后顺手近战解决门外巡逻 #5，搜空办公室正下方的 1F 冰毒工作台；穿门进入车库位骑上 Western Searing Zombie Bobber（关键贵重品 #3），冲出卷帘门沿南侧混凝土排水渠扬长而去。',
            path: [[445, 260], [300, 385], [322, 540], [355, 585], [322, 540], [490, 380], [602, 440], [602, 540], [602, 635]],
            targetEnemyIds: ['ff-e5'],
            targetPoiId: 'ff-bike-extract',
            videoTimeSec: 250,
          },
        ],
      },
      {
        id: 'ff-fast-valuables-sweep',
        title: '三件关键贵重品极速潜行收集流（Trophy Tom 验证）',
        style: 'cheese_creative',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 196,
        summary:
          'Trophy Tom（8JI5lQ_z1jA）实录 3 分钟速拿路线（适配 Kyle 支线后直接直奔贵重品）：跳过制毒棚，直接上屋顶跳天窗进 2F，先拿 Throttler Verro 霰弹枪、输入已知密码 2121 开箱，再下 1F 骑走 Searing Zombie Bobber。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '8JI5lQ_z1jA',
          author: 'Trophy Tom',
          title: 'GTA 6 - Farm Fix Meth Lab - All Key Valuables (After Kyle Quest End)',
          url: 'https://www.youtube.com/watch?v=8JI5lQ_z1jA',
        },
        steps: [
          {
            step: 1,
            floor: '2f',
            action: 'loot',
            title: '踩蓝集装箱上屋顶跳天窗，先取 Throttler Verro 霰弹枪',
            tip: '已掌握密码 2121 时不用进制毒棚，直接踩旁边的蓝色集装箱上屋顶，跳天窗落入 2F，先开工作台武器箱拿到 Throttler Verro（贵重品 1/3）。',
            path: [[645, 85], [440, 121], [440, 160], [470, 235], [595, 215]],
            targetPoiId: 'ff-shotgun',
            videoTimeSec: 10,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '直入角落办公室，输入 2121 开保险箱',
            tip: '解决室内看守 #4 后直接输入 2121 开启桌下保险箱（贵重品 2/3），立刻转东侧楼梯下楼。',
            path: [[595, 215], [448, 248], [448, 330], [405, 455], [448, 330], [660, 355]],
            targetEnemyIds: ['ff-e4'],
            targetPoiId: 'ff-safe',
            videoTimeSec: 83,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '穿库骑走 Western Searing Zombie Bobber',
            tip: '下楼梯直穿隔墙门进入车库位，骑上 Western Searing Zombie Bobber（贵重品 3/3）快速驶离贝尔维尔大院。',
            path: [[445, 260], [490, 380], [602, 440], [602, 540], [602, 635]],
            targetPoiId: 'ff-bike-extract',
            videoTimeSec: 115,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Biker Hideout (飞车党酒吧据点 · The Thirsty Wolf) — 1:1 from 2bnlCZlkQWk
  // =========================================================================
  {
    id: 'fc-biker-hideout',
    name: { zh: '飞车党酒吧据点', en: 'Biker Hideout' },
    category: 'gang_hideout',
    faction: 'Final Chapter MC（终章摩托帮）',
    region: 'Belville（贝尔维尔）',
    difficulty: 4,
    safeCode: '1982',
    rewards: [
      '战利品室大型保险箱（密码 1982，关键贵重品 #1，约 $6,440~$8,000 现金）',
      'Ride Free H&L .38 独特左轮手枪（战利品室炸药箱上，关键贵重品 #2）',
      'LCC Monarch Avarus 定制巡航摩托（后院车棚，关键贵重品 #3，售价 $4,900）',
      '圆桌与茶几冰毒、散落现金、吧台收银机与燃烧瓶弹药补给',
    ],
    summary:
      '按 Perfect Score（2bnlCZlkQWk）实录 1:1 复原：终章帮“渴狼酒吧（The Thirsty Wolf）”视野交错且灌木不可穿透，推荐携带消音狙击/消音手枪并善用肾上腺素与专注技能。先从骷髅涂鸦侧门点杀近点守卫，再爬上铁皮屋顶边回专注边清光啤酒花园与外廊；随后潜入酒吧主厅、清空绿色后门战利品室，借墙上 1982 建帮横幅开保险箱并取 Ride Free .38 左轮，最后从后双开门骑走 LCC Monarch Avarus。',
    floors: [
      {
        id: '1f',
        label: '1F 渴狼酒吧主厅 · 啤酒花园与后院车棚',
        width: 1100,
        height: 700,
        zones: [
          { id: 'bh-highway', label: '西侧公路灌木与木板外墙（潜入起点）', x: 40, y: 60, w: 150, h: 580, kind: 'grass' },
          { id: 'bh-beer-garden', label: '南侧露天啤酒花园（黄阳伞桌 / 密集外围哨兵）', x: 190, y: 390, w: 500, h: 250, kind: 'outdoor' },
          { id: 'bh-veranda', label: '有顶木廊（室外台球桌 / 进入酒吧门廊）', x: 190, y: 295, w: 500, h: 95, kind: 'outdoor' },
          { id: 'bh-bar-hall', label: '渴狼酒吧主厅（黑白格地板 / 吧台 / 室内台球桌）', x: 190, y: 60, w: 410, h: 235, kind: 'indoor' },
          { id: 'bh-loot-room', label: '东侧战利品室（1982 横幅 / 大保险箱 / .38 左轮）', x: 600, y: 60, w: 230, h: 235, kind: 'restricted' },
          { id: 'bh-rear-bay', label: '东侧后院工作车棚（LCC Monarch Avarus 摩托）', x: 830, y: 60, w: 220, h: 400, kind: 'outdoor' },
        ],
        walls: [
          // Wooden compound perimeter fence
          [190, 60, 190, 640],
          [190, 640, 690, 640],
          [690, 390, 690, 640],
          // Main bar + loot room building shell
          [190, 60, 830, 60],
          [830, 60, 830, 295],
          [190, 295, 830, 295],
          // Partition between main bar hall and right-hand loot room
          [600, 60, 600, 295],
          // Rear courtyard back fence
          [830, 60, 1050, 60],
          [1050, 60, 1050, 460],
        ],
        doors: [
          { x1: 190, y1: 455, x2: 190, y2: 515 }, // Final Chapter Ambrosia skull side gate
          { x1: 310, y1: 295, x2: 360, y2: 295 }, // Covered veranda to main bar hall
          { x1: 600, y1: 165, x2: 600, y2: 210 }, // Green door into loot room
          { x1: 830, y1: 155, x2: 830, y2: 210 }, // Back double doors to rear courtyard work bay
          { x1: 910, y1: 460, x2: 990, y2: 460 }, // Rear courtyard exit gate
        ],
        obstacles: [
          { id: 'bh-umb1', x: 310, y: 475, w: 72, h: 72, kind: 'table', label: '黄伞酒桌 A' },
          { id: 'bh-umb2', x: 510, y: 490, w: 72, h: 72, kind: 'table', label: '黄伞酒桌 B' },
          { id: 'bh-out-pool', x: 430, y: 320, w: 120, h: 52, kind: 'table', label: '外廊台球桌' },
          { id: 'bh-bar-counter', x: 225, y: 95, w: 185, h: 44, kind: 'cover', label: '主吧台与收银机' },
          { id: 'bh-in-pool', x: 390, y: 185, w: 120, h: 62, kind: 'table', label: '室内台球桌' },
          { id: 'bh-safe-box', x: 622, y: 78, w: 46, h: 46, kind: 'container', label: '大型保险箱 (1982)' },
          { id: 'bh-ammo-crate', x: 735, y: 85, w: 68, h: 42, kind: 'container', label: '炸药箱 (.38 左轮)' },
          { id: 'bh-meth-round', x: 705, y: 185, w: 68, h: 68, kind: 'table', label: '冰毒圆桌与现金' },
          { id: 'bh-avarus', x: 925, y: 195, w: 58, h: 98, kind: 'vehicle', label: 'LCC Monarch Avarus' },
        ],
      },
      {
        id: 'roof',
        label: '屋顶 · 铁皮棚专注回能狙击高台',
        width: 1100,
        height: 700,
        zones: [
          { id: 'bh-roof-deck', label: '铁皮屋顶与廊棚顶（自然恢复专注条，俯瞰啤酒花园）', x: 190, y: 270, w: 500, h: 140, kind: 'outdoor' },
          { id: 'bh-roof-garden-view', label: '下方啤酒花园视野区（消音狙击/手枪逐个点杀）', x: 190, y: 410, w: 500, h: 230, kind: 'restricted' },
        ],
        walls: [
          [190, 270, 690, 270],
          [690, 270, 690, 410],
          [190, 410, 690, 410],
          [190, 270, 190, 410],
        ],
        doors: [
          { x1: 190, y1: 315, x2: 190, y2: 365 }, // Climb up from west wooden fence
        ],
        obstacles: [
          { id: 'bh-r-umb1', x: 310, y: 475, w: 72, h: 72, kind: 'table', label: '下方黄伞桌 A' },
          { id: 'bh-r-umb2', x: 510, y: 490, w: 72, h: 72, kind: 'table', label: '下方黄伞桌 B' },
        ],
      },
    ],
    pois: [
      { id: 'bh-bush-entry', floor: '1f', type: 'entry', x: 105, y: 485, label: '西侧灌木潜入点' },
      { id: 'bh-skull-gate', floor: '1f', type: 'entry', x: 190, y: 485, label: '终章帮骷髅涂鸦侧门' },
      { id: 'bh-roof-climb', floor: '1f', type: 'stairs', x: 165, y: 340, label: '翻上铁皮棚屋顶' },
      { id: 'bh-roof-snipe', floor: 'roof', type: 'entry', x: 435, y: 385, label: '屋顶专注狙击位' },
      { id: 'bh-bar-door', floor: '1f', type: 'entry', x: 335, y: 295, label: '渴狼酒吧主厅入口' },
      { id: 'bh-banner-1982', floor: '1f', type: 'loot_valuable', x: 640, y: 235, label: '1982 建帮横幅墙' },
      { id: 'bh-safe', floor: '1f', type: 'safe', x: 645, y: 105, label: '战利品室大保险箱 (1982)' },
      { id: 'bh-revolver', floor: '1f', type: 'loot_weapon', x: 768, y: 105, label: 'Ride Free H&L .38 左轮' },
      { id: 'bh-meth-table', floor: '1f', type: 'loot_valuable', x: 738, y: 215, label: '圆桌冰毒与散落现金' },
      { id: 'bh-avarus-poi', floor: '1f', type: 'vehicle_extract', x: 954, y: 245, label: 'LCC Monarch Avarus' },
    ],
    enemies: [
      { id: 'bh-e1', label: '侧门摩托哨兵 #1', floor: '1f', x: 248, y: 485, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'lookout' },
      { id: 'bh-e2', label: '黄伞桌酒客 #2', floor: '1f', x: 375, y: 555, facingDeg: 270, fovDeg: 70, fovRadius: 120, role: 'guard' },
      { id: 'bh-e3', label: '啤酒花园巡逻 #3', floor: '1f', x: 565, y: 555, facingDeg: 180, fovDeg: 70, fovRadius: 130, patrolPath: [[430, 585], [630, 520]], hasRadio: true, role: 'patrol' },
      { id: 'bh-e4', label: '屋顶俯瞰花园哨兵 #4', floor: 'roof', x: 460, y: 515, facingDeg: 90, fovDeg: 70, fovRadius: 120, patrolPath: [[360, 515], [560, 515]], role: 'patrol' },
      { id: 'bh-e5', label: '外廊台球桌看守 #5', floor: '1f', x: 585, y: 345, facingDeg: 180, fovDeg: 65, fovRadius: 125, role: 'guard' },
      { id: 'bh-e6', label: '酒吧吧台守卫 #6', floor: '1f', x: 325, y: 170, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'bh-e7', label: '战利品室头目 #7', floor: '1f', x: 675, y: 175, facingDeg: 180, fovDeg: 65, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
      { id: 'bh-e8', label: '后院车棚哨兵 #8', floor: '1f', x: 930, y: 365, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'lookout' },
    ],
    routes: [
      {
        id: 'bh-roof-focus-stealth',
        title: '肾上腺素 + 屋顶专注清园 100% 潜行（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 4,
        patchVersion: 'v1.02',
        requiredGear: ['消音狙击步枪 / 消音手枪', '肾上腺素注射器'],
        estimatedTimeSec: 421,
        summary:
          'Perfect Score（2bnlCZlkQWk）实录全流程：骷髅侧门先清近点 → 沿西木墙登顶铁皮棚，开肾上腺素与专注清光啤酒花园与外廊（空档趴屋顶回满专注） → 入渴狼主厅清绿色后门战利品室 → 输 1982 开大保险箱 + 拿 Ride Free .38 左轮 → 后双开门骑 LCC Monarch Avarus 撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '2bnlCZlkQWk',
          author: 'Perfect Score',
          title: 'GTA 6 - Biker Hideout 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=2bnlCZlkQWk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '灌木隐蔽接近骷髅侧门，消音点杀门口与近桌哨兵',
            tip: '注意外围灌木无法穿透子弹。贴西侧木墙摸到“Final Chapter Ambrosia”骷髅涂鸦门缝，先点杀门口哨兵 #1，再绕木墙外侧去爬屋顶。',
            path: [[105, 485], [190, 485], [220, 485], [165, 485], [165, 340]],
            targetEnemyIds: ['bh-e1'],
            targetPoiId: 'bh-skull-gate',
            videoTimeSec: 32,
          },
          {
            step: 2,
            floor: 'roof',
            action: 'silenced_kill',
            title: '登铁皮屋顶配合肾上腺素与专注，分段清光啤酒花园',
            tip: '翻上铁皮棚屋顶后立刻蹲伏。开启肾上腺素与专注条连点花园内 #2、#3、#4 与外廊守卫；清完一波后先留在屋顶等待专注条自然回满再跳下。',
            path: [[190, 340], [340, 380], [435, 385], [575, 380]],
            targetEnemyIds: ['bh-e2', 'bh-e3', 'bh-e4'],
            targetPoiId: 'bh-roof-snipe',
            videoTimeSec: 115,
          },
          {
            step: 3,
            floor: '1f',
            action: 'silenced_kill',
            title: '跳入外廊清台球桌看守，潜入渴狼酒吧主厅',
            tip: '确认院内清空后落入有顶木廊，清理台球桌看守 #5，推门进入黑白格地板的渴狼酒吧主厅，消音解决吧台附近守卫 #6，贴掩体摸向东侧绿色房门。',
            path: [[435, 345], [585, 345], [335, 345], [335, 295], [325, 170], [565, 188]],
            targetEnemyIds: ['bh-e5', 'bh-e6'],
            targetPoiId: 'bh-bar-door',
            videoTimeSec: 265,
          },
          {
            step: 4,
            floor: '1f',
            action: 'crack_safe',
            title: '透绿门击杀战利品室头目，按 1982 横幅开保险箱并拿左轮',
            tip: '在绿色门缝处先解决室内头目 #7。墙上挂着 Final Chapter 建帮横幅写明 1982：先搜圆桌与茶几的冰毒/现金，再在左上角大保险箱输入 1982（关键贵重品 #1），最后取走炸药箱上的 Ride Free H&L .38 左轮（关键贵重品 #2）。',
            path: [[565, 188], [600, 188], [675, 175], [738, 215], [645, 105], [768, 105]],
            targetEnemyIds: ['bh-e7'],
            targetPoiId: 'bh-safe',
            videoTimeSec: 365,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '推后双开门入车棚，骑 LCC Monarch Avarus 无声撤离',
            tip: '从战利品室东侧后双开门静步进入后院工作车棚，避开或解决南角哨兵 #8，跨上紫色涂装的 LCC Monarch Avarus（关键贵重品 #3）驶出后门即可完美结算。',
            path: [[768, 105], [805, 182], [830, 182], [954, 245], [950, 460], [950, 560]],
            targetEnemyIds: ['bh-e8'],
            targetPoiId: 'bh-avarus-poi',
            videoTimeSec: 408,
          },
        ],
      },
      {
        id: 'bh-sticky-bomb-cops-cheese',
        title: '粘弹引警借刀清场 · 零杀伤非致命逃课流（360GameTV 验证）',
        style: 'cheese_creative',
        difficulty: 1,
        patchVersion: 'v1.02',
        requiredGear: ['粘性炸弹 x1'],
        estimatedTimeSec: 311,
        summary:
          '360GameTV（7moO72gHdh0）实录非致命神技：在远离帮派守卫的墙外丢一枚粘弹并退远引爆，爆炸声会引来贝尔维尔警察与终章摩托帮火并，等警方帮你清光守卫且离场后，零杀伤大摇大摆进战利品室开 1982 保险箱、拿 .38 左轮并骑 Monarch Avarus 撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '7moO72gHdh0',
          author: '360GameTV',
          title: 'GTA 6 Biker Hideout - I Worked SO Hard... the Cops Did Everything! (Stealth, Non-Lethal)',
          url: 'https://www.youtube.com/watch?v=7moO72gHdh0',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'whistle_lure',
            title: '外围空地引爆粘弹，坐等警方替你清空摩托帮',
            tip: '在西侧公路边远离守卫的位置投掷一枚粘性炸弹并后撤至灌木后引爆。注意切勿炸伤敌人以免招致通缉，巡警抵达后会主动与终章帮交火并清场。',
            path: [[85, 560], [150, 520], [85, 420]],
            videoTimeSec: 35,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '警车撤离后径直入战利品室，开 1982 保险箱并取 .38 左轮',
            tip: '待现场安静且警员离去后，穿过酒吧主厅进入战利品室，输入 1982 开启大型保险箱并拿走炸药箱上的 Ride Free H&L .38 左轮与桌上冰毒。',
            path: [[190, 485], [335, 345], [335, 295], [565, 188], [600, 188], [645, 105], [768, 105]],
            targetPoiId: 'bh-safe',
            videoTimeSec: 215,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '后院骑走 LCC Monarch Avarus 无伤收官',
            tip: '从后双开门进入车棚，跨上 LCC Monarch Avarus 驶出大院，全程零杀伤零通缉拿下全额潜行奖励。',
            path: [[768, 105], [830, 182], [954, 245], [950, 460], [950, 560]],
            targetPoiId: 'bh-avarus-poi',
            videoTimeSec: 285,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Hog Stars Garage (猪星摩托修车厂) — 1:1 Reconstructed from 1yIWRA3HgYY
  // =========================================================================
  {
    id: 'fc-hog-stars-garage',
    name: { zh: '猪星摩托修车厂', en: 'Hog Stars Garage' },
    category: 'gang_hideout',
    faction: 'Final Chapter MC（终章摩托帮）',
    region: 'Ambrosia（安布罗西亚）',
    difficulty: 3,
    rewards: [
      '后方办公室小型保险箱（无需密码直接撬开，关键贵重品 #1）',
      'Final Chapter Shortstraw 独特霰弹枪（休息室裱框背心下方木柜，关键贵重品 #2）',
      "Bravado Devil's Rope Gauntlet 防弹定制肌肉车（主车库位，关键贵重品 #3）",
      '休息室茶几冰毒现金与前院工位散落物资（总计 $6,100~$10,300）',
    ],
    summary:
      '按 Perfect Score（1yIWRA3HgYY）实录 1:1 复原：位于安布罗西亚“Big Joe 洗车行”后方，主屋无密码保险箱（直接撬开）。先借后墙垃圾箱翻上屋顶、避开侧院看门犬并从天窗空降主车库；贴车潜入后方休息室点杀办公室守卫，撬开 Sprunk 冰箱旁保险箱、扫空茶几冰毒并拿裱框背心下的 Final Chapter Shortstraw 霰弹枪；最后借肌肉车掩体清前院工位，驾防弹 Bravado Devil\'s Rope Gauntlet 驶离。',
    floors: [
      {
        id: '1f',
        label: '1F 猪星主车库 · 后方休息室与前院摩托工位',
        width: 1100,
        height: 700,
        zones: [
          { id: 'hs-rear-alley', label: '北侧砖墙后巷（垃圾箱登顶位 / 侧院看门犬区）', x: 50, y: 40, w: 990, h: 120, kind: 'outdoor' },
          { id: 'hs-office', label: '东北后方办公室（Sprunk 冰箱旁免密保险箱）', x: 755, y: 160, w: 235, h: 165, kind: 'restricted' },
          { id: 'hs-lounge', label: '东侧帮派休息室（Shortstraw 霰弹枪 / 冰毒茶几）', x: 525, y: 160, w: 230, h: 270, kind: 'restricted' },
          { id: 'hs-main-bay', label: '封闭主车库（天窗正下方 / Devil\'s Rope Gauntlet）', x: 145, y: 160, w: 380, h: 270, kind: 'indoor' },
          { id: 'hs-open-workshop', label: '南侧开放式 HOG STARS 摩托修车工位与前院', x: 145, y: 430, w: 845, h: 220, kind: 'road' },
        ],
        walls: [
          // Main enclosed garage + lounge + office shell
          [145, 160, 990, 160],
          [990, 160, 990, 430],
          [145, 430, 990, 430],
          [145, 160, 145, 430],
          // Internal partitions
          [525, 160, 525, 430],
          [755, 160, 755, 325],
          [755, 325, 990, 325],
        ],
        doors: [
          { x1: 525, y1: 275, x2: 525, y2: 325 }, // Main bay to back lounge
          { x1: 755, y1: 225, x2: 755, y2: 270 }, // Back lounge to back office
          { x1: 260, y1: 430, x2: 390, y2: 430 }, // Main bay wide garage door to front lot
          { x1: 620, y1: 430, x2: 665, y2: 430 }, // Lounge side exit to workshop
        ],
        obstacles: [
          { id: 'hs-dumpster', x: 280, y: 112, w: 85, h: 42, kind: 'container', label: '后墙垃圾箱（登顶）' },
          { id: 'hs-gauntlet', x: 275, y: 245, w: 85, h: 140, kind: 'vehicle', label: "Devil's Rope Gauntlet" },
          { id: 'hs-chopper', x: 420, y: 315, w: 48, h: 85, kind: 'vehicle', label: '库内摩托' },
          { id: 'hs-vest-cab', x: 550, y: 178, w: 92, h: 36, kind: 'table', label: '背心木柜（Shortstraw）' },
          { id: 'hs-coffee-t', x: 595, y: 295, w: 98, h: 55, kind: 'table', label: '冰毒与现金茶几' },
          { id: 'hs-sprunk', x: 880, y: 178, w: 42, h: 42, kind: 'container', label: 'Sprunk 绿冰箱' },
          { id: 'hs-safe-cab', x: 932, y: 178, w: 42, h: 42, kind: 'container', label: '免密小保险箱' },
          { id: 'hs-lift1', x: 560, y: 505, w: 115, h: 46, kind: 'table', label: '摩托升降工位 A' },
          { id: 'hs-lift2', x: 755, y: 505, w: 125, h: 46, kind: 'table', label: '工具工作台 B' },
        ],
      },
      {
        id: 'roof',
        label: '屋顶 · 垃圾箱翻墙与天窗空降点',
        width: 1100,
        height: 700,
        zones: [
          { id: 'hs-roof-deck', label: '修车厂木板/铁皮屋顶（避开侧院看门犬，直达主车库天窗）', x: 145, y: 160, w: 845, h: 270, kind: 'outdoor' },
        ],
        walls: [
          [145, 160, 990, 160],
          [990, 160, 990, 430],
          [145, 430, 990, 430],
          [145, 160, 145, 430],
        ],
        doors: [
          { x1: 295, y1: 160, x2: 350, y2: 160 }, // Climb up from rear dumpster
        ],
        obstacles: [
          { id: 'hs-skylight-box', x: 285, y: 265, w: 72, h: 68, kind: 'cover', label: '主车库开放天窗' },
        ],
      },
    ],
    pois: [
      { id: 'hs-dumpster-poi', floor: '1f', type: 'stairs', x: 322, y: 132, label: '后墙垃圾箱翻屋顶' },
      { id: 'hs-roof-drop', floor: 'roof', type: 'entry', x: 320, y: 300, label: '天窗空降主车库' },
      { id: 'hs-safe', floor: '1f', type: 'safe', x: 952, y: 205, label: '办公室免密保险箱（直接撬开）', note: '位于绿色 Sprunk Light 冰箱旁，无需密码' },
      { id: 'hs-lounge-loot', floor: '1f', type: 'loot_valuable', x: 645, y: 322, label: '休息室茶几冰毒与现金' },
      { id: 'hs-shotgun', floor: '1f', type: 'loot_weapon', x: 595, y: 198, label: 'Final Chapter Shortstraw 霰弹枪' },
      { id: 'hs-bench-loot', floor: '1f', type: 'loot_valuable', x: 815, y: 528, label: '前院工作台物资' },
      { id: 'hs-gauntlet-poi', floor: '1f', type: 'vehicle_extract', x: 318, y: 315, label: "Bravado Devil's Rope Gauntlet" },
    ],
    enemies: [
      { id: 'hs-e1', label: '侧院看门犬（可用零食引开）', floor: '1f', x: 640, y: 105, facingDeg: 180, fovDeg: 90, fovRadius: 110, patrolPath: [[560, 105], [760, 105]], role: 'lookout' },
      { id: 'hs-e2', label: '后方办公室守卫 #1', floor: '1f', x: 830, y: 255, facingDeg: 180, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
      { id: 'hs-e3', label: '主车库门口巡逻 #2', floor: '1f', x: 455, y: 475, facingDeg: 270, fovDeg: 70, fovRadius: 125, patrolPath: [[340, 475], [530, 475]], role: 'patrol' },
      { id: 'hs-e4', label: '前院工位技师 #3', floor: '1f', x: 655, y: 555, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'hs-e5', label: '洗车行方向哨兵 #4', floor: '1f', x: 880, y: 565, facingDeg: 230, fovDeg: 65, fovRadius: 120, hasRadio: true, role: 'lookout' },
    ],
    routes: [
      {
        id: 'hs-dumpster-skylight-stealth',
        title: '垃圾箱登顶天窗空降 + 防弹肌肉车撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '零食（可选，引开看门犬）'],
        estimatedTimeSec: 248,
        summary:
          'Perfect Score（1yIWRA3HgYY）实录全流程：后巷垃圾箱爬屋顶避开看门犬 → 天窗直落主车库 → 过休息室点杀办公室守卫并撬开免密保险箱 → 扫茶几冰毒并拿 Shortstraw 霰弹枪 → 借肌肉车掩体清前院工位 → 驾驶防弹 Devil\'s Rope Gauntlet 撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '1yIWRA3HgYY',
          author: 'Perfect Score',
          title: 'GTA 6 - Hog Stars Garage 100% Stealth Raid (Safe & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=1yIWRA3HgYY',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '绕至北侧砖墙后巷，踩垃圾箱翻上屋顶避开看门犬',
            tip: '从 Big Joe 洗车行后方绕到修车厂北砖墙，踩垃圾箱翻上屋顶即可完美绕开侧院看门犬（若走地面可用零食投喂安抚防止吠叫）。',
            path: [[110, 95], [322, 132]],
            targetPoiId: 'hs-dumpster-poi',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: 'roof',
            action: 'move',
            title: '沿屋顶木板潜行至开放天窗，空降主车库',
            tip: '蹲伏穿过屋顶避开下方视野，从主车库上方的开放天窗悄然落入黑色肌肉车旁。',
            path: [[322, 160], [320, 300]],
            targetPoiId: 'hs-roof-drop',
            videoTimeSec: 36,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '潜入休息室点杀办公室守卫，撬开 Sprunk 冰箱旁免密保险箱',
            tip: '推门进入东侧休息室，透过门框消音爆头办公室守卫 #1；随后走进办公室，在绿色 Sprunk Light 冰箱旁直接按提示撬开小型保险箱（无需密码，关键贵重品 #1），并顺手清桌面现金。',
            path: [[320, 300], [525, 300], [720, 250], [755, 250], [830, 255], [952, 205]],
            targetEnemyIds: ['hs-e2'],
            targetPoiId: 'hs-safe',
            videoTimeSec: 78,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '扫空休息室茶几冰毒，拿裱框背心下的 Shortstraw 霰弹枪',
            tip: '退回休息室将圆茶几与吧台的冰毒、散落现金装袋，随后在墙上裱框帮派背心下方的木柜取走 Final Chapter Shortstraw 独特霰弹枪（关键贵重品 #2）。',
            path: [[952, 205], [755, 250], [645, 322], [595, 198], [525, 300]],
            targetPoiId: 'hs-shotgun',
            videoTimeSec: 118,
          },
          {
            step: 5,
            floor: '1f',
            action: 'silenced_kill',
            title: '借肌肉车掩体点杀前院工位守卫，补搜工作台',
            tip: '回到主车库，利用黑色 Gauntlet 车尾与墙柱作掩体，消音解决车库门外巡逻 #2、工位技师 #3 与哨兵 #4，顺手摸走开放工位工作台的现金与弹药。',
            path: [[525, 300], [365, 395], [340, 430], [455, 475], [655, 555], [815, 528], [340, 430]],
            targetEnemyIds: ['hs-e3', 'hs-e4', 'hs-e5'],
            targetPoiId: 'hs-bench-loot',
            videoTimeSec: 165,
          },
          {
            step: 6,
            floor: '1f',
            action: 'extract',
            title: "驾驶防弹 Bravado Devil's Rope Gauntlet 无声撤离",
            tip: "返回主车库坐进防弹定制肌肉车 Bravado Devil's Rope Gauntlet（关键贵重品 #3），平稳驶出前院即可永久收藏或卖给 Moses 并拿到全额潜行奖励。",
            path: [[340, 430], [318, 315], [325, 430], [325, 620]],
            targetPoiId: 'hs-gauntlet-poi',
            videoTimeSec: 238,
          },
        ],
      },
      {
        id: 'hs-splinter-cell-ghost',
        title: '细胞分裂式纯隐匿零通缉速清流（LunarGaming 验证）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 近战', '消音手枪（备用）'],
        estimatedTimeSec: 202,
        summary:
          'LunarGaming（RStcpDOIsF8）实录 3 分半高效潜行流：不清理前院多余守卫，贴侧墙潜入直取免密保险箱与 Shortstraw 霰弹枪，趁前院巡逻背身直接发动 Gauntlet 肌肉车零通缉离场。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'RStcpDOIsF8',
          author: 'LunarGaming',
          title: 'GTA 6 – How To Hog Stars Garage Valuables Like Its Splinter Cell (100% Stealth)',
          url: 'https://www.youtube.com/watch?v=RStcpDOIsF8',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'melee_kill',
            title: '屋顶天窗切入，近战放倒办公室守卫并撬开保险箱',
            tip: '由垃圾箱登顶跳天窗入库，全程保持蹲伏贴墙进休息室，背身勒晕办公室守卫 #1 后立刻撬开 Sprunk 冰箱旁保险箱。',
            path: [[320, 300], [525, 300], [755, 250], [830, 255], [952, 205]],
            targetEnemyIds: ['hs-e2'],
            targetPoiId: 'hs-safe',
            videoTimeSec: 65,
          },
          {
            step: 2,
            floor: '1f',
            action: 'loot',
            title: '拿走 Shortstraw 霰弹枪，跳过前院直接发车撤离',
            tip: '顺手拿走裱框背心下的 Shortstraw 霰弹枪，返回主车库等门外巡逻 #2 转向右侧时坐上 Devil\'s Rope Gauntlet 加速驶离。',
            path: [[952, 205], [755, 250], [595, 198], [525, 300], [318, 315], [325, 430], [325, 620]],
            targetPoiId: 'hs-gauntlet-poi',
            videoTimeSec: 155,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Irons Building Supply (艾恩斯建材行) — 1:1 Reconstructed from Oc_8WX4R3uo
  // =========================================================================
  {
    id: 'fc-irons-building-supply',
    name: { zh: '艾恩斯建材行', en: 'Irons Building Supply' },
    category: 'gang_hideout',
    faction: 'Final Chapter MC（终章摩托帮）',
    region: 'Ambrosia（安布罗西亚）',
    difficulty: 4,
    rewards: [
      '2F 办公室小型保险箱（无需密码直接撬开，关键贵重品 #1）',
      'Final Chapter KVGA-12 独特霰弹枪（1F 俱乐部木吧台后方，关键贵重品 #2）',
      '1F 制毒工坊成桌可卡因砖块（每叠 +$1,200，单趟高达 $13,200~$23,200）',
      'Western Nightblade 定制摩托（1F 车库楼梯下方，可骑乘撤离交予 Moses）',
    ],
    summary:
      '按 Perfect Score（Oc_8WX4R3uo）实录 1:1 复原：终章帮位于安布罗西亚西部铁路旁的可卡因分销枢纽，收益极高。先爬东侧外墙铁梯登上白铁皮屋顶，居高临下消音清光院内货车与木料堆旁守卫；再从开放天窗落入 2F L 型廊桥撬开办公室免密保险箱；随后下室内楼梯至 1F，取吧台后 Final Chapter KVGA-12 霰弹枪并扫空整桌可卡因砖块，最后骑楼梯下的 Western Nightblade 驶出车道。',
    floors: [
      {
        id: '1f',
        label: '1F 建材仓库 · 俱乐部吧台与可卡因工坊',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ibs-yard', label: '南侧铁路旁建材堆场（Navitrak 红卡车 / 货车 / 摩托群）', x: 50, y: 455, w: 990, h: 200, kind: 'outdoor' },
          { id: 'ibs-club-bar', label: '西侧 1F 俱乐部吧台区（KVGA-12 霰弹枪）', x: 110, y: 80, w: 310, h: 355, kind: 'restricted' },
          { id: 'ibs-coke-lab', label: '中部 1F 可卡因制毒包装区（高额可卡因砖桌）', x: 420, y: 80, w: 315, h: 355, kind: 'restricted' },
          { id: 'ibs-garage', label: '东侧 1F 仓库车库与楼梯间（Western Nightblade）', x: 735, y: 80, w: 225, h: 355, kind: 'indoor' },
          { id: 'ibs-east-ladder', label: '东外墙铁梯通道（登白铁皮屋顶）', x: 960, y: 80, w: 85, h: 355, kind: 'outdoor' },
        ],
        walls: [
          // Main warehouse outer shell
          [110, 80, 960, 80],
          [960, 80, 960, 435],
          [110, 435, 960, 435],
          [110, 80, 110, 435],
          // Internal partitions
          [420, 80, 420, 435],
          [735, 80, 735, 435],
          // South fence perimeter
          [50, 655, 1040, 655],
        ],
        doors: [
          { x1: 420, y1: 230, x2: 420, y2: 280 }, // Clubhouse bar to cocaine lab
          { x1: 735, y1: 230, x2: 735, y2: 280 }, // Cocaine lab to garage bay
          { x1: 800, y1: 435, x2: 900, y2: 435 }, // Garage bay wide exit door
          { x1: 220, y1: 435, x2: 265, y2: 435 }, // West side warehouse door
          { x1: 820, y1: 655, x2: 920, y2: 655 }, // South driveway fence gate
        ],
        obstacles: [
          { id: 'ibs-bar-cnt', x: 155, y: 155, w: 185, h: 48, kind: 'cover', label: '木质吧台（KVGA-12）' },
          { id: 'ibs-coke-t1', x: 465, y: 140, w: 195, h: 52, kind: 'table', label: '可卡因分装长桌 A' },
          { id: 'ibs-coke-t2', x: 465, y: 295, w: 195, h: 52, kind: 'table', label: '可卡因砖块长桌 B' },
          { id: 'ibs-nightblade', x: 820, y: 270, w: 58, h: 98, kind: 'vehicle', label: 'Western Nightblade' },
          { id: 'ibs-semi', x: 175, y: 505, w: 230, h: 72, kind: 'vehicle', label: 'Navitrak 红色半挂卡车' },
          { id: 'ibs-lumber', x: 465, y: 515, w: 115, h: 62, kind: 'container', label: '码放建材木料堆' },
          { id: 'ibs-van', x: 645, y: 505, w: 118, h: 58, kind: 'vehicle', label: '白色厢式货车' },
        ],
      },
      {
        id: '2f',
        label: '2F 白铁皮屋顶 · L型廊桥与主办公室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'ibs-roof-edge', label: '南侧白铁皮屋顶边缘（俯瞰堆场狙击 5 名守卫）', x: 110, y: 345, w: 850, h: 110, kind: 'outdoor' },
          { id: 'ibs-catwalk-2f', label: '2F L型上层廊桥（天窗空降点 → 室内楼梯）', x: 420, y: 80, w: 540, h: 265, kind: 'restricted' },
          { id: 'ibs-office-2f', label: '2F 西北角落主办公室与休息区（免密保险箱）', x: 110, y: 80, w: 310, h: 265, kind: 'restricted' },
        ],
        walls: [
          [110, 80, 960, 80],
          [960, 80, 960, 345],
          [110, 345, 960, 345],
          [110, 80, 110, 345],
          [420, 80, 420, 345],
        ],
        doors: [
          { x1: 960, y1: 375, x2: 960, y2: 425 }, // Exterior ladder onto roof edge
          { x1: 640, y1: 345, x2: 695, y2: 345 }, // Open rooftop skylight down to 2F catwalk
          { x1: 420, y1: 185, x2: 420, y2: 235 }, // Catwalk to 2F main office
          { x1: 825, y1: 150, x2: 880, y2: 150 }, // Interior stairs down to 1F garage
        ],
        obstacles: [
          { id: 'ibs-skylight', x: 635, y: 365, w: 68, h: 52, kind: 'cover', label: '开放式天窗' },
          { id: 'ibs-2f-safe', x: 155, y: 115, w: 52, h: 48, kind: 'container', label: '2F 免密小保险箱' },
          { id: 'ibs-2f-sofa', x: 245, y: 235, w: 120, h: 58, kind: 'cover', label: '办公室沙发休息区' },
        ],
      },
    ],
    pois: [
      { id: 'ibs-ladder-1f', floor: '1f', type: 'stairs', x: 995, y: 395, label: '东墙外置登顶铁梯' },
      { id: 'ibs-roof-vantage', floor: '2f', type: 'entry', x: 520, y: 405, label: '屋顶俯瞰堆场狙击位' },
      { id: 'ibs-skylight-2f', floor: '2f', type: 'entry', x: 668, y: 325, label: '天窗空降 2F 廊桥' },
      { id: 'ibs-safe', floor: '2f', type: 'safe', x: 180, y: 145, label: '2F 办公室免密保险箱', note: '无需密码，互动直接撬开' },
      { id: 'ibs-stairs-2f', floor: '2f', type: 'stairs', x: 852, y: 155, label: '室内楼梯下 1F' },
      { id: 'ibs-stairs-1f', floor: '1f', type: 'stairs', x: 852, y: 145, label: '1F 车库楼梯口' },
      { id: 'ibs-kvga12', floor: '1f', type: 'loot_weapon', x: 245, y: 178, label: 'Final Chapter KVGA-12 霰弹枪' },
      { id: 'ibs-coke-loot', floor: '1f', type: 'loot_valuable', x: 560, y: 225, label: '1F 可卡因砖块工作桌' },
      { id: 'ibs-bike-poi', floor: '1f', type: 'vehicle_extract', x: 849, y: 318, label: 'Western Nightblade' },
    ],
    enemies: [
      { id: 'ibs-e1', label: '半挂卡车旁巡逻 #1', floor: '1f', x: 315, y: 595, facingDeg: 0, fovDeg: 70, fovRadius: 125, patrolPath: [[220, 595], [430, 595]], role: 'patrol' },
      { id: 'ibs-e2', label: '木料堆看守 #2', floor: '1f', x: 525, y: 595, facingDeg: 270, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'ibs-e3', label: '白货车摩托群哨兵 #3', floor: '1f', x: 715, y: 585, facingDeg: 180, fovDeg: 70, fovRadius: 125, hasRadio: true, role: 'patrol' },
      { id: 'ibs-e4', label: '堆场狙击目标波次 (2~3人)', floor: '2f', x: 465, y: 430, facingDeg: 90, fovDeg: 70, fovRadius: 115, patrolPath: [[320, 430], [640, 430]], role: 'patrol' },
      { id: 'ibs-e5', label: '2F 办公室看守 #4', floor: '2f', x: 285, y: 185, facingDeg: 0, fovDeg: 65, fovRadius: 110, hasRadio: true, role: 'lieutenant' },
      { id: 'ibs-e6', label: '1F 可卡因工坊守卫 #5', floor: '1f', x: 585, y: 245, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'ibs-e7', label: '南车道出口哨兵 #6', floor: '1f', x: 870, y: 615, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'lookout' },
    ],
    routes: [
      {
        id: 'ibs-roof-snipe-skylight',
        title: '外墙梯登顶狙院 + 天窗直落满载撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '大容量行李袋'],
        estimatedTimeSec: 244,
        summary:
          'Perfect Score（Oc_8WX4R3uo）实录全流程：爬东外墙铁梯登白铁皮屋顶，居高消音点杀堆场 5 名守卫 → 跳开放天窗落 2F 廊桥撬开办公室免密保险箱 → 下室内楼梯取 1F 吧台 KVGA-12 霰弹枪 → 扫空两张可卡因砖桌（进账 $13,200+）→ 骑 Western Nightblade 驶出车道。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'Oc_8WX4R3uo',
          author: 'Perfect Score',
          title: 'GTA 6 - Irons Building Supply 100% Stealth Raid (Safe & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=Oc_8WX4R3uo',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '贴东外墙避开堆场视线，攀爬铁梯登上白铁皮屋顶',
            tip: '从安布罗西亚西部铁路旁接近艾恩斯建材行东侧外墙，确认无人注视后爬上外置铁梯直达屋顶。',
            path: [[1015, 585], [995, 395]],
            targetPoiId: 'ibs-ladder-1f',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '2f',
            action: 'silenced_kill',
            title: '伏在屋顶边缘，消音点杀堆场卡车与木料堆旁守卫',
            tip: '在白铁皮屋顶南沿蹲伏移动，借高度优势依次消音爆头 Navitrak 红卡车、建材木料堆与白色货车旁的终章帮巡逻守卫，彻底清空下方堆场威胁。',
            path: [[960, 400], [740, 405], [520, 405], [320, 405], [668, 405]],
            targetEnemyIds: ['ibs-e1', 'ibs-e2', 'ibs-e3', 'ibs-e4'],
            targetPoiId: 'ibs-roof-vantage',
            videoTimeSec: 45,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '天窗空降 2F 廊桥，清办公室并撬开免密保险箱',
            tip: '从开放式屋顶天窗落至 2F L型廊桥，推门进入西北主办公室解决看守 #4，直接撬开小型橱柜保险箱（无需密码，关键贵重品 #1），随后沿廊桥前往东侧室内楼梯下楼。',
            path: [[668, 345], [668, 210], [420, 210], [285, 185], [180, 145], [420, 210], [852, 210], [852, 155]],
            targetEnemyIds: ['ibs-e5'],
            targetPoiId: 'ibs-safe',
            videoTimeSec: 105,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '下 1F 穿廊直取吧台后 Final Chapter KVGA-12 霰弹枪',
            tip: '沿楼梯下到 1F 车库，穿门清理可卡因区守卫 #5，随后进入西侧俱乐部房间，在木质吧台后方拾取独特霰弹枪 Final Chapter KVGA-12（关键贵重品 #2）。',
            path: [[852, 145], [785, 255], [735, 255], [585, 245], [420, 255], [245, 178]],
            targetEnemyIds: ['ibs-e6'],
            targetPoiId: 'ibs-kvga12',
            videoTimeSec: 165,
          },
          {
            step: 5,
            floor: '1f',
            action: 'loot',
            title: '扫空 1F 可卡因工坊两张砖块长桌（单趟 $13,200+）',
            tip: '返回中部制毒工坊，将工作台上的整批可卡因砖块全部装入行李袋（每叠 +$1,200），收益迅速突破 $13,200。',
            path: [[245, 178], [420, 255], [560, 165], [560, 320], [735, 255]],
            targetPoiId: 'ibs-coke-loot',
            videoTimeSec: 195,
          },
          {
            step: 6,
            floor: '1f',
            action: 'extract',
            title: '清车道口哨兵，骑 Western Nightblade 驶离交予 Moses',
            tip: '确认南车道铁门外哨兵 #6 已清除后，跨上 1F 车库楼梯下停放的 Western Nightblade 定制摩托，直接冲出大门沿公路无声撤离。',
            path: [[735, 255], [849, 318], [850, 435], [870, 615], [870, 655]],
            targetEnemyIds: ['ibs-e7'],
            targetPoiId: 'ibs-bike-poi',
            videoTimeSec: 230,
          },
        ],
      },
      {
        id: 'ibs-fence-dual-valuables',
        title: '后院缺口低位切入 · 双关键贵重品潜行速通（Trophy Tom 验证）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['徒手近战', '消音手枪'],
        estimatedTimeSec: 249,
        summary:
          'Trophy Tom（sflD0jRjMdE）实录 4 分钟全潜行双贵重品路线：从后院铁丝网缺口低位潜入仓库，先登室内楼梯至 2F 撬开办公室免密保险箱，再下 1F 俱乐部吧台取走 KVGA-12 霰弹枪后原路无声撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'sflD0jRjMdE',
          author: 'Trophy Tom',
          title: 'GTA 6 - Irons Building Supply - All Key Valuables - Full Stealth Walkthrough',
          url: 'https://www.youtube.com/watch?v=sflD0jRjMdE',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '从西侧库门低位切入，沿车库室内楼梯上 2F',
            tip: '避开南堆场开阔地，贴建筑墙根潜入 1F 后直穿可卡因区（勒晕守卫 #5）上东侧室内楼梯。',
            path: [[242, 435], [420, 255], [585, 245], [735, 255], [852, 145]],
            targetEnemyIds: ['ibs-e6'],
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '沿 2F 廊桥进入主办公室，撬开免密保险箱（贵重品 1/2）',
            tip: '解决 2F 办公室看守 #4 后直接撬开免密小保险箱，立刻返回楼梯下 1F。',
            path: [[852, 155], [420, 210], [285, 185], [180, 145], [420, 210], [852, 155]],
            targetEnemyIds: ['ibs-e5'],
            targetPoiId: 'ibs-safe',
            videoTimeSec: 95,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '取 1F 吧台 Final Chapter KVGA-12 霰弹枪（贵重品 2/2）撤离',
            tip: '回到 1F 俱乐部房间拿走木吧台后的 Final Chapter KVGA-12 霰弹枪，顺手装袋可卡因后从西侧库门无声离场。',
            path: [[852, 145], [735, 255], [420, 255], [245, 178], [242, 435], [120, 520]],
            targetPoiId: 'ibs-kvga12',
            videoTimeSec: 142,
          },
        ],
      },
    ],
  },
];
