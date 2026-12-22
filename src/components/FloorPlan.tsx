import React, { memo } from 'react';
import type { BlueprintZone, FloorData } from '../types/tactical';

type ZoneKind = BlueprintZone['kind'];

/** 色相跟随游戏内小地图（室内卡其、街道蓝灰、水面青、草地绿），方便和游戏对照 */
const ZONE_FILL: Record<ZoneKind, { lit: string; dim: string }> = {
  indoor: { lit: '#8d8163', dim: '#524c40' },
  restricted: { lit: '#957b58', dim: '#564a3d' },
  outdoor: { lit: '#5a6172', dim: '#373b48' },
  road: { lit: '#454b5b', dim: '#2a2d38' },
  water: { lit: '#23808f', dim: '#1b4e5a' },
  grass: { lit: '#557049', dim: '#35452f' },
};

interface FloorPlanProps {
  floor: FloorData;
  /** 这一步会经过的区域点亮，其余压暗；null = 全部点亮 */
  litZones: Set<string> | null;
}

/** 平面图底图，坐标为地图单位。独立 memo，镜头移动时不重绘 */
export const FloorPlan: React.FC<FloorPlanProps> = memo(({ floor, litZones }) => (
  <g>
    {floor.zones.map((z) => (
      <rect
        key={z.id}
        x={z.x}
        y={z.y}
        width={z.w}
        height={z.h}
        fill={ZONE_FILL[z.kind][!litZones || litZones.has(z.id) ? 'lit' : 'dim']}
        style={{ transition: 'fill 300ms' }}
      />
    ))}
    {floor.obstacles.map((o) => (
      <rect
        key={o.id}
        x={o.x}
        y={o.y}
        width={o.w}
        height={o.h}
        rx={o.kind === 'vehicle' ? 10 : 2}
        fill={o.kind === 'vehicle' ? '#2b3346' : '#15131b'}
        fillOpacity={o.kind === 'vehicle' ? 0.9 : o.kind === 'lane' ? 0.14 : 0.34}
        stroke="#15131b"
        strokeOpacity={0.6}
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
      />
    ))}
    {floor.walls.map(([x1, y1, x2, y2], i) => (
      <line
        key={i}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#0d0b12"
        strokeWidth={6}
        strokeLinecap="square"
        vectorEffect="non-scaling-stroke"
      />
    ))}
    {/* 门：在墙上开出亮口。上锁的门用橙色，提醒要开锁枪 */}
    {floor.doors.map((d, i) => (
      <line
        key={i}
        x1={d.x1}
        y1={d.y1}
        x2={d.x2}
        y2={d.y2}
        stroke={d.locked ? '#ff9d47' : '#f6f0e4'}
        strokeWidth={6}
        vectorEffect="non-scaling-stroke"
      />
    ))}
  </g>
));
