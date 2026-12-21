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

export const CATEGORY_META: Record<
  LocationCategory,
  { label: string; totalCount: number; color: string; badgeClass: string }
> = {
  gang_hideout: {
    label: '帮派作业点',
    totalCount: 40,
    color: '#f59e0b',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  payday_loan: {
    label: '发薪日贷款店',
    totalCount: 7,
    color: '#10b981',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  jewelry_store: {
    label: '珠宝店/当铺',
    totalCount: 35,
    color: '#ec4899',
    badgeClass: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
  },
  small_bank: {
    label: '小型银行差事',
    totalCount: 14,
    color: '#38bdf8',
    badgeClass: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  },
  major_bank: {
    label: '大型银行/金库',
    totalCount: 8,
    color: '#a855f7',
    badgeClass: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  },
};

export const ROUTE_STYLE_META: Record<
  RouteStyle,
  { label: string; shortLabel: string; color: string; pillClass: string }
> = {
  melee_ghost: {
    label: '纯近战/刀杀幽灵流',
    shortLabel: '近战刀杀',
    color: '#22d3ee',
    pillClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
  },
  silenced_precision: {
    label: '消音精准速清流',
    shortLabel: '消音精准',
    color: '#a855f7',
    pillClass: 'bg-purple-500/15 text-purple-300 border-purple-500/40',
  },
  duo_sync: {
    label: '双主角协同双杀流',
    shortLabel: '双人协同',
    color: '#f43f5e',
    pillClass: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
  },
  cheese_creative: {
    label: '道具/地形逃课流',
    shortLabel: '逃课流',
    color: '#f59e0b',
    pillClass: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  },
  loud_speedrun: {
    label: '强攻速刷流',
    shortLabel: '强攻速刷',
    color: '#ef4444',
    pillClass: 'bg-red-500/15 text-red-300 border-red-500/40',
  },
};

export const ACTION_META: Record<
  StepActionType,
  { label: string; color: string; icon: string }
> = {
  entry: { label: '潜入起点', color: '#38bdf8', icon: '🚪' },
  move: { label: '隐蔽移动', color: '#94a3b8', icon: '👣' },
  melee_kill: { label: '近战刀杀/勒晕', color: '#22d3ee', icon: '🔪' },
  silenced_kill: { label: '消音爆头', color: '#c084fc', icon: '🔇' },
  whistle_lure: { label: '口哨引怪击倒', color: '#f59e0b', icon: '😗' },
  disable_security: { label: '关闭安保/监控', color: '#fb7185', icon: '🔌' },
  loot: { label: '搜刮关键物资', color: '#fbbf24', icon: '💎' },
  crack_safe: { label: '开启保险箱', color: '#34d399', icon: '🔐' },
  extract: { label: '无声撤离', color: '#4ade80', icon: '🚗' },
};
