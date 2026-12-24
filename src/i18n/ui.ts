import type { LocationCategory, RouteStyle, StepActionType } from '../types/tactical';

const FLOORS_ZH: Record<string, string> = {
  b1: '地下',
  '1f': '1 楼',
  '2f': '2 楼',
  '3f': '3 楼',
  roof: '屋顶',
};

/** 「在 1 楼」「上到屋顶」：数字前留空格，汉字前不留 */
const zhFloor = (prefix: string, floor: string) => (/^\d/.test(floor) ? `${prefix} ${floor}` : prefix + floor);

/** 界面文案。攻略正文不在这里，见 content/ */
const zh = {
  docTitle: 'GTA VI · LEONIDA STEALTH ATLAS | 战术潜行路线图',
  language: '语言',
  followSystem: '跟随系统',

  category: {
    gang_hideout: '帮派据点',
    payday_loan: '贷款店',
    jewelry_store: '珠宝店 / 当铺',
    small_bank: '小银行',
    major_bank: '大银行 / 金库',
  } satisfies Record<LocationCategory, string>,
  style: {
    melee_ghost: '近身无声',
    silenced_precision: '消音清场',
    duo_sync: '双人配合',
    cheese_creative: '取巧逃课',
    loud_speedrun: '强攻速刷',
  } satisfies Record<RouteStyle, string>,
  /** 玩家余光扫到的第一个词，必须短 */
  verb: {
    entry: '潜入',
    move: '移动',
    melee_kill: '近身放倒',
    silenced_kill: '消音击杀',
    whistle_lure: '引出来杀',
    disable_security: '关掉安保',
    loot: '拿东西',
    crack_safe: '开保险箱',
    extract: '撤离',
  } satisfies Record<StepActionType, string>,

  floor: (id: string) => FLOORS_ZH[id] ?? id.toUpperCase(),
  onFloor: (floor: string) => zhFloor('在', floor),
  upTo: (floor: string) => zhFloor('上到', floor),
  downTo: (floor: string) => zhFloor('下到', floor),
  duration: (sec: number) => (sec < 60 ? `${sec} 秒` : `约 ${Math.round(sec / 60)} 分钟`),
  difficulty: (n: number) => `难度 ${n}，满分 5`,

  /* 顶栏 */
  changeTarget: '换目标',
  safe: '保险箱',
  doorCode: '门禁密码',
  randomCode: '随机密码',

  /* 步骤 */
  steps: '步骤',
  flowTitle: '路线展开图',
  prep: '准备',
  stepLabel: (n: number, title: string) => `第 ${n} 步：${title}`,
  noteCode: '记下密码，后面要用',
  enterCode: '输入密码',
  codeVaries: '密码每局不同，去这里找',
  watchClip: (clock: string) => `没看懂？看实录 ${clock}`,

  /* 准备页 */
  cleared: '已清剿，点此取消',
  bring: '带上这些',
  pickRoute: '选一种打法',
  route: '打法',
  routeSize: (steps: number, time: string) => `${steps} 步，${time}`,
  playPreview: '播放路线预演',
  previewLength: (sec: number) => `${sec} 秒`,
  whereCode: '密码去哪找',
  rewards: '能拿到什么',
  creditBefore: (author: string) => `路线来自 ${author} 的`,
  creditLink: '实录视频',

  /* 完成页 */
  done: '行动完成',
  checkLoot: '走之前对一遍',
  replay: '重打一遍',
  notDone: '没打完，先换目标',

  /* 底部大按钮 */
  stopPreview: '停止预演',
  markCleared: '记为已清剿',
  thenPick: '然后选下一个目标',
  start: '开始行动',
  next: '下一步',
  allDone: '全部完成',
  countLoot: '清点战利品',
  previous: '上一步',
  keyboard: '空格或 → 下一步，← 上一步，M 看全图',

  /* 地图 */
  mapStep: (name: string, n: number, title: string) => `${name}第 ${n} 步路线图：${title}`,
  mapWhole: (name: string) => `${name}全程路线图`,
  takeDown: (who: string) => `放倒 ${who}`,
  exitHere: '撤到这里',
  goHere: '走到这里',
  startHere: '从这里开始',
  youAreHere: '你在这',
  arriveHere: '到达本层',
  photo: (caption: string) => `看实景：${caption}`,
  reset: '复位',
  backToStep: '回到这一步',
  overview: '看全图',
  zoomIn: '放大',
  zoomOut: '缩小',
  legend: '图例',
  legendYou: '你',
  legendRoute: '照着走',
  legendThreat: '守卫和监控',
  legendLoot: '要拿的',
  legendExit: '撤离点',
  legendLocked: '上锁的门',

  /* 选目标 */
  pickTarget: '选择目标',
  pickTitle: '今晚动哪家？',
  backTo: (name: string) => `返回${name}`,
  search: '搜店名、帮派、地区',
  noHits: (q: string) => `没找到「${q}」。换个店名、帮派或地区试试，中英文都可以搜。`,
  independents: '独立团伙',
  isCleared: '已清剿',

  /* 截图与视频 */
  enlarge: (caption: string) => `放大：${caption}`,
  backToMap: '回到地图',
  watchThis: '看这一段',
  shotBy: (author: string) => `画面来自 ${author}`,
  prevShot: '上一张',
  nextShot: '下一张',
  closeShot: '关闭大图',
  originalBy: (author: string) => `${author} 的原视频`,
  closeVideo: '关闭视频',
};

