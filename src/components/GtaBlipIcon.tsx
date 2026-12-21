import React from 'react';
import type { PoiType } from '../types/tactical';

/**
 * Authentic GTA radar blip icons modeled directly after GTA V / GTA VI in-game HUD blips:
 * thick dark outer ring, crisp high-contrast silhouette, instant legibility at any zoom.
 */
export const GtaPoiBlipSvg: React.FC<{ type: PoiType }> = ({ type }) => {
  switch (type) {
    case 'safe':
      // Classic GTA Green Cash / Safe Blip
      return (
        <g>
          <circle r={13} fill="#11161f" stroke="#5ec768" strokeWidth={2.2} />
          <rect x={-6.5} y={-5.5} width={13} height={11} rx={1.5} fill="#5ec768" />
          <circle cx={0} cy={0} r={2.6} fill="#11161f" />
          <circle cx={0} cy={0} r={1} fill="#5ec768" />
          <line x1={-4.5} y1={-5.5} x2={-4.5} y2={5.5} stroke="#11161f" strokeWidth={1.2} />
        </g>
      );

    case 'loot_weapon':
      // Classic GTA Ammu-Nation / Unique Weapon Pistol Blip
      return (
        <g>
          <circle r={13} fill="#11161f" stroke="#fbbf24" strokeWidth={2.2} />
          <path
            d="M -7 -2.5 L 6 -2.5 L 7 -0.5 L 2 -0.5 L 0.5 5.5 L -2.5 5.5 L -1.5 0.5 L -4.5 0.5 L -7 2 Z"
            fill="#fbbf24"
          />
        </g>
      );

    case 'loot_valuable':
      // Classic GTA Contraband / High-Value Loot Blip (Diamond / Pill)
      return (
        <g>
          <circle r={13} fill="#11161f" stroke="#e879f9" strokeWidth={2.2} />
          <polygon points="0,-7 6.5,-1 0,7 -6.5,-1" fill="#e879f9" />
          <polyline points="-6.5,-1 6.5,-1" stroke="#11161f" strokeWidth={1.2} />
        </g>
      );

    case 'vehicle_extract':
      // Classic GTA Personal / Getaway Vehicle Blip
      return (
        <g>
          <circle r={13} fill="#11161f" stroke="#2de2e6" strokeWidth={2.2} />
          <path
            d="M -7 2 L -6 -2.5 L -3.5 -5 L 3.5 -5 L 6 -2.5 L 7 2 L 7 4.5 L 5 4.5 L 5 3 L -5 3 L -5 4.5 L -7 4.5 Z"
            fill="#2de2e6"
          />
          <rect x={-4} y={-3.5} width={8} height={2.5} rx={0.5} fill="#11161f" />
        </g>
      );

    case 'camera':
      // Classic GTA CCTV Security Camera Blip
      return (
        <g>
          <circle r={12} fill="#11161f" stroke="#ff3e8a" strokeWidth={2} />
          <path d="M -6 -3 L 3 -3 L 5 1 L -6 1 Z" fill="#ff3e8a" />
          <path d="M 3 -2 L 7 -4 L 7 2 L 3 0 Z" fill="#ff3e8a" />
          <line x1={-3} y1={1} x2={-5} y2={5.5} stroke="#ff3e8a" strokeWidth={1.8} />
        </g>
      );

    case 'security_panel':
      // Classic GTA Hack / Terminal Blip
      return (
        <g>
          <circle r={12} fill="#11161f" stroke="#ff3e8a" strokeWidth={2} />
          <rect x={-6} y={-5} width={12} height={8} rx={1} fill="none" stroke="#ff3e8a" strokeWidth={1.8} />
          <path d="M -3 -1 L -1 1 L 3 -3" fill="none" stroke="#ff3e8a" strokeWidth={1.6} />
          <line x1={-3} y1={5.5} x2={3} y2={5.5} stroke="#ff3e8a" strokeWidth={1.8} />
        </g>
      );

    case 'stairs':
      // Classic GTA Interior Stairs / Floor Transition Blip
      return (
        <g>
          <circle r={12} fill="#11161f" stroke="#f8fafc" strokeWidth={2} />
          <path
            d="M -6 5 L -6 2 L -2 2 L -2 -2 L 2 -2 L 2 -5 L 6 -5"
            fill="none"
            stroke="#f8fafc"
            strokeWidth={2}
            strokeLinecap="square"
          />
        </g>
      );

    case 'entry_lockpick':
      // Classic GTA Key / Lockpick Entry Blip
      return (
        <g>
          <circle r={12.5} fill="#11161f" stroke="#ffcb47" strokeWidth={2.2} />
          <circle cx={-3} cy={0} r={3} fill="none" stroke="#ffcb47" strokeWidth={1.8} />
          <path d="M 0 0 L 7 0 M 4 0 L 4 3 M 6.5 0 L 6.5 2.5" stroke="#ffcb47" strokeWidth={1.8} />
        </g>
      );

    case 'body_hide':
      // Stealth Hide / Dumpster Blip
      return (
        <g>
          <circle r={11.5} fill="#11161f" stroke="#94a3b8" strokeWidth={1.8} />
          <rect x={-5} y={-3} width={10} height={7} rx={1} fill="#94a3b8" />
          <line x1={-6} y1={-4.5} x2={6} y2={-4.5} stroke="#94a3b8" strokeWidth={1.8} />
        </g>
      );

    case 'entry':
    default:
      // Classic GTA Infiltration Arrow Blip
      return (
        <g>
          <circle r={12.5} fill="#11161f" stroke="#2de2e6" strokeWidth={2.2} />
          <polygon points="0,-6 5.5,5 0,2.5 -5.5,5" fill="#2de2e6" />
        </g>
      );
  }
};

/** Small inline HTML GTA Blip badge for Legend & Cards */
export const GtaLegendBlip: React.FC<{ type: PoiType; size?: number }> = ({ type, size = 20 }) => (
  <svg width={size} height={size} viewBox="-15 -15 30 30" className="shrink-0">
    <GtaPoiBlipSvg type={type} />
  </svg>
);
