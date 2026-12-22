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

export const CATEGORIES: LocationCategory[] = [
  'gang_hideout',
  'payday_loan',
  'jewelry_store',
  'small_bank',
  'major_bank',
];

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

export const ACTION_TONE: Record<StepActionType, Tone> = {
  entry: 'go',
  move: 'go',
  melee_kill: 'danger',
  silenced_kill: 'danger',
  whistle_lure: 'danger',
  disable_security: 'danger',
  loot: 'take',
  crack_safe: 'take',
  extract: 'leave',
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
