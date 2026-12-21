import React from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import {
  Eye,
  Layers,
  MapPin,
  Maximize2,
  Route,
  Tag,
  ZoomIn,
  ZoomOut,
  Compass,
} from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';
import { BlueprintSvg } from './BlueprintSvg';
import { GtaLegendBlip } from './GtaBlipIcon';

export const TacticalMapViewer: React.FC = () => {
  const {
    locations,
    selectedLocationId,
    selectedRouteId,
    selectedFloorId,
    currentStepIndex,
    layers,
    selectFloor,
    setStepIndex,
    toggleLayer,
  } = useAtlasStore();

  const location = locations.find((l) => l.id === selectedLocationId) ?? locations[0];
  const route = location.routes.find((r) => r.id === selectedRouteId) ?? location.routes[0];
  const floor = location.floors.find((f) => f.id === selectedFloorId) ?? location.floors[0];

  const activeStep =
    route && currentStepIndex >= 0 ? route.steps[currentStepIndex] : undefined;

  return (
    <div className="relative flex-1 h-full gta-map-bg overflow-hidden flex flex-col">
      {/* Top Floating HUD: Floor Switcher + Layer Toggles */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Floor Switcher */}
        <div className="flex items-center gap-1 bg-[#0b0f18]/92 border border-white/15 backdrop-blur-md p-1 pointer-events-auto shadow-xl">
          <span className="px-2 text-[11px] font-gta-hud uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-[#ff2e93]" />
            FLOOR
          </span>
          {location.floors.map((f) => {
            const active = f.id === floor.id;
            const hasActiveStep = activeStep?.floor === f.id;
            return (
              <button
                key={f.id}
                onClick={() => selectFloor(f.id)}
                className={`relative px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#ff2e93] text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {f.label}
                {hasActiveStep && !active && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#ffcb47] animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-0.5 bg-[#0b0f18]/92 border border-white/15 backdrop-blur-md p-1 pointer-events-auto shadow-xl">
          <LayerToggleBtn
            active={layers.fov}
            onClick={() => toggleLayer('fov')}
            icon={<Eye className="w-3.5 h-3.5" />}
            label="视野锥"
          />
          <LayerToggleBtn
            active={layers.patrol}
            onClick={() => toggleLayer('patrol')}
            icon={<Compass className="w-3.5 h-3.5" />}
            label="巡逻线"
          />
          <LayerToggleBtn
            active={layers.pois}
            onClick={() => toggleLayer('pois')}
            icon={<MapPin className="w-3.5 h-3.5" />}
            label="雷达图标"
          />
          <LayerToggleBtn
            active={layers.allPaths}
            onClick={() => toggleLayer('allPaths')}
            icon={<Route className="w-3.5 h-3.5" />}
            label="全路线"
          />
          <LayerToggleBtn
            active={layers.labels}
            onClick={() => toggleLayer('labels')}
            icon={<Tag className="w-3.5 h-3.5" />}
            label="标注"
          />
        </div>
      </div>

      {/* Main Interactive Pan/Zoom GTA Radar Canvas */}
      <TransformWrapper
        key={`${location.id}-${floor.id}`}
        initialScale={1}
        minScale={0.6}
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
              <div className="w-full max-w-[1160px] aspect-[11/7] p-4 pt-14 pb-12">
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

            {/* Bottom-Left Zoom Controls */}
            <div className="absolute bottom-3 left-3 z-20 flex items-center gap-0.5 bg-[#0b0f18]/92 border border-white/15 backdrop-blur-md p-1 shadow-xl">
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

      {/* Bottom-Right Authentic GTA Radar Blip Legend */}
      <div className="absolute bottom-3 right-3 z-20 hidden sm:flex items-center gap-3.5 bg-[#0b0f18]/92 border border-white/15 backdrop-blur-md px-3 py-1.5 text-[11px] text-slate-200 shadow-xl">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#e53935] border-2 border-[#0b0f18] ring-1 ring-white/40" />
          守卫 (📻无线电)
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="safe" size={18} />
          保险箱
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="loot_weapon" size={18} />
          独特武器
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="loot_valuable" size={18} />
          高价值物资
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="vehicle_extract" size={18} />
          撤离载具
        </span>
        <span className="flex items-center gap-1">
          <GtaLegendBlip type="stairs" size={18} />
          楼梯/层间
        </span>
      </div>
    </div>
  );
};

const LayerToggleBtn: React.FC<{
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}> = ({ active, onClick, icon, label }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
      active
        ? 'bg-white/15 text-[#2de2e6]'
        : 'text-slate-500 hover:text-slate-200'
    }`}
  >
    {icon}
    <span className="hidden md:inline">{label}</span>
  </button>
);
