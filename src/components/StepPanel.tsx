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
  Sparkles,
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

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      nextStep();
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPlaying, nextStep]);

  // Keyboard shortcuts (Left/Right/Space)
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
    <aside className="w-full lg:w-[410px] xl:w-[440px] h-full bg-slate-950 border-l border-slate-800/90 flex flex-col shrink-0">
      {/* Location Header */}
      <div className="p-4 border-b border-slate-800/90 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white tracking-tight">
                {location.name.zh}
              </h2>
              <span className="text-xs text-slate-400 font-mono">{location.name.en}</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {location.faction} · {location.region}
            </p>
          </div>
          <button
            onClick={() => toggleCompleted(location.id)}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition cursor-pointer shrink-0 ${
              isDone
                ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                : 'bg-slate-900 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isDone ? '已清剿' : '标记完成'}
          </button>
        </div>

        {/* Safe Code & Key Rewards */}
        <div className="flex flex-wrap items-center gap-2">
          {location.safeCode && (
            <button
              onClick={handleCopySafe}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold hover:bg-emerald-500/25 transition cursor-pointer"
              title="点击复制保险箱密码"
            >
              <KeyRound className="w-3.5 h-3.5" />
              保险箱密码: {location.safeCode}
              <Copy className="w-3 h-3 opacity-75" />
              {copiedCode && <span className="text-[10px] text-emerald-200">已复制</span>}
            </button>
          )}
          <span className="text-[11px] px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 text-amber-300">
            难度 {'★'.repeat(location.difficulty)}
          </span>
        </div>

        {/* Route Variant Switcher */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-cyan-400" />
            选择完成流派 ({location.routes.length} 种方案)
          </div>
          <div className="grid grid-cols-1 gap-1.5">
            {location.routes.map((r) => {
              const active = r.id === route?.id;
              const styleMeta = ROUTE_STYLE_META[r.style];
              return (
                <button
                  key={r.id}
                  onClick={() => selectRoute(r.id)}
                  className={`text-left px-3 py-2 rounded-xl border transition cursor-pointer ${
                    active
                      ? 'bg-slate-900 border-cyan-400/60 shadow-sm shadow-cyan-500/10'
                      : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-100">{r.title}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full border font-semibold shrink-0 ${styleMeta.pillClass}`}
                    >
                      {styleMeta.shortLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />约 {formatSec(r.estimatedTimeSec)}
                    </span>
                    <span>{r.steps.length} 步</span>
                    <span className="font-mono text-slate-500">{r.patchVersion}</span>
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
                className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-200"
              >
                {g}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Playback Controls Bar */}
      {route && (
        <div className="px-4 py-2.5 border-b border-slate-800/90 bg-slate-900/60 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setStepIndex(-1)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentStepIndex === -1
                  ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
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
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              title="上一步 (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={togglePlay}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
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
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              title="下一步 (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">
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
              className={`rounded-xl p-3 border transition cursor-pointer ${
                isActive
                  ? 'bg-cyan-950/35 border-cyan-400/70 shadow-md shadow-cyan-500/10'
                  : isPast
                    ? 'bg-slate-900/30 border-slate-800/60 opacity-65 hover:opacity-100'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                      isActive
                        ? 'bg-cyan-400 text-slate-950'
                        : isPast
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-slate-800 text-cyan-300 border border-slate-700'
                    }`}
                  >
                    {s.step}
                  </span>
                  <h3 className="text-xs font-bold text-slate-100 leading-snug">{s.title}</h3>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 shrink-0">
                  {floorLabel}
                </span>
              </div>

              <p className="text-xs text-slate-300/90 mt-2 leading-relaxed pl-8">{s.tip}</p>

              <div className="mt-2.5 pl-8 flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-950/80 border border-slate-800"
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
                    className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md bg-pink-500/15 text-pink-300 border border-pink-500/30 hover:bg-pink-500/25 transition cursor-pointer"
                  >
                    <Video className="w-3 h-3" />
                    视频 {formatSec(s.videoTimeSec)}
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* Key Valuables Checklist */}
        <div className="mt-4 p-3 rounded-xl bg-slate-900/50 border border-slate-800 space-y-1.5">
          <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            本据点关键搜刮物（100% 完成度必备）
          </div>
          <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
            {location.rewards.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Shortcut Footer */}
      <div className="px-4 py-2 border-t border-slate-800/90 text-[11px] text-slate-500 flex items-center justify-between">
        <span>快捷键：← 上一步 · → 下一步 · Space 自动演示</span>
        <span>Clean-Room 战术蓝图</span>
      </div>
    </aside>
  );
};
