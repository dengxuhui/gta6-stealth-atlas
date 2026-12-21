import React from 'react';
import {
  ACTION_META,
  ROUTE_STYLE_META,
  type EnemyUnit,
  type FloorData,
  type TacticalLocation,
  type TacticalRoute,
} from '../types/tactical';
import type { MapLayerFlags } from '../store/useAtlasStore';
import { GtaPoiBlipSvg } from './GtaBlipIcon';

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

/** Authentic GTA 6 in-game radar palette sampled from gameplay minimaps */
const GTA_ZONE_FILL: Record<string, string> = {
  indoor: '#b5a884', // Warm khaki/sand walkable interior
  restricted: '#a59373', // Slightly darker tan for safe/boss/lab rooms
  outdoor: '#485060', // Concrete yard / rooftop
  road: '#2e3442', // Asphalt street / parking lot
  water: '#2b95a3', // Leonida coastal turquoise water
  grass: '#51724c', // Coastal grass / beach scrub
};

const GTA_ZONE_TEXT: Record<string, string> = {
  indoor: '#1e2430',
  restricted: '#1e2430',
  outdoor: '#e2e8f0',
  road: '#cbd5e1',
  water: '#ecfeff',
  grass: '#ecfdf5',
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

  const routeColor = route ? ROUTE_STYLE_META[route.style].color : '#2de2e6';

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
      className={`w-full h-full select-none rounded-sm border border-white/15 shadow-2xl shadow-black/70 ${
        interactiveCursor ? 'cursor-crosshair' : 'cursor-grab active:cursor-grabbing'
      }`}
      onClick={handleSvgClick}
    >
      <defs>
        <pattern id="gta-radar-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        </pattern>
        <pattern
          id="restricted-hatch"
          width="10"
          height="10"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="rgba(185, 28, 28, 0.14)" strokeWidth="3" />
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
          <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(255,255,255,0.45)" />
        </marker>
      </defs>

      {/* GTA 6 Interior Radar Dark Slate Void */}
      <rect width={floor.width} height={floor.height} fill="#1a2130" />
      <rect width={floor.width} height={floor.height} fill="url(#gta-radar-grid)" />

      {/* Layer 1: Map Zones */}
      <g>
        {floor.zones.map((z) => (
          <g key={z.id}>
            <rect
              x={z.x}
              y={z.y}
              width={z.w}
              height={z.h}
              rx={2}
              fill={GTA_ZONE_FILL[z.kind] ?? '#485060'}
              stroke="rgba(17, 22, 31, 0.45)"
              strokeWidth={1.2}
            />
            {z.kind === 'restricted' && (
              <rect x={z.x} y={z.y} width={z.w} height={z.h} fill="url(#restricted-hatch)" />
            )}
            {layers.labels && (
              <text
                x={z.x + 10}
                y={z.y + 19}
                fill={GTA_ZONE_TEXT[z.kind] ?? '#e2e8f0'}
                fillOpacity={0.85}
                fontSize={11.5}
                fontWeight={700}
                letterSpacing="0.02em"
              >
                {z.label}
              </text>
            )}
          </g>
        ))}
      </g>

      {/* Layer 2: Obstacles, Cover, Vehicles & Props */}
      <g>
        {floor.obstacles.map((o) => {
          const isVehicle = o.kind === 'vehicle';
          const isLane = o.kind === 'lane';
          const isContainer = o.kind === 'container';
          return (
            <g key={o.id}>
              <rect
                x={o.x}
                y={o.y}
                width={o.w}
                height={o.h}
                rx={isVehicle ? 7 : 2}
                fill={
                  isVehicle
                    ? '#ea580c'
                    : isLane
                      ? 'rgba(20, 25, 34, 0.14)'
                      : isContainer
                        ? '#334155'
                        : '#6b6352'
                }
                fillOpacity={isVehicle ? 0.82 : 0.85}
                stroke={isVehicle ? '#fed7aa' : '#141922'}
                strokeWidth={1.6}
              />
              {o.label && layers.labels && (
                <text
                  x={o.x + o.w / 2}
                  y={o.y + o.h / 2 + 3.5}
                  textAnchor="middle"
                  fill={isLane ? '#1e2430' : '#f8fafc'}
                  fontSize={9.8}
                  fontWeight={700}
                >
                  {o.label}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Layer 3: Crisp GTA Interior Structural Walls & Doorways */}
      <g>
        {floor.walls.map(([x1, y1, x2, y2], idx) => (
          <line
            key={`w-${idx}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#11161f"
            strokeWidth={4.5}
            strokeLinecap="square"
          />
        ))}
        {floor.doors.map((d, idx) => (
          <g key={`d-${idx}`}>
            <line
              x1={d.x1}
              y1={d.y1}
              x2={d.x2}
              y2={d.y2}
              stroke="#11161f"
              strokeWidth={6.5}
              strokeLinecap="round"
            />
            <line
              x1={d.x1}
              y1={d.y1}
              x2={d.x2}
              y2={d.y2}
              stroke={d.locked ? '#ffcb47' : '#ffffff'}
              strokeWidth={3.2}
              strokeDasharray={d.locked ? '5 3' : undefined}
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

      {/* Layer 4: Enemy GTA Vision Cones & Patrol Lines */}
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
                  stroke="#ffcb47"
                  strokeOpacity={0.75}
                  strokeWidth={2}
                  strokeDasharray="5 4"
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
                  fill={isTargeted ? 'rgba(239, 68, 68, 0.34)' : 'rgba(220, 38, 38, 0.18)'}
                  stroke={isTargeted ? 'rgba(255, 62, 138, 0.85)' : 'rgba(239, 68, 68, 0.5)'}
                  strokeWidth={1.3}
                />
              )}
            </g>
          );
        })}
      </g>

      {/* Layer 5: Route Paths (GTA GPS Waypoint Style) */}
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
                {/* Dark outline under GPS line for high contrast over khaki interior */}
                <polyline
                  points={pointsStr}
                  fill="none"
                  stroke="#0b0f18"
                  strokeOpacity={isActive ? 0.85 : isOverview ? 0.65 : 0.35}
                  strokeWidth={isActive ? 8.5 : 5.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Main GTA GPS route stroke */}
                <polyline
                  points={pointsStr}
                  fill="none"
                  stroke={isActive || isOverview ? routeColor : isPast ? '#94a3b8' : '#64748b'}
                  strokeOpacity={isActive ? 1 : isOverview ? 0.92 : isPast ? 0.55 : 0.45}
                  strokeWidth={isActive ? 4.2 : 2.8}
                  strokeDasharray={isActive ? '11 6' : isPast ? '4 4' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={isActive ? 'animate-route-flow' : undefined}
                  markerEnd={isActive || isOverview ? 'url(#arrow-active)' : 'url(#arrow-dim)'}
                />

                {/* Step Number Node */}
                <g transform={`translate(${endPt[0]}, ${endPt[1]})`}>
                  {isActive && (
                    <circle
                      r={19}
                      fill="none"
                      stroke={routeColor}
                      strokeWidth={2.5}
                      className="animate-tactical-pulse"
                    />
                  )}
                  <circle
                    r={12.5}
                    fill={isActive ? routeColor : isPast ? '#334155' : '#11161f'}
                    stroke={isActive ? '#ffffff' : isPast ? '#94a3b8' : routeColor}
                    strokeWidth={2.2}
                  />
                  <text
                    textAnchor="middle"
                    y={4.2}
                    fill={isActive ? '#0b0f18' : '#ffffff'}
                    fontSize={11.5}
                    fontWeight={900}
                  >
                    {s.step}
                  </text>
                </g>

                {/* Classic GTA Player Arrow Blip at Step 1 Start */}
                {idx === 0 && (
                  <g transform={`translate(${startPt[0]}, ${startPt[1]})`}>
                    <circle r={11} fill="#11161f" stroke="#ffffff" strokeWidth={2.2} />
                    <polygon points="0,-6 5,5 0,2 -5,5" fill="#ffffff" />
                    <text
                      y={-15}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize={10.5}
                      fontWeight={800}
                      style={{ textShadow: '0 1px 4px #000' }}
                    >
                      潜入起点
                    </text>
                  </g>
                )}

                {/* Active Action Floating HUD Tag */}
                {isActive && (
                  <g transform={`translate(${endPt[0]}, ${endPt[1] - 25})`}>
                    <rect
                      x={-52}
                      y={-12}
                      width={104}
                      height={21}
                      rx={3}
                      fill="rgba(11, 15, 24, 0.94)"
                      stroke={actionInfo.color}
                      strokeWidth={1.5}
                    />
                    <text
                      textAnchor="middle"
                      y={2.5}
                      fill="#ffffff"
                      fontSize={10.5}
                      fontWeight={700}
                    >
                      {actionInfo.icon} {actionInfo.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {hiddenBodyLinks.map((lnk, idx) => (
            <line
              key={`hide-${idx}`}
              x1={lnk.from[0]}
              y1={lnk.from[1]}
              x2={lnk.to[0]}
              y2={lnk.to[1]}
              stroke="#e2e8f0"
              strokeWidth={2.2}
              strokeDasharray="3 3"
              markerEnd="url(#arrow-dim)"
            />
          ))}
        </g>
      )}

      {/* Layer 6: Authentic GTA Radar POI Blips */}
      {layers.pois && (
        <g>
          {floorPois.map((poi) => (
            <g key={poi.id} transform={`translate(${poi.x}, ${poi.y})`}>
              <GtaPoiBlipSvg type={poi.type} />
              {layers.labels && (
                <text
                  y={25}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize={10}
                  fontWeight={700}
                  style={{ textShadow: '0 1px 3px #000, 0 0 6px #000' }}
                >
                  {poi.label}
                </text>
              )}
            </g>
          ))}
        </g>
      )}

      {/* Layer 7: GTA Radar Enemy Blips */}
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
                  stroke="#ff2e93"
                  strokeWidth={2.5}
                  className="animate-tactical-pulse"
                />
              )}
              {isSelected && (
                <circle r={16} fill="none" stroke="#ffcb47" strokeWidth={2} strokeDasharray="3 2" />
              )}

              {isEliminated ? (
                <g opacity={0.65}>
                  <circle r={8.5} fill="#11161f" stroke="#94a3b8" strokeWidth={1.6} />
                  <path d="M -4 -4 L 4 4 M 4 -4 L -4 4" stroke="#ef4444" strokeWidth={2.2} />
                </g>
              ) : (
                <>
                  {/* GTA-style red enemy dot with crisp black outer ring */}
                  <circle
                    r={enemy.role === 'lieutenant' ? 11.5 : 9.5}
                    fill={enemy.role === 'lieutenant' ? '#b91c1c' : '#e53935'}
                    stroke="#0b0f18"
                    strokeWidth={2.4}
                  />
                  {enemy.role === 'lieutenant' && (
                    <polygon points="0,-5.5 1.8,-1.5 5.5,-1.5 2.5,1 3.5,5 0,2.5 -3.5,5 -2.5,1 -5.5,-1.5 -1.8,-1.5" fill="#ffcb47" />
                  )}
                  {/* Facing direction tick */}
                  <line
                    x1={0}
                    y1={0}
                    x2={Math.cos((enemy.facingDeg * Math.PI) / 180) * 14}
                    y2={Math.sin((enemy.facingDeg * Math.PI) / 180) * 14}
                    stroke="#ffffff"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                  />
                  {enemy.hasRadio && (
                    <circle cx={9} cy={-9} r={4.5} fill="#ffcb47" stroke="#0b0f18" strokeWidth={1.4} />
                  )}
                </>
              )}

              {layers.labels && (
                <text
                  y={-15}
                  textAnchor="middle"
                  fill={isEliminated ? '#94a3b8' : isTargeted ? '#ffcb47' : '#ffffff'}
                  fontSize={10}
                  fontWeight={700}
                  style={{ textShadow: '0 1px 3px #000, 0 0 6px #000' }}
                >
                  {enemy.label}
                  {enemy.hasRadio && !isEliminated ? ' 📻' : ''}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Authentic GTA North Compass Blip (top-right corner) */}
      <g transform={`translate(${floor.width - 36}, 34)`}>
        <circle r={14} fill="#11161f" stroke="#ffffff" strokeWidth={1.8} />
        <text
          textAnchor="middle"
          y={5}
          fill="#ffffff"
          fontSize={13}
          fontWeight={900}
          fontFamily="Oswald, Impact, sans-serif"
        >
          N
        </text>
      </g>
    </svg>
  );
};