export type Ui = typeof zh;

const en: Ui = {
  docTitle: 'GTA VI · LEONIDA STEALTH ATLAS | Stealth route maps',
  language: 'Language',
  followSystem: 'Use system language',

  category: {
    gang_hideout: 'Gang hideouts',
    payday_loan: 'Loan shops',
    jewelry_store: 'Jewelry / pawn',
    small_bank: 'Small banks',
    major_bank: 'Major banks',
  },
  style: {
    melee_ghost: 'Hands-on, silent',
    silenced_precision: 'Silenced clear',
    duo_sync: 'Two players',
    cheese_creative: 'Easy trick',
    loud_speedrun: 'Loud and fast',
  },
  verb: {
    entry: 'Get in',
    move: 'Move',
    melee_kill: 'Take down',
    silenced_kill: 'Silenced kill',
    whistle_lure: 'Lure and kill',
    disable_security: 'Cut security',
    loot: 'Grab loot',
    crack_safe: 'Open safe',
    extract: 'Get out',
  },

  floor: (id) => (id === 'roof' ? 'Roof' : id.toUpperCase()),
  onFloor: (floor) => (floor === 'Roof' ? 'On roof' : `On ${floor}`),
  upTo: (floor) => (floor === 'Roof' ? 'Up to roof' : `Up to ${floor}`),
  downTo: (floor) => `Down to ${floor}`,
  duration: (sec) => (sec < 60 ? `${sec} sec` : `about ${Math.round(sec / 60)} min`),
  difficulty: (n) => `Difficulty ${n} out of 5`,

  changeTarget: 'Change target',
  safe: 'Safe',
  doorCode: 'Door code',
  randomCode: 'Random code',

  steps: 'Steps',
  flowTitle: 'Route flow',
  prep: 'Prep',
  stepLabel: (n, title) => `Step ${n}: ${title}`,
  noteCode: "Note the code, you'll need it",
  enterCode: 'Enter the code',
  codeVaries: 'The code changes every game. Find it here',
  watchClip: (clock) => `Not clear? Watch it at ${clock}`,

  cleared: 'Cleared. Tap to undo',
  bring: 'Bring these',
  pickRoute: 'Pick an approach',
  route: 'Approach',
  routeSize: (steps, time) => `${steps} ${steps === 1 ? 'step' : 'steps'}, ${time}`,
  playPreview: 'Play route preview',
  previewLength: (sec) => `${sec} sec`,
  whereCode: 'Where to find the code',
  rewards: "What you'll get",
  creditBefore: (author) => `Route from ${author}'s `,
  creditLink: 'gameplay video',

  done: 'Job done',
  checkLoot: 'Check before you leave',
  replay: 'Run it again',
  notDone: 'Not finished, change target',

  stopPreview: 'Stop preview',
  markCleared: 'Mark as cleared',
  thenPick: 'Then pick the next target',
  start: 'Start the job',
  next: 'Next step',
  allDone: 'All done',
  countLoot: 'Check your loot',
  previous: 'Previous step',
  keyboard: 'Space or → next step, ← previous, M full map',

  mapStep: (name, n, title) => `${name}, step ${n} route map: ${title}`,
  mapWhole: (name) => `${name}, full route map`,
  takeDown: (who) => `Take down ${who}`,
  exitHere: 'Get out here',
  goHere: 'Go here',
  startHere: 'Start here',
  youAreHere: 'You',
  arriveHere: 'Arrive here',
  photo: (caption) => `See in game: ${caption}`,
  reset: 'Reset',
  backToStep: 'Back to step',
  overview: 'Full map',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  legend: 'Legend',
  legendYou: 'You',
  legendRoute: 'Route',
  legendThreat: 'Threats',
  legendLoot: 'Loot',
  legendExit: 'Exit',
  legendLocked: 'Locked',

  pickTarget: 'Pick a target',
  pickTitle: "Who's next?",
  backTo: (name) => `Back to ${name}`,
  search: 'Name, gang or area',
  noHits: (q) => `Nothing found for “${q}”. Try another name, gang or area, in English or Chinese.`,
  independents: 'Independent crews',
  isCleared: 'Cleared',

  enlarge: (caption) => `Enlarge: ${caption}`,
  backToMap: 'Back to map',
  watchThis: 'Watch this part',
  shotBy: (author) => `Footage by ${author}`,
  prevShot: 'Previous image',
  nextShot: 'Next image',
  closeShot: 'Close image',
  originalBy: (author) => `Original video by ${author}`,
  closeVideo: 'Close video',
};

export const UI = { zh, en } as const;
