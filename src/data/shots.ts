import { enemyNumber } from '../lib/text';
import type { EnemyUnit, Tone, VideoSource } from '../types/tactical';
import { ACTION_SHOTS, ACTION_STEP_SHOTS } from './actionShots';
import { GUIDE_SHOTS, GUIDE_STEP_SHOTS } from './guideShots';
import { SEED_LOCATIONS } from './locations';

/** 一张实机截图，圈出这一步要认的东西 */
export interface Shot {
  id: string;
  src: string;
  /** 一句话说清要认什么，十几个字以内 */
  caption: string;
  /** 圈的颜色，与地图、文字同一套语义色 */
  tone: Tone;
  /** 圈的位置，占画面的百分比：x, y, w, h */
  mark: [number, number, number, number];
  /** 截图在来源视频里的秒数 */
  t: number;
  video: VideoSource;
  /** 对应的地图位置；地图上没有准确位置的就不写，只出现在步骤里 */
  at?: { floor: string; x: number; y: number };
}

type Entry = [
  caption: string,
  tone: Tone,
  mark: Shot['mark'],
  t: number,
  at?: [floor: string, x: number, y: number],
  /** 图片文件名；同一画面圈不同东西时共用一个文件，不写就和 id 同名 */
  file?: string,
];

/** 截图来自哪条路线的来源视频，作者信息就从那条路线取 */
export interface ShotSource {
  routeId: string;
  shots: Record<string, Entry>;
}

const SOURCES: ShotSource[] = [
  {
    routeId: 'kb-roof-alarm-stealth',
    shots: {
      'kb-fence': ['躲在蓝色铁丝网后，先打皮卡旁的守卫', 'danger', [34, 43, 16, 25], 19, ['1f', 60, 605]],
      'kb-ladder': ['绕到楼侧，爬这架铁梯上屋顶', 'go', [33, 1, 9, 70], 50, ['1f', 845, 475]],
      'kb-vans': ['打这两辆面包车，警报会响', 'go', [60, 37, 31, 34], 82, ['roof', 795, 270]],
      'kb-door': ['就是这扇蓝色双开门，两边有涂鸦', 'go', [37, 1, 30, 60], 155, ['1f', 825, 238]],
      'kb-safe': ['保险箱在两个保龄球瓶左边', 'take', [30, 8, 34, 88], 184, ['1f', 745, 215]],
      'kb-shotgun': ['霰弹枪在绿台球桌的枪盒里', 'take', [20, 19, 37, 21], 245, ['1f', 705, 408]],
      'kb-watch': ['腕表在红墙边的小圆桌上', 'take', [62, 48, 31, 34], 362, ['1f', 135, 315]],
      'kb-pins': ['沿这排红色球瓶机往里走', 'go', [1, 20, 46, 42], 307, ['1f', 375, 120]],
      'kb-drugs': ['亮着灯的长桌，桌上的货全拿走', 'take', [20, 27, 36, 44], 339, ['1f', 215, 120]],
    },
  },
  {
    routeId: 'fob-alley-swap',
    shots: {
      'fob-front': ['粉色人行道边，这扇玻璃门', 'go', [31, 8, 17, 66], 55, ['1f', 357, 555]],
      'fob-cam': ['绿门左上角的监控，保安头顶这个', 'danger', [48, 39, 11, 18], 69, ['1f', 262, 452]],
      'fob-drawers': ['隔着柜台就能拿抽屉里的钞票', 'take', [50, 47, 14, 16], 76, ['1f', 615, 428]],
      'fob-staff': ['先撬柜台左边这扇 Staff Only 绿门', 'go', [22, 1, 33, 76], 107, ['1f', 340, 430]],
      'fob-code': ['主管不说？进绿门后，软木板便签上也有', 'take', [44, 40, 12, 21], 121, ['1f', 842, 385]],
      'fob-inner': ['第二道绿门，贴粘性炸弹炸开', 'go', [27, 4, 33, 82], 124, ['1f', 475, 335]],
      'fob-safe': ['保险箱在米色柜子上', 'take', [42, 37, 19, 40], 130, ['1f', 440, 208]],
      'fob-car': ['后巷开后备箱，换好装再走', 'leave', [50, 38, 32, 53], 184, ['1f', 215, 108]],
    },
  },
  {
    routeId: 'ci-horizon-backdoor',
    shots: {
      'ci-door': ['橙墙上这扇蓝门，旁边有把木椅', 'go', [38, 23, 15, 46], 21, ['1f', 315, 530]],
      'ci-keypad': ['密码盘在门左边，输 1426', 'go', [36, 27, 11, 23], 26],
      'ci-cash': ['现金在绿台灯旁边', 'take', [39, 52, 16, 18], 47, ['1f', 410, 378]],
      'ci-pair': ['#2、#3 在铁卷门前的红沙发边', 'danger', [41, 45, 14, 50], 43, ['1f', 668, 420]],
      'ci-guard': ['撬箱时 #4 会从这扇白门出来', 'danger', [33, 13, 14, 57], 59, ['1f', 170, 455]],
      'ci-safe': ['绿保险箱在绿文件柜上，直接撬', 'take', [34, 7, 15, 33], 56, ['1f', 192, 392]],
      'ci-cigars': ['雪茄在窗边玻璃柜和桌上', 'take', [40, 2, 25, 90], 80, ['1f', 570, 492]],
      'ci-hat': ['帽子在铁卷门旁的红沙发上', 'take', [23, 79, 15, 20], 83, ['1f', 575, 372]],
    },
  },
];

