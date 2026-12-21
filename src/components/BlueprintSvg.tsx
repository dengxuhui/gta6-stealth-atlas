import React from 'react';
import {
  ACTION_META,
  ROUTE_STYLE_META,
  type EnemyUnit,
  type FloorData,
  type PoiMarker,
  type TacticalLocation,
  type TacticalRoute,
} from '../types/tactical';
import type { MapLayerFlags } from '../store/useAtlasStore';

interface BlueprintSvgProps {
  location: TacticalLocation;
  floor: FloorData;
  route?: TacticalRoute;
  currentStepIndex: number; // -1 = overview
  layers: MapLayerFlags;
  onSelectStep?: (stepIndex: number) => void;
  onCanvasClick?: (x: number, y: number) => void;
  onEnemyClick?: (enemy: EnemyUnit) => void;
  selectedEnemyId?: string | null;
  interactiveCursor?: boolean;
}

function describeFovSector(
  cx: number,
  cy: number,
  radius: number,
  facingDeg: number,
  fovDeg: number
): string {
  const startRad = ((facingDeg - fovDeg / 2) * Math.PI) / 180;
  const endRad = ((facingDeg + fovDeg / 2) * Math.PI) / 180;
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(endRad);
  const y2 = cy + radius * Math.sin(endRad);
  const largeArcFlag = fovDeg > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z`;
}

const ZONE_FILL: Record<string, string> = {
  indoor: 'rgba(30, 41, 59, 0.72)',
  outdoor: 'rgba(15, 23, 42, 0.55)',
  restricted: 'rgba(127, 29, 29, 0.22)',
  water: 'rgba(14, 116, 144, 0.28)',
  road: 'rgba(51, 65, 85, 0.32)',
  grass: 'rgba(20, 83, 45, 0.32)',
};

const POI_STYLE: Record<PoiMarker['type'], { bg: string; border: string; glyph: string }> = {
  entry: { bg: '#0284c7', border: '#7dd3fc', glyph: '入' },
  entry_lockpick: { bg: '#d97706', border: '#fcd34d', glyph: '撬' },
  safe: { bg: '#059669', border: '#6ee7b7', glyph: '箱' },
  camera: { bg: '#e11d48', border: '#fda4af', glyph: '摄' },
  security_panel: { bg: '#db2777', border: '#f9a8d4', glyph: '控' },
  loot_weapon: { bg: '#ca8a04', border: '#fde047', glyph: '武' },
  loot_valuable: { bg: '#7c3aed', border: '#c4b5fd', glyph: '宝' },
  body_hide: { bg: '#475569', border: '#cbd5e1', glyph: '藏' },
  stairs: { bg: '#0d9488', border: '#5eead4', glyph: '梯' },
  vehicle_extract: { bg: '#16a34a', border: '#86efac', glyph: '车' },
};

export const BlueprintSvg: React.FC<BlueprintSvgProps> = ({
  location,
  floor,
  route,
  currentStepIndex,
  layers,
  onSelectStep,
  onCanvasClick,
  onEnemyClick,
  selectedEnemyId,
  interactiveCursor = false,
}) => {
  const floorPois = location.pois.filter((p) => p.floor === floor.id);
  const floorEnemies = location.enemies.filter((e) => e.floor === floor.id);

  // Compute enemy state based on currentStepIndex
  const eliminatedBefore = new Set<string>();
  const targetedNow = new Set<string>();
  const hiddenBodyLinks: { from: [number, number]; to: [number, number] }[] = [];

  if (route && currentStepIndex >= 0) {
    route.steps.forEach((s, idx) => {
      if (idx < currentStepIndex && s.targetEnemyIds) {
        s.targetEnemyIds.forEach((id) => eliminatedBefore.add(id));
      }
      if (idx === currentStepIndex && s.targetEnemyIds) {
        s.targetEnemyIds.forEach((id) => targetedNow.add(id));
        if (s.hideBodyAt) {
          const hidePoi = location.pois.find((p) => p.id === s.hideBodyAt && p.floor === floor.id);
          const firstTarget = floorEnemies.find((e) => s.targetEnemyIds?.includes(e.id));
          if (hidePoi && firstTarget) {
            hiddenBodyLinks.push({
              from: [firstTarget.x, firstTarget.y],
              to: [hidePoi.x, hidePoi.y],
            });
          }
        }
      }
    });
  }

  const routeColor = route ? ROUTE_STYLE_META[route.style].color : '#22d3ee';

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onCanvasClick) return;
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * floor.width);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * floor.height);
    onCanvasClick(x, y);
  };

  return (
    <svg
      viewBox={`0 0 ${floor.width} ${floor.height}`}
      className={`w-full h-full select-none ${interactiveCursor ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'}`}
      onClick={handleSvgClick}
    >
      <defs>
        {/* Subtle blueprint grid pattern */}
        <pattern id="bp-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(56,189,248,0.07)" strokeWidth="1" />
        </pattern>
        <marker
          id="arrow-active"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={routeColor} />
        </marker>
        <marker
          id="arrow-dim"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5"
          markerHeight="5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(148,163,184,0.55)" />
        </marker>
        <radialGradient id="fov-grad" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="rgba(56, 189, 248, 0.34)" />
          <stop offset="100%" stopColor="rgba(56, 189, 248, 0.04)" />
        </radialGradient>
        <radialGradient id="fov-alert-grad" cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="rgba(244, 63, 94, 0.42)" />
          <stop offset="100%" stopColor="rgba(244, 63, 94, 0.05)" />
        </radialGradient>
      </defs>

      {/* Canvas base */}
      <rect width={floor.width} height={floor.height} fill="#080d18" />
      <rect width={floor.width} height={floor.height} fill="url(#bp-grid)" />

      {/* Layer 1: Zones */}
      <g>
        {floor.zones.map((z) => (
          <g key={z.id}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx={4}
              fill={ZONE_FILL[z.kind] ?? 'rgba(30,41,59,0.5)'}
              stroke="rgba(148,163,184,0.16)"
              strokeWidth={1}
            />
            {layers.labels && (
              <text
                x={z.x + 12}
                y={z.y + 22}
                fill="rgba(148, 163, 184, 0.72)"
                fontSize={12}
                fontWeight={600}
                letterSpacing="0.04em"
              >
                {z.label}
              </text>
            )}
          </g>
        ))}
      </g>

      {/* Layer 2: Obstacles & Tactical Furniture */}
      <g>
        {floor.obstacles.map((o) => {
          const isVehicle = o.kind === 'vehicle';
          const isLane = o.kind === 'lane';
          return (
            <g key={o.id}>
              <rect
                x={o.x}
                y={o.y}
                width={o.w}
                height={o.h}
                rx={isVehicle ? 8 : 3}
                fill={
                  isVehicle
                    ? 'rgba(234, 88, 12, 0.25)'
                    : isLane
                      ? 'rgba(56, 189, 248, 0.09)'
                      : 'rgba(51, 65, 85, 0.65)'
                }
                stroke={
                  isVehicle
                    ? 'rgba(251, 146, 60, 0.8)'
                    : isLane
                      ? 'rgba(56, 189, 248, 0.25)'
                      : 'rgba(100, 116, 139, 0.65)'
                }
                strokeWidth={1.5}
              />
              {o.label && layers.labels && (
                <text
                  x={o.x + o.w / 2}
                  y={o.y + o.h / 2 + 4}
                  textAnchor="middle"
                  fill="rgba(226, 232, 240, 0.72)"
                  fontSize={10.5}
                  fontWeight={500}
                >
                  {o.label}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Layer 3: Architectural Walls & Doors */}
      <g>
        {floor.walls.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`w-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#38bdf8"
            strokeOpacity={0.7}
            strokeWidth={3.5}
            strokeLinecap="square"
          />
        ))}
        {floor.doors.map((d, idx) => (
          <line
            key={`d-${idx}`}
            x1={d.x1}
            y1={d.y1}
            x2={d.x2}
            y2={d.y2}
            stroke={d.locked ? '#f59e0b' : '#22d3ee'}
            strokeWidth={5}
            strokeDasharray={d.locked ? '5 3' : undefined}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* Layer 4: Enemy FOV Cones & Patrol Paths */}
      <g>
        {floorEnemies.map((enemy) => {
          const isEliminated = eliminatedBefore.has(enemy.id);
          const isTargeted = targetedNow.has(enemy.id);
          if (isEliminated) return null;

          return (
            <g key={`env-${enemy.id}`}>
              {layers.patrol && enemy.patrolPath && enemy.patrolPath.length >= 2 && (
                <polyline
                  points={enemy.patrolPath.map((p) => p.join(',')).join(' ')}
                  fill="none"
                  stroke="rgba(251, 191, 36, 0.45)"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                />
              )}
              {layers.fov && (
                <path
                  d={describeFovSector(
                    enemy.x,
                    enemy.y,
                    enemy.fovRadius,
                    enemy.facingDeg,
                    enemy.fovDeg
                  )}
                  fill={isTargeted ? 'rgba(244, 63, 94, 0.25)' : 'rgba(56, 189, 248, 0.16)'}
                  stroke={isTargeted ? 'rgba(244, 63, 94, 0.7)' : 'rgba(56, 189, 248, 0.38)'}
                  strokeWidth={1.2}
                />
              )}
            </g>
          );
        })}
      </g>

      {/* Layer 5: Route Paths */}
      {route && (
        <g>
          {route.steps.map((s, idx) => {
            if (s.floor !== floor.id || s.path.length < 2) return null;
            const isOverview = currentStepIndex === -1;
            const isActive = idx === currentStepIndex;
            const isPast = currentStepIndex >= 0 && idx < currentStepIndex;

            if (!isOverview && !isActive && !layers.allPaths) return null;

            const pointsStr = s.path.map((p) => p.join(',')).join(' ');
            const startPt = s.path[0];
            const endPt = s.path[s.path.length - 1];
            const actionInfo = ACTION_META[s.action];

            return (
              <g
                key={`step-path-${s.step}`}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectStep?.(idx);
                }}
              >
                {/* Glow under active path */}
                {(isActive || isOverview) && (
                  <polyline
                    points={pointsStr}
                    fill="none"
                    stroke={routeColor}
                    strokeOpacity={isActive ? 0.3 : 0.14}
                    strokeWidth={isActive ? 10 : 6}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
                {/* Main path line */}
                <polyline
                  points={pointsStr}
                  fill="none"
                  stroke={isActive || isOverview ? routeColor : isPast ? '#64748b' : '#475569'}
                  strokeOpacity={isActive ? 1 : isOverview ? 0.85 : isPast ? 0.45 : 0.3}
                  strokeWidth={isActive ? 3.5 : 2.2}
                  strokeDasharray={isActive ? '10 6' : isPast ? '4 4' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isActive ? 'animate-route-flow' : undefined}
                  markerEnd={isActive || isOverview ? 'url(#arrow-active)' : 'url(#arrow-dim)'}
                />
                {/* Step Number Badge at end or midpoint */}
                <g transform={`translate(${endPt[0]}, ${endPt[1]})`}>
                  {isActive && (
                    <circle
                      r={17}
                      fill="none"
                      stroke={routeColor}
                      strokeWidth={2}
                      className="animate-tactical-pulse"
                    />
                  )}
                  <circle
                    r={12}
                    fill={isActive ? routeColor : isPast ? '#334155' : '#0f172a'}
                    stroke={isActive ? '#ffffff' : isPast ? '#64748b' : routeColor}
                    strokeWidth={2}
                  />
                  <text
                    textAnchor="middle"
                    y={4}
                    fill={isActive ? '#090d16' : '#f8fafc'}
                    fontSize={11}
                    fontWeight={800}
                  >
                    {s.step}
                  </text>
                </g>
                {/* Start marker for step 1 */}
                {idx === 0 && (
                  <g transform={`translate(${startPt[0]}, ${startPt[1]})`}>
                    <circle r={7} fill="#38bdf8" stroke="#0f172a" strokeWidth={2} />
                    <text y={-12} textAnchor="middle" fill="#7dd3fc" fontSize={10} fontWeight={700}>
                      起点
                    </text>
                  </g>
                )}
                {/* Active Action Floating Pill */}
                {isActive && (
                  <g transform={`translate(${endPt[0]}, ${endPt[1] - 24})`}>
                    <rect
                      x={-48}
                      y={-12}
                      width={96}
                      height={20}
                      rx={10}
                      fill="rgba(9, 13, 22, 0.92)"
                      stroke={actionInfo.color}
                      strokeWidth={1.2}
                    />
                    <text
                      textAnchor="middle"
                      y={2}
                      fill="#f8fafc"
                      fontSize={10}
                      fontWeight={700}
                    >
                      {actionInfo.icon} {actionInfo.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Body-hide dashed link */}
          {hiddenBodyLinks.map((lnk, idx) => (
            <line
              key={`hide-${idx}`}
              x1={lnk.from[0]}
              y1={lnk.from[1]}
              x2={lnk.to[0]}
              y2={lnk.to[1]}
              stroke="#94a3b8"
              strokeWidth={2}
              strokeDasharray="3 3"
              markerEnd="url(#arrow-dim)"
            />
          ))}
        </g>
      )}

      {/* Layer 6: POI Markers */}
      {layers.pois && (
        <g>
          {floorPois.map((poi) => {
            const st = POI_STYLE[poi.type];
            return (
              <g key={poi.id} transform={`translate(${poi.x}, ${poi.y})`}>
                <rect
                  x={-11}
                  y={-11}
                  width={22}
                  height={22}
                  rx={5}
                  fill={st.bg}
                  stroke={st.border}
                  strokeWidth={1.6}
                />
                <text
                  textAnchor="middle"
                  y={4}
                  fill="#ffffff"
                  fontSize={11}
                  fontWeight={800}
                >
                  {st.glyph}
                </text>
                {layers.labels && (
                  <text
                    y={23}
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize={10}
                    fontWeight={600}
                    style={{ textShadow: '0 1px 4px #000' }}
                  >
                    {poi.label}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      )}

      {/* Layer 7: Enemy Units */}
      <g>
        {floorEnemies.map((enemy) => {
          const isEliminated = eliminatedBefore.has(enemy.id);
          const isTargeted = targetedNow.has(enemy.id);
          const isSelected = selectedEnemyId === enemy.id;

          return (
            <g
              key={enemy.id}
              transform={`translate(${enemy.x}, ${enemy.y})`}
              className={onEnemyClick ? 'cursor-pointer' : undefined}
              onClick={(e) => {
                if (!onEnemyClick) return;
                e.stopPropagation();
                onEnemyClick(enemy);
              }}
            >
              {isTargeted && !isEliminated && (
                <circle
                  r={18}
                  fill="none"
                  stroke="#f43f5e"
                  strokeWidth={2.2}
                  className="animate-tactical-pulse"
                />
              )}
              {isSelected && (
                <circle r={16} fill="none" stroke="#facc15" strokeWidth={2} strokeDasharray="3 2" />
              )}

              {isEliminated ? (
                <g opacity={0.45}>
                  <circle r={9} fill="#1e293b" stroke="#64748b" strokeWidth={1.5} />
                  <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#94a3b8" strokeWidth={2} />
                </g>
              ) : (
                <>
                  <circle
                    r={10}
                    fill={
                      enemy.role === 'lieutenant'
                        ? '#991b1b'
                        : isTargeted
                          ? '#e11d48'
                          : '#dc2626'
                    }
                    stroke={isTargeted ? '#ffffff' : '#fecaca'}
                    strokeWidth={isTargeted ? 2.2 : 1.5}
                  />
                  {/* Facing direction notch */}
                  <line
                    x1={0}
                    y1={0}
                    x2={Math.cos((enemy.facingDeg * Math.PI) / 180) * 14}
                    y2={Math.sin((enemy.facingDeg * Math.PI) / 180) * 14}
                    stroke="#ffffff"
                    strokeWidth={2}
                    strokeLinecap="round"
                  />
                  {enemy.hasRadio && (
                    <circle cx={9} cy={-9} r={4.5} fill="#f59e0b" stroke="#090d16" strokeWidth={1} />
                  )}
                </>
              )}

              {layers.labels && (
                <text
                  y={-15}
                  textAnchor="middle"
                  fill={isEliminated ? '#64748b' : isTargeted ? '#fda4af' : '#fca5a5'}
                  fontSize={10}
                  fontWeight={700}
                  style={{ textShadow: '0 1px 4px #000' }}
                >
                  {enemy.label}
                  {enemy.hasRadio && !isEliminated ? ' 📻' : ''}
                </text>
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};
