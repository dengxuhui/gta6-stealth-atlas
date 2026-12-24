import React, { useEffect, useRef } from 'react';
import { Check, Play } from 'lucide-react';
import { shotsFor } from '../data/shots';
import { useI18n } from '../i18n';
import { useAtlasStore } from '../store/useAtlasStore';
import {
  ACTION_TONE,
  TONE_COLOR,
  type TacticalLocation,
  type TacticalRoute,
  type Tone,
} from '../types/tactical';
import {
  findsCode,
  floorRank,
  formatClock,
  headlineRuns,
  isUncoded,
  parseSafe,
  splitSentences,
  tipRuns,
  type SafeInfo,
  type TextRun,
} from '../lib/text';
import { ActionBlip } from './Blip';
import { StepShots } from './Shots';

const TONE_TEXT: Record<Tone, string> = {
  go: 'text-go',
  danger: 'text-danger',
  take: 'text-take',
  leave: 'text-leave',
};

const Runs: React.FC<{ runs: TextRun[] }> = ({ runs }) =>
  runs.map((r, i) =>
    r.tone ? (
      <span key={i} className={TONE_TEXT[r.tone]}>
        {r.text}
      </span>
    ) : (
      r.text
    )
  );

const SafePlate: React.FC<{ safe: SafeInfo; found?: boolean }> = ({ safe, found }) => {
  const { ui, t } = useI18n();
  const hint = safe.hint && t(safe.hint);
  return (
    <div className="rounded-md bg-take px-4 py-2 text-ink">
      {safe.code ? (
        <div className="flex items-center justify-between gap-3">
          <span className="text-base font-black">
            {found ? ui.noteCode : ui.enterCode}
            {hint && <span className="block text-sm font-bold">{hint}</span>}
          </span>
          <span className="font-num text-[2.4rem] font-extrabold leading-none tracking-[0.12em] lg:text-5xl">
            {safe.code}
          </span>
        </div>
      ) : (
        <>
          <span className="text-sm font-bold lg:text-base">{ui.codeVaries}</span>
          {hint && <span className="block text-lg font-black leading-snug lg:text-xl">{hint}</span>}
        </>
      )}
    </div>
  );
};

/** 收起状态的节点：一张实机图 + 动作与短标题 */
const FlowThumb: React.FC<{ routeId: string; index: number }> = ({ routeId, index }) => {
  const shot = shotsFor(routeId, index)[0];
  return (
    <span className="block aspect-video w-full overflow-hidden rounded-md bg-void">
      {shot && (
        <img
          src={shot.src}
          alt=""
          loading="lazy"
          draggable={false}
          className="block size-full object-cover"
        />
      )}
    </span>
  );
};

const FloorPill: React.FC<{ floor: string; changes?: boolean; up?: boolean }> = ({ floor, changes, up }) => {
  const { ui } = useI18n();
  return (
    <span
      className={`shrink-0 whitespace-nowrap rounded px-2 py-0.5 text-xs font-black lg:text-sm ${
        changes ? 'bg-go text-ink' : 'bg-panel text-bone'
      }`}
    >
      {changes ? (up ? ui.upTo(ui.floor(floor)) : ui.downTo(ui.floor(floor))) : ui.floor(floor)}
    </span>
  );
};

/** 展开的当前节点：图为主，文字退居其后 */
const ActiveStep: React.FC<{ loc: TacticalLocation; route: TacticalRoute; index: number }> = ({
  loc,
  route,
  index,
}) => {
  const openVideoAt = useAtlasStore((s) => s.openVideoAt);
  const { lang, ui, t } = useI18n();
  const step = route.steps[index];
  const prev = route.steps[index - 1];
  const tone = ACTION_TONE[step.action];
  const safe = parseSafe(loc.safeCode);
  const target = loc.pois.find((p) => p.id === step.targetPoiId);
  const usesCode = !!safe?.code && `${step.title}${step.tip}`.includes(safe.code);
  const needsCode =
    target?.type === 'safe'
      ? usesCode || !isUncoded(target.label)
      : step.action === 'crack_safe' || (!!safe?.code && !!target?.label.includes(`输入 ${safe.code}`));
  const foundHere = !!safe?.code && findsCode(`${step.title}|${target?.label ?? ''}`, safe.code);
  const kills = step.targetEnemyIds?.length ?? 0;
  const changesFloor = !!prev && prev.floor !== step.floor;

  return (
    <div
      className="rounded-xl border-2 bg-panel/35 p-2.5 lg:p-3.5"
      style={{ borderColor: TONE_COLOR[tone] }}
    >
      <div className="mb-2 flex items-center gap-2">
        <ActionBlip action={step.action} size={34} />
        <span className={`text-2xl font-black leading-none ${TONE_TEXT[tone]}`}>
          {ui.verb[step.action]}
          {tone === 'danger' && kills > 1 && <span className="font-num"> ×{kills}</span>}
        </span>
        <span className="ml-auto flex items-center gap-1.5">
          {loc.floors.length > 1 && (
            <FloorPill
              floor={step.floor}
              changes={changesFloor}
              up={!!prev && floorRank(step.floor) > floorRank(prev.floor)}
            />
          )}
          <span className="font-num text-lg font-extrabold text-mute">
            {index + 1}/{route.steps.length}
          </span>
        </span>
      </div>

      <StepShots routeId={route.id} index={index} />

      {needsCode && safe && (
        <div className="mt-2.5">
          <SafePlate safe={safe} found={foundHere} />
        </div>
      )}

      <h1 className="break-clause mt-3 text-xl font-black leading-snug text-bone lg:text-2xl">
        <Runs runs={headlineRuns(t(step.title), lang)} />
      </h1>

      <ul className="mt-2 flex flex-col gap-1.5 text-[0.95rem] leading-normal text-bone/80 lg:text-base lg:leading-relaxed">
        {splitSentences(t(step.tip), lang).map((s) => (
          <li key={s} className="border-l-2 border-line pl-2.5">
            <Runs runs={tipRuns(s, lang, safe?.code)} />
          </li>
        ))}
      </ul>

      {step.videoTimeSec !== undefined && route.sourceVideo && (
        <button
          onClick={() => openVideoAt(step.videoTimeSec!)}
          className="mt-2 flex h-9 items-center gap-2 text-sm font-bold text-mute underline decoration-line decoration-2 underline-offset-4 hover:text-bone lg:text-base"
        >
          <Play className="size-4 fill-current" />
          {ui.watchClip(formatClock(step.videoTimeSec))}
        </button>
      )}
    </div>
  );
};

