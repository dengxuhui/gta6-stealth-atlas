import { create } from 'zustand';
import { SEED_LOCATIONS } from '../data/locations';
import type { TacticalLocation, TacticalRoute, VideoSource } from '../types/tactical';

const STORAGE_COMPLETED_KEY = 'gta6_atlas_completed_v1';
const STORAGE_SESSION_KEY = 'gta6_atlas_session_v1';

/** 行动前的简报页 */
export const BRIEFING = -1;

/** 预演时每一步停留多久 */
export const PREVIEW_STEP_MS = 3600;

function readJson(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null');
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 隐私模式下存不了就算了，不影响当次使用
  }
}

function loadCompletedIds(): string[] {
  const parsed = readJson(STORAGE_COMPLETED_KEY);
  return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
}

interface Session {
  locationId: string;
  routeId: string;
  step: number;
}

/** 手机切去别的 App 再回来时页面常被重载，所以记住打到哪一步 */
function loadSession(): Session | null {
  const s = readJson(STORAGE_SESSION_KEY) as Partial<Session> | null;
  const loc = SEED_LOCATIONS.find((l) => l.id === s?.locationId);
  const route = loc?.routes.find((r) => r.id === s?.routeId);
  if (!loc || !route || !Number.isInteger(s?.step)) return null;
  const step = Math.max(BRIEFING, Math.min(s?.step as number, route.steps.length));
  return { locationId: loc.id, routeId: route.id, step };
}

function floorForStep(loc: TacticalLocation, route: TacticalRoute, step: number): string {
  const s = route.steps[Math.max(0, Math.min(step, route.steps.length - 1))];
  return s?.floor ?? loc.floors[0].id;
}

interface AtlasState {
  locations: TacticalLocation[];
  selectedLocationId: string;
  selectedRouteId: string;
  /** 地图正在显示的楼层，换步时自动跟随 */
  selectedFloorId: string;
  /** -1 = 行动前简报；0..N-1 = 第几步；N = 全部完成 */
  currentStepIndex: number;
  /** 自动预演整条路线 */
  isPlaying: boolean;
  /** 地图是否切到全图、全标注 */
  showAll: boolean;
  pickerOpen: boolean;
  completedIds: string[];
  /** 打开中的实录时间点（秒），null = 未打开 */
  videoAt: number | null;
  /** 截图来自别的视频时，指定放哪一个；null = 当前路线的来源视频 */
  videoSource: VideoSource | null;
  /** 放大查看中的实机截图 */
  shotId: string | null;

  selectLocation: (locationId: string) => void;
  selectRoute: (routeId: string) => void;
  selectFloor: (floorId: string) => void;
  goToStep: (index: number) => void;
  advance: (delta: 1 | -1) => void;
  setPlaying: (playing: boolean) => void;
  setShowAll: (showAll: boolean) => void;
  setPickerOpen: (open: boolean) => void;
  setCompleted: (locationId: string, done: boolean) => void;
  openVideoAt: (seconds: number, source?: VideoSource) => void;
  closeVideo: () => void;
  openShot: (id: string) => void;
  closeShot: () => void;
}

const session = loadSession();
const firstLoc = SEED_LOCATIONS.find((l) => l.id === session?.locationId) ?? SEED_LOCATIONS[0];
const firstRoute = firstLoc.routes.find((r) => r.id === session?.routeId) ?? firstLoc.routes[0];
const firstStep = session?.step ?? BRIEFING;

export const useAtlasStore = create<AtlasState>((set, get) => ({
  locations: SEED_LOCATIONS,
  selectedLocationId: firstLoc.id,
  selectedRouteId: firstRoute.id,
  selectedFloorId: floorForStep(firstLoc, firstRoute, firstStep),
  currentStepIndex: firstStep,
  isPlaying: false,
  showAll: false,
  pickerOpen: session === null,
  completedIds: loadCompletedIds(),
  videoAt: null,
  videoSource: null,
  shotId: null,

  selectLocation: (locationId) => {
    const loc = get().locations.find((l) => l.id === locationId);
    if (!loc) return;
    set({ selectedLocationId: loc.id, pickerOpen: false });
    get().selectRoute(loc.routes[0].id);
  },

  selectRoute: (routeId) => {
    const { loc } = selectCurrent(get());
    const route = loc.routes.find((r) => r.id === routeId);
    if (!route) return;
    set({
      selectedRouteId: route.id,
      selectedFloorId: floorForStep(loc, route, 0),
      currentStepIndex: BRIEFING,
      isPlaying: false,
      showAll: false,
      videoAt: null,
      shotId: null,
    });
  },

  selectFloor: (floorId) => set({ selectedFloorId: floorId, isPlaying: false }),

  goToStep: (index) => {
    const { loc, route } = selectCurrent(get());
    const step = Math.max(BRIEFING, Math.min(index, route.steps.length));
    set({
      currentStepIndex: step,
      selectedFloorId: floorForStep(loc, route, step),
      showAll: false,
      shotId: null,
    });
  },

  advance: (delta) => {
    set({ isPlaying: false });
    get().goToStep(get().currentStepIndex + delta);
  },

  setPlaying: (playing) => {
    if (playing) get().goToStep(0);
    set({ isPlaying: playing });
  },

  setShowAll: (showAll) => {
    const { loc, route } = selectCurrent(get());
    set({
      showAll,
      shotId: null,
      // 回到当前步骤时，楼层也要一起回来
      ...(showAll ? {} : { selectedFloorId: floorForStep(loc, route, get().currentStepIndex) }),
    });
  },

  setPickerOpen: (open) => set({ pickerOpen: open, isPlaying: false }),

  setCompleted: (locationId, done) => {
    const rest = get().completedIds.filter((id) => id !== locationId);
    set({ completedIds: done ? [...rest, locationId] : rest });
  },

  openVideoAt: (seconds, source) =>
    set({ videoAt: seconds, videoSource: source ?? null, shotId: null, isPlaying: false }),
  closeVideo: () => set({ videoAt: null }),
  openShot: (id) => set({ shotId: id, videoAt: null, isPlaying: false }),
  closeShot: () => set({ shotId: null }),
}));

type Selection = Pick<AtlasState, 'locations' | 'selectedLocationId' | 'selectedRouteId'>;

/** 当前据点与路线；选择器只返回 store 里已有的引用，可直接用于派生 */
export function selectCurrent(s: Selection): { loc: TacticalLocation; route: TacticalRoute } {
  const loc = s.locations.find((l) => l.id === s.selectedLocationId) ?? s.locations[0];
  const route = loc.routes.find((r) => r.id === s.selectedRouteId) ?? loc.routes[0];
  return { loc, route };
}

useAtlasStore.subscribe((s, prev) => {
  if (s.completedIds !== prev.completedIds) writeJson(STORAGE_COMPLETED_KEY, s.completedIds);
  if (
    s.selectedLocationId !== prev.selectedLocationId ||
    s.selectedRouteId !== prev.selectedRouteId ||
    s.currentStepIndex !== prev.currentStepIndex
  ) {
    const value: Session = {
      locationId: s.selectedLocationId,
      routeId: s.selectedRouteId,
      step: s.currentStepIndex,
    };
    writeJson(STORAGE_SESSION_KEY, value);
  }
});
