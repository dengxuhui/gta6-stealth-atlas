import { create } from 'zustand';
import { SEED_LOCATIONS } from '../data/locations';
import type { TacticalLocation, TacticalRoute } from '../types/tactical';

const STORAGE_LOCATIONS_KEY = 'gta6_atlas_custom_locations_v1';
const STORAGE_COMPLETED_KEY = 'gta6_atlas_completed_v1';

function loadInitialLocations(): TacticalLocation[] {
  try {
    const raw = localStorage.getItem(STORAGE_LOCATIONS_KEY);
    if (!raw) return SEED_LOCATIONS;
    const parsed = JSON.parse(raw) as TacticalLocation[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // ignore storage errors
  }
  return SEED_LOCATIONS;
}

function loadCompletedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export interface MapLayerFlags {
  fov: boolean;
  patrol: boolean;
  pois: boolean;
  allPaths: boolean;
  labels: boolean;
}

interface AtlasState {
  mode: 'viewer' | 'studio';
  locations: TacticalLocation[];
  selectedLocationId: string;
  selectedRouteId: string;
  selectedFloorId: string;
  /** -1 means full overview of all steps; 0..N-1 focuses a single step */
  currentStepIndex: number;
  isPlaying: boolean;
  layers: MapLayerFlags;
  completedIds: string[];
  videoDrawerOpen: boolean;
  videoTimestampSec: number;

  setMode: (mode: 'viewer' | 'studio') => void;
  selectLocation: (locationId: string) => void;
  selectRoute: (routeId: string) => void;
  selectFloor: (floorId: string) => void;
  setStepIndex: (index: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  togglePlay: () => void;
  stopPlay: () => void;
  toggleLayer: (key: keyof MapLayerFlags) => void;
  toggleCompleted: (locationId: string) => void;
  openVideoAt: (seconds: number) => void;
  closeVideo: () => void;

  // Studio mutations
  updateLocation: (updated: TacticalLocation) => void;
  addRouteToLocation: (locationId: string, route: TacticalRoute) => void;
  resetAllData: () => void;
}

const initialLocations = loadInitialLocations();
const firstLoc = initialLocations[0];

export const useAtlasStore = create<AtlasState>((set, get) => ({
  mode: 'viewer',
  locations: initialLocations,
  selectedLocationId: firstLoc.id,
  selectedRouteId: firstLoc.routes[0]?.id ?? '',
  selectedFloorId: firstLoc.floors[0]?.id ?? '1f',
  currentStepIndex: 0,
  isPlaying: false,
  layers: {
    fov: true,
    patrol: true,
    pois: true,
    allPaths: true,
    labels: true,
  },
  completedIds: loadCompletedIds(),
  videoDrawerOpen: false,
  videoTimestampSec: 0,

  setMode: (mode) => set({ mode, isPlaying: false }),

  selectLocation: (locationId) => {
    const loc = get().locations.find((l) => l.id === locationId);
    if (!loc) return;
    const firstRoute = loc.routes[0];
    const firstStepFloor = firstRoute?.steps[0]?.floor ?? loc.floors[0]?.id ?? '1f';
    set({
      selectedLocationId: loc.id,
      selectedRouteId: firstRoute?.id ?? '',
      selectedFloorId: firstStepFloor,
      currentStepIndex: 0,
      isPlaying: false,
      videoDrawerOpen: false,
    });
  },

  selectRoute: (routeId) => {
    const loc = get().locations.find((l) => l.id === get().selectedLocationId);
    const route = loc?.routes.find((r) => r.id === routeId);
    if (!route) return;
    set({
      selectedRouteId: route.id,
      selectedFloorId: route.steps[0]?.floor ?? loc?.floors[0]?.id ?? '1f',
      currentStepIndex: 0,
      isPlaying: false,
    });
  },

  selectFloor: (floorId) => set({ selectedFloorId: floorId }),

  setStepIndex: (index) => {
    const loc = get().locations.find((l) => l.id === get().selectedLocationId);
    const route = loc?.routes.find((r) => r.id === get().selectedRouteId);
    if (!route) return;
    if (index === -1) {
      set({ currentStepIndex: -1, isPlaying: false });
      return;
    }
    const clamped = Math.max(0, Math.min(index, route.steps.length - 1));
    const stepFloor = route.steps[clamped]?.floor;
    set({
      currentStepIndex: clamped,
      ...(stepFloor ? { selectedFloorId: stepFloor } : {}),
    });
  },

  nextStep: () => {
    const { currentStepIndex, locations, selectedLocationId, selectedRouteId } = get();
    const loc = locations.find((l) => l.id === selectedLocationId);
    const route = loc?.routes.find((r) => r.id === selectedRouteId);
    if (!route || route.steps.length === 0) return;
    const nextIdx = currentStepIndex < route.steps.length - 1 ? currentStepIndex + 1 : 0;
    const nextFloor = route.steps[nextIdx]?.floor;
    set({
      currentStepIndex: nextIdx,
      ...(nextFloor ? { selectedFloorId: nextFloor } : {}),
    });
  },

  prevStep: () => {
    const { currentStepIndex, locations, selectedLocationId, selectedRouteId } = get();
    const loc = locations.find((l) => l.id === selectedLocationId);
    const route = loc?.routes.find((r) => r.id === selectedRouteId);
    if (!route || route.steps.length === 0) return;
    const prevIdx = currentStepIndex > 0 ? currentStepIndex - 1 : route.steps.length - 1;
    const prevFloor = route.steps[prevIdx]?.floor;
    set({
      currentStepIndex: prevIdx,
      ...(prevFloor ? { selectedFloorId: prevFloor } : {}),
    });
  },

  togglePlay: () => {
    const { isPlaying, currentStepIndex } = get();
    if (!isPlaying && currentStepIndex === -1) {
      set({ currentStepIndex: 0, isPlaying: true });
    } else {
      set({ isPlaying: !isPlaying });
    }
  },

  stopPlay: () => set({ isPlaying: false }),

  toggleLayer: (key) =>
    set((state) => ({
      layers: { ...state.layers, [key]: !state.layers[key] },
    })),

  toggleCompleted: (locationId) =>
    set((state) => {
      const exists = state.completedIds.includes(locationId);
      const next = exists
        ? state.completedIds.filter((id) => id !== locationId)
        : [...state.completedIds, locationId];
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return { completedIds: next };
    }),

  openVideoAt: (seconds) => set({ videoDrawerOpen: true, videoTimestampSec: seconds }),
  closeVideo: () => set({ videoDrawerOpen: false }),

  updateLocation: (updated) =>
    set((state) => {
      const next = state.locations.map((l) => (l.id === updated.id ? updated : l));
      try {
        localStorage.setItem(STORAGE_LOCATIONS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return { locations: next };
    }),

  addRouteToLocation: (locationId, route) =>
    set((state) => {
      const next = state.locations.map((l) =>
        l.id === locationId ? { ...l, routes: [...l.routes, route] } : l
      );
      try {
        localStorage.setItem(STORAGE_LOCATIONS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return {
        locations: next,
        selectedRouteId: route.id,
        currentStepIndex: 0,
      };
    }),

  resetAllData: () => {
    try {
      localStorage.removeItem(STORAGE_LOCATIONS_KEY);
    } catch {
      // ignore
    }
    const first = SEED_LOCATIONS[0];
    set({
      locations: SEED_LOCATIONS,
      selectedLocationId: first.id,
      selectedRouteId: first.routes[0]?.id ?? '',
      selectedFloorId: first.floors[0]?.id ?? '1f',
      currentStepIndex: 0,
      isPlaying: false,
    });
  },
}));