/** 整条路线的展开图：每个关键节点都有一张实机图，当前节点原地展开 */
export const RouteFlow: React.FC<{ loc: TacticalLocation; route: TacticalRoute; index: number }> = ({
  loc,
  route,
  index,
}) => {
  const { ui, t } = useI18n();
  const { goToStep, setPlaying } = useAtlasStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = scrollRef.current;
    const node = activeRef.current;
    if (!box || !node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.scrollTo({ top: Math.max(0, node.offsetTop - 8), behavior: reduce ? 'auto' : 'smooth' });
  }, [index, route.id]);

  const pick = (i: number) => {
    setPlaying(false);
    goToStep(i);
  };

  return (
    <>
      <div className="flex shrink-0 items-baseline justify-between px-3 pb-1 pt-2.5 lg:px-5 lg:pt-4">
        <h2 className="section-title mb-0">{ui.flowTitle}</h2>
        <span className="text-xs font-bold text-mute lg:text-sm">
          {index + 1}/{route.steps.length}
        </span>
      </div>

      <div
        ref={scrollRef}
        className="fade-scroll relative min-h-0 flex-1 overflow-y-auto px-3 pb-5 pt-1 lg:px-5 lg:pb-8"
      >
        <ol className="flex flex-col">
          {route.steps.map((step, i) => {
            const active = i === index;
            const done = i < index;
            const tone = ACTION_TONE[step.action];
            const changesFloor = i > 0 && route.steps[i - 1].floor !== step.floor;
            return (
              <li key={step.step} className="flex gap-2">
                <div className="flex w-7 shrink-0 flex-col items-center">
                  <button
                    onClick={() => pick(i)}
                    aria-current={active ? 'step' : undefined}
                    aria-label={ui.stepLabel(i + 1, t(step.title))}
                    className={`flex size-7 shrink-0 items-center justify-center rounded-full font-num text-base font-extrabold ${
                      active
                        ? 'bg-go text-ink'
                        : done
                          ? 'bg-line text-mute hover:bg-mute hover:text-ink'
                          : 'bg-panel text-mute hover:bg-line hover:text-bone'
                    }`}
                  >
                    {done ? <Check className="size-4" strokeWidth={3.5} /> : i + 1}
                  </button>
                  {i < route.steps.length - 1 && (
                    <span
                      className="w-0.5 flex-1"
                      style={{ background: done ? TONE_COLOR[tone] : '#3a3446', opacity: done ? 0.6 : 1 }}
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 pb-3">
                  {active ? (
                    <div ref={activeRef}>
                      <ActiveStep loc={loc} route={route} index={i} />
                    </div>
                  ) : (
                    <button
                      onClick={() => pick(i)}
                      className={`flex w-full items-stretch gap-2.5 rounded-lg p-1.5 text-left transition-colors ${
                        done ? 'bg-panel/40 hover:bg-panel' : 'bg-panel/70 hover:bg-panel'
                      }`}
                    >
                      <span className="w-24 shrink-0 sm:w-28 lg:w-32">
                        <FlowThumb routeId={route.id} index={i} />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col justify-center gap-0.5 py-0.5">
                        <span className="flex items-center gap-1.5">
                          <ActionBlip action={step.action} size={16} />
                          <span className={`text-xs font-black lg:text-sm ${TONE_TEXT[tone]}`}>
                            {ui.verb[step.action]}
                            {ACTION_TONE[step.action] === 'danger' && (step.targetEnemyIds?.length ?? 0) > 1 && (
                              <span className="font-num"> ×{step.targetEnemyIds!.length}</span>
                            )}
                          </span>
                          {loc.floors.length > 1 && (
                            <span
                              className={`ml-auto shrink-0 rounded px-1.5 py-0.5 text-[0.7rem] font-black ${
                                changesFloor ? 'bg-go text-ink' : 'bg-ink text-mute'
                              }`}
                            >
                              {ui.floor(step.floor)}
                            </span>
                          )}
                        </span>
                        <span className="line-clamp-2 text-sm font-bold leading-snug text-bone/90 lg:text-base">
                          {t(step.title)}
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
};
