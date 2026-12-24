import type { ShotSource } from './shots';

/** 击杀/放倒/引怪/打掉监控等动作瞬间截图 */
export const ACTION_SHOTS: ShotSource[] = [
  {
    routeId: 'kb-roof-alarm-stealth',
    shots: {
      act001: ['射爆货车触发警报，吹哨引怪并点杀 #1', 'danger', [44, 50, 11, 16], 124, ['roof', 875, 245]],
      act002: ['借蓝油桶掩体消音点杀残敌 #5', 'danger', [45, 48, 15, 18], 132, ['1f', 585, 215]],
      act003: ['清掉后廊守卫 #9 后搜空制毒房成桌货品与现金', 'danger', [20, 42, 40, 45], 344, ['1f', 215, 120]],
    },
  },
  {
    routeId: 'kb-melee-ghost',
    shots: {
      act004: ['蓝油桶旁摔翻放倒守卫 #5', 'danger', [27, 42, 32, 55], 265.4, ['1f', 585, 215]],
      act005: ['提袋从后门无声撤离球馆', 'danger', [25, 47, 28, 52], 520, ['1f', 215, 120]],
    },
  },
  {
    routeId: 'bb-ghost-nonlethal',
    shots: {
      act006: ['台球室近身摔翻看守 #5', 'danger', [330, 185, 190, 285], 115.45, ['2f', 615, 215]],
    },
  },
  {
    routeId: 'bb-13step-stealth',
    shots: {
      act007: ['狙击镜中开枪击倒东院哨兵 #1', 'danger', [40, 34, 17, 48], 77.6, ['1f', 825, 255]],
      act008: ['瞄准并击杀 2F 台球室看守 #5', 'danger', [42, 45, 15, 35], 264, ['2f', 615, 215]],
      act009: ['狙击击倒楼内敌人 #6', 'danger', [59, 41, 15, 18], 408, ['1f', 365, 390]],
    },
  },
  {
    routeId: 'lc-duo-corridor-ghost',
    shots: {
      act010: ['蹲伏沿东侧暗廊摸向破损楼梯', 'danger', [35, 32, 15, 58], 43, ['1f', 870, 298]],
      act011: ['在 3F 阳台从背后勒晕 #3', 'danger', [37, 29, 22, 62], 163, ['3f', 690, 302]],
      act012: ['在 3F 露台放倒中央长廊双哨 #5', 'danger', [34, 43, 20, 53], 203.5, ['3f', 475, 302]],
    },
  },
  {
    routeId: 'lc-pro-criminal-nonlethal',
    shots: {
      act013: ['吹哨引 #3 到阳台并勒晕', 'danger', [21, 24, 29, 68], 419, ['3f', 690, 302]],
    },
  },
  {
    routeId: 'jw-perfect-silenced',
    shots: {
      act014: ['墙边无声放倒垃圾箱旁哨兵 #1', 'danger', [33, 52, 27, 38], 36.4, ['1f', 565, 465]],
      act015: ['西院消音点杀巡逻 #2', 'danger', [455, 250, 165, 220], 75.6, ['1f', 340, 375]],
      act016: ['后室近身摔倒头目 #6', 'danger', [265, 60, 345, 360], 57.5, ['1f', 895, 315]],
    },
  },
  {
    routeId: 'jw-nonlethal-dog-calm',
    shots: {
      act017: ['蹲下安抚罗威纳护卫犬后潜入后室找头目 #6', 'danger', [31, 54, 18, 38], 117, ['1f', 895, 315]],
    },
  },
  {
    routeId: 'sh-kibbles-nonlethal-grab',
    shots: {
      act018: ['后门武器房从背后勒晕守卫 #3', 'danger', [30, 42, 25, 45], 90, ['1f', 465, 235]],
    },
  },
  {
    routeId: 'sh-noobblox-silenced-clear',
    shots: {
      act019: ['从门后消音射击后院帮众 #6', 'danger', [35, 33, 13, 58], 117.5, ['1f', 905, 270]],
    },
  },
  {
    routeId: 'fs-south-airboat-stealth',
    shots: {
      act020: ['托盘掩体后消音点杀沙滩守卫 #1', 'danger', [46, 46, 7, 16], 108, ['1f', 795, 455]],
      act021: ['栈道尽头消音瞄准北码头装卸守卫 #7', 'danger', [46, 43, 9, 36], 200.5, ['1f', 445, 155]],
    },
  },
  {
    routeId: 'fs-north-beach-rifle',
    shots: {
      act022: ['专注模式锁定北码头守卫 #7 点杀', 'danger', [47, 41, 14, 22], 55.5, ['1f', 445, 155]],
      act023: ['沿栈道举枪击倒巡逻哨 #5', 'danger', [42, 41, 17, 22], 213.8, ['1f', 335, 315]],
    },
  },
  {
    routeId: 'mm-solo-suppressed-raid',
    shots: {
      act024: ['门口拔枪点杀冲来的外院哨兵 #1', 'danger', [39, 12, 20, 82], 130.4, ['1f', 830, 515]],
      act025: ['4 号房内反手勒倒持枪守卫 #4', 'danger', [46, 15, 34, 72], 119.8, ['1f', 680, 295]],
    },
  },
  {
    routeId: 'srv-pro-criminal-nonlethal',
    shots: {
      act026: ['木箱后口哨引出并背后放倒巡逻哨兵 #2', 'danger', [27, 25, 35, 74], 173.5, ['1f', 355, 445]],
      act027: ['房车门口背后制服看守 #4 搜走子弹', 'danger', [27, 25, 35, 74], 421.5, ['1f', 590, 290]],
      act028: ['东岸码头背后放倒巡逻兵 #6', 'danger', [27, 44, 30, 56], 561, ['1f', 745, 315]],
    },
  },
  {
    routeId: 'nj-east-wall-stealth',
    shots: {
      act029: ['踩东墙外垃圾箱翻入废车场', 'danger', [30, 40, 32, 55], 23.5, ['1f', 1035, 300]],
      act030: ['消音瞄准北雨棚油桶哨兵 #3', 'danger', [54, 30, 20, 40], 95, ['1f', 575, 185]],
      act031: ['集装箱旁解决中院巡逻 #4', 'danger', [44, 57, 32, 34], 119.8, ['1f', 515, 390]],
      act032: ['近身制伏保险箱副手 #6', 'danger', [36, 13, 20, 58], 156, ['1f', 215, 295]],
      act033: ['铁门哨兵 #7 倒地，开走白色敞篷车', 'danger', [31, 48, 23, 22], 223, ['1f', 465, 525]],
    },
  },
  {
    routeId: 'nj-trophy-tom-fast',
    shots: {
      act034: ['背后放倒北雨棚帮众 #2', 'danger', [150, 120, 190, 300], 61.7, ['1f', 645, 190]],
      act035: ['黄色办公楼保险箱输 7777 开锁', 'danger', [42, 10, 21, 55], 201, ['1f', 130, 165]],
    },
  },
  {
    routeId: 'wg-north-rv-first',
    shots: {
      act036: ['近身摔翻房车哨兵 #6', 'danger', [70, 110, 400, 340], 36.2, ['1f', 465, 155]],
    },
  },
  {
    routeId: 'pf-silenced-full-raid',
    shots: {
      act037: ['鱼货台旁背后勒晕巡逻 #3', 'danger', [43, 38, 17, 36], 91, ['1f', 365, 240]],
      act038: ['码头装卸口消音爆头哨兵 #7', 'danger', [45, 32, 14, 40], 401.2, ['1f', 675, 410]],
    },
  },
  {
    routeId: 'wb-window-stealth-kamacho',
    shots: {
      act039: ['准星锁定监控室头目 #5 一枪放倒', 'danger', [45, 36, 15, 26], 135.3, ['2f', 710, 265]],
      act040: ['穿过烧烤露台沿泳池边楼梯下楼', 'danger', [66, 35, 34, 40], 191, ['2f', 558, 115]],
      act041: ['从背后勒住泳池看守 #6 无声放倒', 'danger', [38, 38, 20, 44], 223, ['1f', 560, 185]],
    },
  },
  {
    routeId: 'wb-easiest-stealth',
    shots: {
      act042: ['2F 中央大厅放倒巡逻 #4', 'danger', [27, 36, 32, 62], 188.5, ['2f', 520, 345]],
    },
  },
  {
    routeId: 'ssy-perfect-score',
    shots: {
      act043: ['踩西侧绿电箱翻墙潜入堆场，避开警报', 'danger', [29, 31, 24, 65], 20.5, ['1f', 240, 518]],
      act044: ['主仓门口消音击倒看守 #6，再拿桌上古柯碱与现金', 'danger', [46, 40, 18, 28], 125.8, ['1f', 605, 175]],
      act045: ['推门突入击杀西办公室头目 #7', 'danger', [110, 150, 300, 320], 165.75, ['1f', 372, 180]],
    },
  },
  {
    routeId: 'ssy-trophy-tom',
    shots: {
      act046: ['勒晕并扛起主仓看守 #6', 'danger', [280, 160, 300, 320], 49.2, ['1f', 605, 175]],
    },
  },
  {
    routeId: 'ssf-perfect-score',
    shots: {
      act047: ['绿色走廊击倒守卫 #3', 'danger', [44, 50, 14, 24], 89, ['1f', 265, 150]],
      act048: ['举枪对准 2F 守卫 #4，准备拿 VF5', 'danger', [21, 37, 10, 28], 126.5, ['2f', 465, 185]],
      act049: ['枪口对准 2F 办公室头目 #5', 'danger', [21, 37, 10, 28], 126.5, ['2f', 715, 205]],
    },
  },
  {
    routeId: 'ssf-trophy-tom',
    shots: {
      act050: ['2F 办公室背身勒晕守卫 #4', 'danger', [22, 28, 40, 70], 93, ['2f', 465, 185]],
    },
  },
  {
    routeId: 'cg-perfect-score',
    shots: {
      act051: ['楼梯口消音点杀 2F 看守 #3', 'danger', [160, 110, 290, 340], 101.3, ['2f', 465, 140]],
      act052: ['驾 Nightlight Schafter 撞开铁门冲出（哨兵 #9 已清）', 'danger', [33, 48, 60, 50], 275, ['1f', 785, 455]],
    },
  },
  {
    routeId: 'cg-trophy-tom',
    shots: {
      act053: ['输入 1965 打开 2F 平台保险箱取现金', 'danger', [36, 34, 21, 55], 65.5, ['2f', 355, 472]],
      act054: ['背后勒晕 2F 办公间看守 #3', 'danger', [340, 130, 250, 300], 50.8, ['2f', 465, 140]],
      act055: ['拉开车门坐进橙色 Nightlight Schafter', 'danger', [0, 26, 59, 55], 157, ['1f', 868, 372]],
    },
  },
  {
    routeId: 'ff-roof-skylight-stealth',
    shots: {
      act056: ['水泥墩后消音瞄准油罐区哨兵 #1', 'danger', [46, 44, 8, 13], 34.2, ['1f', 390, 175]],
      act057: ['背后放倒保险箱旁看守 #4', 'danger', [220, 160, 200, 290], 155.9, ['2f', 495, 440]],
      act058: ['院门外近身击倒巡逻 #5', 'danger', [270, 80, 330, 340], 229.2, ['1f', 355, 585]],
    },
  },
  {
    routeId: 'ff-fast-valuables-sweep',
    shots: {
      act059: ['在办公室保险箱键盘输入 2121', 'danger', [47, 8, 28, 58], 106, ['2f', 405, 455]],
    },
  },
  {
    routeId: 'bh-roof-focus-stealth',
    shots: {
      act060: ['消音手枪瞄准骷髅侧门哨兵 #1', 'danger', [47, 35, 12, 45], 33, ['1f', 248, 485]],
      act061: ['透绿门击杀战利品室头目 #7', 'danger', [47, 18, 20, 62], 320, ['1f', 675, 175]],
      act062: ['车棚内跨上 LCC Monarch Avarus 撤离', 'danger', [39, 40, 26, 55], 413, ['1f', 954, 245]],
    },
  },
  {
    routeId: 'ibs-roof-snipe-skylight',
    shots: {
      act063: ['专注模式锁定 2F 办公室看守 #4 凌空点杀', 'danger', [52, 70, 12, 30], 101, ['2f', 285, 185]],
      act064: ['烟雾中放倒 1F 可卡因工坊守卫 #5', 'danger', [41, 34, 28, 40], 186, ['1f', 585, 245]],
      act065: ['举枪射击南车道口哨兵 #6 哨位', 'danger', [35, 38, 22, 45], 220.4, ['1f', 870, 615]],
    },
  },
  {
    routeId: 'ibs-fence-dual-valuables',
    shots: {
      act066: ['翻入 1F 后立刻背身勒晕守卫 #5', 'danger', [30, 28, 26, 42], 35, ['1f', 585, 245]],
      act067: ['放倒 2F 办公室看守 #4，撬开窗边免密保险箱', 'danger', [39, 25, 17, 48], 139.8, ['2f', 180, 145]],
    },
  },
  {
    routeId: 'sth-ibc-silenced-sweep',
    shots: {
      act068: ['借水箱掩体消音点杀外院守卫 #1-#3', 'danger', [40, 32, 16, 24], 55.5, ['1f', 365, 495]],
      act069: ['放倒紫外线客厅绿衣守卫 #4', 'danger', [50, 67, 36, 23], 93, ['1f', 645, 215]],
      act070: ['放倒电竞房看守 #5 后摸向现金', 'danger', [60, 66, 28, 28], 118, ['1f', 445, 185]],
    },
  },
  {
    routeId: 'sth-nonlethal-ghost',
    shots: {
      act071: ['门口背身勒晕绿衣守卫 #4', 'danger', [37, 20, 21, 55], 87.6, ['1f', 645, 215]],
    },
  },
  {
    routeId: 'kd-roof-breezeway-stealth',
    shots: {
      act072: ['开枪击倒主厅守卫 #7', 'danger', [25, 45, 24, 25], 93.5, ['1f', 660, 345]],
    },
  },
  {
    routeId: 'kd-ground-fast-stealth',
    shots: {
      act073: ['近战放倒大厅守卫 #6 后拿 Argonaut 腕表与 K17', 'danger', [100, 190, 560, 270], 33.5, ['1f', 565, 410]],
    },
  },
  {
    routeId: 'igs-west-yard-silenced-raid',
    shots: {
      act074: ['侧门内消音点杀轮胎旁守卫 #4', 'danger', [41, 37, 12, 42], 108.2, ['1f', 315, 475]],
    },
  },
  {
    routeId: 'igs-scissor-lift-rooftop-bypass',
    shots: {
      act075: ['粉光种植区瞄准巡逻守卫 #5', 'danger', [79, 13, 14, 19], 118, ['1f', 505, 455]],
    },
  },
  {
    routeId: 'jg-roof-skylight-stealth',
    shots: {
      act076: ['女儿墙架枪消音点杀后院雨棚守卫 #1', 'danger', [46, 48, 9, 17], 57.5, ['roof', 255, 185]],
      act077: ['门框后贴身勒晕头目 #5，静步清掉车间守卫', 'danger', [26, 12, 16, 45], 110.4, ['1f', 710, 235]],
      act078: ['清掉看守 #6、拿满大麻包装室现金后开粉色 Declasse Gin Tulip 撤离', 'danger', [34, 46, 48, 52], 190.5, ['1f', 580, 398]],
    },
  },
  {
    routeId: 's4s-trophytom-ghost',
    shots: {
      act079: ['击倒摄影棚内守卫 #5', 'danger', [55, 44, 14, 28], 88.2, ['1f', 390, 280]],
      act080: ['瞄准主棚内的守卫 #1', 'danger', [49, 32, 12, 28], 249.5, ['1f', 665, 240]],
    },
  },
  {
    routeId: 'pa-nonlethal-corridor-ghost',
    shots: {
      act081: ['潜入 102 室从背后无声放倒室内头目 #4', 'danger', [34, 40, 42, 58], 181, ['1f', 390, 315]],
    },
  },
  {
    routeId: 'pa-silenced-speedrun',
    shots: {
      act082: ['消音瞄准主走廊的巡逻守卫 #1', 'danger', [42, 35, 13, 62], 36, ['1f', 835, 415]],
      act083: ['放倒 102 室头目 #4 后拿 Gorse 425 与保险箱', 'danger', [200, 80, 580, 390], 79, ['1f', 390, 315]],
    },
  },
  {
    routeId: 'st-alley-double-safe-stealth',
    shots: {
      act084: ['墙角保险箱键盘输密码开锁', 'danger', [20, 32, 36, 66], 104.5, ['1f', 785, 310]],
    },
  },
  {
    routeId: 'st-rear-wall-stealth',
    shots: {
      act085: ['举枪制服办公室看守 #4', 'danger', [54, 32, 24, 44], 50.5, ['1f', 820, 310]],
    },
  },
  {
    routeId: 'vm-east-spiral-stealth',
    shots: {
      act086: ['阳台栏杆旁消音击倒巡逻 #3', 'danger', [42, 28, 12, 36], 109, ['2f', 440, 140]],
      act087: ['近身摔翻泳池露台头目 #5', 'danger', [6, 33, 37, 65], 149.2, ['1f', 645, 165]],
    },
  },
  {
    routeId: 'vm-full-clear-stealth',
    shots: {
      act088: ['旋梯上锁喉放倒泳池露台守卫 #5', 'danger', [29, 11, 25, 72], 149.1, ['1f', 645, 165]],
      act089: ['阳台击倒守卫 #2 后撬双保险箱取 Heathen 步枪', 'danger', [120, 140, 440, 340], 164.5, ['2f', 845, 245]],
    },
  },
  {
    routeId: 'iwg-cage-roof-truck',
    shots: {
      act090: ['铁笼桌上拾取 Chronic Vatra 冲锋枪', 'danger', [19, 27, 33, 22], 36, ['1f', 190, 445]],
      act091: ['蓝光装卸口制服看守 #4', 'danger', [47, 18, 13, 46], 169.5, ['1f', 530, 115]],
    },
  },
  {
    routeId: 'iwg-sniper-full-clear',
    shots: {
      act092: ['制高点架枪，消音狙击 2F 铁皮长廊哨兵 #5', 'danger', [42, 44, 14, 42], 122.5, ['2f', 960, 230]],
    },
  },
  {
    routeId: 'lcw-container-armory-9256',
    shots: {
      act093: ['消音击杀主仓木箱守卫 #3', 'danger', [26, 20, 22, 34], 79.8, ['1f', 325, 365]],
      act094: ['放倒主管室守卫 #6', 'danger', [34, 30, 22, 32], 186.5, ['1f', 645, 185]],
      act095: ['勒住车库军火守卫 #7', 'danger', [20, 14, 18, 30], 251.5, ['1f', 825, 155]],
    },
  },
  {
    routeId: 'lcw-nonlethal-ghost',
    shots: {
      act096: ['从背后勒晕军械笼外的重甲守卫 #4', 'danger', [37, 37, 28, 52], 92, ['1f', 345, 165]],
      act097: ['勒晕绿墙休息室头目 #5 后拿 Midas 腕表并撬保险箱', 'danger', [330, 180, 240, 300], 128.5, ['1f', 635, 335]],
      act098: ['在车库放倒 Kamacho 旁的守卫 #8', 'danger', [23, 55, 28, 42], 282, ['1f', 845, 345]],
    },
  },
  {
    routeId: 'gsm-duo-disarm-breach',
    shots: {
      act099: ['按停 Office 门旁安保警报面板', 'danger', [44, 34, 12, 22], 31, ['1f', 425, 365]],
      act100: ['与搭档在后仓速杀绿箱旁打手 #2', 'danger', [20, 44, 26, 42], 67.5, ['1f', 185, 275]],
    },
  },
  {
    routeId: 'gsm-solo-full-stealth',
    shots: {
      act101: ['破解电子门禁警报键盘，关闭安保', 'danger', [30, 35, 30, 60], 165, ['1f', 410, 230]],
      act102: ['后仓放倒守卫，搜走冰毒晶体', 'danger', [14, 35, 72, 64], 179, ['1f', 225, 405]],
    },
  },
  {
    routeId: 'cs-perfect-stealth',
    shots: {
      act103: ['从背后无声放倒二楼走廊哨兵 #4', 'danger', [43, 33, 27, 50], 98, ['2f', 410, 265]],
      act104: ['清掉南侧守卫 #6、岗亭开门后开走 Progen Purple Drank Emerus', 'danger', [34, 56, 53, 44], 234, ['1f', 315, 508]],
    },
  },
  {
    routeId: 'cs-full-sweep',
    shots: {
      act105: ['笔记本屏幕读出 5800 密码', 'danger', [12, 22, 50, 58], 272, ['1f', 265, 155]],
      act106: ['放倒二楼哨兵 #4 后开 5800 保险箱取 ES9', 'danger', [230, 210, 270, 210], 183.2, ['2f', 410, 265]],
    },
  },
  {
    routeId: 'ms-perfect-stealth',
    shots: {
      act107: ['在涂鸦墙旁制服红色皮卡重甲 #2', 'danger', [19, 46, 38, 52], 92, ['1f', 410, 445]],
      act108: ['击倒地堡重甲 #4 后取 Hostile Super400 霰弹枪', 'danger', [180, 210, 320, 270], 171.7, ['1f', 710, 325]],
    },
  },
  {
    routeId: 'ms-maxemilio-full-loot',
    shots: {
      act109: ['击倒沙袋旁重甲守卫 #3', 'danger', [47, 38, 14, 24], 123.8, ['1f', 590, 270]],
    },
  },
  {
    routeId: 'ea-nonlethal-bottle-ghost',
    shots: {
      act110: ['勒晕办公室守卫 #4 后撬绿色壁挂保险箱', 'danger', [270, 90, 300, 390], 120.4, ['1f', 245, 455]],
    },
  },
  {
    routeId: 'ea-gamerpillar-fast',
    shots: {
      act111: ['背身锁喉放倒鹦鹉笼旁守卫 #6', 'danger', [9, 28, 42, 62], 52.2, ['1f', 615, 435]],
      act112: ['撬开办公室绿色保险箱', 'danger', [32, 28, 24, 58], 118.2, ['1f', 155, 545]],
    },
  },
  {
    routeId: 'cm-perfect-stealth',
    shots: {
      act113: ['矿车后消音瞄准红衣哨兵 #1', 'danger', [47, 42, 11, 44], 30.5, ['1f', 735, 555]],
      act114: ['爆头码头守卫 #5 后进船屋扫空可卡因砖', 'danger', [150, 150, 480, 280], 31, ['1f', 470, 310]],
    },
  },
  {
    routeId: 'cm-100pguides-fast',
    shots: {
      act115: ['击倒主厅守卫 #5 后查看工作台密码便签', 'danger', [250, 190, 260, 280], 51.5, ['1f', 470, 310]],
    },
  },
  {
    routeId: 'wf-maxemilio-raid',
    shots: {
      act116: ['白墙培育室近距消音击杀看守 #4', 'danger', [40, 31, 23, 39], 134.5, ['1f', 770, 275]],
      act117: ['二层监控室放倒头目 #5', 'danger', [20, 44, 42, 50], 202.5, ['2f', 790, 285]],
    },
  },
  {
    routeId: 'wf-horizon-stealth',
    shots: {
      act118: ['谷仓门口举枪点杀巡逻 #2', 'danger', [71, 31, 17, 43], 139.1, ['1f', 515, 485]],
      act119: ['二层监控室隐藏保险箱开启取得关键贵重品', 'danger', [36, 22, 20, 58], 171, ['2f', 765, 385]],
    },
  },
  {
    routeId: 'ob-guidinglight-fast',
    shots: {
      act120: ['蓝光电脑室制服头目 #5', 'danger', [9, 66, 23, 32], 54.8, ['1f', 935, 275]],
    },
  },
  {
    routeId: 'cf-clean-front-staff-pick',
    shots: {
      act121: ['前厅近战放倒武装保安后撬员工门', 'danger', [22, 38, 36, 60], 39.5, ['1f', 765, 495]],
    },
  },
  {
    routeId: 'rr-rear-safe-breach-clean',
    shots: {
      act122: ['门口安保面板贴炸药，拆掉监控', 'danger', [24, 28, 32, 72], 71, ['1f', 775, 285]],
    },
  },
  {
    routeId: 'hq-code-9034-zero-alarm',
    shots: {
      act123: ['举枪制服棕色毛衣女柜员 #1', 'danger', [62, 44, 22, 48], 89, ['1f', 350, 385]],
    },
  },
  {
    routeId: 'pl247-code-1046-zero-alarm',
    shots: {
      act124: ['撬开枣红员工门冲进隔间，近战放倒蓝衣柜员 #1', 'danger', [13, 38, 48, 42], 141.8, ['1f', 520, 365]],
    },
  },
  {
    routeId: 'lon-perfect-nonlethal',
    shots: {
      act125: ['金库内重拳放倒押运员 #4', 'danger', [27, 8, 40, 86], 642, ['1f', 805, 165]],
      act126: ['压制大厅保安 #1 后在车尾换装无警脱身', 'danger', [180, 100, 480, 360], 667.2, ['1f', 465, 420]],
    },
  },
  {
    routeId: 'lon-simdex-no-alarm',
    shots: {
      act127: ['消音瞄准走廊守卫，避开监控', 'danger', [5, 38, 46, 60], 31, ['1f', 165, 300]],
      act128: ['保险箱内标记钞票，直接抓走', 'danger', [15, 12, 50, 86], 119, ['1f', 815, 135]],
    },
  },
  {
    routeId: 'los-perfect-loading-bay',
    shots: {
      act129: ['金库押运员 #4 已倒地，Jason 推门进金库搬钞', 'danger', [51, 30, 28, 50], 473, ['1f', 700, 385]],
    },
  },
  {
    routeId: 'los-concon-beach-swap',
    shots: {
      act130: ['开枪击倒办公区保安', 'danger', [33, 30, 27, 38], 104.8, ['1f', 790, 215]],
    },
  },
  {
    routeId: 'sf-perfect-garage-alley',
    shots: {
      act131: ['走廊近战勒晕金库外巡逻保安 #1', 'danger', [21, 23, 32, 74], 60, ['1f', 455, 245]],
      act132: ['金库押运员 #2 倒地，双人装填推车现金', 'danger', [24, 14, 60, 84], 131.5, ['1f', 440, 120]],
    },
  },
  {
    routeId: 'sf-thomas-stun-supercar',
    shots: {
      act133: ['用 Shocker 电击枪瞄准金库押运员 #2', 'danger', [34, 14, 16, 50], 101.5, ['1f', 440, 120]],
    },
  },
  {
    routeId: 'fob-perfect-drivethru',
    shots: {
      act134: ['金库内近战放倒押运员 #4，开始装钞', 'danger', [6, 8, 36, 84], 314, ['1f', 735, 365]],
    },
  },
  {
    routeId: 'ldt-perfect-shutter',
    shots: {
      act135: ['卸货区近战勒晕 Bravo 保安 #1', 'danger', [18, 50, 24, 50], 931, ['1f', 220, 235]],
      act136: ['金库押运员 #4 倒地，杰森进金库装钞', 'danger', [20, 22, 62, 78], 1022.5, ['1f', 820, 250]],
    },
  },
  {
    routeId: 'fdt-perfect-backalley',
    shots: {
      act137: ['前厅保安 #4 被制服，双人转入重型金库', 'danger', [20, 26, 52, 74], 798.5, ['1f', 585, 350]],
    },
  },
  {
    routeId: 'fdt-lunar-overpass-escape',
    shots: {
      act138: ['撬开后门潜入茶水间，无声制服水槽前员工 #1', 'danger', [48, 56, 20, 44], 99.1, ['1f', 495, 145]],
      act139: ['打开经理室保险箱拿 $21,000 现金并搜刮标记钞票', 'danger', [36, 27, 18, 48], 126, ['1f', 850, 365]],
    },
  },
  {
    routeId: 'ftq-perfect-courtyard',
    shots: {
      act140: ['持枪制服前厅办公保安 #3', 'danger', [18, 10, 44, 88], 1197, ['1f', 540, 375]],
    },
  },
  {
    routeId: 'ftq-simdex-fast-stealth',
    shots: {
      act141: ['经理室白柜黑保险箱输密码开锁', 'danger', [37, 34, 19, 52], 143, ['1f', 865, 330]],
    },
  },
  {
    routeId: 'fvc-perfect-gopostal',
    shots: {
      act142: ['金库押运员 #4 倒地，杰森进门搬钞', 'danger', [27, 30, 36, 70], 1400, ['1f', 815, 390]],
    },
  },
  {
    routeId: 'fvc-thomas-stun-highway',
    shots: {
      act143: ['走廊电击枪电晕保安 #2', 'danger', [55, 5, 36, 88], 81, ['1f', 545, 225]],
    },
  },
  {
    routeId: 'dr-nokills-balcony',
    shots: {
      act144: ['举枪压制柜台保安与柜员 #2', 'danger', [52, 20, 34, 58], 88, ['1f', 745, 295]],
      act145: ['经理室内举枪制服经理 #5', 'danger', [60, 55, 35, 42], 147, ['2f', 785, 215]],
    },
  },
  {
    routeId: 'fkl-simdex-stealth',
    shots: {
      act146: ['在经理电脑前查邮件拿保险箱密码', 'danger', [63, 38, 19, 15], 37.4, ['1f', 855, 168]],
    },
  },
  {
    routeId: 'fob-alley-swap',
    shots: {
      act147: ['隔着柜台举枪威慑主管，逼问保险箱密码', 'danger', [45, 31, 23, 26], 80.5, ['1f', 635, 388]],
    },
  },
  {
    routeId: 'lob-back-alley-max',
    shots: {
      act148: ['消音打掉后巷门框上方的外墙监控', 'danger', [42, 38, 11, 18], 10.5, ['1f', 285, 140]],
      act149: ['在多屏监控台关闭并销毁监控录像', 'danger', [29, 13, 29, 55], 77.5, ['1f', 215, 205]],
    },
  },
  {
    routeId: 'fwb-canal-blitz',
    shots: {
      act150: ['举枪威慑红墙柜台后 3 名员工', 'danger', [40, 28, 50, 50], 21, ['1f', 535, 205]],
    },
  },
  {
    routeId: 'lb-simdex-blitz',
    shots: {
      act151: ['柜台前举枪威慑，沿 4 工位柜台抓走全部标记钞票', 'danger', [33, 53, 20, 28], 44.5, ['1f', 295, 405]],
    },
  },
  {
    routeId: 'sdt-simdex-alley',
    shots: {
      act152: ['进门举枪秒控前厅保安 #1', 'danger', [14, 20, 40, 68], 32, ['1f', 330, 425]],
      act153: ['举枪逼问玻璃窗口柜员 #2 要密码', 'danger', [45, 32, 16, 34], 56, ['1f', 695, 245]],
    },
  },
  {
    routeId: 'fpb-garage-stealth',
    shots: {
      act154: ['举枪制服经理室员工 #1', 'danger', [42, 37, 20, 50], 51.2, ['1f', 515, 255]],
    },
  },
  {
    routeId: 'lpb-simdex-rear',
    shots: {
      act155: ['走廊内近身击倒单人保安', 'danger', [38, 38, 18, 36], 25.2, ['1f', 425, 170]],
      act156: ['消音打掉蓝色大厅墙角监控', 'danger', [42, 28, 16, 25], 80.6, ['1f', 240, 515]],
    },
  },
  {
    routeId: 'ap-kibbles-night-stealth',
    shots: {
      act157: ['在后室墙面键盘输入密码关闭警报', 'danger', [44, 30, 13, 19], 69, ['1f', 555, 200]],
    },
  },
  {
    routeId: 'dp-gpsolved-shutter',
    shots: {
      act158: ['绿墙办公室黑掉监控录像', 'danger', [51, 37, 26, 22], 101, ['1f', 785, 260]],
    },
  },
  {
    routeId: 'fc-beyatrach-back',
    shots: {
      act159: ['格纹办公室蓝屏监控主机销毁录像', 'danger', [48, 17, 32, 25], 24, ['1f', 645, 185]],
    },
  },
  {
    routeId: 'fl-kimani-island',
    shots: {
      act160: ['蹲到维修侧柜台下销毁 CCTV 录像并关警报', 'danger', [28, 35, 30, 50], 78.5, ['1f', 255, 210]],
    },
  },
  {
    routeId: 'hp-gpsolved-zero',
    shots: {
      act161: ['文件柜旁墙挂警报盒，伸手关闭警报', 'danger', [40, 42, 11, 24], 36.5, ['1f', 315, 155]],
    },
  },
  {
    routeId: 'pc-gpsolved-stealth',
    shots: {
      act162: ['在 Departures 屏幕旁毁掉监控终端', 'danger', [10, 8, 62, 65], 89, ['1f', 410, 185]],
    },
  },
  {
    routeId: 'ps-gpsolved-snapgun',
    shots: {
      act163: ['洗手间标识旁销毁监控录像并关闭墙挂警报盒', 'danger', [44, 40, 14, 20], 70.5, ['1f', 795, 225]],
    },
  },
  {
    routeId: 'tp-gpsolved-stealth',
    shots: {
      act164: ['墙挂警报盒上关闭警报系统', 'danger', [61, 46, 15, 14], 89.5, ['1f', 525, 270]],
    },
  },
  {
    routeId: 'ws-gpsolved-stealth',
    shots: {
      act165: ['背后锁喉制服粉红后室员工 #1', 'danger', [16, 16, 39, 72], 68.5, ['1f', 525, 245]],
      act166: ['柜台后持枪制服收银店员 #2', 'danger', [60, 64, 21, 36], 138, ['1f', 355, 395]],
    },
  },
  {
    routeId: 'vl-backdoor-interrogate',
    shots: {
      act167: ['举枪砸开墙面项链展柜开始扫货', 'danger', [17, 9, 31, 33], 155, ['1f', 390, 440]],
    },
  },
  {
    routeId: 'db-shutter-full-clear',
    shots: {
      act168: ['监控室主机销毁录像', 'danger', [45, 24, 34, 36], 67.2, ['1f', 820, 205]],
    },
  },
  {
    routeId: 'db-ghost-necklace-only',
    shots: {
      act169: ['桌上监控录像主机销毁录像', 'danger', [43, 17, 35, 34], 57, ['1f', 820, 205]],
    },
  },
  {
    routeId: 'rj-front-duo-rush',
    shots: {
      act170: ['举枪逼住柜台店员 #1 控场', 'danger', [51, 54, 15, 28], 46.2, ['1f', 745, 430]],
      act171: ['在后室门旁警报键盘输入密码解除警报', 'danger', [45, 31, 20, 55], 93.2, ['1f', 605, 295]],
    },
  },
  {
    routeId: 'bg-lunar-ghost',
    shots: {
      act172: ['多屏监控主机，按提示销毁全部录像', 'danger', [40, 3, 48, 40], 73.2, ['2f', 265, 165]],
    },
  },
  {
    routeId: 'bg-gosunoob-safe',
    shots: {
      act173: ['键盘输入密码，开锁保安室大型保险箱', 'danger', [44, 30, 25, 65], 157.5, ['2f', 385, 175]],
    },
  },
  {
    routeId: 'cg-gpsolved-stealth',
    shots: {
      act174: ['进门举枪威慑西装保安，迫使其缴械下跪', 'danger', [43, 34, 52, 46], 70.5, ['1f', 655, 485]],
      act175: ['后室工作台上方墙挂警报盒，进门先关警报', 'danger', [15, 5, 36, 60], 111, ['1f', 345, 155]],
    },
  },
  {
    routeId: 'cg-gtg-triple-chain',
    shots: {
      act176: ['在工作台上方关闭墙挂警报盒', 'danger', [36, 18, 20, 20], 79, ['1f', 345, 155]],
    },
  },
  {
    routeId: 'lc-lunar-pro',
    shots: {
      act177: ['进紫墙后室工坊，销毁工作台旁 CCTV 录像', 'danger', [45, 32, 15, 24], 119.5, ['2f', 435, 155]],
    },
  },
  {
    routeId: 'lc-fullgrain-fast',
    shots: {
      act178: ['按提示销毁监控录像', 'danger', [30, 36, 22, 30], 102.6, ['2f', 245, 160]],
    },
  },
  {
    routeId: 'bc-bawsarnold-allloot',
    shots: {
      act179: ['销毁桌上蓝屏 CCTV 的录像终端', 'danger', [35, 50, 15, 16], 60.5, ['1f', 320, 165]],
    },
  },
  {
    routeId: 'bc-gpsolved-stealth',
    shots: {
      act180: ['蓝屏监控电脑处销毁录像', 'danger', [23, 23, 20, 28], 70.4, ['1f', 675, 248]],
    },
  },
  {
    routeId: 'sk-fullgrain-26k',
    shots: {
      act181: ['白板旁监控录像主机销毁录像', 'danger', [32, 22, 27, 34], 85, ['1f', 315, 155]],
    },
  },
  {
    routeId: 'sk-ritsify-stealth',
    shots: {
      act182: ['经理室办公桌蓝屏监控电脑，销毁录像', 'danger', [33, 32, 48, 56], 110, ['1f', 795, 155]],
    },
  },
  {
    routeId: 'kw-gpsolved-stealth',
    shots: {
      act183: ['近战放倒西侧保安 #1，举枪威慑厅内店员', 'danger', [47, 38, 25, 32], 142, ['1f', 420, 435]],
      act184: ['进 Staff Only 工作台销毁监控录像并关闭警报', 'danger', [32, 13, 26, 46], 173.5, ['1f', 295, 162]],
    },
  },
  {
    routeId: 'kw-dragonsubmann-fast',
    shots: {
      act185: ['撬开白色 Staff Only 门，进后室先断警报', 'danger', [33, 34, 58, 62], 49, ['1f', 525, 162]],
    },
  },
];