const VIDEOS = new Map(SEED_LOCATIONS.flatMap((l) => l.routes).map((r) => [r.id, r.sourceVideo]));
/** 个别截图取自另一条实录 */
const SHOT_VIDEOS: Record<string, VideoSource> = {
  s501a: {
    platform: 'youtube',
    videoId: 'IzPDr1leCqk',
    author: 'Trophy Tom',
    title: 'GTA 6 - Illegal Goods Store - All Key Valuables - Full Stealth Walkthrough',
    url: 'https://www.youtube.com/watch?v=IzPDr1leCqk',
  },
  s502a: {
    platform: 'youtube',
    videoId: 'IzPDr1leCqk',
    author: 'Trophy Tom',
    title: 'GTA 6 - Illegal Goods Store - All Key Valuables - Full Stealth Walkthrough',
    url: 'https://www.youtube.com/watch?v=IzPDr1leCqk',
  },
};
const ROUTE_INFO = new Map(SEED_LOCATIONS.flatMap((loc) => loc.routes.map((route) => [route.id, { loc, route }] as const)));

const SHOTS = new Map<string, Shot>();
for (const { routeId, shots } of [...SOURCES, ...GUIDE_SHOTS, ...ACTION_SHOTS]) {
  const video = VIDEOS.get(routeId);
  if (!video) continue;
  for (const [id, [caption, tone, mark, t, at, file]] of Object.entries(shots)) {
    SHOTS.set(id, {
      id,
      src: `/shots/${file ?? id}.webp`,
      caption,
      tone,
      mark,
      t,
      video: SHOT_VIDEOS[id] ?? video,
      at: at && { floor: at[0], x: at[1], y: at[2] },
    });
  }
}

/** 每条路线逐步对应的截图，按实际遇到的先后排 */
const STEP_SHOTS: Record<string, string[][]> = {
  ...GUIDE_STEP_SHOTS,
  'kb-roof-alarm-stealth': [
    ['kb-fence', 'kb-ladder'],
    ['kb-vans'],
    ['kb-door', 'kb-safe'],
    ['kb-shotgun', 'kb-watch'],
    ['kb-pins', 'kb-drugs'],
  ],
  'kb-melee-ghost': [['kb-door', 'kb-safe'], ['kb-shotgun', 'kb-watch'], ['kb-pins', 'kb-drugs']],
  'fob-alley-swap': [
    ['fob-front', 'fob-cam'],
    ['fob-drawers', 'fob-code'],
    ['fob-staff', 'fob-inner', 'fob-safe'],
    ['fob-car'],
  ],
  'fob-route-combo': [['fob-staff', 'fob-code', 'fob-inner', 'fob-safe'], ['fob-drawers']],
  'ci-horizon-backdoor': [
    ['ci-door', 'ci-keypad'],
    ['ci-pair', 'ci-cash'],
    ['ci-safe', 'ci-guard'],
    ['ci-cigars', 'ci-hat'],
  ],
  'ci-front-intimidation': [['s520a'], ['ci-pair', 'ci-cash', 'ci-safe', 'ci-guard']],
};

const NONE: Shot[] = [];
const NONE_IDS: string[] = [];
const LOCATED = new Map<string, Shot>();

/** 没写 at 的截图按这一步的目标推算地图落点：先认准编号守卫，再看目标点，最后按路线起点/终点 */
function locate(shot: Shot, routeId: string, stepIndex: number, shotIndex: number): Shot {
  if (shot.at) return shot;
  const info = ROUTE_INFO.get(routeId);
  const step = info?.route.steps[stepIndex];
  if (!info || !step) return shot;

  const key = `${routeId}|${stepIndex}|${shot.id}`;
  const cached = LOCATED.get(key);
  if (cached) return cached;

  const { loc } = info;
  const floor = step.floor;
  const inStep = (step.targetEnemyIds ?? [])
    .map((id) => loc.enemies.find((e) => e.id === id))
    .filter((e): e is EnemyUnit => !!e);
  const combat =
    step.action === 'melee_kill' ||
    step.action === 'silenced_kill' ||
    step.action === 'whistle_lure' ||
    step.action === 'disable_security';
  const from = (e: EnemyUnit) => ({ floor: e.floor, x: e.x, y: e.y });
  let at: Shot['at'];

  if (combat) {
    const numbers = [...shot.caption.matchAll(/#(\d+)/g)].map((m) => m[1]);
    for (const n of numbers) {
      const target =
        inStep.find((e) => enemyNumber(e.label) === n) ??
        loc.enemies.find((e) => e.floor === floor && enemyNumber(e.label) === n);
      if (target) {
        at = from(target);
        break;
      }
    }
    if (!at && inStep.length) at = from(inStep[shotIndex % inStep.length] ?? inStep[0]);
  }

  if (!at) {
    const poi = loc.pois.find((p) => p.id === step.targetPoiId);
    if (poi) at = { floor: poi.floor, x: poi.x, y: poi.y };
  }

  if (!at && step.path.length) {
    const path = step.path;
    const point =
      step.action === 'entry'
        ? path[0]
        : step.action === 'move'
          ? path[Math.floor(path.length / 2)]
          : path[path.length - 1];
    at = { floor, x: point[0], y: point[1] };
  }

  const located = at ? { ...shot, at } : shot;
  LOCATED.set(key, located);
  return located;
}

export function shotsFor(routeId: string, stepIndex: number): Shot[] {
  const moments = ACTION_STEP_SHOTS[routeId]?.[stepIndex] ?? NONE_IDS;
  const extra = STEP_SHOTS[routeId]?.[stepIndex] ?? NONE_IDS;
  if (!moments.length && !extra.length) return NONE;
  const shots = [...moments, ...extra].flatMap((id) => SHOTS.get(id) ?? []);
  return shots.map((shot, i) => locate(shot, routeId, stepIndex, i));
}
