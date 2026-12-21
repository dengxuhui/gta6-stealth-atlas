import React, { useState } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import {
  CheckCircle2,
  ChevronDown,
  Copy,
  KeyRound,
  Layers,
  Maximize2,
  Package,
  SlidersHorizontal,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useAtlasStore, type MapLayerFlags } from '../store/useAtlasStore';
import { ROUTE_STYLE_META } from '../types/tactical';
import { BlueprintSvg } from './BlueprintSvg';
import { GtaLegendBlip } from './GtaBlipIcon';

interface TacticalMapViewerProps {
  pickerOpen: boolean;
  onTogglePicker: () => void;
}

export const TacticalMapViewer: React.FC<TacticalMapViewerProps> = ({
  pickerOpen,
  onTogglePicker,
}) => {
  const {
    locations,
    selectedLocationId,
    selectedRouteId,
    selectedFloorId,
    currentStepIndex,
    layers,
    completedIds,
    selectRoute,
    selectFloor,
    setStepIndex,
    toggleLayer,
    toggleCompleted,
  } = useAtlasStore();

  const [copiedCode, setCopiedCode] = useState(false);
  const [layersOpen, setLayersOpen] = useState(false);
  const [lootOpen, setLootOpen] = useState(false);

  const location = locations.find((l) => l.id === selectedLocationId) ?? locations[0];
  const route = location.routes.find((r) => r.id === selectedRouteId) ?? location.routes[0];
  const floor = location.floors.find((f) => f.id === selectedFloorId) ?? location.floors[0];
  const isDone = completedIds.includes(location.id);

  const activeStep =
    route && currentStepIndex >= 0 ? route.steps[currentStepIndex] : undefined;

  const handleCopySafe = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!location.safeCode) return;
    navigator.clipboard?.writeText(location.safeCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1400);
  };

  return (
    <div className="relative w-full h-full gta-map-bg overflow-hidden">
      {/* ================================================================
          TOP FLOATING HUD BAR (3 minimal glass islands, zero SaaS chrome)
         ================================================================ */}
      <div className="fixed top-3.5 left-3.5 right-3.5 z-30 flex flex-wrap items-center justify-between gap-2.5 pointer-events-none">
        {/* 1. Top-Left Island: Brand + Location Selector + Safe Code */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={onTogglePicker}
            className={`group flex items-center gap-2.5 px-3 py-2 bg-[#0b0f18]/88 border backdrop-blur-xl shadow-xl transition cursor-pointer ${
              pickerOpen
                ? 'border-[#ff2e93]'
                : 'border-white/15 hover:border-white/35'
            }`}
          >
            <span className="px-1.5 py-0.5 bg-gradient-to-br from-[#ff2e93] via-[#ff7b54] to-[#ffcb47] text-[#0b0f18] font-gta-display text-base leading-none">
              VI
            </span>
            <div className="text-left leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-extrabold text-white">{location.name.zh}</span>
                <span className="hidden sm:inline text-[11px] font-gta-hud uppercase tracking-wider text-[#ff85c0]">
                  {location.name.en}
                </span>
              </div>
              <div className="text-[10px] text-slate-400">
                {location.faction.split('（')[0]} · {'★'.repeat(location.difficulty)}
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 group-hover:text-white transition-transform ${
                pickerOpen ? 'rotate-180 text-[#ff2e93]' : ''
              }`}
            />
          </button>

          {location.safeCode && (
            <button
              onClick={handleCopySafe}
              title="点击复制保险箱密码"
              className="flex items-center gap-1.5 px-2.5 py-2.5 bg-[#0b0f18]/88 border border-[#5ec768]/45 backdrop-blur-xl text-[#5ec768] hover:bg-[#5ec768]/15 text-xs font-mono font-bold shadow-xl transition cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>{location.safeCode}</span>
              <Copy className="w-3 h-3 opacity-70" />
              {copiedCode && <span className="text-[10px] text-white font-sans">已复制</span>}
            </button>
          )}
        </div>

        {/* 2. Top-Center Island: Approach / Route Style Segmented Pill */}
        <div className="hidden lg:flex items-center gap-1 bg-[#0b0f18]/88 border border-white/15 backdrop-blur-xl p-1 shadow-xl pointer-events-auto">
          {location.routes.map((r) => {
            const active = r.id === route?.id;
            const styleMeta = ROUTE_STYLE_META[r.style];
            return (
              <button
                key={r.id}
                onClick={() => selectRoute(r.id)}
                className={`px-3 py-1.5 text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-white text-[#0b0f18] shadow'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: styleMeta.color }}
                />
                <span>{styleMeta.shortLabel}</span>
                {r.sourceVideo && (
                  <span className={`text-[10px] font-normal ${active ? 'text-slate-600' : 'text-slate-400'}`}>
                    · {r.sourceVideo.author}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* 3. Top-Right Island: Floor Switcher + Loot & Layers Popovers + Done */}
        <div className="relative flex items-center gap-1.5 pointer-events-auto">
          {/* Floors */}
          <div className="flex items-center gap-0.5 bg-[#0b0f18]/88 border border-white/15 backdrop-blur-xl p-1 shadow-xl">
            <Layers className="w-3.5 h-3.5 text-[#ff2e93] mx-1.5" />
            {location.floors.map((f) => {
              const active = f.id === floor.id;
              const hasActiveStep = activeStep?.floor === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => selectFloor(f.id)}
                  className={`relative px-2.5 py-1 text-xs font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#ff2e93] text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {f.id.toUpperCase()}
                  {hasActiveStep && !active && (
                    <span className="ml-1 inline-block w-1.5 h-1.5 rounded-full bg-[#ffcb47] animate-ping" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Loot & Gear Popover Trigger */}
          <button
            onClick={() => {
              setLootOpen((v) => !v);
              setLayersOpen(false);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-2 bg-[#0b0f18]/88 border backdrop-blur-xl text-xs font-bold shadow-xl transition cursor-pointer ${
              lootOpen
                ? 'border-[#5ec768] text-[#5ec768]'
                : 'border-white/15 text-slate-200 hover:border-white/35'
            }`}
            title="关键战利品与推荐装备"
          >
            <Package className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">战利品</span>
          </button>

          {/* Layers Popover Trigger */}
          <button
            onClick={() => {
              setLayersOpen((v) => !v);
              setLootOpen(false);
            }}
            className={`flex items-center gap-1.5 px-2.5 py-2 bg-[#0b0f18]/88 border backdrop-blur-xl text-xs font-bold shadow-xl transition cursor-pointer ${
              layersOpen
                ? 'border-[#2de2e6] text-[#2de2e6]'
                : 'border-white/15 text-slate-200 hover:border-white/35'
            }`}
            title="地图显示图层"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">图层</span>
          </button>

          {/* Mark Passed Toggle */}
          <button
            onClick={() => toggleCompleted(location.id)}
            className={`flex items-center gap-1 px-2.5 py-2 bg-[#0b0f18]/88 border backdrop-blur-xl text-xs font-bold shadow-xl transition cursor-pointer ${
              isDone
                ? 'border-[#5ec768] text-[#5ec768]'
                : 'border-white/15 text-slate-400 hover:text-white'
            }`}
            title="标记本据点已清剿"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isDone ? 'PASSED' : '未清剿'}</span>
          </button>

          {/* Floating Layers Popover */}
          {layersOpen && (
            <div className="absolute top-12 right-0 w-48 bg-[#0b0f18]/95 border border-white/15 backdrop-blur-xl p-2 shadow-2xl space-y-1 z-40">
              {(
                [
                  ['fov', '守卫视野锥'],
                  ['patrol', '守卫巡逻线'],
                  ['pois', 'GTA 雷达图标'],
                  ['allPaths', '显示全部路线'],
                  ['labels', '地图文字标注'],
                ] as [keyof MapLayerFlags, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => toggleLayer(key)}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 text-xs hover:bg-white/10 transition cursor-pointer"
                >
                  <span className={layers[key] ? 'text-white font-semibold' : 'text-slate-500'}>
                    {label}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      layers[key] ? 'bg-[#2de2e6]' : 'bg-slate-700'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Floating Loot & Gear Popover */}
          {lootOpen && (
            <div className="absolute top-12 right-0 w-76 bg-[#0b0f18]/95 border border-white/15 backdrop-blur-xl p-3.5 shadow-2xl space-y-3 z-40">
              <div className="space-y-1.5">
                <div className="text-[11px] font-gta-hud uppercase tracking-widest text-[#5ec768]">
                  KEY VALUABLES · 关键战利品
                </div>
                <ul className="text-xs text-slate-200 space-y-1 list-disc list-inside">
                  {location.rewards.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {route && (
                <div className="pt-2 border-t border-white/10 space-y-1.5">
                  <div className="text-[11px] font-gta-hud uppercase tracking-widest text-[#ffcb47]">
                    RECOMMENDED GEAR · 推荐装备
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {route.requiredGear.map((g) => (
                      <span
                        key={g}
                        className="text-[11px] px-2 py-0.5 bg-white/5 border border-white/10 text-slate-200"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ================================================================
          FULL-BLEED INTERACTIVE PAN / ZOOM MAP CANVAS
         ================================================================ */}
      <TransformWrapper
        key={`${location.id}-${floor.id}`}
        initialScale={1}
        minScale={0.55}
        maxScale={4}
        centerOnInit
        wheel={{ step: 0.12 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <TransformComponent
              wrapperStyle={{ width: '100%', height: '100%' }}
              contentStyle={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div className="w-full max-w-[1320px] aspect-[11/7] px-4 pt-16 pb-36">
                <BlueprintSvg
                  location={location}
                  floor={floor}
                  route={route}
                  currentStepIndex={currentStepIndex}
                  layers={layers}
                  onSelectStep={(idx) => setStepIndex(idx)}
                />
              </div>
            </TransformComponent>

            {/* Bottom-Left Compact Zoom Controls */}
            <div className="fixed bottom-4 left-4 z-20 hidden sm:flex flex-col gap-0.5 bg-[#0b0f18]/88 border border-white/15 backdrop-blur-xl p-1 shadow-xl">
              <button
                onClick={() => zoomIn()}
                title="放大"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => zoomOut()}
                title="缩小"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => resetTransform()}
                title="重置视角"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </TransformWrapper>

      {/* Bottom-Right Ultra-Compact GTA Radar Legend */}
      <div className="fixed bottom-4 right-4 z-20 hidden xl:flex items-center gap-3 bg-[#0b0f18]/85 border border-white/15 backdrop-blur-xl px-3 py-1.5 text-[11px] text-slate-300 shadow-xl">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#e53935] ring-1 ring-white/40" />
          守卫
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="safe" size={16} />
          保险箱
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="loot_weapon" size={16} />
          武器
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="loot_valuable" size={16} />
          货品
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="vehicle_extract" size={16} />
          载具
        </span>
      </div>
    </div>
  );
};
