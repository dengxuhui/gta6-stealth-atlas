import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { selectCurrent, useAtlasStore } from '../store/useAtlasStore';
import { shotsFor, type Shot } from '../data/shots';
import { ACTION_TONE, POI_TONE, TONE_COLOR, type EnemyUnit, type PoiMarker, type Tone } from '../types/tactical';
import {
  boundsOf,
  clipWidth,
  clampCamera,
  dist,
  distToPath,
  fitCamera,
  floorBounds,
  pathLength,
  placeLabels,
  sampleAlong,
  sectorPath,
  textWidth,
  type Camera,
  type LabelRequest,
  type Pt,
  type Rect,
} from '../lib/mapGeometry';
import { useI18n } from '../i18n';
import { enemyNumber, floorRank, stripParens, zoneName } from '../lib/text';
import { BlipMark, PhotoMark, PlayerArrow, POI_GLYPH } from './Blip';
import { FloorPlan } from './FloorPlan';
import { MapLegend } from './MapLegend';

const INK = '#15131b';
const MAX_ZOOM = 5;
/** 底部控件条的高度：镜头把内容排在它上方，按钮永远不压路线 */
const DOCK = 56;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const pathD = (pts: Pt[]) => `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join('L')}`;

/** 一条带方向的粗路线：深色描边 + 主色 + 沿途箭头 */
const RouteLine: React.FC<{ pts: Pt[]; width: number; color: string; arrowGap: number }> = ({
  pts,
  width,
  color,
  arrowGap,
}) => {
  const c = width * 0.3;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={pathD(pts)} stroke={INK} strokeWidth={width + 6} />
      <path d={pathD(pts)} stroke={color} strokeWidth={width} />
      {sampleAlong(pts, arrowGap, 18).map((s, i) => (
        <path
          key={i}
          transform={`translate(${s.x} ${s.y}) rotate(${s.deg})`}
          d={`M${-c} ${-c * 1.15}L${c * 0.7} 0L${-c} ${c * 1.15}`}
          stroke={INK}
          strokeWidth={width * 0.24}
        />
      ))}
    </g>
  );
};