/** 每条路线每一步要追加的动作瞬间截图 */
export const ACTION_STEP_SHOTS: Record<string, string[][]> = {
  'kb-roof-alarm-stealth': [[], ['act001'], [], ['act002'], ['act003']],
  'kb-melee-ghost': [[], ['act004'], ['act005']],
  'bb-ghost-nonlethal': [[], [], ['act006']],
  'bb-13step-stealth': [['act007'], [], ['act008'], ['act009']],
  'lc-duo-corridor-ghost': [['act010'], ['act011'], ['act012']],
  'lc-pro-criminal-nonlethal': [[], ['act013']],
  'jw-perfect-silenced': [['act014'], [], ['act015'], ['act016']],
  'jw-nonlethal-dog-calm': [[], ['act017']],
  'sh-kibbles-nonlethal-grab': [[], ['act018']],
  'sh-noobblox-silenced-clear': [[], [], [], ['act019']],
  'fs-south-airboat-stealth': [[], ['act020'], ['act021']],
  'fs-north-beach-rifle': [['act022'], ['act023']],
  'mm-solo-suppressed-raid': [['act024'], [], ['act025']],
  'srv-pro-criminal-nonlethal': [['act026'], ['act027'], ['act028']],
  'nj-east-wall-stealth': [['act029'], ['act030'], ['act031'], ['act032'], ['act033']],
  'nj-trophy-tom-fast': [['act034'], ['act035']],
  'wg-north-rv-first': [['act036']],
  'pf-silenced-full-raid': [[], ['act037'], [], ['act038']],
  'wb-window-stealth-kamacho': [[], [], ['act039'], ['act040'], ['act041']],
  'wb-easiest-stealth': [[], ['act042']],
  'ssy-perfect-score': [['act043'], [], ['act044'], ['act045']],
  'ssy-trophy-tom': [[], ['act046']],
  'ssf-perfect-score': [['act047'], ['act048'], ['act049']],
  'ssf-trophy-tom': [[], ['act050']],
  'cg-perfect-score': [[], ['act051'], [], [], [], ['act052']],
  'cg-trophy-tom': [['act053'], ['act054'], [], ['act055']],
  'ff-roof-skylight-stealth': [['act056'], [], [], ['act057'], [], ['act058']],
  'ff-fast-valuables-sweep': [[], ['act059']],
  'bh-roof-focus-stealth': [['act060'], [], [], ['act061'], ['act062']],
  'ibs-roof-snipe-skylight': [[], [], ['act063'], ['act064'], [], ['act065']],
  'ibs-fence-dual-valuables': [['act066'], ['act067']],
  'sth-ibc-silenced-sweep': [[], ['act068'], ['act069'], ['act070']],
  'sth-nonlethal-ghost': [[], ['act071']],
  'kd-roof-breezeway-stealth': [[], [], [], ['act072']],
  'kd-ground-fast-stealth': [[], ['act073']],
  'igs-west-yard-silenced-raid': [[], ['act074']],
  'igs-scissor-lift-rooftop-bypass': [[], [], ['act075']],
  'jg-roof-skylight-stealth': [['act076'], ['act077'], [], ['act078']],
  's4s-trophytom-ghost': [['act079'], [], ['act080']],
  'pa-nonlethal-corridor-ghost': [[], [], ['act081']],
  'pa-silenced-speedrun': [['act082'], ['act083']],
  'st-alley-double-safe-stealth': [['act084']],
  'st-rear-wall-stealth': [[], ['act085']],
  'vm-east-spiral-stealth': [[], [], ['act086'], ['act087']],
  'vm-full-clear-stealth': [['act088'], ['act089']],
  'iwg-cage-roof-truck': [['act090'], [], [], ['act091']],
  'iwg-sniper-full-clear': [['act092']],
  'lcw-container-armory-9256': [[], ['act093'], ['act094'], ['act095']],
  'lcw-nonlethal-ghost': [['act096'], ['act097'], ['act098']],
  'gsm-duo-disarm-breach': [['act099'], ['act100']],
  'gsm-solo-full-stealth': [['act101'], ['act102']],
  'cs-perfect-stealth': [[], [], ['act103'], [], ['act104']],
  'cs-full-sweep': [[], ['act105'], ['act106']],
  'ms-perfect-stealth': [['act107'], ['act108']],
  'ms-maxemilio-full-loot': [['act109']],
  'ea-nonlethal-bottle-ghost': [[], [], [], ['act110']],
  'ea-gamerpillar-fast': [['act111'], ['act112']],
  'cm-perfect-stealth': [['act113'], [], ['act114']],
  'cm-100pguides-fast': [['act115']],
  'wf-maxemilio-raid': [[], ['act116'], ['act117']],
  'wf-horizon-stealth': [['act118'], ['act119']],
  'ob-guidinglight-fast': [[], ['act120']],
  'cf-clean-front-staff-pick': [[], ['act121']],
  'rr-rear-safe-breach-clean': [[], [], ['act122']],
  'hq-code-9034-zero-alarm': [[], [], ['act123']],
  'pl247-code-1046-zero-alarm': [[], [], [], ['act124']],
  'lon-perfect-nonlethal': [[], [], [], ['act125'], ['act126']],
  'lon-simdex-no-alarm': [['act127'], [], ['act128']],
  'los-perfect-loading-bay': [[], [], [], ['act129']],
  'los-concon-beach-swap': [[], ['act130']],
  'sf-perfect-garage-alley': [[], ['act131'], [], ['act132']],
  'sf-thomas-stun-supercar': [[], ['act133']],
  'fob-perfect-drivethru': [[], [], ['act134']],
  'ldt-perfect-shutter': [[], ['act135'], [], ['act136']],
  'fdt-perfect-backalley': [[], [], ['act137']],
  'fdt-lunar-overpass-escape': [['act138'], ['act139']],
  'ftq-perfect-courtyard': [[], [], ['act140']],
  'ftq-simdex-fast-stealth': [[], ['act141']],
  'fvc-perfect-gopostal': [[], [], ['act142']],
  'fvc-thomas-stun-highway': [['act143']],
  'dr-nokills-balcony': [[], [], ['act144'], ['act145']],
  'fkl-simdex-stealth': [[], ['act146']],
  'fob-alley-swap': [[], ['act147']],
  'lob-back-alley-max': [['act148'], ['act149']],
  'fwb-canal-blitz': [[], ['act150']],
  'lb-simdex-blitz': [[], ['act151']],
  'sdt-simdex-alley': [['act152'], ['act153']],
  'fpb-garage-stealth': [[], ['act154']],
  'lpb-simdex-rear': [['act155'], [], ['act156']],
  'ap-kibbles-night-stealth': [[], ['act157']],
  'dp-gpsolved-shutter': [[], ['act158']],
  'fc-beyatrach-back': [['act159']],
  'fl-kimani-island': [[], ['act160']],
  'hp-gpsolved-zero': [[], ['act161']],
  'pc-gpsolved-stealth': [['act162']],
  'ps-gpsolved-snapgun': [[], ['act163']],
  'tp-gpsolved-stealth': [['act164']],
  'ws-gpsolved-stealth': [['act165'], [], ['act166']],
  'vl-backdoor-interrogate': [[], [], [], [], ['act167']],
  'db-shutter-full-clear': [[], ['act168']],
  'db-ghost-necklace-only': [[], ['act169']],
  'rj-front-duo-rush': [['act170'], ['act171']],
  'bg-lunar-ghost': [[], [], ['act172']],
  'bg-gosunoob-safe': [[], [], ['act173']],
  'cg-gpsolved-stealth': [[], ['act174'], ['act175']],
  'cg-gtg-triple-chain': [[], ['act176']],
  'lc-lunar-pro': [[], [], ['act177']],
  'lc-fullgrain-fast': [[], ['act178']],
  'bc-bawsarnold-allloot': [[], ['act179']],
  'bc-gpsolved-stealth': [[], ['act180']],
  'sk-fullgrain-26k': [[], ['act181']],
  'sk-ritsify-stealth': [[], ['act182']],
  'kw-gpsolved-stealth': [[], ['act183'], ['act184']],
  'kw-dragonsubmann-fast': [[], ['act185']],
};
