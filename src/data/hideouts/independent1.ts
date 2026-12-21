import type { TacticalLocation } from '../../types/tactical';

export const INDEPENDENT_PART1_HIDEOUTS: TacticalLocation[] = [
  // =========================================================================
  // 1. Slator Towing Inc (斯莱特拖车公司) — 1:1 Reconstructed from y0HIyCM9mVY
  // =========================================================================
  {
    id: 'ind-slator-towing',
    name: { zh: '斯莱特拖车公司', en: 'Slator Towing Inc' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（地方帮派）',
    region: 'Salton, Vice City（索尔顿 · 罪恶城）',
    difficulty: 2,
    rewards: [
      '办公室保险箱（免密码强行撬开，关键战利品 1/2）',
      'Imponte Bloodbath Phoenix 独特肌肉车（修车工位，关键战利品 2/2）',
      '办公室桌面散落现金与手枪弹药',
      '可选择留车入库或卖给 Moses 变现',
    ],
    summary:
      '按 Perfect Score（y0HIyCM9mVY）实录 1:1 复原：位于罪恶城国际机场东侧索尔顿南部的封闭式黑车拆解厂。翻过涂鸦混凝土后墙潜入带顶棚休息区，避开院内巡逻罗威纳护卫犬，消音清场后进遮阳伞旁小办公室撬开免密码保险箱，再横穿中庭清空 Auto Repairs 修车工位，驾驶红黑涂装 Imponte Bloodbath Phoenix 从大门无声撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 拖车厂大院 · 办公室与修车工位',
        width: 1100,
        height: 700,
        zones: [
          { id: 'st-street', label: '北侧索尔顿公路与大门入口', x: 60, y: 40, w: 980, h: 95, kind: 'road' },
          { id: 'st-courtyard', label: '中央混凝土大院（白色遮阳伞 / 罗威纳犬巡逻区）', x: 350, y: 150, w: 390, h: 400, kind: 'outdoor' },
          { id: 'st-repair-bays', label: '西侧 Auto Repairs 开放式修车工位（Phoenix 停放点）', x: 100, y: 150, w: 250, h: 400, kind: 'restricted' },
          { id: 'st-office', label: '东侧小型办公室（免密码保险箱与桌面现金）', x: 740, y: 170, w: 230, h: 210, kind: 'restricted' },
          { id: 'st-canopy-bar', label: '东南带棚休息吧台（后墙翻越潜入点）', x: 740, y: 380, w: 230, h: 170, kind: 'indoor' },
          { id: 'st-rear-alley', label: '南侧涂鸦混凝土后墙外草坡', x: 100, y: 565, w: 870, h: 95, kind: 'grass' },
        ],
        walls: [
          // Compound outer perimeter walls
          [100, 150, 970, 150],
          [970, 150, 970, 550],
          [100, 550, 970, 550],
          [100, 150, 100, 550],
          // Office walls
          [740, 170, 970, 170],
          [740, 170, 740, 380],
          [740, 380, 970, 380],
          // Canopy bar inner pillar line
          [740, 380, 740, 550],
          // Repair bay back partition
          [350, 150, 350, 210],
          [350, 490, 350, 550],
        ],
        doors: [
          { x1: 485, y1: 150, x2: 605, y2: 150 }, // Main compound vehicle gate
          { x1: 740, y1: 245, x2: 740, y2: 295 }, // Office front door
          { x1: 740, y1: 430, x2: 740, y2: 495 }, // Canopy lounge opening to courtyard
          { x1: 810, y1: 550, x2: 880, y2: 550 }, // Rear graffiti wall climb-over spot
          { x1: 350, y1: 230, x2: 350, y2: 470 }, // Open auto repair bays
        ],
        obstacles: [
          { id: 'st-umbrella', x: 590, y: 310, w: 68, h: 68, kind: 'table', label: '白色遮阳伞桌' },
          { id: 'st-dumpster', x: 430, y: 475, w: 90, h: 48, kind: 'container', label: '绿色垃圾箱' },
          { id: 'st-drums', x: 660, y: 465, w: 58, h: 52, kind: 'cover', label: '黄色油桶组' },
          { id: 'st-counter', x: 775, y: 420, w: 32, h: 105, kind: 'cover', label: '吧台掩体' },
          { id: 'st-desk', x: 830, y: 205, w: 110, h: 45, kind: 'table', label: '办公桌（现金）' },
          { id: 'st-phoenix', x: 165, y: 280, w: 120, h: 62, kind: 'vehicle', label: 'Bloodbath Phoenix' },
          { id: 'st-van', x: 170, y: 175, w: 115, h: 55, kind: 'vehicle', label: '白色厢车' },
          { id: 'st-pickup', x: 410, y: 185, w: 100, h: 50, kind: 'vehicle', label: '红棕皮卡' },
          { id: 'st-cones', x: 285, y: 385, w: 45, h: 55, kind: 'cover', label: '锥桶与油桶' },
        ],
      },
    ],
    pois: [
      { id: 'st-wall-entry', floor: '1f', type: 'entry', x: 845, y: 585, label: '涂鸦后墙翻越点' },
      { id: 'st-safe', floor: '1f', type: 'safe', x: 895, y: 285, label: '办公室保险箱（免密码）' },
      { id: 'st-office-cash', floor: '1f', type: 'loot_valuable', x: 885, y: 225, label: '办公桌现金与弹药' },
      { id: 'st-dog-zone', floor: '1f', type: 'body_hide', x: 545, y: 375, label: '罗威纳护卫犬活动区', note: '切勿惊动或可用零食引开' },
      { id: 'st-phoenix-poi', floor: '1f', type: 'vehicle_extract', x: 225, y: 310, label: 'Imponte Bloodbath Phoenix' },
      { id: 'st-main-gate', floor: '1f', type: 'entry', x: 545, y: 150, label: '拖车厂北大门出口' },
    ],
    enemies: [
      { id: 'st-e1', label: '吧台坐姿守卫 #1', floor: '1f', x: 845, y: 455, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'st-e2', label: '吧台坐姿守卫 #2', floor: '1f', x: 845, y: 495, facingDeg: 180, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'st-e3', label: '遮阳伞中庭守卫 #3', floor: '1f', x: 605, y: 290, facingDeg: 220, fovDeg: 70, fovRadius: 125, role: 'lookout' },
      { id: 'st-e4', label: '办公室内看守 #4', floor: '1f', x: 820, y: 310, facingDeg: 0, fovDeg: 65, fovRadius: 100, hasRadio: true, role: 'lieutenant' },
      { id: 'st-e5', label: '修车工位技师 #5', floor: '1f', x: 270, y: 430, facingDeg: 270, fovDeg: 65, fovRadius: 115, patrolPath: [[270, 440], [320, 355]], role: 'patrol' },
      { id: 'st-e6', label: 'Phoenix 旁守卫 #6', floor: '1f', x: 255, y: 245, facingDeg: 90, fovDeg: 65, fovRadius: 115, role: 'guard' },
    ],
    routes: [
      {
        id: 'st-rear-wall-stealth',
        title: '涂鸦后墙翻入 + 消音清场偷车（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '零食（可选引狗）'],
        estimatedTimeSec: 140,
        summary:
          'Perfect Score（y0HIyCM9mVY）实录全流程：翻越涂鸦混凝土后墙进入东南吧台顶棚 → 消音清掉吧台与遮阳伞守卫 → 进小办公室解决室内守卫并撬开免密码保险箱 → 横穿大院清修车工位 → 开红黑 Bloodbath Phoenix 冲出大门。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'y0HIyCM9mVY',
          author: 'Perfect Score',
          title: 'GTA 6 - Slator Towing Inc 100% Stealth Raid (Safe & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=y0HIyCM9mVY',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '翻越涂鸦混凝土后墙，借吧台掩体消音点杀前场 3 敌',
            tip: '从南侧草坡靠近涂鸦混凝土墙翻入带棚休息区，依托吧台掩体背身快速消音点杀坐姿守卫 #1、#2 与中庭白色遮阳伞旁守卫 #3，注意避开罗威纳护卫犬视线。',
            path: [[845, 585], [845, 540], [800, 485], [755, 455]],
            targetEnemyIds: ['st-e1', 'st-e2', 'st-e3'],
            targetPoiId: 'st-wall-entry',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '潜入东侧小办公室，清掉看守并撬开免密码保险箱',
            tip: '沿遮阳伞边缘蹲伏摸入办公室门，击倒室内头目 #4 后直接按撬开（Break Open）开启木柜上的黑色保险箱（无需密码），顺手扫光右侧办公桌现金与手枪弹药。',
            path: [[755, 455], [705, 360], [740, 270], [820, 310], [895, 285], [885, 225]],
            targetEnemyIds: ['st-e4'],
            targetPoiId: 'st-safe',
            videoTimeSec: 55,
          },
          {
            step: 3,
            floor: '1f',
            action: 'silenced_kill',
            title: '横穿大院清理 Auto Repairs 工位 2 名技师守卫',
            tip: '从办公室门口观察中庭无巡逻后，贴油桶与锥桶横穿至西侧修车工位，依次解决巡逻技师 #5 与车旁守卫 #6（注意别在罗威纳犬面前开火）。',
            path: [[885, 225], [740, 270], [560, 420], [350, 420], [270, 430], [255, 245]],
            targetEnemyIds: ['st-e5', 'st-e6'],
            videoTimeSec: 95,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '驾走 Imponte Bloodbath Phoenix 经北大门无声撤离',
            tip: '登上修车工位内的红黑独特肌肉车 Imponte Bloodbath Phoenix，倒出工位经北侧大门驶上索尔顿公路，全程零警报结算（可开回安全屋入库或卖给 Moses）。',
            path: [[255, 245], [225, 310], [490, 275], [545, 150], [545, 80]],
            targetPoiId: 'st-phoenix-poi',
            videoTimeSec: 120,
          },
        ],
      },
      {
        id: 'st-clean-no-dog-harm',
        title: '消音步枪零伤犬速清流（实录验证）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音突击步枪（La Polilla Negra VF-G1）'],
        estimatedTimeSec: 149,
        summary:
          'Maxemilio Gaming（qf9gxqIZ8N4）实录路线：全程不伤害场内罗威纳护卫犬，先清前院守卫拿保险箱，再清后场修车区驾驶 Bloodbath Phoenix 驶向 Moses 车行变现。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'qf9gxqIZ8N4',
          author: 'Maxemilio Gaming',
          title: "GTA 6 – Slator Towing Inc Clean Undetected Walkthrough | Imponte Bloodbath 77' Phoenix Location",
          url: 'https://www.youtube.com/watch?v=qf9gxqIZ8N4',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '侧翼无声潜入，先清前场与办公室守卫',
            tip: '避开罗威纳犬巡逻圈，从东南侧潜入后迅速清理前场守卫并进入小办公室撬开保险箱。',
            path: [[845, 585], [755, 455], [740, 270], [895, 285]],
            targetEnemyIds: ['st-e1', 'st-e2', 'st-e3', 'st-e4'],
            targetPoiId: 'st-safe',
            videoTimeSec: 30,
          },
          {
            step: 2,
            floor: '1f',
            action: 'extract',
            title: '清后场工位守卫，驾驶 Phoenix 无伤犬撤离',
            tip: '解决修车区 2 名守卫后直接上车驶出北门，不伤害护卫犬亦可 100% 零警报通关。',
            path: [[895, 285], [740, 270], [350, 340], [225, 310], [545, 150], [545, 80]],
            targetEnemyIds: ['st-e5', 'st-e6'],
            targetPoiId: 'st-phoenix-poi',
            videoTimeSec: 105,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. Vespucci Mansion (维斯普奇豪宅) — 1:1 Reconstructed from 2gJaZvoTUvM
  // =========================================================================
  {
    id: 'ind-vespucci-mansion',
    name: { zh: '维斯普奇豪宅', en: 'Vespucci Mansion' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（豪宅安保）',
    region: 'Vespucci Island, Vice City（维斯普奇岛 · 罪恶城）',
    difficulty: 3,
    rewards: [
      'Kingpin Heathen 独特突击步枪（2F 军械库墙架，关键战利品 1/4）',
      '2F 军械库双保险箱（均免密码撬开，关键战利品 2/4 & 3/4）',
      'Progen Royal Ruby Emerus 独特超跑（1F 车库，关键战利品 4/4）',
      '1F 餐厅紫椅餐桌可卡因包、客厅茶几现金与防弹衣',
    ],
    summary:
      '按 Perfect Score（2gJaZvoTUvM）实录 1:1 复原：位于维斯普奇岛海王星环路（Neptune Circle）的临海富豪庄园。避开正门，直接翻过东侧石砌围墙走外置螺旋楼梯直插 2F 军械库，一次拿齐 Kingpin Heathen 突击步枪与两座免密码保险箱，再经室内楼梯下 1F 客厅与餐厅扫空可卡因与现金，最后进车库开走紫红涂装 Progen Royal Ruby Emerus 超跑。',
    floors: [
      {
        id: '1f',
        label: '1F 海王星环路庭院 · 车库 · 客厅与临海泳池',
        width: 1100,
        height: 700,
        zones: [
          { id: 'vm-road', label: '南侧 Neptune Circle 街道与石砌围墙外', x: 60, y: 580, w: 980, h: 85, kind: 'road' },
          { id: 'vm-front-yard', label: '南侧前院车道（主铁门 / 黑色 SUV）', x: 140, y: 445, w: 660, h: 120, kind: 'outdoor' },
          { id: 'vm-east-path', label: '东侧石墙小道与外置螺旋楼梯基座', x: 800, y: 200, w: 170, h: 365, kind: 'outdoor' },
          { id: 'vm-garage', label: '西南双车位车库（Royal Ruby Emerus 超跑）', x: 140, y: 270, w: 230, h: 175, kind: 'restricted' },
          { id: 'vm-living', label: '1F 豪华客厅（蓝沙发 / 皇冠骷髅画 / 室内楼梯）', x: 370, y: 230, w: 230, h: 215, kind: 'indoor' },
          { id: 'vm-dining', label: '1F 金酒墙餐厅（紫椅餐桌可卡因与现金）', x: 600, y: 230, w: 200, h: 215, kind: 'indoor' },
          { id: 'vm-pool', label: '北侧临海泳池露台与游艇码头', x: 140, y: 95, w: 660, h: 135, kind: 'outdoor' },
          { id: 'vm-canal', label: '北侧维斯普奇岛运河水域', x: 60, y: 30, w: 980, h: 65, kind: 'water' },
        ],
        walls: [
          // Stone perimeter wall along Neptune Circle
          [140, 565, 970, 565],
          [140, 95, 140, 565],
          [970, 95, 970, 565],
          // Main villa 1F shell
          [140, 230, 800, 230],
          [140, 445, 800, 445],
          [800, 230, 800, 445],
          // Garage / Living / Dining partitions
          [370, 230, 370, 445],
          [600, 230, 600, 445],
        ],
        doors: [
          { x1: 420, y1: 565, x2: 530, y2: 565 }, // Main estate driveway gate
          { x1: 865, y1: 565, x2: 925, y2: 565 }, // East stone wall climb-over spot
          { x1: 195, y1: 445, x2: 315, y2: 445 }, // Garage overhead door
          { x1: 370, y1: 315, x2: 370, y2: 360 }, // Garage to living room door
          { x1: 600, y1: 315, x2: 600, y2: 365 }, // Living room to dining room arch
          { x1: 455, y1: 230, x2: 535, y2: 230 }, // Glass sliding doors to pool patio
          { x1: 675, y1: 230, x2: 745, y2: 230 }, // Dining room glass doors to pool
        ],
        obstacles: [
          { id: 'vm-emerus', x: 245, y: 305, w: 92, h: 110, kind: 'vehicle', label: 'Royal Ruby Emerus' },
          { id: 'vm-suv-in', x: 155, y: 305, w: 72, h: 110, kind: 'vehicle', label: '车库 SUV' },
          { id: 'vm-suv-out', x: 585, y: 470, w: 115, h: 55, kind: 'vehicle', label: '前院黑色 SUV' },
          { id: 'vm-sofa', x: 430, y: 295, w: 110, h: 48, kind: 'cover', label: '蓝色沙发茶几' },
          { id: 'vm-dining-tbl', x: 645, y: 305, w: 110, h: 68, kind: 'table', label: '餐厅长桌（可卡因）' },
          { id: 'vm-pool-water', x: 260, y: 120, w: 320, h: 80, kind: 'lane', label: '临海泳池' },
          { id: 'vm-spiral-base', x: 860, y: 310, w: 68, h: 68, kind: 'cover', label: '外置螺旋楼梯' },
        ],
      },
      {
        id: '2f',
        label: '2F 军械库 · 双保险箱 · 临海阳台',
        width: 1100,
        height: 700,
        zones: [
          { id: 'vm-2f-terrace', label: '东侧 2F 外阳台（螺旋楼梯顶 / 红垫藤椅）', x: 800, y: 200, w: 170, h: 310, kind: 'outdoor' },
          { id: 'vm-2f-hall', label: '2F 室内走廊与下楼楼梯井', x: 520, y: 330, w: 280, h: 115, kind: 'indoor' },
          { id: 'vm-2f-armory', label: '2F 核心军械库与书房（步枪架 + 2 座免密码保险箱）', x: 520, y: 185, w: 280, h: 145, kind: 'restricted' },
          { id: 'vm-2f-master', label: '2F 西侧主卧与衣帽间', x: 240, y: 185, w: 280, h: 260, kind: 'indoor' },
          { id: 'vm-2f-balcony', label: '北侧 2F 临海玻璃观景长廊（俯瞰泳池与游艇）', x: 240, y: 95, w: 560, h: 90, kind: 'outdoor' },
        ],
        walls: [
          [240, 185, 800, 185],
          [800, 185, 800, 445],
          [240, 445, 800, 445],
          [240, 185, 240, 445],
          [520, 185, 520, 445],
          [520, 330, 800, 330],
        ],
        doors: [
          { x1: 800, y1: 365, x2: 800, y2: 410 }, // 2F terrace entry wood door
          { x1: 675, y1: 330, x2: 720, y2: 330 }, // Hall to armory door (first right)
          { x1: 620, y1: 185, x2: 690, y2: 185 }, // Armory glass doors to canal balcony
          { x1: 520, y1: 365, x2: 520, y2: 410 }, // Hall to master suite
        ],
        obstacles: [
          { id: 'vm-2f-spiral', x: 860, y: 310, w: 68, h: 68, kind: 'cover', label: '外置螺旋楼梯顶' },
          { id: 'vm-2f-couch', x: 815, y: 420, w: 72, h: 36, kind: 'cover', label: '红垫藤椅' },
          { id: 'vm-2f-rack', x: 555, y: 205, w: 110, h: 28, kind: 'cover', label: '步枪墙架' },
          { id: 'vm-2f-cab1', x: 735, y: 205, w: 48, h: 48, kind: 'container', label: '保险箱柜 #1' },
          { id: 'vm-2f-cab2', x: 545, y: 270, w: 48, h: 48, kind: 'container', label: '保险箱柜 #2' },
        ],
      },
    ],
    pois: [
      { id: 'vm-wall-entry', floor: '1f', type: 'entry', x: 895, y: 585, label: '东侧石墙翻越点' },
      { id: 'vm-spiral-1f', floor: '1f', type: 'stairs', x: 895, y: 345, label: '外置螺旋楼梯（上 2F）' },
      { id: 'vm-spiral-2f', floor: '2f', type: 'stairs', x: 895, y: 345, label: '2F 外阳台入口' },
      { id: 'vm-rifle', floor: '2f', type: 'loot_weapon', x: 610, y: 220, label: 'Kingpin Heathen 突击步枪' },
      { id: 'vm-safe-1', floor: '2f', type: 'safe', x: 758, y: 228, label: '军械库保险箱 #1（免密码）' },
      { id: 'vm-safe-2', floor: '2f', type: 'safe', x: 568, y: 292, label: '军械库保险箱 #2（免密码）' },
      { id: 'vm-indoor-stairs-2f', floor: '2f', type: 'stairs', x: 565, y: 410, label: '室内楼梯（下 1F 客厅）' },
      { id: 'vm-coke', floor: '1f', type: 'loot_valuable', x: 700, y: 335, label: '餐厅餐桌可卡因包' },
      { id: 'vm-emerus-poi', floor: '1f', type: 'vehicle_extract', x: 290, y: 360, label: 'Progen Royal Ruby Emerus' },
      { id: 'vm-gate-btn', floor: '1f', type: 'entry', x: 475, y: 565, label: '庄园铁门出口' },
    ],
    enemies: [
      { id: 'vm-e1', label: '东侧车道巡逻 #1', floor: '1f', x: 745, y: 495, facingDeg: 180, fovDeg: 70, fovRadius: 125, patrolPath: [[680, 495], [820, 495]], role: 'patrol' },
      { id: 'vm-e2', label: '2F 外阳台守卫 #2', floor: '2f', x: 845, y: 245, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'lookout' },
      { id: 'vm-e3', label: '2F 观景廊巡逻 #3', floor: '2f', x: 440, y: 140, facingDeg: 0, fovDeg: 70, fovRadius: 135, patrolPath: [[340, 140], [650, 140]], hasRadio: true, role: 'patrol' },
      { id: 'vm-e4', label: '1F 客厅沙发守卫 #4', floor: '1f', x: 485, y: 365, facingDeg: 270, fovDeg: 65, fovRadius: 115, role: 'guard' },
      { id: 'vm-e5', label: '1F 泳池露台头目 #5', floor: '1f', x: 645, y: 165, facingDeg: 180, fovDeg: 70, fovRadius: 130, patrolPath: [[540, 165], [740, 165]], hasRadio: true, role: 'lieutenant' },
      { id: 'vm-e6', label: '前院正门岗哨 #6', floor: '1f', x: 390, y: 515, facingDeg: 90, fovDeg: 65, fovRadius: 120, role: 'guard' },
    ],
    routes: [
      {
        id: 'vm-east-spiral-stealth',
        title: '东墙翻入 + 外旋梯直插 2F 军械库（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 步枪', '潜行服（可选）'],
        estimatedTimeSec: 186,
        summary:
          'Perfect Score（2gJaZvoTUvM）实录全流程：翻东侧石墙走外置螺旋楼梯直上 2F → 进右手第一间军械库拿 Kingpin Heathen 突击步枪与两座免密码保险箱 → 走室内楼梯下 1F 客厅餐厅搜可卡因与现金 → 步行开铁门后进车库驾走 Progen Royal Ruby Emerus 超跑。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '2gJaZvoTUvM',
          author: 'Perfect Score',
          title: 'GTA 6 - Vespucci Mansion 100% Stealth Raid (Safes & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=2gJaZvoTUvM',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '翻越海王星环路东侧石墙，绕后贴上外置螺旋楼梯',
            tip: '避开正门岗哨 #6，在“PRIVATE PROPERTY”警示牌左侧翻过石砌围墙，趁车道巡逻 #1 背身穿过铁栏间隙，沿东侧小道直奔外置螺旋楼梯上 2F。',
            path: [[895, 585], [895, 520], [895, 345]],
            targetPoiId: 'vm-spiral-1f',
            videoTimeSec: 20,
          },
          {
            step: 2,
            floor: '2f',
            action: 'silenced_kill',
            title: '清除 2F 外阳台哨兵，潜入右手第一间军械库',
            tip: '登顶螺旋楼梯时先消音解决背对露台的阳台守卫 #2，再穿过红垫藤椅旁的木门进入 2F 走廊，右转进第一扇门即达核心军械库。',
            path: [[895, 345], [845, 245], [835, 385], [760, 385], [695, 330], [695, 275]],
            targetEnemyIds: ['vm-e2'],
            videoTimeSec: 45,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '取下 Kingpin Heathen 突击步枪，撬开双保险箱',
            tip: '先从墙架取下独特武器 Kingpin Heathen Assault Rifle（1/4），再依次撬开军械库内两座免密码保险箱（2/4、3/4）。若 2F 临海阳台巡逻 #3 靠近玻璃门，可从室内将其无声点杀。',
            path: [[695, 275], [610, 220], [758, 228], [568, 292], [695, 330], [565, 410]],
            targetEnemyIds: ['vm-e3'],
            targetPoiId: 'vm-safe-1',
            videoTimeSec: 75,
          },
          {
            step: 4,
            floor: '1f',
            action: 'loot',
            title: '经室内楼梯下 1F，清客厅与泳池残敌并扫空餐厅可卡因',
            tip: '下到 1F 客厅解决沙发守卫 #4 与泳池露台头目 #5，拿客厅茶几现金后步入东侧金酒墙餐厅，收走紫椅长桌上的全部可卡因包。',
            path: [[520, 390], [485, 365], [600, 340], [700, 335], [645, 165]],
            targetEnemyIds: ['vm-e4', 'vm-e5'],
            targetPoiId: 'vm-coke',
            videoTimeSec: 145,
          },
          {
            step: 5,
            floor: '1f',
            action: 'extract',
            title: '进西南车库偷走 Progen Royal Ruby Emerus 超跑撤离',
            tip: '穿过客厅西门进入车库，先确保前院守卫 #1、#6 已清除并提前开启庄园主铁门，登上紫红涂装 Progen Royal Ruby Emerus（4/4）静音驶出庄园完成完美结算。',
            path: [[700, 335], [600, 340], [370, 340], [290, 360], [255, 445], [475, 515], [475, 620]],
            targetEnemyIds: ['vm-e1', 'vm-e6'],
            targetPoiId: 'vm-emerus-poi',
            videoTimeSec: 175,
          },
        ],
      },
      {
        id: 'vm-full-clear-stealth',
        title: '秘密入口全清无警报全收集流（实录验证）',
        style: 'melee_ghost',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 近战勒晕'],
        estimatedTimeSec: 359,
        summary:
          'Maxemilio Gaming（Iiq-vv9jI8I）实录路线：从隐蔽侧入口潜入，先地毯式清完庄园内外全部守卫，再从容搜刮 2F 双保险箱、Kingpin Heathen、1F 可卡因与防弹衣，最后把 Emerus 开回车库。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'Iiq-vv9jI8I',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Vespucci Mansion Undetected Walkthrough | ALL Valuables - Unique Emerus & Kingpin Heathen',
          url: 'https://www.youtube.com/watch?v=Iiq-vv9jI8I',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'melee_kill',
            title: '秘密入口潜入，逐一清空 1F 庭院与泳池守卫',
            tip: '翻过围墙先清掉前院 #1、#6 与泳池露台 #5、客厅 #4，确保地面层零威胁。',
            path: [[895, 585], [745, 495], [390, 515], [485, 365], [645, 165]],
            targetEnemyIds: ['vm-e1', 'vm-e4', 'vm-e5', 'vm-e6'],
            videoTimeSec: 45,
          },
          {
            step: 2,
            floor: '2f',
            action: 'crack_safe',
            title: '上 2F 搜空双保险箱与 Kingpin Heathen 突击步枪',
            tip: '清理 2F 守卫后安全开启两座免密码保险箱并取走步枪，零风险拿齐核心战利品。',
            path: [[565, 410], [695, 330], [758, 228], [568, 292], [610, 220]],
            targetEnemyIds: ['vm-e2', 'vm-e3'],
            targetPoiId: 'vm-rifle',
            videoTimeSec: 199,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '下楼扫尾毒品并驾驶 Emerus 交付安全屋车库',
            tip: '回 1F 拿齐餐厅可卡因包，开走 Progen Royal Ruby Emerus 直奔安全屋入库。',
            path: [[520, 390], [700, 335], [370, 340], [290, 360], [475, 565], [475, 620]],
            targetPoiId: 'vm-emerus-poi',
            videoTimeSec: 310,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. Industrial Weed Grow (工业大麻种植厂) — 1:1 Reconstructed from bRJ_bsml4Jc
  // =========================================================================
  {
    id: 'ind-industrial-weed-grow',
    name: { zh: '工业大麻种植厂', en: 'Industrial Weed Grow' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（种植基地）',
    region: 'North Mariana County / Tola Bay（玛丽安娜县 · 托拉湾东北）',
    difficulty: 4,
    rewards: [
      'Chronic Vatra 独特冲锋枪（1F 铁丝网笼内桌，关键战利品 1/3）',
      '2F 主办公室保险箱（免密码强行撬开，约 $2,618+，关键战利品 2/3）',
      'Vapid Cultivator Sandking 独特越野皮卡（北装卸区，关键战利品 3/3）',
      '紫光种植区工作台成排大麻包与库房货品',
    ],
    summary:
      '按 WoW Quests（bRJ_bsml4Jc）与 Perfect Score（wA6_aasnQ54）实录 1:1 复原：位于玛丽安娜县托拉湾东北的大型重兵种植基地。从南侧混凝土路障与橙色集装箱潜入紫光主仓，先摸进铁丝网笼取走 Chronic Vatra 独特冲锋枪；随后攀爬外墙铁梯登顶主仓屋顶，跨梯直插 2F 办公楼撬开免密码保险箱；最后滑回北装卸区登上 Vapid Cultivator Sandking 越野皮卡直接驶出卷帘门。',
    floors: [
      {
        id: '1f',
        label: '1F 紫光种植主仓 · 装卸区与集装箱外院',
        width: 1100,
        height: 700,
        zones: [
          { id: 'iwg-south-yard', label: '南侧土坡路障与集装箱潜入区', x: 70, y: 520, w: 960, h: 140, kind: 'outdoor' },
          { id: 'iwg-grow-hall', label: '1F 紫光灯工业大麻种植主仓（多排作物桌）', x: 110, y: 170, w: 560, h: 350, kind: 'restricted' },
          { id: 'iwg-cage', label: '主仓西南铁丝网军械笼（Chronic Vatra 冲锋枪）', x: 110, y: 370, w: 175, h: 150, kind: 'restricted' },
          { id: 'iwg-loading-bay', label: '北侧装卸车库（Vapid Cultivator Sandking）', x: 110, y: 60, w: 560, h: 110, kind: 'restricted' },
          { id: 'iwg-east-alley', label: '东侧集装箱夹道与登顶铁梯区', x: 670, y: 170, w: 120, h: 350, kind: 'outdoor' },
          { id: 'iwg-office-1f', label: '东侧办公楼 1F（外梯通往 2F 保险箱）', x: 790, y: 170, w: 230, h: 350, kind: 'indoor' },
        ],
        walls: [
          // Main warehouse outer walls
          [110, 60, 670, 60],
          [670, 60, 670, 520],
          [110, 520, 670, 520],
          [110, 60, 110, 520],
          // Loading bay / grow hall separator
          [110, 170, 670, 170],
          // Chain-link weapon cage
          [110, 370, 285, 370],
          [285, 370, 285, 520],
          // East office block
          [790, 170, 1020, 170],
          [1020, 170, 1020, 520],
          [790, 520, 1020, 520],
          [790, 170, 790, 520],
        ],
        doors: [
          { x1: 315, y1: 60, x2: 435, y2: 60 }, // North loading bay roll-up shutter
          { x1: 355, y1: 170, x2: 425, y2: 170 }, // Grow hall to loading bay
          { x1: 285, y1: 425, x2: 285, y2: 470 }, // Weapon cage door
          { x1: 525, y1: 520, x2: 585, y2: 520 }, // South warehouse side entrance
          { x1: 670, y1: 285, x2: 670, y2: 335 }, // East alley warehouse side door
          { x1: 790, y1: 315, x2: 790, y2: 365 }, // East office ground door
        ],
        obstacles: [
          { id: 'iwg-row1', x: 335, y: 225, w: 120, h: 52, kind: 'table', label: '紫光种植台 A' },
          { id: 'iwg-row2', x: 335, y: 310, w: 120, h: 52, kind: 'table', label: '紫光种植台 B' },
          { id: 'iwg-row3', x: 495, y: 225, w: 120, h: 52, kind: 'table', label: '紫光种植台 C' },
          { id: 'iwg-row4', x: 495, y: 310, w: 120, h: 52, kind: 'table', label: '紫光种植台 D' },
          { id: 'iwg-cage-tbl', x: 145, y: 420, w: 95, h: 48, kind: 'table', label: '铁笼武器桌' },
          { id: 'iwg-sandking', x: 315, y: 82, w: 135, h: 66, kind: 'vehicle', label: 'Cultivator Sandking' },
          { id: 'iwg-cont1', x: 695, y: 375, w: 65, h: 125, kind: 'container', label: '橙色集装箱' },
          { id: 'iwg-cont2', x: 220, y: 555, w: 145, h: 52, kind: 'container', label: '外院集装箱' },
          { id: 'iwg-barriers', x: 450, y: 565, w: 140, h: 32, kind: 'cover', label: '混凝土路障' },
        ],
      },
      {
        id: '2f',
        label: '屋顶通路 · 2F 办公走廊与保险箱室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'iwg-roof-pad', label: '主仓平顶屋面（高空潜行过道 / 消音狙击点）', x: 110, y: 60, w: 560, h: 460, kind: 'outdoor' },
          { id: 'iwg-catwalk', label: '屋顶至 2F 办公楼钢制过桥', x: 670, y: 240, w: 120, h: 110, kind: 'outdoor' },
          { id: 'iwg-2f-corridor', label: '2F 铁皮墙长走廊', x: 790, y: 170, w: 230, h: 120, kind: 'indoor' },
          { id: 'iwg-2f-office', label: '2F 监控主管室（免密码保险箱）', x: 790, y: 290, w: 230, h: 230, kind: 'restricted' },
        ],
        walls: [
          [110, 60, 670, 60],
          [670, 60, 670, 520],
          [110, 520, 670, 520],
          [110, 60, 110, 520],
          [790, 170, 1020, 170],
          [1020, 170, 1020, 520],
          [790, 520, 1020, 520],
          [790, 170, 790, 520],
          [790, 290, 1020, 290],
        ],
        doors: [
          { x1: 670, y1: 270, x2: 670, y2: 320 }, // Roof drop ladder to catwalk
          { x1: 790, y1: 215, x2: 790, y2: 260 }, // Catwalk door into 2F corridor
          { x1: 870, y1: 290, x2: 920, y2: 290 }, // Corridor to main office
        ],
        obstacles: [
          { id: 'iwg-2f-desk', x: 830, y: 345, w: 125, h: 48, kind: 'table', label: '主管电脑桌' },
          { id: 'iwg-2f-printer', x: 830, y: 445, w: 85, h: 48, kind: 'container', label: '办公柜与文件机' },
          { id: 'iwg-2f-ac', x: 320, y: 220, w: 120, h: 80, kind: 'container', label: '屋顶排风塔' },
        ],
      },
    ],
    pois: [
      { id: 'iwg-south-entry', floor: '1f', type: 'entry', x: 555, y: 625, label: '南侧路障潜入点' },
      { id: 'iwg-smg', floor: '1f', type: 'loot_weapon', x: 190, y: 445, label: 'Chronic Vatra 独特冲锋枪' },
      { id: 'iwg-ladder-1f', floor: '1f', type: 'stairs', x: 705, y: 235, label: '外墙铁梯（上屋顶）' },
      { id: 'iwg-roof-entry', floor: '2f', type: 'stairs', x: 645, y: 295, label: '屋顶下梯进入 2F 过桥' },
      { id: 'iwg-safe', floor: '2f', type: 'safe', x: 955, y: 465, label: '2F 主办公室保险箱（免密码）' },
      { id: 'iwg-sandking-poi', floor: '1f', type: 'vehicle_extract', x: 380, y: 115, label: 'Vapid Cultivator Sandking' },
      { id: 'iwg-shutter', floor: '1f', type: 'entry', x: 375, y: 60, label: '北装卸区卷帘出口' },
    ],
    enemies: [
      { id: 'iwg-e1', label: '南门集装箱哨兵 #1', floor: '1f', x: 560, y: 545, facingDeg: 90, fovDeg: 65, fovRadius: 125, role: 'lookout' },
      { id: 'iwg-e2', label: '紫光主仓巡逻 #2', floor: '1f', x: 465, y: 420, facingDeg: 180, fovDeg: 70, fovRadius: 135, patrolPath: [[340, 420], [560, 420]], role: 'patrol' },
      { id: 'iwg-e3', label: '种植台通道守卫 #3', floor: '1f', x: 465, y: 265, facingDeg: 90, fovDeg: 65, fovRadius: 120, hasRadio: true, role: 'guard' },
      { id: 'iwg-e4', label: '北装卸区看守 #4', floor: '1f', x: 530, y: 115, facingDeg: 180, fovDeg: 65, fovRadius: 125, role: 'guard' },
      { id: 'iwg-e5', label: '2F 铁皮长廊哨兵 #5', floor: '2f', x: 960, y: 230, facingDeg: 180, fovDeg: 65, fovRadius: 130, role: 'guard' },
      { id: 'iwg-e6', label: '2F 监控办公头目 #6', floor: '2f', x: 870, y: 395, facingDeg: 270, fovDeg: 70, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'iwg-cage-roof-truck',
        title: '铁笼拿枪 → 登顶跨层开箱 → 皮卡撤离（实录 1:1 复原）',
        style: 'cheese_creative',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 191,
        summary:
          'WoW Quests（bRJ_bsml4Jc）实录全流程：避开重兵正面交火，先从南侧路障潜入西南铁笼拿 Chronic Vatra 冲锋枪 → 攀外墙铁梯跨屋顶直插 2F 办公楼撬免密码保险箱 → 绕回北装卸区开 Vapid Cultivator Sandking 冲出卷帘门。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'bRJ_bsml4Jc',
          author: 'WoW Quests',
          title: 'GTA 6 - Industrial Weed Grow All Key Valuables - Stealth Walkthrough',
          url: 'https://www.youtube.com/watch?v=bRJ_bsml4Jc',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'loot',
            title: '借南侧混凝土路障潜入主仓，取走铁笼内 Chronic Vatra 冲锋枪',
            tip: '从南侧土坡与路障后方摸近，避开或解决南门哨兵 #1 与过道巡逻 #2，钻入西南角铁丝网笼从桌面取走 Chronic Vatra 独特冲锋枪（1/3）。',
            path: [[555, 625], [555, 520], [450, 470], [285, 448], [190, 445]],
            targetEnemyIds: ['iwg-e1', 'iwg-e2'],
            targetPoiId: 'iwg-smg',
            videoTimeSec: 10,
          },
          {
            step: 2,
            floor: '1f',
            action: 'move',
            title: '穿东侧门进集装箱夹道，攀爬外墙铁梯登上主仓屋顶',
            tip: '退出铁笼沿东侧墙根穿过仓库侧门，越过橙色集装箱旁护栏攀上高耸外墙铁梯直抵平顶屋面。',
            path: [[190, 445], [285, 448], [560, 455], [670, 310], [705, 235]],
            targetPoiId: 'iwg-ladder-1f',
            videoTimeSec: 50,
          },
          {
            step: 3,
            floor: '2f',
            action: 'crack_safe',
            title: '跨过屋顶进入 2F 铁皮长廊，清 2 敌后撬开办公楼保险箱',
            tip: '横穿屋顶下钢梯经天桥推门进入 2F 走廊，消音点杀走廊尽头哨兵 #5 与电脑桌旁头目 #6，在监控室角落直接撬开免密码保险箱（2/3，约 $2,618+）。',
            path: [[645, 295], [730, 295], [790, 238], [960, 230], [895, 290], [870, 395], [955, 465]],
            targetEnemyIds: ['iwg-e5', 'iwg-e6'],
            targetPoiId: 'iwg-safe',
            videoTimeSec: 100,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '沿集装箱通道切入北装卸区，驾 Vapid Cultivator Sandking 撤离',
            tip: '原路退回地面层，经东侧集装箱夹道绕至紫光主仓北端，清除装卸区看守 #4 后登上 Vapid Cultivator Sandking（3/3），升起北侧卷帘门无声驶离工业区。',
            path: [[705, 235], [670, 310], [465, 265], [390, 170], [530, 115], [380, 115], [375, 40]],
            targetEnemyIds: ['iwg-e3', 'iwg-e4'],
            targetPoiId: 'iwg-sandking-poi',
            videoTimeSec: 150,
          },
        ],
      },
      {
        id: 'iwg-sniper-full-clear',
        title: '屋顶消音狙击全清 + 全大麻搜刮流（实录验证）',
        style: 'silenced_precision',
        difficulty: 4,
        patchVersion: 'v1.02',
        requiredGear: ['消音狙击步枪（Black Eagle M306 TMR）', '消音手枪'],
        estimatedTimeSec: 779,
        summary:
          'Maxemilio Gaming（NvJDH7WEPB4）实录路线：先占领屋顶制高点用消音狙逐区清空内外重兵，再从容拿 Chronic Vatra、扫空全部种植台大麻包与 2F 保险箱，最后开 Sandking 满载撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'NvJDH7WEPB4',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Industrial Weed Grow Undetected Walkthrough | ALL Valuables & Loot (Stealth OP)',
          url: 'https://www.youtube.com/watch?v=NvJDH7WEPB4',
        },
        steps: [
          {
            step: 1,
            floor: '2f',
            action: 'silenced_kill',
            title: '抢占主仓屋顶制高点，消音狙击压制外围与 2F 守卫',
            tip: '从侧门爬上主仓屋顶，利用视野优势逐一点杀外院与 2F 办公楼守卫，避免近距离暴露。',
            path: [[645, 295], [440, 295], [790, 238], [955, 465]],
            targetEnemyIds: ['iwg-e5', 'iwg-e6'],
            targetPoiId: 'iwg-safe',
            videoTimeSec: 90,
          },
          {
            step: 2,
            floor: '1f',
            action: 'extract',
            title: '清空 1F 紫光种植区拿枪扫货，驾 Sandking 撤离',
            tip: '下楼清完 1F 巡逻兵，拿 Chronic Vatra 冲锋枪并扫空所有种植台大麻包，最后驾 Sandking 离开。',
            path: [[670, 310], [465, 265], [190, 445], [390, 170], [380, 115], [375, 40]],
            targetEnemyIds: ['iwg-e1', 'iwg-e2', 'iwg-e3', 'iwg-e4'],
            targetPoiId: 'iwg-sandking-poi',
            videoTimeSec: 275,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. Leonida Carrier Warehouse (雷奥纳达货运仓库) — 1:1 Reconstructed from MJunHjLz4kg
  // =========================================================================
  {
    id: 'ind-leonida-carrier-warehouse',
    name: { zh: '雷奥纳达货运仓库', en: 'Leonida Carrier Warehouse' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（前军方军火走私）',
    region: 'Balsero, Vice-Dale County（巴尔塞罗南侧 · 罪恶戴尔县）',
    difficulty: 4,
    safeCode: '9256',
    rewards: [
      'GRX 556 独特突击步枪（主仓军械笼红工作台，关键战利品 1/4）',
      "Crowex Octane 'Midas' 奢华腕表（办公室白笔记本旁，关键战利品 2/4）",
      '绿墙休息室大型保险箱（密码 9256，约 $6,000~$10,000，关键战利品 3/4）',
      'Canis Gunrunner Kamacho 迷彩越野车（车库卷帘内，关键战利品 4/4）',
      '木箱内隐藏 JEV-K 32 发射器与大量军火弹药',
    ],
    summary:
      '按 Perfect Score（MJunHjLz4kg）实录 1:1 复原：前军方走私团伙盘踞的巴尔塞罗南侧货运重地（Leonida Carrier Ltd）。从外院绿色集装箱夹缝潜入清掉岗亭与装卸台守卫，推门进入军火主仓拿木箱 JEV-K 32 发射器与铁笼红工作台上的 GRX 556 独特步枪；再穿红门进入绿墙办公套间，在白笔记本查出保险箱密码 9256 并拿 Midas 奢华腕表，输入 9256 开箱后进入相邻车库清敌，驾迷彩 Canis Gunrunner Kamacho 撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 货运外院 · 军火主仓 · 绿墙办公套间与车库',
        width: 1100,
        height: 700,
        zones: [
          { id: 'lcw-road', label: '南侧 Criollo Way 公路与绿色集装箱外围', x: 60, y: 565, w: 980, h: 95, kind: 'road' },
          { id: 'lcw-yard', label: '南侧装卸外院（保安亭 / 水泥墩 / 皮卡装卸台）', x: 100, y: 430, w: 900, h: 135, kind: 'outdoor' },
          { id: 'lcw-main-hall', label: '西侧军火货运主仓（木箱 JEV-K 32 / 军械笼 GRX 556）', x: 100, y: 80, w: 430, h: 350, kind: 'restricted' },
          { id: 'lcw-breakroom', label: '中东绿墙休息室（大型保险箱 9256 / 宣传海报墙）', x: 530, y: 245, w: 215, h: 185, kind: 'restricted' },
          { id: 'lcw-office', label: '北侧百叶窗主管室（白笔记本密码 9256 / Midas 腕表）', x: 530, y: 80, w: 215, h: 165, kind: 'restricted' },
          { id: 'lcw-garage', label: '东侧军械车库（Canis Gunrunner Kamacho 与军火箱）', x: 745, y: 80, w: 255, h: 350, kind: 'restricted' },
        ],
        walls: [
          // Main warehouse + office + garage complex shell
          [100, 80, 1000, 80],
          [1000, 80, 1000, 430],
          [100, 430, 1000, 430],
          [100, 80, 100, 430],
          // Internal partitions
          [530, 80, 530, 430],
          [530, 245, 745, 245],
          [745, 80, 745, 430],
          // Chain-link armory cage inside main warehouse
          [100, 175, 275, 175],
          [275, 80, 275, 175],
        ],
        doors: [
          { x1: 215, y1: 430, x2: 270, y2: 430 }, // Loading dock stairs side door
          { x1: 275, y1: 110, x2: 275, y2: 155 }, // Armory cage door
          { x1: 530, y1: 315, x2: 530, y2: 365 }, // Red door from main hall to green breakroom
          { x1: 610, y1: 245, x2: 660, y2: 245 }, // Breakroom to laptop office
          { x1: 745, y1: 295, x2: 745, y2: 345 }, // Breakroom to garage bay
          { x1: 825, y1: 430, x2: 925, y2: 430 }, // Garage bay roll-up shutter
        ],
        obstacles: [
          { id: 'lcw-cont-l', x: 115, y: 465, w: 80, h: 85, kind: 'container', label: '绿集装箱' },
          { id: 'lcw-booth', x: 355, y: 485, w: 72, h: 55, kind: 'cover', label: '保安岗亭' },
          { id: 'lcw-pickup', x: 525, y: 460, w: 120, h: 55, kind: 'vehicle', label: '外院皮卡' },
          { id: 'lcw-crate-jev', x: 335, y: 275, w: 95, h: 65, kind: 'container', label: '军火木箱（发射器）' },
          { id: 'lcw-bench', x: 135, y: 105, w: 105, h: 42, kind: 'table', label: '红工作台（GRX 556）' },
          { id: 'lcw-break-tbl', x: 575, y: 345, w: 105, h: 55, kind: 'table', label: '休息室方桌' },
          { id: 'lcw-office-desk', x: 585, y: 120, w: 115, h: 48, kind: 'table', label: '主管桌（笔记本/腕表）' },
          { id: 'lcw-crates-g', x: 775, y: 190, w: 72, h: 120, kind: 'container', label: '绿军火箱堆' },
          { id: 'lcw-kamacho', x: 875, y: 195, w: 92, h: 140, kind: 'vehicle', label: 'Gunrunner Kamacho' },
        ],
      },
    ],
    pois: [
      { id: 'lcw-cont-entry', floor: '1f', type: 'entry', x: 145, y: 585, label: '西侧集装箱夹缝起点' },
      { id: 'lcw-dock-door', floor: '1f', type: 'entry', x: 242, y: 430, label: '混凝土装卸台侧门' },
      { id: 'lcw-jev-crate', floor: '1f', type: 'loot_weapon', x: 382, y: 305, label: 'JEV-K 32 隐藏发射器' },
      { id: 'lcw-grx556', floor: '1f', type: 'loot_weapon', x: 188, y: 126, label: 'GRX 556 独特突击步枪' },
      { id: 'lcw-laptop-watch', floor: '1f', type: 'loot_valuable', x: 642, y: 144, label: "白笔记本 (9256) & Midas 腕表" },
      { id: 'lcw-safe', floor: '1f', type: 'safe', x: 705, y: 275, label: '绿墙休息室保险箱 (9256)' },
      { id: 'lcw-kamacho-poi', floor: '1f', type: 'vehicle_extract', x: 920, y: 265, label: 'Canis Gunrunner Kamacho' },
      { id: 'lcw-shutter', floor: '1f', type: 'entry', x: 875, y: 430, label: '车库卷帘出口' },
    ],
    enemies: [
      { id: 'lcw-e1', label: '集装箱侧哨兵 #1', floor: '1f', x: 235, y: 505, facingDeg: 180, fovDeg: 65, fovRadius: 120, role: 'guard' },
      { id: 'lcw-e2', label: '岗亭巡逻兵 #2', floor: '1f', x: 445, y: 505, facingDeg: 270, fovDeg: 70, fovRadius: 130, patrolPath: [[390, 505], [510, 505]], role: 'patrol' },
      { id: 'lcw-e3', label: '主仓木箱巡逻 #3', floor: '1f', x: 325, y: 365, facingDeg: 90, fovDeg: 65, fovRadius: 125, role: 'guard' },
      { id: 'lcw-e4', label: '军械笼外看守 #4', floor: '1f', x: 345, y: 165, facingDeg: 180, fovDeg: 65, fovRadius: 120, hasRadio: true, role: 'guard' },
      { id: 'lcw-e5', label: '绿墙休息室头目 #5', floor: '1f', x: 635, y: 335, facingDeg: 270, fovDeg: 70, fovRadius: 115, hasRadio: true, role: 'lieutenant' },
      { id: 'lcw-e6', label: '主管室守卫 #6', floor: '1f', x: 645, y: 185, facingDeg: 90, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'lcw-e7', label: '车库军火箱看守 #7', floor: '1f', x: 825, y: 155, facingDeg: 90, fovDeg: 70, fovRadius: 125, role: 'guard' },
      { id: 'lcw-e8', label: '车库 Kamacho 守卫 #8', floor: '1f', x: 845, y: 345, facingDeg: 270, fovDeg: 65, fovRadius: 120, role: 'guard' },
    ],
    routes: [
      {
        id: 'lcw-container-armory-9256',
        title: '集装箱侧翼潜入 + 9256 保险箱 + Kamacho 撤离（实录 1:1 复原）',
        style: 'silenced_precision',
        difficulty: 3,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪 / 霰弹枪'],
        estimatedTimeSec: 294,
        summary:
          'Perfect Score（MJunHjLz4kg）实录全流程：经西侧绿集装箱潜入清外院 2 敌 → 上装卸台侧门进军火主仓拿 JEV-K 32 与红工作台 GRX 556 → 穿红门清绿墙休息室与主管室拿 Midas 腕表并输 9256 开大保险箱 → 清车库 2 敌开迷彩 Kamacho 撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'MJunHjLz4kg',
          author: 'Perfect Score',
          title: 'GTA 6 - Leonida Carrier Warehouse 100% Stealth Raid (Safe Code & All Key Valuables Walkthrough)',
          url: 'https://www.youtube.com/watch?v=MJunHjLz4kg',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '从绿色集装箱夹缝潜入外院，清岗亭与皮卡守卫上装卸台',
            tip: '避开正面铁门，沿 Criollo Way 贴绿色集装箱缝隙摸入，先背身解决集装箱哨兵 #1，再借水泥墩掩体点杀岗亭巡逻 #2，沿混凝土台阶摸上装卸台侧门。',
            path: [[145, 585], [210, 520], [235, 505], [445, 505], [242, 430]],
            targetEnemyIds: ['lcw-e1', 'lcw-e2'],
            targetPoiId: 'lcw-dock-door',
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'loot',
            title: '清空军火主仓，收木箱 JEV-K 32 与铁笼红桌 GRX 556 步枪',
            tip: '推门进主仓清理木箱巡逻 #3 与军械笼看守 #4，可开木箱拿隐藏 JEV-K 32 发射器，再进西北角铁丝网笼从红色工作台取走 GRX 556 独特突击步枪（1/4，注意拾取会替换当前长枪）。',
            path: [[242, 430], [325, 365], [382, 305], [345, 165], [275, 132], [188, 126]],
            targetEnemyIds: ['lcw-e3', 'lcw-e4'],
            targetPoiId: 'lcw-grx556',
            videoTimeSec: 95,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '穿红门清绿墙休息室与主管室，拿 Midas 腕表并输 9256 开箱',
            tip: '从主仓东侧红门摸入绿墙休息室，解决方桌旁无线电头目 #5 与北侧主管室守卫 #6；查看白笔记本确认密码 9256 并拿桌旁 Crowex Octane Midas 腕表（2/4），回绿墙角落输入 9256 开启大型保险箱（3/4）。',
            path: [[188, 126], [275, 132], [450, 340], [530, 340], [635, 335], [635, 245], [642, 144], [635, 245], [705, 275]],
            targetEnemyIds: ['lcw-e5', 'lcw-e6'],
            targetPoiId: 'lcw-safe',
            videoTimeSec: 170,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '清东侧军械车库 2 敌，驾 Canis Gunrunner Kamacho 撤离',
            tip: '推开绿墙东门进入满是军火箱的车库，利用专注模式点杀看守 #7、#8，登上迷彩 Canis Gunrunner Kamacho（4/4，带绞盘且后备箱可塞多把长枪），升起卷帘门驶上巴尔塞罗公路。',
            path: [[705, 275], [745, 320], [845, 345], [825, 155], [920, 265], [875, 430], [875, 610]],
            targetEnemyIds: ['lcw-e7', 'lcw-e8'],
            targetPoiId: 'lcw-kamacho-poi',
            videoTimeSec: 255,
          },
        ],
      },
      {
        id: 'lcw-nonlethal-ghost',
        title: '100% 非致命潜行全收集流（实录验证）',
        style: 'melee_ghost',
        difficulty: 4,
        patchVersion: 'v1.02',
        requiredGear: ['徒手勒晕 / 近战非致命'],
        estimatedTimeSec: 307,
        summary:
          'LunarGaming（hGpW7_dahCU）实录 100% 非致命路线：全程零击杀零警报，逐个背身勒晕外院、主仓、绿墙办公室与车库全部前军方成员，完整拿齐 4 件关键战利品与 9256 保险箱。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'hGpW7_dahCU',
          author: 'LunarGaming',
          title: 'GTA 6 - Leonida Carrier Warehouse 100% Stealth Walkthrough (Valuables, Safe Code, Drugs, Cash, Guns)',
          url: 'https://www.youtube.com/watch?v=hGpW7_dahCU',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'melee_kill',
            title: '外院与主仓全程背身勒晕，取 GRX 556',
            tip: '利用集装箱与木箱视野死角逐个勒晕 #1~#4，保持绿色职业侧写并进入军械笼拿 GRX 556。',
            path: [[145, 585], [235, 505], [242, 430], [325, 365], [188, 126]],
            targetEnemyIds: ['lcw-e1', 'lcw-e2', 'lcw-e3', 'lcw-e4'],
            targetPoiId: 'lcw-grx556',
            videoTimeSec: 65,
          },
          {
            step: 2,
            floor: '1f',
            action: 'crack_safe',
            title: '勒晕绿墙套间守卫，拿腕表并输 9256 开保险箱',
            tip: '穿红门依次制服 #5、#6，拿走桌上 Midas 腕表并输入 9256 开大型保险箱。',
            path: [[188, 126], [530, 340], [635, 335], [642, 144], [705, 275]],
            targetEnemyIds: ['lcw-e5', 'lcw-e6'],
            targetPoiId: 'lcw-safe',
            videoTimeSec: 175,
          },
          {
            step: 3,
            floor: '1f',
            action: 'extract',
            title: '制服车库 2 敌，驾驶 Kamacho 零伤亡撤离',
            tip: '绕军火箱背身勒晕 #7、#8 后直接驾驶 Gunrunner Kamacho 驶离仓库。',
            path: [[705, 275], [745, 320], [845, 345], [920, 265], [875, 430], [875, 610]],
            targetEnemyIds: ['lcw-e7', 'lcw-e8'],
            targetPoiId: 'lcw-kamacho-poi',
            videoTimeSec: 260,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. Backroom Weed Front (后屋大麻黑店) — 1:1 Reconstructed from VGSQsm-jeJg
  // =========================================================================
  {
    id: 'ind-backroom-weed-front',
    name: { zh: '后屋大麻黑店', en: 'Backroom Weed Front' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（街头黑店）',
    region: 'Port Gellhorn / Kelly County（格尔霍恩港南 · 凯利县）',
    difficulty: 2,
    rewards: [
      '后屋密室保险箱（免密码强行撬开，约 $4,541 现金，关键战利品）',
      '后屋点钞桌现金与 5 袋大麻货品',
      '前店珍珠屋美发沙龙收银台现金（总收益约 $7,000~$12,000）',
    ],
    summary:
      '按 Maxemilio Gaming（VGSQsm-jeJg）实录 1:1 复原：隐藏在格尔霍恩港南部“珍珠屋美发沙龙（Pearl House Hair Salon）”后方的街头大麻黑店，紧邻霸道保龄球馆。先绕到涂鸦白砖后巷制服望风混混并破开后门，非致命放倒黑白格地板后屋内的毒贩，撬开免密码保险箱（约 $4,541）并扫空 5 袋大麻与点钞桌现金，最后趁乱顺手清空前店美发沙龙收银机，骑摩托沿铁轨甩警撤离。',
    floors: [
      {
        id: '1f',
        label: '1F 珍珠屋美发沙龙 · 后屋大麻密室与后巷',
        width: 1100,
        height: 700,
        zones: [
          { id: 'bwf-front-road', label: '南侧格尔霍恩港主干道与沙龙停车场', x: 60, y: 545, w: 980, h: 115, kind: 'road' },
          { id: 'bwf-salon', label: '前店珍珠屋美发沙龙（粉色墙面 / 美发椅 / 前台收银机）', x: 240, y: 335, w: 620, h: 210, kind: 'indoor' },
          { id: 'bwf-backroom', label: '后屋大麻密室（黑白格地板 / 紫光种植架 / 红沙发 / 保险箱）', x: 240, y: 145, w: 620, h: 190, kind: 'restricted' },
          { id: 'bwf-rear-alley', label: '北侧涂鸦白砖后巷与草地空场（破门潜入点）', x: 60, y: 40, w: 980, h: 105, kind: 'grass' },
          { id: 'bwf-side-alley', label: '西侧绕行土路小巷', x: 100, y: 145, w: 140, h: 400, kind: 'outdoor' },
        ],
        walls: [
          // Main salon + backroom building shell
          [240, 145, 860, 145],
          [860, 145, 860, 545],
          [240, 545, 860, 545],
          [240, 145, 240, 545],
          // Partition wall between front salon and backroom weed front
          [240, 335, 860, 335],
        ],
        doors: [
          { x1: 425, y1: 545, x2: 495, y2: 545 }, // Front salon glass entrance
          { x1: 530, y1: 335, x2: 585, y2: 335, locked: true }, // Locked green connecting door
          { x1: 685, y1: 145, x2: 735, y2: 145, locked: true }, // Rear metal alley door
        ],
        obstacles: [
          { id: 'bwf-chairs', x: 310, y: 395, w: 165, h: 65, kind: 'cover', label: '绿色美发椅区' },
          { id: 'bwf-till', x: 650, y: 420, w: 135, h: 48, kind: 'table', label: '粉色前台收银台' },
          { id: 'bwf-couch', x: 325, y: 195, w: 130, h: 58, kind: 'cover', label: '红色皮沙发' },
          { id: 'bwf-grow-tent', x: 270, y: 275, w: 185, h: 42, kind: 'container', label: '紫光大麻种植架' },
          { id: 'bwf-count-tbl', x: 525, y: 220, w: 110, h: 55, kind: 'table', label: '点钞机与大麻桌' },
          { id: 'bwf-safe-cab', x: 755, y: 210, w: 68, h: 58, kind: 'container', label: '文件柜与保险箱' },
        ],
      },
    ],
    pois: [
      { id: 'bwf-front-door', floor: '1f', type: 'entry', x: 460, y: 545, label: '前店美发沙龙入口' },
      { id: 'bwf-rear-door', floor: '1f', type: 'entry_lockpick', x: 710, y: 145, label: '后巷铁门潜入点' },
      { id: 'bwf-safe', floor: '1f', type: 'safe', x: 788, y: 238, label: '后屋保险箱（免密码 ~$4,541）' },
      { id: 'bwf-weed-table', floor: '1f', type: 'loot_valuable', x: 580, y: 245, label: '5 袋大麻与点钞桌现金' },
      { id: 'bwf-front-till', floor: '1f', type: 'loot_valuable', x: 718, y: 444, label: '前店沙龙收银台现金' },
      { id: 'bwf-bike', floor: '1f', type: 'vehicle_extract', x: 350, y: 595, label: '街边摩托撤离点' },
    ],
    enemies: [
      { id: 'bwf-e1', label: '后巷望风混混 #1', floor: '1f', x: 485, y: 95, facingDeg: 180, fovDeg: 65, fovRadius: 120, patrolPath: [[360, 95], [640, 95]], role: 'lookout' },
      { id: 'bwf-e2', label: '红沙发毒贩 #2', floor: '1f', x: 410, y: 245, facingDeg: 0, fovDeg: 70, fovRadius: 110, role: 'guard' },
      { id: 'bwf-e3', label: '点钞桌看守 #3', floor: '1f', x: 645, y: 255, facingDeg: 270, fovDeg: 65, fovRadius: 105, hasRadio: true, role: 'lieutenant' },
    ],
    routes: [
      {
        id: 'bwf-rear-nonlethal-full',
        title: '后巷潜入全非致命清场 + 前店收银机双吃（实录 1:1 复原）',
        style: 'melee_ghost',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['开锁枪 / 撬锁器', '徒手非致命近战', '摩托车（街边停放）'],
        estimatedTimeSec: 224,
        summary:
          'Maxemilio Gaming（VGSQsm-jeJg）实录全流程：绕至珍珠屋美发沙龙后巷制服望风混混并破开后门 → 非致命放倒后屋 2 名毒贩 → 撬开免密码保险箱（$4,541）并装走 5 袋大麻与现金 → 趁警力未合围绕回前店抢收银台现金，骑摩托沿铁轨撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'VGSQsm-jeJg',
          author: 'Maxemilio Gaming',
          title: 'GTA 6 – Backroom Weed Front Hidden Robbery Opportunity | Non-Lethal Clear - All Loot & Clean Getaway',
          url: 'https://www.youtube.com/watch?v=VGSQsm-jeJg',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'entry',
            title: '先从前店确认格局，再沿西侧土路绕至后巷制服望风混混',
            tip: '前店通往后屋的绿色隔门从内部锁死，直接沿西侧小巷绕到涂鸦白砖后墙，非致命击倒后巷望风混混 #1 后撬开北侧后门。',
            path: [[460, 585], [170, 545], [170, 95], [485, 95], [710, 145]],
            targetEnemyIds: ['bwf-e1'],
            targetPoiId: 'bwf-rear-door',
            videoTimeSec: 45,
          },
          {
            step: 2,
            floor: '1f',
            action: 'melee_kill',
            title: '突入黑白格后屋，非致命放倒 2 名毒贩',
            tip: '进门后立刻贴近点钞桌看守 #3 与红沙发毒贩 #2 进行非致命近战放倒，避免枪声提前惊动街面路人（注意此差事会脚本触发延迟警力响应，动作要利落）。',
            path: [[710, 145], [645, 255], [410, 245]],
            targetEnemyIds: ['bwf-e2', 'bwf-e3'],
            videoTimeSec: 75,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '撬开免密码保险箱（~$4,541）并装走 5 袋大麻与点钞桌现金',
            tip: '直奔东侧文件柜旁的黑色保险箱强行撬开拿走 ~$4,541 现金，随后迅速把紫光架与点钞桌上的 5 袋大麻和散落现金全部装入行李袋。',
            path: [[410, 245], [580, 245], [788, 238], [710, 145]],
            targetPoiId: 'bwf-safe',
            videoTimeSec: 125,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '绕回前店顺手抢收银台现金，骑摩托沿铁轨甩警撤离',
            tip: '从后巷迅速绕回前店美发沙龙，抢走粉色前台收银机内的现金，出门跨上停在路边的摩托车直接切入附近铁轨直线甩脱警车。',
            path: [[710, 145], [170, 95], [170, 565], [460, 545], [718, 444], [460, 545], [350, 595]],
            targetPoiId: 'bwf-front-till',
            videoTimeSec: 165,
          },
        ],
      },
      {
        id: 'bwf-fast-backroom-raid',
        title: '后门速破保险箱直撤流（实录验证）',
        style: 'silenced_precision',
        difficulty: 1,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '开锁枪'],
        estimatedTimeSec: 118,
        summary:
          'FP Good Game（w4UPJIURjyQ）速通思路：直奔后巷破门消音清掉后屋 2 敌，只拿核心保险箱与 5 袋大麻立刻从后巷原路撤离，在警察抵达前脱离封锁区。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'w4UPJIURjyQ',
          author: 'FP Good Game',
          title: 'GTA 6 – Backroom Weed Front Full Guide (Secret Drug Business)',
          url: 'https://www.youtube.com/watch?v=w4UPJIURjyQ',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'silenced_kill',
            title: '后巷直破铁门，消音速清后屋 2 敌',
            tip: '直接从后巷开锁进门，2 秒内消音爆头清理 #2、#3。',
            path: [[170, 95], [485, 95], [710, 145], [645, 255], [410, 245]],
            targetEnemyIds: ['bwf-e1', 'bwf-e2', 'bwf-e3'],
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'extract',
            title: '开保险箱拿大麻，趁警察到场前原路后巷速撤',
            tip: '跳过前店收银机，开完保险箱并扫完大麻后立刻从后巷翻出脱离红区。',
            path: [[410, 245], [788, 238], [580, 245], [710, 145], [960, 90]],
            targetPoiId: 'bwf-safe',
            videoTimeSec: 70,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. Gas Station Meth Front (加油站冰毒黑店) — 1:1 Reconstructed from 5ndrYJAJELI
  // =========================================================================
  {
    id: 'ind-gas-station-meth-front',
    name: { zh: '加油站冰毒黑店', en: 'Gas Station Meth Front' },
    category: 'gang_hideout',
    faction: '独立犯罪团伙（制毒黑店）',
    region: 'Emerald Springs, Kelly County（翡翠泉 · 凯利县）',
    difficulty: 2,
    rewards: [
      '后仓制毒室保险箱（免密码，绿储物箱旁，关键战利品）',
      '办公室额外保险箱（Bonus Safe，电脑桌旁）',
      '制毒长桌整桌冰毒晶体与现金（总收益约 $13,100~$17,300）',
      '可重复刷取的早期高性价比制毒黑店（建议卖给 Tyrone 而非 Dunk）',
    ],
    summary:
      '按 360GameTV（5ndrYJAJELI）实录 1:1 复原：隐藏在翡翠泉 Discovery St 路边 247 便利店后仓的冰毒交易窝点（Dunk 抢劫线报）。推荐双主角协同（Jason + Lucia）从员工门潜入后廊，先在“Office”门旁解除安保系统（Disarm Security System）并搜刮办公室额外保险箱，再踹开尽头制毒室房门瞬间放倒室内 3 敌与 1 名后方增援，扫空满桌冰毒晶体并开启绿箱旁的免密码保险箱。',
    floors: [
      {
        id: '1f',
        label: '1F 247 便利店 · 办公室与后仓冰毒密室',
        width: 1100,
        height: 700,
        zones: [
          { id: 'gsm-lot', label: '南侧 247 加油站泵岛与停车场（Discovery St）', x: 60, y: 525, w: 980, h: 135, kind: 'road' },
          { id: 'gsm-store', label: '东侧 247 便利店前厅与收银柜台', x: 590, y: 170, w: 350, h: 355, kind: 'indoor' },
          { id: 'gsm-corridor', label: '中段员工白墙长廊（连接收银台、办公室与后仓）', x: 370, y: 390, w: 220, h: 135, kind: 'restricted' },
          { id: 'gsm-office', label: '中北“Office”办公室（安保解除面板 / 额外保险箱）', x: 370, y: 170, w: 220, h: 220, kind: 'restricted' },
          { id: 'gsm-meth-lab', label: '西侧后仓冰毒密室（卷帘门 / 绿储物箱 / 核心保险箱）', x: 110, y: 170, w: 260, h: 355, kind: 'restricted' },
          { id: 'gsm-rear-lot', label: '北侧加油站后院土路（卷帘门外 / 撤离皮卡）', x: 60, y: 45, w: 980, h: 125, kind: 'outdoor' },
        ],
        walls: [
          // 247 Gas Station outer rectangular shell (matches minimap)
          [110, 170, 940, 170],
          [940, 170, 940, 525],
          [110, 525, 940, 525],
          [110, 170, 110, 525],
          // Internal partitions
          [590, 170, 590, 525],
          [370, 170, 370, 525],
          [370, 390, 590, 390],
        ],
        doors: [
          { x1: 735, y1: 525, x2: 805, y2: 525 }, // 247 front entrance
          { x1: 590, y1: 435, x2: 590, y2: 480 }, // Staff Only white door behind counter
          { x1: 455, y1: 390, x2: 505, y2: 390 }, // "Office" door
          { x1: 370, y1: 435, x2: 370, y2: 480 }, // Corridor door into meth backroom
          { x1: 165, y1: 170, x2: 265, y2: 170 }, // Rear metal roller shutter
          { x1: 455, y1: 170, x2: 505, y2: 170 }, // Rear side service door
        ],
        obstacles: [
          { id: 'gsm-counter', x: 625, y: 370, w: 48, h: 125, kind: 'cover', label: '便利店收银台' },
          { id: 'gsm-shelves', x: 745, y: 245, w: 140, h: 160, kind: 'cover', label: '便利店货架区' },
          { id: 'gsm-off-desk', x: 480, y: 205, w: 95, h: 48, kind: 'table', label: '办公室电脑桌' },
          { id: 'gsm-lab-tbl', x: 185, y: 315, w: 120, h: 68, kind: 'table', label: '制毒结晶长桌' },
          { id: 'gsm-bins-l', x: 125, y: 205, w: 58, h: 85, kind: 'container', label: '绿储物箱 A' },
          { id: 'gsm-bins-r', x: 275, y: 205, w: 72, h: 55, kind: 'container', label: '绿储物箱 B' },
          { id: 'gsm-truck', x: 240, y: 78, w: 125, h: 58, kind: 'vehicle', label: '后院撤离皮卡' },
        ],
      },
    ],
    pois: [
      { id: 'gsm-rear-entry', floor: '1f', type: 'entry', x: 480, y: 170, label: '后院员工门潜入点' },
      { id: 'gsm-sec-panel', floor: '1f', type: 'security_panel', x: 425, y: 365, label: '安保系统解除面板' },
      { id: 'gsm-office-safe', floor: '1f', type: 'safe', x: 410, y: 230, label: '办公室额外保险箱（免密码）' },
      { id: 'gsm-meth-table', floor: '1f', type: 'loot_valuable', x: 245, y: 348, label: '冰毒晶体与桌角现金' },
      { id: 'gsm-main-safe', floor: '1f', type: 'safe', x: 230, y: 225, label: '后仓核心保险箱（绿箱间）' },
      { id: 'gsm-extract-truck', floor: '1f', type: 'vehicle_extract', x: 300, y: 105, label: '后院土路撤离车' },
    ],
    enemies: [
      { id: 'gsm-e1', label: '制毒桌主毒贩 #1', floor: '1f', x: 225, y: 405, facingDeg: 270, fovDeg: 70, fovRadius: 115, role: 'guard' },
      { id: 'gsm-e2', label: '绿箱旁打手 #2', floor: '1f', x: 185, y: 275, facingDeg: 90, fovDeg: 65, fovRadius: 110, role: 'guard' },
      { id: 'gsm-e3', label: '卷帘门头目 #3', floor: '1f', x: 295, y: 295, facingDeg: 180, fovDeg: 70, fovRadius: 120, hasRadio: true, role: 'lieutenant' },
      { id: 'gsm-e4', label: '走廊后方增援 #4', floor: '1f', x: 480, y: 455, facingDeg: 180, fovDeg: 65, fovRadius: 125, patrolPath: [[545, 455], [395, 455]], role: 'patrol' },
    ],
    routes: [
      {
        id: 'gsm-duo-disarm-breach',
        title: '双人协同：先解办公室安保 → 踹门速清 4 敌（实录 1:1 复原）',
        style: 'duo_sync',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪', '双主角同队（Jason + Lucia）'],
        estimatedTimeSec: 155,
        summary:
          '360GameTV（5ndrYJAJELI）实录全流程：双人组队从 247 后院员工门潜入 → 立即在 Office 门旁解除安保系统并开办公室额外保险箱 → 沿走廊踹开后仓门与搭档瞬间点杀室内 3 敌及走廊后方 1 名增援 → 扫空满桌冰毒晶体与绿储物箱间核心保险箱，驾皮卡沿后院土路撤离。',
        sourceVideo: {
          platform: 'youtube',
          videoId: '5ndrYJAJELI',
          author: '360GameTV',
          title: "GTA 6 247 Gas Station Dunk's Robbery Tips (Gas Station Meth Front All Key Valuables)",
          url: 'https://www.youtube.com/watch?v=5ndrYJAJELI',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'disable_security',
            title: '双人从后院员工门潜入，先在 Office 门旁关闭安保并开额外保险箱',
            tip: '把撤离皮卡停在 247 后院，双主角从后门潜入立刻与墙面面板交互“DISARM SECURITY SYSTEM”，顺手打开办公室铁柜旁的额外保险箱（免密码）并拿电脑桌抽屉现金。',
            path: [[300, 105], [480, 170], [425, 365], [410, 230]],
            targetPoiId: 'gsm-sec-panel',
            videoTimeSec: 25,
          },
          {
            step: 2,
            floor: '1f',
            action: 'silenced_kill',
            title: '沿白墙长廊突入后仓制毒室，与搭档速杀 3 敌 + 1 名后方增援',
            tip: '出 Office 门右转直冲走廊尽头白门，踹门后立即用消音手枪与搭档合力点杀制毒室 3 名毒贩（#1~#3），同时留意身后走廊冲来的第 4 名增援（#4）。',
            path: [[410, 230], [480, 390], [480, 455], [370, 458], [225, 405], [185, 275], [295, 295]],
            targetEnemyIds: ['gsm-e1', 'gsm-e2', 'gsm-e3', 'gsm-e4'],
            videoTimeSec: 65,
          },
          {
            step: 3,
            floor: '1f',
            action: 'crack_safe',
            title: '扫空制毒长桌冰毒晶体与现金，开启绿储物箱间核心保险箱',
            tip: '迅速将中央台灯长桌上的全部冰毒晶体（Crystal）与现金装袋，再走向北侧卷帘门旁两堆绿色储物箱夹缝，开启核心保险箱（关键战利品，免密码）。',
            path: [[295, 295], [245, 348], [230, 225]],
            targetPoiId: 'gsm-main-safe',
            videoTimeSec: 105,
          },
          {
            step: 4,
            floor: '1f',
            action: 'extract',
            title: '升起卷帘门或经后门撤至后院皮卡，沿翡翠泉土路撤离',
            tip: '拿完所有战利品后直接从后院上车，沿翡翠泉乡间土路驶离即可（提示：货品建议交付给 Tyrone 以获取更高分成，而非 Dunk）。',
            path: [[230, 225], [215, 170], [300, 105], [140, 85]],
            targetPoiId: 'gsm-extract-truck',
            videoTimeSec: 130,
          },
        ],
      },
      {
        id: 'gsm-solo-full-stealth',
        title: '单人全潜行双保险箱稳清流（实录验证）',
        style: 'silenced_precision',
        difficulty: 2,
        patchVersion: 'v1.02',
        requiredGear: ['消音手枪'],
        estimatedTimeSec: 342,
        summary:
          'TheProfessional（vXwjZvM6nLk）实录单人全潜行路线：先从收银台侧门摸进办公室关闭安保，再卡走廊门框逐一消音点杀后仓守卫，完整收走双保险箱与冰毒后去找 Tyrone 出货。',
        sourceVideo: {
          platform: 'youtube',
          videoId: 'vXwjZvM6nLk',
          author: 'TheProfessional',
          title: 'GTA 6 How To Rob Gas Station Meth Front Full Stealth Very Easy Robbery Guide',
          url: 'https://www.youtube.com/watch?v=vXwjZvM6nLk',
        },
        steps: [
          {
            step: 1,
            floor: '1f',
            action: 'disable_security',
            title: '绕过便利店收银员进入员工门，关闭安保并开办公室保险箱',
            tip: '从 247 前厅绕到收银台左侧白色 Staff Only 门进入长廊，进 Office 解除安保并拿第一座保险箱。',
            path: [[770, 560], [770, 460], [590, 458], [480, 390], [425, 365], [410, 230]],
            targetPoiId: 'gsm-office-safe',
            videoTimeSec: 85,
          },
          {
            step: 2,
            floor: '1f',
            action: 'extract',
            title: '卡门框消音清后仓，搜双倍战利品撤离出货 Tyrone',
            tip: '在后仓门框外用消音武器逐一清理 4 敌，拿齐冰毒与绿箱旁核心保险箱后从后门撤离。',
            path: [[410, 230], [480, 390], [370, 458], [245, 348], [230, 225], [215, 170], [300, 105]],
            targetEnemyIds: ['gsm-e1', 'gsm-e2', 'gsm-e3', 'gsm-e4'],
            targetPoiId: 'gsm-main-safe',
            videoTimeSec: 210,
          },
        ],
      },
    ],
  },
];
