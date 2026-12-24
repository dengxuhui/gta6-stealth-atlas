import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { shotsFor, type Shot } from '../data/shots';
import { selectCurrent, useAtlasStore } from '../store/useAtlasStore';
import { TONE_COLOR } from '../types/tactical';
import { useI18n } from '../i18n';

/** 截图加一个圈。圈用双层描边，亮底暗底都看得见 */
export const MarkedShot: React.FC<{ shot: Shot; className?: string }> = ({ shot, className = '' }) => {
  const [x, y, w, h] = shot.mark;
  return (
    <span className={`relative block aspect-video overflow-hidden bg-void ${className}`}>
      <img src={shot.src} alt="" width={854} height={480} draggable={false} className="block size-full" />
      <span
        className="absolute rounded-md border-[3px]"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: `${w}%`,
          height: `${h}%`,
          borderColor: TONE_COLOR[shot.tone],
          boxShadow: '0 0 0 2px #15131b, inset 0 0 0 2px #15131b',
        }}
      />
    </span>
  );
};

/** 地图上的当前步骤实机画面：不点开也能直接看，点一下放大，多张可原地翻页 */
export const MapShotCard: React.FC<{ routeId: string; index: number }> = ({ routeId, index }) => {
  const openShot = useAtlasStore((s) => s.openShot);
  const { ui, t } = useI18n();
  const shots = shotsFor(routeId, index);
  const stepKey = `${routeId}|${index}`;
  const [pick, setPick] = useState({ key: stepKey, i: 0 });

  if (shots.length === 0) return null;
  const at = Math.min(pick.key === stepKey ? pick.i : 0, shots.length - 1);
  const shot = shots[at];
  const many = shots.length > 1;
  const flip = (d: 1 | -1) => setPick({ key: stepKey, i: (at + d + shots.length) % shots.length });

  return (
    <div className="pointer-events-none absolute left-2 top-2 z-[5] w-[min(44vw,180px)] sm:w-[min(34vw,220px)] lg:left-3 lg:top-3 lg:w-[min(22vw,260px)] short:w-[132px]">
      <div className="pointer-events-auto overflow-hidden rounded-lg border-2 border-line bg-ink/95 shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
        <button
          onClick={() => openShot(shot.id)}
          aria-label={ui.enlarge(t(shot.caption))}
          className="block w-full text-left hover:brightness-110"
        >
          <MarkedShot shot={shot} />
        </button>
        <div className="flex items-center gap-1.5 px-2 py-1.5">
          <p className="line-clamp-2 min-w-0 flex-1 text-xs font-bold leading-snug text-bone lg:text-sm">
            {t(shot.caption)}
          </p>
          {many && (
            <span className="flex shrink-0 items-center gap-0.5">
              <button
                onClick={() => flip(-1)}
                aria-label={ui.prevShot}
                className="flex size-6 items-center justify-center rounded-md text-mute hover:bg-panel hover:text-bone"
              >
                <ChevronLeft className="size-4" strokeWidth={3} />
              </button>
              <span className="font-num text-xs font-extrabold text-mute">
                {at + 1}/{shots.length}
              </span>
              <button
                onClick={() => flip(1)}
                aria-label={ui.nextShot}
                className="flex size-6 items-center justify-center rounded-md text-mute hover:bg-panel hover:text-bone"
              >
                <ChevronRight className="size-4" strokeWidth={3} />
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

/** 步骤里的「认准这里」：多张时两列排开，按遇到的先后编号 */
export const StepShots: React.FC<{ routeId: string; index: number }> = ({ routeId, index }) => {
  const openShot = useAtlasStore((s) => s.openShot);
  const { ui, t } = useI18n();
  const shots = shotsFor(routeId, index);

  // 下一步的图先下载好，切过去就能看
  useEffect(() => {
    for (const s of shotsFor(routeId, index + 1)) new Image().src = s.src;
  }, [routeId, index]);

  if (shots.length === 0) return null;
  const single = shots.length === 1;
  return (
    <ul className={`grid gap-2 lg:gap-3 ${single ? '' : 'grid-cols-2'}`}>
      {shots.map((s, i) => (
        <li key={s.id}>
          <button
            onClick={() => openShot(s.id)}
            aria-label={ui.enlarge(t(s.caption))}
            className={`group w-full text-left ${single ? 'flex items-center gap-3' : 'block'}`}
          >
            <MarkedShot
              shot={s}
              className={`rounded-md group-hover:brightness-125 ${single ? 'w-1/2 shrink-0 lg:w-3/5' : ''}`}
            />
            <span className="mt-1 flex gap-1.5 text-sm font-bold leading-snug lg:text-base lg:leading-snug">
              {!single && <span className="font-num font-extrabold text-mute">{i + 1}</span>}
              <span>{t(s.caption)}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
};

/** 放大图：盖在地图上，右侧指令和下一步按钮照常可用 */
export const ShotViewer: React.FC = () => {
  const state = useAtlasStore();
  const { ui, t } = useI18n();
  const { shotId, openShot, closeShot, openVideoAt, currentStepIndex } = state;
  const shots = shotsFor(selectCurrent(state).route.id, currentStepIndex);
  const i = shots.findIndex((s) => s.id === shotId);
  if (i < 0) return null;
  const shot = shots[i];

  return (
    <div className="absolute inset-0 z-10 flex flex-col bg-ink">
      <button
        onClick={closeShot}
        aria-label={ui.backToMap}
        className="flex min-h-0 flex-1 cursor-zoom-out items-center justify-center [container-type:size]"
      >
        <MarkedShot shot={shot} className="w-[min(100cqw,calc(100cqh*16/9))]" />
      </button>
      <div className="flex shrink-0 items-center gap-1 pl-3 lg:min-h-16 lg:pl-5">
        <div className="min-w-0 flex-1 py-1">
          <p className="text-base font-black leading-snug lg:text-2xl">{t(shot.caption)}</p>
          <button
            onClick={() => openVideoAt(shot.t, shot.video)}
            className="flex items-center gap-1.5 py-1 text-sm font-bold text-mute hover:text-bone"
          >
            <Play className="size-3.5 shrink-0 fill-current" />
            <span className="underline underline-offset-4">{ui.watchThis}</span>
            <span className="truncate">{ui.shotBy(shot.video.author)}</span>
          </button>
        </div>
        {shots.length > 1 && (
          <>
            <button
              onClick={() => openShot(shots[i - 1].id)}
              disabled={i === 0}
              aria-label={ui.prevShot}
              className="flex size-11 items-center justify-center rounded-md hover:bg-panel disabled:text-line"
            >
              <ChevronLeft className="size-7" strokeWidth={3} />
            </button>
            <button
              onClick={() => openShot(shots[i + 1].id)}
              disabled={i === shots.length - 1}
              aria-label={ui.nextShot}
              className="flex size-11 items-center justify-center rounded-md hover:bg-panel disabled:text-line"
            >
              <ChevronRight className="size-7" strokeWidth={3} />
            </button>
          </>
        )}
        <button
          onClick={closeShot}
          aria-label={ui.closeShot}
          className="mr-1 flex size-11 shrink-0 items-center justify-center rounded-md hover:bg-panel"
        >
          <X className="size-6" />
        </button>
      </div>
    </div>
  );
};
