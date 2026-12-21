import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Eye,
  List,
  Pause,
  Play,
  Video,
  X,
} from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';
import { ACTION_META, ROUTE_STYLE_META } from '../types/tactical';

function formatSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const StepPanel: React.FC = () => {
  const {
    locations,
    selectedLocationId,
    selectedRouteId,
    currentStepIndex,
    isPlaying,
    selectRoute,
    setStepIndex,
    nextStep,
    prevStep,
    togglePlay,
    stopPlay,
    openVideoAt,
  } = useAtlasStore();

  const [listOpen, setListOpen] = useState(false);

  const location = locations.find((l) => l.id === selectedLocationId) ?? locations[0];
  const route = location.routes.find((r) => r.id === selectedRouteId) ?? location.routes[0];
  const activeStep =
    route && currentStepIndex >= 0 ? route.steps[currentStepIndex] : undefined;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      nextStep();
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, nextStep]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        stopPlay();
        nextStep();
      } else if (e.key === 'ArrowLeft') {
        stopPlay();
        prevStep();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextStep, prevStep, togglePlay, stopPlay]);

  if (!route) return null;

  const act = activeStep ? ACTION_META[activeStep.action] : null;
  const floorLabel = activeStep
    ? location.floors.find((f) => f.id === activeStep.floor)?.id.toUpperCase()
    : null;

  return (
    <div className="relative shrink-0 w-full px-3 sm:px-4 pb-3 pt-1 z-30 flex justify-center">
      {/* Expandable Floating Full-Step List Popover (opens upward cleanly) */}
      {listOpen && (
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-[calc(100vw-1.5rem)] max-w-[780px] max-h-[46vh] overflow-y-auto bg-[#0b0f18]/96 border border-white/15 backdrop-blur-xl shadow-2xl p-2.5 space-y-1.5">
          <div className="flex items-center justify-between px-1.5 pb-1.5 border-b border-white/10">
            <span className="font-gta-hud text-xs uppercase tracking-widest text-slate-300">
              {route.title}
            </span>
            <button
              onClick={() => setListOpen(false)}
              className="p-1 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Route Switcher */}
          <div className="flex lg:hidden flex-wrap gap-1.5 py-1">
            {location.routes.map((r) => {
              const active = r.id === route.id;
              return (
                <button
                  key={r.id}
                  onClick={() => selectRoute(r.id)}
                  className={`px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    active ? 'bg-white text-[#0b0f18]' : 'bg-white/5 text-slate-300'
                  }`}
                >
                  {ROUTE_STYLE_META[r.style].shortLabel}
                </button>
              );
            })}
          </div>

          {route.steps.map((s, idx) => {
            const active = idx === currentStepIndex;
            return (
              <button
                key={s.step}
                onClick={() => {
                  stopPlay();
                  setStepIndex(idx);
                  setListOpen(false);
                }}
                className={`w-full text-left px-3 py-2 border-l-2 transition cursor-pointer flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-[#2de2e6]/15 border-[#2de2e6] text-white'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.08]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-black text-[#2de2e6] w-5 shrink-0">
                    {String(s.step).padStart(2, '0')}
                  </span>
                  <span className="text-xs font-semibold truncate">{s.title}</span>
                </div>
                {s.videoTimeSec !== undefined && (
                  <span className="font-mono text-[10px] text-[#ff85c0] shrink-0">
                    {formatSec(s.videoTimeSec)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Main Bottom Floating-Style Tactical Mission Dock (dedicated safe zone -> zero map overlap) */}
      <div className="w-full max-w-[780px] bg-[#0b0f18]/92 border border-white/15 backdrop-blur-xl shadow-2xl shadow-black/75 overflow-hidden">
        {/* Prep Loadout & Required Gear Strip (always visible at a glance!) */}
        <div className="px-3 py-1.5 bg-white/[0.03] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <span className="flex items-center gap-1 font-gta-hud uppercase tracking-wider text-[#ffcb47] font-bold shrink-0">
              <Briefcase className="w-3 h-3" />
              战前准备:
            </span>
            {route.requiredGear.map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 bg-[#ffcb47]/10 border border-[#ffcb47]/30 text-amber-100 font-medium"
              >
                {g}
              </span>
            ))}
          </div>
          {route.sourceVideo && (
            <span className="hidden sm:inline text-[10px] text-slate-400 shrink-0">
              实录来源：{route.sourceVideo.author}
            </span>
          )}
        </div>

        {/* Interactive Timeline Scrubber */}
        <div className="flex items-center gap-1 px-2.5 pt-2">
          <button
            onClick={() => setStepIndex(-1)}
            className={`px-2 py-0.5 text-[10px] font-bold transition cursor-pointer flex items-center gap-1 shrink-0 ${
              currentStepIndex === -1
                ? 'bg-[#2de2e6] text-[#0b0f18]'
                : 'bg-white/5 text-slate-400 hover:text-white'
            }`}
          >
            <Eye className="w-3 h-3" />
            全览
          </button>
          <div className="flex-1 flex items-center gap-1">
            {route.steps.map((s, idx) => {
              const active = idx === currentStepIndex;
              const past = currentStepIndex >= 0 && idx < currentStepIndex;
              return (
                <button
                  key={s.step}
                  onClick={() => {
                    stopPlay();
                    setStepIndex(idx);
                  }}
                  title={`Step ${s.step}: ${s.title}`}
                  className={`flex-1 h-5 flex items-center justify-center text-[10px] font-mono font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#ff2e93] text-white'
                      : past
                        ? 'bg-[#2de2e6]/30 text-[#2de2e6]'
                        : 'bg-white/5 text-slate-400 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {s.step}
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setListOpen((v) => !v)}
            className={`px-2 py-0.5 text-[10px] font-bold transition cursor-pointer flex items-center gap-1 shrink-0 ${
              listOpen ? 'bg-white text-[#0b0f18]' : 'bg-white/5 text-slate-300 hover:text-white'
            }`}
          >
            <List className="w-3 h-3" />
            列表
          </button>
        </div>

        {/* Active Step Content + Playback Controls */}
        <div className="px-3.5 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            {activeStep ? (
              <>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-gta-display text-lg leading-none text-[#2de2e6]">
                    STEP {String(activeStep.step).padStart(2, '0')}
                  </span>
                  {floorLabel && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 bg-white/10 text-slate-200">
                      {floorLabel}
                    </span>
                  )}
                  {act && (
                    <span className="text-[11px] font-bold" style={{ color: act.color }}>
                      {act.icon} {act.label}
                    </span>
                  )}
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                    {activeStep.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed line-clamp-2">
                  {activeStep.tip}
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <span className="font-gta-display text-lg leading-none text-[#2de2e6]">
                    FULL OVERVIEW
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                    {route.title}
                  </h3>
                </div>
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed line-clamp-2">
                  {route.summary}
                </p>
              </>
            )}
          </div>

          {/* Right Controls: Video Sync + Prev / Play / Next */}
          <div className="flex items-center gap-1.5 shrink-0">
            {activeStep?.videoTimeSec !== undefined && (
              <button
                onClick={() => openVideoAt(activeStep.videoTimeSec ?? 0)}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-[#ff2e93]/20 text-[#ff85c0] border border-[#ff2e93]/50 hover:bg-[#ff2e93] hover:text-white text-xs font-bold transition cursor-pointer"
              >
                <Video className="w-3.5 h-3.5" />
                {formatSec(activeStep.videoTimeSec)}
              </button>
            )}
            <button
              onClick={() => {
                stopPlay();
                prevStep();
              }}
              title="上一步 (←)"
              className="p-1.5 bg-white/5 border border-white/10 text-slate-200 hover:bg-white/15 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              title="自动演示 (Space)"
              className={`p-1.5 font-bold transition cursor-pointer ${
                isPlaying
                  ? 'bg-[#ffcb47] text-[#0b0f18]'
                  : 'bg-white text-[#0b0f18] hover:bg-[#2de2e6]'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                stopPlay();
                nextStep();
              }}
              title="下一步 (→)"
              className="p-1.5 bg-white/5 border border-white/10 text-slate-200 hover:bg-white/15 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