export const TacticalMap: React.FC = () => {
  const state = useAtlasStore();
  const { selectedFloorId, currentStepIndex, showAll, selectFloor, goToStep, setShowAll, setPlaying, openShot } =
    state;
  const { lang, ui, t, name } = useI18n();
  const { loc, route } = selectCurrent(state);
  const floor = loc.floors.find((f) => f.id === selectedFloorId) ?? loc.floors[0];

  const step = route.steps[currentStepIndex];
  const nextStep = route.steps[currentStepIndex + 1];
  /** 聚焦 = 只画当前这一步；简报、完成页和「看全图」都画整条路线 */
  const focused = !!step && !showAll;
  const onStepFloor = !step || step.floor === floor.id;

  /* ---------- 视口尺寸（不含底部控件条） ---------- */
  const boxRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ w: 0, h: 0 });
  useLayoutEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setView({ w: el.clientWidth, h: el.clientHeight - DOCK });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- 镜头 ---------- */
  const home = useMemo<Camera>(() => {
    const compact = view.w < 560;
    const pad = compact || view.h < 360 ? { x: 44, y: 38 } : { x: 84, y: 76 };
    const world = floorBounds(floor);
    // 展开图里每个节点都是带图的圆：把各步终点也算进取景范围，四周多留一点，别让贴边的节点被裁掉
    const wholePad = compact || view.h < 360 ? { x: 34, y: 30 } : { x: 76, y: 60 };
    const ends: Pt[] = focused
      ? []
      : route.steps
          .filter((s) => s.floor === floor.id && s.path.length > 1)
          .flatMap((s) => [s.path[0], s.path[s.path.length - 1]] as Pt[]);
    const wholeBounds = ends.length
      ? boundsOf([
          [world.x1, world.y1],
          [world.x2, world.y2],
          ...ends,
        ])
      : world;
    const whole = fitCamera(wholeBounds, view, wholePad, 3);
    if (!focused || !step || !onStepFloor) return whole;
    const pts: Pt[] = [...step.path];
    for (const e of loc.enemies) {
      if (e.floor === floor.id && step.targetEnemyIds?.includes(e.id)) pts.push([e.x, e.y]);
    }
    for (const p of loc.pois) {
      if (p.floor === floor.id && p.id === step.targetPoiId) pts.push([p.x, p.y]);
    }
    // 不无限放大：保留周围房间，才能和游戏小地图对上位置
    const frame = (points: Pt[]) => {
      const near = fitCamera(boundsOf(points), view, pad, whole.k * 1.9);
      return near.k < whole.k ? whole : clampCamera(near, world, view, compact || view.h < 360 ? 22 : 56);
    };
    const cam = frame(pts);
    // 实景标记落在画面外的话，把取景放宽到能看见它
    const hidden = shotsFor(route.id, currentStepIndex).flatMap(({ at }): Pt[] => {
      if (at?.floor !== floor.id) return [];
      const inside =
        Math.abs((at.x - cam.cx) * cam.k) < view.w / 2 - 24 && Math.abs((at.y - cam.cy) * cam.k) < view.h / 2 - 24;
      return inside ? [] : [[at.x, at.y]];
    });
    return hidden.length > 0 ? frame([...pts, ...hidden]) : cam;
  }, [floor, focused, step, onStepFloor, view, loc, route.id, route.steps, currentStepIndex]);

  const [cam, setCam] = useState<Camera>(home);
  const [moved, setMoved] = useState(false);
  const camRef = useRef(cam);
  const rafRef = useRef(0);
  const sceneRef = useRef('');

  const applyCam = (c: Camera) => {
    camRef.current = c;
    setCam(c);
  };

  const glideTo = (to: Camera, ms: number) => {
    cancelAnimationFrame(rafRef.current);
    if (ms === 0 || reducedMotion.matches || document.hidden) return applyCam(to);
    const from = camRef.current;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      const e = 1 - (1 - t) ** 3;
      applyCam({
        cx: from.cx + (to.cx - from.cx) * e,
        cy: from.cy + (to.cy - from.cy) * e,
        k: from.k * (to.k / from.k) ** e,
      });
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useLayoutEffect(() => {
    // 同一张平面图内滑过去，保持方位感；换楼层或换据点直接切
    const scene = `${loc.id}/${floor.id}/${view.w}x${view.h}`;
    glideTo(home, scene === sceneRef.current ? 520 : 0);
    sceneRef.current = scene;
    setMoved(false);
    return () => cancelAnimationFrame(rafRef.current);
    // home 已经包含了楼层、步骤和视口的变化
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [home]);

  const zoomAt = (px: number, py: number, factor: number, from = camRef.current) => {
    const k = Math.max(home.k * 0.4, Math.min(from.k * factor, MAX_ZOOM));
    const wx = from.cx + (px - view.w / 2) / from.k;
    const wy = from.cy + (py - view.h / 2) / from.k;
    return { k, cx: wx - (px - view.w / 2) / k, cy: wy - (py - view.h / 2) / k };
  };

  const pointers = useRef(new Map<number, Pt>());
  const localPt = (e: { clientX: number; clientY: number }): Pt => {
    const r = boxRef.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    pointers.current.set(e.pointerId, localPt(e));
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const now = localPt(e);
    const svg = e.currentTarget;
    // 动了 4px 以上才算拖拽，避免吞掉点选
    if (!svg.hasPointerCapture(e.pointerId)) {
      if (dist(prev, now) < 4) return;
      svg.setPointerCapture(e.pointerId);
    }
    cancelAnimationFrame(rafRef.current);
    setMoved(true);
    const other = [...pointers.current.entries()].find(([id]) => id !== e.pointerId)?.[1];
    const c = camRef.current;
    if (other) {
      const mid: Pt = [(now[0] + other[0]) / 2, (now[1] + other[1]) / 2];
      const z = zoomAt(mid[0], mid[1], dist(now, other) / Math.max(1, dist(prev, other)));
      applyCam({ ...z, cx: z.cx - (now[0] - prev[0]) / 2 / z.k, cy: z.cy - (now[1] - prev[1]) / 2 / z.k });
    } else {
      applyCam({ ...c, cx: c.cx - (now[0] - prev[0]) / c.k, cy: c.cy - (now[1] - prev[1]) / c.k });
    }
    pointers.current.set(e.pointerId, now);
  };
  const onPointerEnd = (e: React.PointerEvent) => pointers.current.delete(e.pointerId);

  const wheelRef = useRef<(e: WheelEvent) => void>(() => {});
  useEffect(() => {
    wheelRef.current = (e) => {
      e.preventDefault();
      cancelAnimationFrame(rafRef.current);
      const [px, py] = localPt(e);
      setMoved(true);
      applyCam(zoomAt(px, py, Math.exp(-e.deltaY * 0.0022)));
    };
  });
  useEffect(() => {
    const el = boxRef.current;
    const handler = (e: WheelEvent) => wheelRef.current(e);
    el?.addEventListener('wheel', handler, { passive: false });
    return () => el?.removeEventListener('wheel', handler);
  }, []);

  const zoomButton = (factor: number) => {
    setMoved(true);
    glideTo(zoomAt(view.w / 2, view.h / 2, factor), 180);
  };

  /* ---------- 场景内容（地图单位） ---------- */
  const scene = useMemo(() => {
    const enemies = loc.enemies.filter((e) => e.floor === floor.id);
    const pois = loc.pois.filter((p) => p.floor === floor.id);
    const downed = new Set(
      route.steps.slice(0, Math.max(0, currentStepIndex)).flatMap((s) => s.targetEnemyIds ?? [])
    );
    const targets = new Set(step?.targetEnemyIds ?? []);
    const steps = route.steps
      .map((s, i) => ({ s, i }))
      .filter(({ s }) => s.floor === floor.id && s.path.length > 1);

    let lit: Set<string> | null = null;
    if (focused && step && onStepFloor) {
      const samples = sampleAlong(step.path, 8, 0);
      lit = new Set(
        floor.zones
          .filter((z) => samples.some((p) => p.x > z.x && p.x < z.x + z.w && p.y > z.y && p.y < z.y + z.h))
          .map((z) => z.id)
      );
    }
    return { enemies, pois, downed, targets, steps, lit };
  }, [loc, route, floor, currentStepIndex, step, focused, onStepFloor]);

  /* ---------- 投影到屏幕像素 ---------- */
  const P = (x: number, y: number): Pt => [
    (x - cam.cx) * cam.k + view.w / 2,
    (y - cam.cy) * cam.k + view.h / 2,
  ];
  const px = (path: Pt[]) => path.map(([x, y]) => P(x, y));

  const compact = view.w < 560;
  const R = compact ? 12 : 15;
  const drawStep = focused && onStepFloor ? step : undefined;
  const goalPt = drawStep?.path[drawStep.path.length - 1];
  const targetPoi = drawStep && scene.pois.find((p) => p.id === drawStep.targetPoiId);
  /** 终点旁边的点位就是目的地；数据里显式绑定的目标优先 */
  const goalPoi: PoiMarker | undefined =
    goalPt &&
    (targetPoi && dist([targetPoi.x, targetPoi.y], goalPt) < 26
      ? targetPoi
      : scene.pois.find((p) => dist([p.x, p.y], goalPt) < 20));

  /** 终点就是要解决的守卫时，由守卫标记充当终点 */
  const goalEnemy =
    goalPt &&
    !goalPoi &&
    scene.enemies.find((e) => scene.targets.has(e.id) && dist([e.x, e.y], goalPt) < 26);
  const isExit =
    !!drawStep && (drawStep.action === 'extract' || currentStepIndex === route.steps.length - 1);
  const goalTone: Tone = goalPoi
    ? POI_TONE[goalPoi.type]
    : goalEnemy
      ? 'danger'
      : isExit
        ? 'leave'
        : 'go';
  const goalAt: Pt | undefined = goalPoi
    ? [goalPoi.x, goalPoi.y]
    : goalEnemy
      ? [goalEnemy.x, goalEnemy.y]
      : goalPt;

  const firstOnFloor = scene.steps[0];
  const startPt = drawStep ? drawStep.path[0] : focused ? undefined : firstOnFloor?.s.path[0];
  const isVeryFirst = drawStep ? currentStepIndex === 0 : firstOnFloor?.i === 0;

  const isTargetPoi = (p: PoiMarker) => p === targetPoi || p === goalPoi;
  /** 起点上已经有「你」的箭头，同一位置的点位不再重复画 */
  const visiblePois = scene.pois.filter(
    (p) => isTargetPoi(p) || !startPt || dist([p.x, p.y], startPt) > 20
  );
  const isKeyPoi = (p: PoiMarker) =>
    !focused || isTargetPoi(p) || (!!drawStep && distToPath([p.x, p.y], drawStep.path) < 16);
  const aliveEnemies = scene.enemies.filter((e) => !scene.downed.has(e.id));
  const isTarget = (e: EnemyUnit) => focused && scene.targets.has(e.id);

  /* 全图/展开图模式：每一步的终点都是一张实机缩略图节点，沿用该步第一张截图 */
  const nodeR = compact ? 16 : 21;
  const stepNodes: { i: number; x: number; y: number; shot?: Shot; tone: Tone; title: string }[] = [];
  if (!focused) {
    for (const { s, i } of scene.steps) {
      let [x, y] = P(...s.path[s.path.length - 1]);
      const crowded = [
        ...scene.pois.map((p) => P(p.x, p.y)),
        ...scene.enemies.map((e) => P(e.x, e.y)),
      ];
      if (crowded.some((c) => dist(c, [x, y]) < nodeR + 8)) {
        x += nodeR * 1.1;
        y -= nodeR * 1.1;
      }
      while (stepNodes.some((n) => dist([n.x, n.y], [x, y]) < nodeR * 2.4)) x += nodeR * 1.6;
      // 避让后也要留在画面里，圆节点带图片，不能被视口切掉
      const keep = nodeR + 9;
      x = Math.max(keep, Math.min(view.w - keep, x));
      y = Math.max(keep, Math.min(view.h - keep, y));
      stepNodes.push({
        i,
        x,
        y,
        shot: shotsFor(route.id, i)[0],
        tone: ACTION_TONE[s.action],
        title: t(s.title),
      });
    }
  }

  /* ---------- 标签 ---------- */
  const fs = compact ? 13 : 15;
  const requests: (LabelRequest & { bg: string; fg: string })[] = [];
  const add = (
    id: string,
    [x, y]: Pt,
    r: number,
    text: string,
    o: { must: boolean; bg: string; fg: string; size?: number }
  ) => requests.push({ id, x, y, r, text, size: o.size ?? fs, must: o.must, bg: o.bg, fg: o.fg });

  // 拉丁字母的名字天生更长，多给一点宽度
  const maxEm = (compact ? 9 : 12) + (lang === 'zh' ? 0 : 3);
  const short = (label: string) => clipWidth(t(stripParens(label)), maxEm);
  if (goalAt) {
    const text = goalPoi
      ? short(goalPoi.label)
      : goalEnemy
        ? ui.takeDown(
            enemyNumber(goalEnemy.label) ? `#${enemyNumber(goalEnemy.label)}` : short(goalEnemy.label)
          )
        : isExit
          ? ui.exitHere
          : ui.goHere;
    add('goal', P(...goalAt), R + 8, text, {
      must: true,
      bg: TONE_COLOR[goalTone],
      fg: INK,
      size: fs + 2,
    });
  }
  if (startPt) {
    add('start', P(...startPt), R + 3, isVeryFirst ? ui.startHere : drawStep ? ui.youAreHere : ui.arriveHere, {
      must: true,
      bg: '#ffffff',
      fg: INK,
      size: fs + (drawStep ? 1 : 0),
    });
  }
  if (targetPoi && targetPoi !== goalPoi) {
    add('tpoi', P(targetPoi.x, targetPoi.y), R + 5, short(targetPoi.label), {
      must: true,
      bg: TONE_COLOR[POI_TONE[targetPoi.type]],
      fg: INK,
    });
  }
  for (const p of visiblePois) {
    if (isTargetPoi(p) || !isKeyPoi(p)) continue;
    add(`poi-${p.id}`, P(p.x, p.y), R, short(p.label), {
      must: false,
      bg: 'rgba(21,19,27,.86)',
      fg: '#f6f0e4',
      size: fs - 1,
    });
  }
  // 没编号的敌人只能靠名字对应，目标必须写出来
  for (const e of aliveEnemies) {
    if (!isTarget(e) || e === goalEnemy || enemyNumber(e.label)) continue;
    add(`en-${e.id}`, P(e.x, e.y), R + 4, short(e.label), {
      must: false,
      bg: TONE_COLOR.danger,
      fg: INK,
    });
  }

  const box = ([x, y]: Pt, r: number): Rect => ({ x: x - r, y: y - r, w: r * 2, h: r * 2 });
  const hard: Rect[] = [
    ...visiblePois.filter(isKeyPoi).map((p) => box(P(p.x, p.y), R)),
    ...aliveEnemies.map((e) => box(P(e.x, e.y), R)),
    ...stepNodes.map((n) => box([n.x, n.y], nodeR + 4)),
    ...(startPt ? [box(P(...startPt), R)] : []),
    ...(goalAt ? [box(P(...goalAt), R)] : []),
  ];
  const routeSamples: Pt[] = (drawStep ? [drawStep.path] : focused ? [] : scene.steps.map(({ s }) => s.path))
    .flatMap((path) => sampleAlong(px(path), 14, 0))
    .map((s) => [s.x, s.y]);

  /* 有实机截图的位置挂一个图片标记，绕着点位找一个不挡东西的角落 */
  const photos: { id: string; caption: string; x: number; y: number }[] = [];
  for (const shot of drawStep ? shotsFor(route.id, currentStepIndex) : []) {
    if (shot.at?.floor !== floor.id) continue;
    const [ax, ay] = P(shot.at.x, shot.at.y);
    const spots = [-45, -135, 45, 135, -90, 90, 0, 180].map((deg): Pt => {
      const a = (deg * Math.PI) / 180;
      return [ax + Math.cos(a) * R * 2.5, ay + Math.sin(a) * R * 2.5];
    });
    const cost = ([x, y]: Pt) =>
      (x < R || y < R || x > view.w - R || y > view.h - R ? 100 : 0) +
      hard.filter((r) => x + R > r.x && x - R < r.x + r.w && y + R > r.y && y - R < r.y + r.h).length * 10 +
      routeSamples.filter((s) => dist(s, [x, y]) < R + 5).length;
    const [x, y] = spots.reduce((best, s) => (cost(s) < cost(best) ? s : best));
    photos.push({ id: shot.id, caption: t(shot.caption), x, y });
    hard.push(box([x, y], R));
  }

  const labels = placeLabels(requests, hard, routeSamples, view);
  const styleOf = new Map(requests.map((q) => [q.id, q]));

  /* 区域名：只在放得下、不挡东西时出现 */
  const zoneNames = floor.zones.flatMap((z) => {
    const text = t(zoneName(z.label));
    const [ax, ay] = P(z.x, z.y);
    const [bx, by] = P(z.x + z.w, z.y + z.h);
    const size = compact ? 12 : 14;
    const w = textWidth(text, size);
    const x1 = Math.max(ax, 0) + 10;
    const x2 = Math.min(bx, view.w) - 10;
    const y1 = Math.max(ay, 0) + 8;
    const y2 = Math.min(by, view.h) - 8;
    if (x2 - x1 < w || y2 - y1 < size + 4) return [];
    const spots: Pt[] = [
      [x1, y1],
      [x2 - w, y1],
      [x1, y2 - size],
      [x2 - w, y2 - size],
      [(x1 + x2 - w) / 2, (y1 + y2 - size) / 2],
    ];
    const blocked = [...labels, ...hard];
    const spot = spots.find(
      ([x, y]) =>
        !blocked.some((r) => x < r.x + r.w && x + w > r.x && y < r.y + r.h && y + size > r.y) &&
        !routeSamples.some(([rx, ry]) => rx > x - 8 && rx < x + w + 8 && ry > y - 8 && ry < y + size + 8)
    );
    return spot ? [{ id: z.id, text, size, x: spot[0], y: spot[1], lit: !scene.lit || scene.lit.has(z.id) }] : [];
  });

  /* ---------- 控件 ---------- */
  const floors = [...loc.floors].sort((a, b) => floorRank(a.id) - floorRank(b.id));
  const astray = moved || (!!step && (showAll || !onStepFloor));
  /** 楼层、缩放、看全图之外还放得下一整行图例 */
  const roomy = view.w >= 780 + (floors.length > 1 ? floors.length * 66 : 0);
  const recenter = () => {
    setShowAll(false);
    glideTo(home, 320);
    setMoved(false);
  };

  const activePx = drawStep && px(drawStep.path);
  const nextPx =
    drawStep && nextStep && nextStep.floor === floor.id && nextStep.path.length > 1 && px(nextStep.path);

  return (
    <div ref={boxRef} className="relative h-full w-full overflow-hidden bg-void">
      {view.w > 0 && (
        <svg
          width={view.w}
          height={view.h + DOCK}
          className="block cursor-grab touch-none select-none active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          role="img"
          aria-label={
            step
              ? ui.mapStep(name(loc), currentStepIndex + 1, t(step.title))
              : ui.mapWhole(name(loc))
          }
        >
          <g
            transform={`translate(${view.w / 2 - cam.cx * cam.k} ${view.h / 2 - cam.cy * cam.k}) scale(${cam.k})`}
          >
            <FloorPlan floor={floor} litZones={scene.lit} />
          </g>

          {zoneNames.map((z) => (
            <text
              key={z.id}
              x={z.x}
              y={z.y + z.size * 0.88}
              fontSize={z.size}
              fontWeight={700}
              fill={z.lit ? '#f6f0e4' : '#a79fb3'}
              fillOpacity={z.lit ? 0.9 : 0.6}
            >
              {z.text}
            </text>
          ))}

          {/* 守卫视野与巡逻线 */}
          {aliveEnemies.map((e) => {
            const [x, y] = P(e.x, e.y);
            const hot = isTarget(e);
            return (
              <g key={`fov-${e.id}`}>
                <path
                  d={sectorPath(x, y, e.fovRadius * cam.k, e.facingDeg, e.fovDeg)}
                  fill={TONE_COLOR.danger}
                  fillOpacity={hot ? 0.4 : focused ? 0.2 : 0.16}
                />
                {e.patrolPath && e.patrolPath.length > 1 && (
                  <path
                    d={pathD(px(e.patrolPath))}
                    fill="none"
                    stroke={TONE_COLOR.danger}
                    strokeOpacity={hot ? 1 : 0.6}
                    strokeWidth={3}
                    strokeDasharray="1 8"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}

          {/* 下一步去向：淡淡一条虚线，只作预告 */}
          {nextPx && (
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={pathD(nextPx)} stroke={INK} strokeOpacity={0.5} strokeWidth={7} />
              <path d={pathD(nextPx)} stroke="#f6f0e4" strokeOpacity={0.6} strokeWidth={3} strokeDasharray="2 10" />
            </g>
          )}

          {!focused &&
            scene.steps.map(({ s, i }) => (
              <RouteLine key={i} pts={px(s.path)} width={compact ? 4.5 : 6} color={TONE_COLOR.go} arrowGap={90} />
            ))}

          {activePx && (
            <>
              <RouteLine pts={activePx} width={compact ? 8 : 10} color={TONE_COLOR.go} arrowGap={42} />
              {!reducedMotion.matches && (
                <circle r={compact ? 5 : 6.5} fill="#ffffff" stroke={INK} strokeWidth={3}>
                  <animateMotion
                    path={pathD(activePx)}
                    dur={`${Math.max(1.6, pathLength(activePx) / 260).toFixed(1)}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              )}
            </>
          )}

          {/* 点位：与这一步无关的缩成小点，不抢注意力 */}
          {visiblePois.map((p) => {
            const [x, y] = P(p.x, p.y);
            const color = TONE_COLOR[POI_TONE[p.type]];
            return (
              <g key={p.id} transform={`translate(${x} ${y})`}>
                {isKeyPoi(p) ? (
                  <BlipMark glyph={POI_GLYPH[p.type]} color={color} r={isTargetPoi(p) ? R + 2 : R - 1} />
                ) : (
                  <circle r={5} fill={color} fillOpacity={0.55} stroke={INK} strokeWidth={2} />
                )}
              </g>
            );
          })}

          {/* 守卫 */}
          {scene.enemies.map((e) => {
            const [x, y] = P(e.x, e.y);
            if (scene.downed.has(e.id)) {
              return (
                <path
                  key={e.id}
                  transform={`translate(${x} ${y})`}
                  d="M-5 -5L5 5M5 -5L-5 5"
                  stroke="#a79fb3"
                  strokeOpacity={0.7}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              );
            }
            const hot = isTarget(e);
            const n = enemyNumber(e.label);
            const r = hot ? R + 1 : R - 2;
            const color = TONE_COLOR.danger;
            return (
              <g key={e.id} transform={`translate(${x} ${y})`} opacity={focused && !hot ? 0.8 : 1}>
                {/* 小尖角指示守卫面朝方向 */}
                <path
                  transform={`rotate(${e.facingDeg})`}
                  d={`M${r + 9} 0L${r - 1} -7L${r - 1} 7Z`}
                  fill={color}
                  stroke={INK}
                  strokeWidth={2}
                />
                {n ? (
                  <>
                    <circle r={r + 2} fill={INK} />
                    <circle r={r} fill={hot ? color : '#8f2f2a'} />
                    <text
                      textAnchor="middle"
                      dy="0.36em"
                      fontSize={r * (n.length > 1 ? 1.05 : 1.3)}
                      className="font-num"
                      fontWeight={800}
                      fill={hot ? INK : '#ffd9d5'}
                    >
                      {n}
                    </text>
                  </>
                ) : (
                  <BlipMark glyph="guard" color={hot ? color : '#d0483d'} r={r} />
                )}
                {hot && (
                  <circle r={r + 6} fill="none" stroke={color} strokeWidth={3} className="anim-ping" />
                )}
              </g>
            );
          })}

          {/* 终点 */}
          {goalAt && (
            <g transform={`translate(${P(...goalAt).join(' ')})`}>
              {!goalPoi && !goalEnemy && (
                <>
                  <circle r={R} fill={INK} />
                  <circle r={R - 5} fill={TONE_COLOR[goalTone]} />
                </>
              )}
              <circle
                r={R + 6}
                fill="none"
                stroke={TONE_COLOR[goalTone]}
                strokeWidth={4}
                className="anim-ping"
              />
            </g>
          )}

          {/* 起点：你自己 */}
          {startPt && (
            <g transform={`translate(${P(...startPt).join(' ')})`}>
              <PlayerArrow r={R + 1} deg={headingFrom((drawStep ?? firstOnFloor?.s)?.path)} />
            </g>
          )}

          {/* 展开图模式的节点：实机缩略图 + 序号，可点选跳转 */}
          {stepNodes.map((n) => {
            const active = n.i === currentStepIndex;
            const ring = active ? '#ffffff' : TONE_COLOR[n.tone];
            const clip = `flow-${loc.id}-${floor.id}-${n.i}`;
            return (
              <g
                key={n.i}
                transform={`translate(${n.x} ${n.y})`}
                className="cursor-pointer"
                onClick={() => {
                  setPlaying(false);
                  goToStep(n.i);
                }}
              >
                <title>{ui.stepLabel(n.i + 1, n.title)}</title>
                <circle r={nodeR + 5} fill={INK} />
                {n.shot ? (
                  <>
                    <defs>
                      <clipPath id={clip}>
                        <circle r={nodeR} />
                      </clipPath>
                    </defs>
                    <image
                      href={n.shot.src}
                      x={-nodeR}
                      y={-nodeR}
                      width={nodeR * 2}
                      height={nodeR * 2}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#${clip})`}
                    />
                  </>
                ) : (
                  <circle r={nodeR} fill={TONE_COLOR[n.tone]} />
                )}
                <circle r={nodeR} fill="none" stroke={ring} strokeWidth={active ? 4.5 : 3} />
                <g transform={`translate(${nodeR * 0.74} ${-nodeR * 0.74})`}>
                  <circle r={nodeR * 0.58} fill={INK} />
                  <circle r={nodeR * 0.46} fill={active ? '#ffffff' : TONE_COLOR[n.tone]} />
                  <text
                    textAnchor="middle"
                    dy="0.36em"
                    fontSize={nodeR * 0.62}
                    className="font-num"
                    fontWeight={800}
                    fill={INK}
                  >
                    {n.i + 1}
                  </text>
                </g>
              </g>
            );
          })}

          {photos.map((p) => (
            <g
              key={p.id}
              transform={`translate(${p.x} ${p.y})`}
              className="cursor-pointer"
              onClick={() => openShot(p.id)}
            >
              <title>{ui.photo(p.caption)}</title>
              <circle r={22} fill="transparent" />
              <PhotoMark r={R} />
            </g>
          ))}

          {labels.map((l) => {
            const s = styleOf.get(l.id)!;
            return (
              <g key={l.id} transform={`translate(${l.x} ${l.y})`} pointerEvents="none">
                <rect width={l.w} height={l.h} rx={4} fill={s.bg} stroke={INK} strokeWidth={2} />
                <text
                  x={l.w / 2}
                  y={l.h / 2}
                  dy="0.36em"
                  textAnchor="middle"
                  fontSize={l.size}
                  fontWeight={900}
                  fill={s.fg}
                >
                  {l.text}
                </text>
              </g>
            );
          })}
        </svg>
      )}

      <div className="pointer-events-none absolute inset-x-2 bottom-2 flex h-11 items-stretch gap-1.5 *:pointer-events-auto lg:inset-x-3 lg:bottom-3">
        {floors.length > 1 && (
          <div className="flex overflow-hidden rounded-md">
            {floors.map((f) => {
              const active = f.id === floor.id;
              return (
                <button
                  key={f.id}
                  onClick={() => selectFloor(f.id)}
                  aria-pressed={active}
                  className={`flex min-w-14 items-center justify-center gap-1.5 px-3 text-sm font-black lg:text-base ${
                    active ? 'bg-bone text-ink' : 'bg-panel text-mute hover:bg-line hover:text-bone'
                  }`}
                >
                  {step?.floor === f.id && !active && <span className="size-2 rounded-full bg-go" />}
                  {ui.floor(f.id)}
                </button>
              );
            })}
          </div>
        )}
        <span className="pointer-events-none! flex flex-1 items-stretch justify-center">
          {roomy && <MapLegend inline />}
        </span>
        {!roomy && <MapLegend inline={false} />}
        {(step || moved) && (
          <button
            onClick={() => (astray ? recenter() : setShowAll(true))}
            className={`whitespace-nowrap rounded-md px-3 text-sm font-black sm:px-4 lg:text-base ${
              astray ? 'bg-go text-ink' : 'bg-panel text-bone hover:bg-line'
            }`}
          >
            {!step ? ui.reset : astray ? ui.backToStep : ui.overview}
          </button>
        )}
        <div className="hidden overflow-hidden rounded-md sm:flex">
          <button onClick={() => zoomButton(1 / 1.4)} aria-label={ui.zoomOut} className="map-btn">
            <Minus className="size-5" />
          </button>
          <button onClick={() => zoomButton(1.4)} aria-label={ui.zoomIn} className="map-btn">
            <Plus className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

function headingFrom(path?: Pt[]): number {
  if (!path || path.length < 2) return 0;
  const [a, b] = path;
  return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
}
