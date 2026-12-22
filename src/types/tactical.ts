export type LocationCategory =
  | 'gang_hideout'
  | 'payday_loan'
  | 'jewelry_store'
  | 'small_bank'
  | 'major_bank';

export type RouteStyle =
  | 'melee_ghost'
  | 'silenced_precision'
  | 'duo_sync'
  | 'cheese_creative'
  | 'loud_speedrun';

export type StepActionType =
  | 'entry'
  | 'move'
  | 'melee_kill'
  | 'silenced_kill'
  | 'whistle_lure'
  | 'disable_security'
  | 'loot'
  | 'crack_safe'
  | 'extract';

export type PoiType =
  | 'entry'
  | 'entry_lockpick'
  | 'safe'
  | 'camera'
  | 'security_panel'
  | 'loot_weapon'
  | 'loot_valuable'
  | 'body_hide'
  | 'stairs'
  | 'vehicle_extract';

export interface BlueprintZone {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'indoor' | 'outdoor' | 'restricted' | 'water' | 'road' | 'grass';
}

export interface BlueprintObstacle {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label?: string;
  kind: 'cover' | 'table' | 'lane' | 'vehicle' | 'container' | 'wall';
}

export interface BlueprintDoor {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  locked?: boolean;
}

export interface FloorData {
  id: string;
  label: string;
  width: number;
  height: number;
  zones: BlueprintZone[];
  walls: [number, number, number, number][]; // [x1, y1, x2, y2]
  doors: BlueprintDoor[];
  obstacles: BlueprintObstacle[];
}

export interface PoiMarker {
  id: string;
  floor: string;
  type: PoiType;
  x: number;
  y: number;
  label: string;
  note?: string;
}

export interface EnemyUnit {
  id: string;
  label: string;
  floor: string;
  x: number;
  y: number;
  facingDeg: number; // 0 = right, 90 = down, 180 = left, 270 = up
  fovDeg: number;
  fovRadius: number;
  patrolPath?: [number, number][];
  hasRadio?: boolean;
  role: 'guard' | 'patrol' | 'lookout' | 'lieutenant';
}

export interface VideoSource {
  platform: 'bilibili' | 'youtube';
  videoId: string; // BV id or YouTube video id
  author: string;
  title: string;
  url: string;
}

export interface RouteStep {
  step: number;
  floor: string;
  action: StepActionType;
  title: string;
  tip: string;
  path: [number, number][];
  targetEnemyIds?: string[];
  hideBodyAt?: string; // PoiMarker id
  targetPoiId?: string;
  videoTimeSec?: number;
}

export interface TacticalRoute {
  id: string;
  title: string;
  style: RouteStyle;
  difficulty: 1 | 2 | 3 | 4 | 5;
  patchVersion: string;
  requiredGear: string[];
  estimatedTimeSec: number;
  summary: string;
  sourceVideo?: VideoSource;
  steps: RouteStep[];
}

export interface TacticalLocation {
  id: string;
  name: { zh: string; en: string };
  category: LocationCategory;
  faction: string;
  region: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  safeCode?: string;
  rewards: string[];
  summary: string;
  floors: FloorData[];
  pois: PoiMarker[];
  enemies: EnemyUnit[];
  routes: TacticalRoute[];
}

export const CATEGORY_META: Record<LocationCategory, { label: string; unit: string }> = {
  gang_hideout: { label: '帮派据点', unit: '处' },
  payday_loan: { label: '贷款店', unit: '家' },
  jewelry_store: { label: '珠宝店 / 当铺', unit: '家' },
  small_bank: { label: '小银行', unit: '家' },
  major_bank: { label: '大银行 / 金库', unit: '家' },
};

export const ROUTE_STYLE_META: Record<RouteStyle, { label: string }> = {
  melee_ghost: { label: '近身无声' },
  silenced_precision: { label: '消音清场' },
  duo_sync: { label: '双人配合' },
  cheese_creative: { label: '取巧逃课' },
  loud_speedrun: { label: '强攻速刷' },
};

/**
 * 全站唯一的一套语义色，沿用 GTA 任务提示的习惯：
 * go 黄 = 往这走，danger 红 = 威胁，take 绿 = 拿走，leave 蓝 = 撤离。
 * 文字、地图标注、图标都从这里取色，玩家只需要记一次。
 */
export type Tone = 'go' | 'danger' | 'take' | 'leave';

export const TONE_COLOR: Record<Tone, string> = {
  go: '#ffd02e',
  danger: '#ff5b4d',
  take: '#5fe08a',
  leave: '#63bcff',
};

/** verb 是玩家余光扫到的第一个词，必须短 */
export const ACTION_META: Record<StepActionType, { verb: string; tone: Tone }> = {
  entry: { verb: '潜入', tone: 'go' },
  move: { verb: '移动', tone: 'go' },
  melee_kill: { verb: '近身放倒', tone: 'danger' },
  silenced_kill: { verb: '消音击杀', tone: 'danger' },
  whistle_lure: { verb: '引出来杀', tone: 'danger' },
  disable_security: { verb: '关掉安保', tone: 'danger' },
  loot: { verb: '拿东西', tone: 'take' },
  crack_safe: { verb: '开保险箱', tone: 'take' },
  extract: { verb: '撤离', tone: 'leave' },
};

export const POI_TONE: Record<PoiType, Tone> = {
  entry: 'go',
  entry_lockpick: 'go',
  stairs: 'go',
  body_hide: 'go',
  camera: 'danger',
  security_panel: 'danger',
  safe: 'take',
  loot_weapon: 'take',
  loot_valuable: 'take',
  vehicle_extract: 'leave',
};
