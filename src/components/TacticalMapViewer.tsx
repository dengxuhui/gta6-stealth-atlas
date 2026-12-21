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
    <div className="relative flex-1 h-full blueprint-bg overflow-hidden flex flex-col">
      {/* Top Floating Bar: Floor Switcher + Layer Toggles */}
      <div className="absolute top-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Floor Switcher */}
        <div className="flex items-center gap-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md rounded-xl p-1 pointer-events-auto shadow-lg">
          <span className="px-2 text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            楼层
          </span>
          {location.floors.map((f) => {
            const active = f.id === floor.id;
            const hasActiveStep = activeStep?.floor === f.id;
            return (
              <button
                key={f.id}
                onClick={() => selectFloor(f.id)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70 border border-transparent'
                }`}
              >
                {f.label}
                {hasActiveStep && !active && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                )}
              </button>
            );
          })}
        </div>

        {/* Layer Toggles */}
        <div className="flex items-center gap-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md rounded-xl p-1 pointer-events-auto shadow-lg">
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
            label="战利品/机关"
          />
          <LayerToggleBtn
            active={layers.allPaths}
            onClick={() => toggleLayer('allPaths')}
            icon={<Route className="w-3.5 h-3.5" />}
            label="全路线预览"
          />
          <LayerToggleBtn
            active={layers.labels}
            onClick={() => toggleLayer('labels')}
            icon={<Tag className="w-3.5 h-3.5" />}
            label="标注文字"
          />
        </div>
      </div>

      {/* Main Interactive Pan/Zoom Blueprint Canvas */}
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
              contentStyle={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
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
            <div className="absolute bottom-3 left-3 z-20 flex items-center gap-1 bg-slate-950/90 border border-slate-800 backdrop-blur-md rounded-xl p-1 shadow-lg">
              <button
                onClick={() => zoomIn()}
                title="放大"
                className="p-2 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                onClick={() => zoomOut()}
                title="缩小"
                className="p-2 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition cursor-pointer"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                onClick={() => resetTransform()}
                title="重置视角"
                className="p-2 text-slate-300 hover:text-cyan-300 hover:bg-slate-800 rounded-lg transition cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </TransformWrapper>

      {/* Bottom-Right Tactical Legend */}
      <div className="absolute bottom-3 right-3 z-20 hidden sm:flex items-center gap-3 bg-slate-950/90 border border-slate-800 backdrop-blur-md rounded-xl px-3 py-2 text-[11px] text-slate-300 shadow-lg">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-600 border border-red-200" />
          守卫 (📻含无线电)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-2 rounded-xs bg-sky-400/35 border border-sky-400/60" />
          视野锥
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3.5 h-0.5 bg-amber-400" />
          开锁枪门
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 border border-emerald-300" />
          保险箱
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-xs bg-yellow-600 border border-yellow-300" />
          独特武器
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
    className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
      active
        ? 'bg-slate-800 text-cyan-300 border border-cyan-500/30'
        : 'text-slate-500 hover:text-slate-300 border border-transparent'
    }`}
  >
    {icon}
    <span className="hidden md:inline">{label}</span>
  </button>
);
