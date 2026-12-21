import React, { useState } from 'react';
import {
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Undo2,
  UserPlus,
  Waypoints,
  Video,
  Check,
} from 'lucide-react';
import { useAtlasStore } from '../store/useAtlasStore';
import { BlueprintSvg } from './BlueprintSvg';
import {
  ACTION_META,
  ROUTE_STYLE_META,
  type EnemyUnit,
  type RouteStep,
  type RouteStyle,
  type StepActionType,
  type TacticalRoute,
} from '../types/tactical';

type StudioTool = 'draw_path' | 'place_enemy';

export const RouteStudio: React.FC = () => {
  const {
    locations,
    selectedLocationId,
    selectedRouteId,
    selectedFloorId,
    currentStepIndex,
    layers,
    selectFloor,
    selectRoute,
    setStepIndex,
    updateLocation,
    addRouteToLocation,
    resetAllData,
  } = useAtlasStore();

  const [tool, setTool] = useState<StudioTool>('draw_path');
  const [selectedEnemyId, setSelectedEnemyId] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  const location = locations.find((l) => l.id === selectedLocationId) ?? locations[0];
  const route = location.routes.find((r) => r.id === selectedRouteId) ?? location.routes[0];
  const floor = location.floors.find((f) => f.id === selectedFloorId) ?? location.floors[0];
  const stepIdx = currentStepIndex >= 0 ? currentStepIndex : 0;
  const activeStep = route?.steps[stepIdx];

  const selectedEnemy = location.enemies.find((e) => e.id === selectedEnemyId) ?? null;

  const updateActiveRoute = (updater: (r: TacticalRoute) => TacticalRoute) => {
    if (!route) return;
    const nextRoutes = location.routes.map((r) => (r.id === route.id ? updater(r) : r));
    updateLocation({ ...location, routes: nextRoutes });
  };

  const updateActiveStep = (updater: (s: RouteStep) => RouteStep) => {
    if (!activeStep) return;
    updateActiveRoute((r) => ({
      ...r,
      steps: r.steps.map((s, idx) => (idx === stepIdx ? updater(s) : s)),
    }));
  };

  const handleCanvasClick = (x: number, y: number) => {
    if (tool === 'draw_path' && activeStep) {
      updateActiveStep((s) => ({
        ...s,
        floor: floor.id,
        path: [...s.path, [x, y]],
      }));
    } else if (tool === 'place_enemy') {
      const nextNum = location.enemies.length + 1;
      const newEnemy: EnemyUnit = {
        id: `${location.id}-e${Date.now().toString().slice(-4)}`,
        label: `守卫 #${nextNum}`,
        floor: floor.id,
        x,
        y,
        facingDeg: 0,
        fovDeg: 65,
        fovRadius: 120,
        role: 'guard',
      };
      updateLocation({
        ...location,
        enemies: [...location.enemies, newEnemy],
      });
      setSelectedEnemyId(newEnemy.id);
    }
  };

  const handleAddStep = () => {
    if (!route) return;
    const nextNum = route.steps.length + 1;
    const newStep: RouteStep = {
      step: nextNum,
      floor: floor.id,
      action: 'move',
      title: `第 ${nextNum} 步：新增行动`,
      tip: '在左侧画布直接点击即可绘制本步骤的潜行移动路径。',
      path: [],
      videoTimeSec: 0,
    };
    updateActiveRoute((r) => ({ ...r, steps: [...r.steps, newStep] }));
    setStepIndex(route.steps.length);
  };

  const handleDeleteStep = () => {
    if (!route || route.steps.length <= 1) return;
    const filtered = route.steps
      .filter((_, idx) => idx !== stepIdx)
      .map((s, i) => ({ ...s, step: i + 1 }));
    updateActiveRoute((r) => ({ ...r, steps: filtered }));
    setStepIndex(Math.max(0, stepIdx - 1));
  };

  const handleCreateRoute = () => {
    const newRoute: TacticalRoute = {
      id: `custom-route-${Date.now().toString().slice(-4)}`,
      title: '自定义新流派路线',
      style: 'melee_ghost',
      difficulty: 3,
      patchVersion: 'v1.02',
      requiredGear: ['小刀', '消音手枪'],
      estimatedTimeSec: 180,
      summary: '在 Route Studio 中创建的新攻略流派。',
      steps: [
        {
          step: 1,
          floor: floor.id,
          action: 'entry',
          title: '第 1 步：选择潜入起点',
          tip: '点击画布添加路径点。',
          path: [],
          videoTimeSec: 0,
        },
      ],
    };
    addRouteToLocation(location.id, newRoute);
  };

  const handleCopyJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(location, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 1800);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(location, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${location.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateSelectedEnemy = (patch: Partial<EnemyUnit>) => {
    if (!selectedEnemy) return;
    updateLocation({
      ...location,
      enemies: location.enemies.map((e) => (e.id === selectedEnemy.id ? { ...e, ...patch } : e)),
    });
  };

  const deleteSelectedEnemy = () => {
    if (!selectedEnemy) return;
    updateLocation({
      ...location,
      enemies: location.enemies.filter((e) => e.id !== selectedEnemy.id),
    });
    setSelectedEnemyId(null);
  };

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden">
      {/* Left Interactive Studio Canvas */}
      <div className="relative flex-1 h-full blueprint-bg flex flex-col overflow-hidden">
        {/* Studio Toolbar */}
        <div className="p-3 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 z-20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-amber-300 px-2 py-1 rounded-md bg-amber-500/15 border border-amber-500/30">
              STUDIO 标注模式
            </span>
            <button
              onClick={() => setTool('draw_path')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                tool === 'draw_path'
                  ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400/60'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <Waypoints className="w-3.5 h-3.5" />
              画路径点（当前 Step {stepIdx + 1}）
            </button>
            <button
              onClick={() => setTool('place_enemy')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                tool === 'place_enemy'
                  ? 'bg-rose-500/20 text-rose-200 border-rose-400/60'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              放置/编辑敌人
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {location.floors.map((f) => (
              <button
                key={f.id}
                onClick={() => selectFloor(f.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  f.id === floor.id
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}
              >
                {f.id.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Clickable SVG Blueprint */}
        <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
          <div className="w-full max-w-[1100px] aspect-[11/7] border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
            <BlueprintSvg
              location={location}
              floor={floor}
              route={route}
              currentStepIndex={stepIdx}
              layers={{ ...layers, allPaths: true, fov: true, pois: true, labels: true }}
              onCanvasClick={handleCanvasClick}
              onEnemyClick={(e) => {
                setSelectedEnemyId(e.id);
                setTool('place_enemy');
              }}
              selectedEnemyId={selectedEnemyId}
              interactiveCursor
            />
          </div>
        </div>

        {/* Bottom Hint */}
        <div className="px-4 py-2 bg-slate-950/90 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
          <span>
            {tool === 'draw_path'
              ? '💡 直接在蓝图上点击，即可向当前步骤追加 [x, y] 路径坐标（所有改动实时保存到本地，切回阅读器即可演示）。'
              : '💡 点击蓝图空白处放置新守卫，或点击已有守卫调整朝向角与视野半径。'}
          </span>
          <button
            onClick={resetAllData}
            className="flex items-center gap-1 text-slate-400 hover:text-rose-300 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            恢复默认示例数据
          </button>
        </div>
      </div>

      {/* Right Studio Inspector */}
      <aside className="w-full lg:w-[420px] h-full bg-slate-950 border-l border-slate-800 flex flex-col overflow-y-auto p-4 space-y-4 shrink-0">
        {/* Export Actions */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <h2 className="text-sm font-bold text-white">Route Studio · {location.name.zh}</h2>
            <p className="text-[11px] text-slate-400">视频复原 & 结构化 JSON 标注台</p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopyJson}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-200 hover:border-cyan-400 cursor-pointer"
            >
              {copiedJson ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedJson ? '已复制' : '复制JSON'}
            </button>
            <button
              onClick={handleDownloadJson}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-cyan-500 text-slate-950 text-xs font-bold hover:bg-cyan-400 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              导出
            </button>
          </div>
        </div>

        {/* Route Selector & Video Source */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-300">当前编辑流派</label>
            <button
              onClick={handleCreateRoute}
              className="flex items-center gap-1 text-[11px] text-cyan-300 hover:text-cyan-200 cursor-pointer"
            >
              <Plus className="w-3 h-3" /> 新建流派
            </button>
          </div>
          <select
            value={route?.id}
            onChange={(e) => selectRoute(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
          >
            {location.routes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.title}
              </option>
            ))}
          </select>

          {route && (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <input
                value={route.title}
                onChange={(e) => updateActiveRoute((r) => ({ ...r, title: e.target.value }))}
                placeholder="流派名称"
                className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
              />
              <select
                value={route.style}
                onChange={(e) =>
                  updateActiveRoute((r) => ({ ...r, style: e.target.value as RouteStyle }))
                }
                className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100"
              >
                {Object.entries(ROUTE_STYLE_META).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Video Binding */}
          {route && (
            <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
              <div className="text-[11px] font-bold text-pink-300 flex items-center gap-1">
                <Video className="w-3.5 h-3.5" /> 绑定 B站 / YouTube 参考视频
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <select
                  value={route.sourceVideo?.platform ?? 'bilibili'}
                  onChange={(e) =>
                    updateActiveRoute((r) => ({
                      ...r,
                      sourceVideo: {
                        platform: e.target.value as 'bilibili' | 'youtube',
                        videoId: r.sourceVideo?.videoId ?? '',
                        author: r.sourceVideo?.author ?? 'UP主',
                        title: r.sourceVideo?.title ?? r.title,
                        url: r.sourceVideo?.url ?? '',
                      },
                    }))
                  }
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200"
                >
                  <option value="bilibili">B站 BV</option>
                  <option value="youtube">YouTube</option>
                </select>
                <input
                  value={route.sourceVideo?.videoId ?? ''}
                  onChange={(e) => {
                    const vid = e.target.value.trim();
                    const platform = route.sourceVideo?.platform ?? 'bilibili';
                    updateActiveRoute((r) => ({
                      ...r,
                      sourceVideo: {
                        platform,
                        videoId: vid,
                        author: r.sourceVideo?.author ?? '原作者',
                        title: r.sourceVideo?.title ?? r.title,
                        url:
                          platform === 'bilibili'
                            ? `https://www.bilibili.com/video/${vid}`
                            : `https://www.youtube.com/watch?v=${vid}`,
                      },
                    }));
                  }}
                  placeholder="输入 BV 号或 YT ID"
                  className="col-span-2 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200 font-mono"
                />
              </div>
            </div>
          )}
        </div>

        {/* Enemy Inspector when in place_enemy mode */}
        {selectedEnemy && (
          <div className="p-3 rounded-xl bg-rose-950/25 border border-rose-500/40 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-200">
                选中守卫：{selectedEnemy.label}
              </span>
              <button
                onClick={deleteSelectedEnemy}
                className="text-rose-400 hover:text-rose-200 p-1 cursor-pointer"
                title="删除该守卫"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <input
              value={selectedEnemy.label}
              onChange={(e) => updateSelectedEnemy({ label: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-100"
            />
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>朝向角度 (Facing)</span>
                <span className="font-mono">{selectedEnemy.facingDeg}°</span>
              </div>
              <input
                type="range"
                min={0}
                max={359}
                value={selectedEnemy.facingDeg}
                onChange={(e) => updateSelectedEnemy({ facingDeg: Number(e.target.value) })}
                className="w-full accent-rose-400"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>视野半径 (Radius)</span>
                <span className="font-mono">{selectedEnemy.fovRadius}px</span>
              </div>
              <input
                type="range"
                min={60}
                max={220}
                value={selectedEnemy.fovRadius}
                onChange={(e) => updateSelectedEnemy({ fovRadius: Number(e.target.value) })}
                className="w-full accent-rose-400"
              />
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(selectedEnemy.hasRadio)}
                onChange={(e) => updateSelectedEnemy({ hasRadio: e.target.checked })}
                className="accent-amber-400"
              />
              携带无线电（优先击杀目标 📻）
            </label>
          </div>
        )}

        {/* Active Step Editor */}
        {route && activeStep && (
          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-300">步骤编辑 ({route.steps.length} 步)</span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleAddStep}
                  className="flex items-center gap-1 px-2 py-1 rounded-md bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[11px] font-semibold cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> 加一步
                </button>
                <button
                  onClick={handleDeleteStep}
                  disabled={route.steps.length <= 1}
                  className="p-1 rounded-md bg-slate-900 text-slate-400 hover:text-rose-300 disabled:opacity-40 cursor-pointer"
                  title="删除当前步骤"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Step pills */}
            <div className="flex flex-wrap gap-1">
              {route.steps.map((s, idx) => (
                <button
                  key={s.step}
                  onClick={() => setStepIndex(idx)}
                  className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer ${
                    idx === stepIdx
                      ? 'bg-cyan-400 text-slate-950'
                      : 'bg-slate-900 text-slate-400 border border-slate-800'
                  }`}
                >
                  {s.step}
                </button>
              ))}
            </div>

            <input
              value={activeStep.title}
              onChange={(e) => updateActiveStep((s) => ({ ...s, title: e.target.value }))}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 font-semibold"
              placeholder="步骤标题"
            />

            <div className="grid grid-cols-2 gap-2">
              <select
                value={activeStep.action}
                onChange={(e) =>
                  updateActiveStep((s) => ({ ...s, action: e.target.value as StepActionType }))
                }
                className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-200"
              >
                {Object.entries(ACTION_META).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.icon} {v.label}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg px-2">
                <span className="text-[11px] text-slate-400 shrink-0">视频秒数</span>
                <input
                  type="number"
                  min={0}
                  value={activeStep.videoTimeSec ?? 0}
                  onChange={(e) =>
                    updateActiveStep((s) => ({ ...s, videoTimeSec: Number(e.target.value) }))
                  }
                  className="w-full bg-transparent py-1 text-xs text-slate-100 font-mono outline-none"
                />
              </div>
            </div>

            <textarea
              rows={3}
              value={activeStep.tip}
              onChange={(e) => updateActiveStep((s) => ({ ...s, tip: e.target.value }))}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 leading-relaxed"
              placeholder="潜行细节与避坑提示..."
            />

            {/* Path waypoint actions */}
            <div className="flex items-center justify-between text-xs bg-slate-900/70 border border-slate-800 rounded-lg px-2.5 py-2">
              <span className="text-slate-400">
                路径坐标点：<strong className="text-cyan-300 font-mono">{activeStep.path.length}</strong> 个
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() =>
                    updateActiveStep((s) => ({ ...s, path: s.path.slice(0, -1) }))
                  }
                  disabled={activeStep.path.length === 0}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
                >
                  <Undo2 className="w-3 h-3" /> 撤销
                </button>
                <button
                  onClick={() => updateActiveStep((s) => ({ ...s, path: [] }))}
                  disabled={activeStep.path.length === 0}
                  className="px-2 py-1 rounded bg-rose-950/60 text-rose-300 hover:bg-rose-900/60 disabled:opacity-40 cursor-pointer"
                >
                  清空路径
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
