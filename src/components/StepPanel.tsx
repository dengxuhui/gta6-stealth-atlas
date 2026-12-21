import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  KeyRound,
  Pause,
  Play,
  ShieldAlert,
  Video,
  Eye,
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
    completedIds,
    selectRoute,
    setStepIndex,
    nextStep,
    prevStep,
    togglePlay,
    stopPlay,
    toggleCompleted,
    openVideoAt,
  } = useAtlasStore();

  const [copiedCode, setCopiedCode] = useState(false);

  const location = locations.find((l) => l.id === selectedLocationId) ?? locations[0];
  const route = location.routes.find((r) => r.id === selectedRouteId) ?? location.routes[0];
  const isDone = completedIds.includes(location.id);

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

  const handleCopySafe = () => {
    if (!location.safeCode) return;
    navigator.clipboard?.writeText(location.safeCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1500);
  };

  return (
    <aside className="w-full lg:w-[420px] xl:w-[450px] h-full bg-[#0d121d] border-l border-white/10 flex flex-col shrink-0">
      {/* GTA Mission Brief Header */}
      <div className="p-4 border-b border-white/10 space-y-3 bg-gradient-to-b from-[#141c2e] to-[#0d121d]">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-lg font-extrabold text-white tracking-tight">
                {location.name.zh}
              </h2>
              <span className="font-gta-hud text-xs uppercase tracking-wider text-[#ff85c0]">
                {location.name.en}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {location.faction} · {location.region}
            </p>
          </div>
          <button
            onClick={() => toggleCompleted(location.id)}
            className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold border transition cursor-pointer shrink-0 ${
              isDone
                ? 'bg-[#5ec768]/20 text-[#5ec768] border-[#5ec768]/50'
                : 'bg-white/5 text-slate-300 border-white/15 hover:text-white hover:border-white/30'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isDone ? 'PASSED' : '标记完成'}
          </button>
        </div>

        {/* Safe Code (GTA Cash Green) + Wanted Stars */}
        <div className="flex flex-wrap items-center gap-2">
          {location.safeCode && (
            <button
              onClick={handleCopySafe}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#5ec768]/15 border border-[#5ec768]/50 text-[#5ec768] text-xs font-mono font-bold hover:bg-[#5ec768]/25 transition cursor-pointer"
              title="点击复制保险箱密码"
            >
              <KeyRound className="w-3.5 h-3.5" />
              SAFE CODE: {location.safeCode}
              <Copy className="w-3 h-3 opacity-80" />
              {copiedCode && <span className="text-[10px] text-white">已复制</span>}
            </button>
          )}
          <span
            className="text-xs px-2.5 py-1 bg-black/40 border border-white/15 text-[#ffcb47] tracking-widest"
            title={`潜行难度 ${location.difficulty}/5 星`}
          >
            {'★'.repeat(location.difficulty)}
            <span className="text-slate-600">{'★'.repeat(5 - location.difficulty)}</span>
          </span>
        </div>

        {/* Route Variant Switcher */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-gta-hud uppercase tracking-widest text-slate-400">
            APPROACH VARIANTS · 选择潜行流派 ({location.routes.length})
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {location.routes.map((r) => {
              const active = r.id === route?.id;
              const styleMeta = ROUTE_STYLE_META[r.style];
              return (
                <button
                  key={r.id}
                  onClick={() => selectRoute(r.id)}
                  className={`text-left px-3 py-2 border-l-2 transition cursor-pointer ${
                    active
                      ? 'bg-white/10 border-[#2de2e6]'
                      : 'bg-black/25 border-white/10 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-white">{r.title}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 border font-semibold shrink-0 ${styleMeta.pillClass}`}
                    >
                      {styleMeta.shortLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />约 {formatSec(r.estimatedTimeSec)}
                    </span>
                    <span>{r.steps.length} 步</span>
                    {r.sourceVideo && (
                      <span className="text-[#ff85c0] truncate">
                        实录：{r.sourceVideo.author}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Required Gear */}
        {route && (
          <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span className="text-slate-400">推荐装备：</span>
            {route.requiredGear.map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 bg-black/40 border border-white/10 text-slate-200"
              >
                {g}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Playback Controls Bar */}
      {route && (
        <div className="px-4 py-2.5 border-b border-white/10 bg-[#090d16] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setStepIndex(-1)}
              className={`flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                currentStepIndex === -1
                  ? 'bg-[#2de2e6] text-[#0b0f18]'
                  : 'bg-white/5 text-slate-300 hover:text-white border border-white/10'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              全览
            </button>
            <button
              onClick={() => {
                stopPlay();
                prevStep();
              }}
              className="p-1.5 bg-white/5 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
              title="上一步 (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              className={`flex items-center gap-1 px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                isPlaying
                  ? 'bg-[#ffcb47] text-[#0b0f18]'
                  : 'bg-[#ff2e93] text-white hover:bg-[#ff4da6]'
              }`}
              title="自动演示 (Space)"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? '暂停' : '演示'}
            </button>
            <button
              onClick={() => {
                stopPlay();
                nextStep();
              }}
              className="p-1.5 bg-white/5 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
              title="下一步 (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <span className="text-xs font-gta-hud tracking-widest text-slate-300">
            {currentStepIndex === -1
              ? `ALL / ${route.steps.length}`
              : `STEP ${currentStepIndex + 1} / ${route.steps.length}`}
          </span>
        </div>
      )}

      {/* Steps Timeline List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {route?.steps.map((s, idx) => {
          const isActive = idx === currentStepIndex;
          const isPast = currentStepIndex >= 0 && idx < currentStepIndex;
          const act = ACTION_META[s.action];
          const floorLabel = location.floors.find((f) => f.id === s.floor)?.id.toUpperCase();

          return (
            <div
              key={s.step}
              onClick={() => {
                stopPlay();
                setStepIndex(idx);
              }}
              className={`p-3 border-l-2 transition cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-[#2de2e6]/15 to-[#131a2b] border-[#2de2e6] shadow-md'
                  : isPast
                    ? 'bg-black/20 border-white/10 opacity-60 hover:opacity-100'
                    : 'bg-[#131926]/80 border-white/15 hover:bg-[#1a2234]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 flex items-center justify-center text-xs font-black shrink-0 ${
                      isActive
                        ? 'bg-[#2de2e6] text-[#0b0f18]'
                        : isPast
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-black/50 text-white border border-white/20'
                    }`}
                  >
                    {s.step}
                  </span>
                  <h3 className="text-xs font-bold text-white leading-snug">{s.title}</h3>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 bg-black/50 text-slate-300 border border-white/10 shrink-0">
                  {floorLabel}
                </span>
              </div>

              <p className="text-xs text-slate-300/90 mt-2 leading-relaxed pl-8">{s.tip}</p>

              <div className="mt-2.5 pl-8 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 bg-black/50 border border-white/10"
                  style={{ color: act.color }}
                >
                  {act.icon} {act.label}
                </span>

                {s.videoTimeSec !== undefined && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openVideoAt(s.videoTimeSec ?? 0);
                    }}
                    className="flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 bg-[#ff2e93]/20 text-[#ff85c0] border border-[#ff2e93]/40 hover:bg-[#ff2e93]/35 transition cursor-pointer"
                  >
                    <Video className="w-3 h-3" />
                    实录 {formatSec(s.videoTimeSec)}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Key Valuables Checklist */}
        <div className="mt-4 p-3 bg-[#131926] border-l-2 border-[#5ec768] space-y-1.5">
          <div className="text-xs font-bold text-[#5ec768] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            KEY VALUABLES · 关键战利品清单
          </div>
          <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
            {location.rewards.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Shortcut Footer */}
      <div className="px-4 py-2 border-t border-white/10 bg-[#090d16] text-[11px] text-slate-500 flex items-center justify-between">
        <span>← / → 切步 · Space 自动演示</span>
        <span className="font-gta-hud uppercase tracking-wider text-slate-400">
          LEONIDA RADAR v0.3
        </span>
      </div>
    </aside>
  );
};
