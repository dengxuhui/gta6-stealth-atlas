import React, { useEffect, useRef } from 'react';
import { ArrowLeft, Check, Play, RotateCcw, Square } from 'lucide-react';
import { shotsFor } from '../data/shots';
import { useI18n } from '../i18n';
import { BRIEFING, PREVIEW_STEP_MS, selectCurrent, useAtlasStore } from '../store/useAtlasStore';
import {
  ACTION_TONE,
  type Tone,
  type TacticalLocation,
  type TacticalRoute,
} from '../types/tactical';
import {
  floorRank,
  formatClock,
  headlineRuns,
  findsCode,
  isUncoded,
  parseSafe,
  splitNote,
  splitSentences,
  stripParens,
  tipRuns,
  type SafeInfo,
  type TextRun,
} from '../lib/text';
import { ActionBlip } from './Blip';
import { LanguageSelect } from './LanguageSelect';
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

const Stars: React.FC<{ n: number; label: string }> = ({ n, label }) => (
  <span aria-label={label} className="tracking-tight">
    {'★'.repeat(n)}
    <span className="text-line">{'★'.repeat(5 - n)}</span>
  </span>
);

/** 顶栏：我在打哪、密码多少。任何时候都在 */
export const GuideBar: React.FC = () => {
  const state = useAtlasStore();
  const { lang, ui, name, region } = useI18n();
  const { loc } = selectCurrent(state);
  const safe = parseSafe(loc.safeCode);
  const forSafe = !safe?.code || loc.pois.some((p) => p.type === 'safe' && !isUncoded(p.label));
  return (
    <header className="flex h-full items-stretch bg-ink">
      <button
        onClick={() => state.setPickerOpen(true)}
        className="group flex min-w-0 flex-1 items-center gap-3 px-3 text-left lg:px-5"
      >
        <ArrowLeft className="size-6 shrink-0 text-mute group-hover:text-bone" aria-label={ui.changeTarget} />
        <span className="min-w-0">
          <span className="block truncate text-lg font-black leading-snug lg:text-xl">{name(loc)}</span>
          <span className="block truncate text-xs text-mute lg:text-sm">{lang === 'zh' ? loc.name.en : region(loc)}</span>
        </span>
      </button>
      <LanguageSelect className="text-mute hover:text-bone" />
      {safe && (
        <div className="flex shrink-0 flex-col items-end justify-center pl-1 pr-3 lg:pr-5">
          <span className="text-xs leading-none text-mute">{forSafe ? ui.safe : ui.doorCode}</span>
          {safe.code ? (
            <span className="font-num text-2xl font-extrabold leading-none tracking-wider text-take lg:text-3xl">
              {safe.code}
            </span>
          ) : (
            <span className="mt-1 text-sm font-black leading-none text-take">{ui.randomCode}</span>
          )}
        </div>
      )}
    </header>
  );
};

/** 步骤条：已完成打勾，当前最亮 */
const StepRail: React.FC<{ route: TacticalRoute }> = ({ route }) => {
  const { currentStepIndex, isPlaying, goToStep, setPlaying } = useAtlasStore();
  const { ui, t } = useI18n();
  const jump = (i: number) => {
    setPlaying(false);
    goToStep(i);
  };
  return (
    <nav aria-label={ui.steps} className="flex shrink-0 gap-1 px-3 pt-2.5 short:pt-1 lg:px-5 lg:pt-4">
      <button
        onClick={() => jump(BRIEFING)}
        className="rail-btn px-3 text-sm text-mute hover:bg-line hover:text-bone"
      >
        {ui.prep}
      </button>
      {route.steps.map((s, i) => {
        const done = i < currentStepIndex;
        const active = i === currentStepIndex;
        return (
          <button
            key={s.step}
            onClick={() => jump(i)}
            aria-current={active ? 'step' : undefined}
            aria-label={ui.stepLabel(i + 1, t(s.title))}
            className={`rail-btn relative overflow-hidden font-num flex-1 text-xl font-extrabold ${
              active ? 'bg-go text-ink' : done ? 'bg-line text-mute' : 'bg-panel text-mute hover:bg-line'
            }`}
          >
            {active && isPlaying && (
              <span
                className="rail-progress absolute inset-0 bg-bone"
                style={{ animationDuration: `${PREVIEW_STEP_MS}ms` }}
              />
            )}
            <span className="relative">
              {done ? <Check className="size-5" strokeWidth={3.5} /> : i + 1}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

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
          <span className="font-num text-[2.6rem] font-extrabold leading-none tracking-[0.12em] lg:text-6xl">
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

const StepView: React.FC<{ loc: TacticalLocation; route: TacticalRoute; index: number }> = ({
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
  // 免密箱子不提示输密码，除非这一步的文字里确实用到了它
  const usesCode = !!safe?.code && `${step.title}${step.tip}`.includes(safe.code);
  const needsCode =
    target?.type === 'safe'
      ? usesCode || !isUncoded(target.label)
      : step.action === 'crack_safe' || (!!safe?.code && !!target?.label.includes(`输入 ${safe.code}`));
  const foundHere = !!safe?.code && findsCode(`${step.title}|${target?.label ?? ''}`, safe.code);
  const hasShots = shotsFor(route.id, index).length > 0;
  const kills = step.targetEnemyIds?.length ?? 0;
  const changesFloor = !!prev && prev.floor !== step.floor;
  const floor = ui.floor(step.floor);

  return (
    <div className="flex flex-col gap-2.5 short:gap-2 lg:gap-4">
      <div className="flex items-center gap-2.5">
        <ActionBlip action={step.action} size={36} />
        <span className={`text-2xl font-black leading-none short:text-xl lg:text-3xl ${TONE_TEXT[tone]}`}>
          {ui.verb[step.action]}
          {tone === 'danger' && kills > 1 && <span className="font-num"> ×{kills}</span>}
        </span>
        {loc.floors.length > 1 && (
          <span
            className={`ml-auto shrink-0 rounded-md px-3 py-1.5 text-base font-black lg:text-lg ${
              changesFloor ? 'bg-go text-ink' : 'bg-panel text-bone'
            }`}
          >
            {!changesFloor
              ? ui.onFloor(floor)
              : floorRank(step.floor) > floorRank(prev.floor)
                ? ui.upTo(floor)
                : ui.downTo(floor)}
          </span>
        )}
      </div>

      <h1
        className={`break-clause text-[1.6rem] short:text-xl font-black leading-[1.25] text-bone ${
          hasShots ? 'lg:text-[clamp(1.6rem,3.7vh,2.4rem)]' : 'lg:text-[clamp(1.8rem,4.7vh,2.6rem)]'
        }`}
      >
        <Runs runs={headlineRuns(t(step.title), lang)} />
      </h1>

      {needsCode && safe && <SafePlate safe={safe} found={foundHere} />}

      <StepShots routeId={route.id} index={index} />

      <ul className="flex flex-col gap-1.5 text-base leading-normal text-bone/90 lg:gap-3 lg:text-[clamp(1.125rem,2.6vh,1.4rem)] lg:leading-relaxed">
        {splitSentences(t(step.tip), lang).map((s) => (
          <li key={s} className="border-l-4 border-line pl-3">
            <Runs runs={tipRuns(s, lang, safe?.code)} />
          </li>
        ))}
      </ul>

      {step.videoTimeSec !== undefined && route.sourceVideo && (
        <button
          onClick={() => openVideoAt(step.videoTimeSec!)}
          className="flex h-11 items-center gap-2 self-start text-base font-bold text-mute underline decoration-line decoration-2 underline-offset-4 hover:text-bone"
        >
          <Play className="size-4 fill-current" />
          {ui.watchClip(formatClock(step.videoTimeSec))}
        </button>
      )}
    </div>
  );
};

const LootList: React.FC<{ loc: TacticalLocation; title: string }> = ({ loc, title }) => {
  const { t } = useI18n();
  return (
    <section>
      <h2 className="section-title">{title}</h2>
      <ul className="flex flex-col gap-2">
        {loc.rewards.map((r) => {
          const { main, note } = splitNote(t(r));
          return (
            <li key={r} className="border-l-4 border-take pl-3 text-base font-bold leading-snug lg:text-lg">
              {main}
              {note && <span className="block text-sm font-normal text-mute lg:text-base">{note}</span>}
            </li>
          );
        })}
      </ul>
    </section>
  );
};

/** 行动前：选打法、备装备、预演路线 */
const Briefing: React.FC<{ loc: TacticalLocation; route: TacticalRoute }> = ({ loc, route }) => {
  const { selectRoute, setPlaying, completedIds, setCompleted } = useAtlasStore();
  const { lang, ui, t, region, faction } = useI18n();
  const done = completedIds.includes(loc.id);
  const safe = parseSafe(loc.safeCode);
  return (
    <div className="flex flex-col gap-6 lg:gap-7">
      <div className="text-base text-mute">
        <span className="text-go">
          <Stars n={loc.difficulty} label={ui.difficulty(loc.difficulty)} />
        </span>
        <span className="mx-2">{faction(loc)}</span>
        {/* 英文界面的顶栏已经写了地区 */}
        {lang === 'zh' && <span>{region(loc)}</span>}
        {done && (
          <button
            onClick={() => setCompleted(loc.id, false)}
            className="ml-2 font-bold text-take underline decoration-2 underline-offset-4"
          >
            {ui.cleared}
          </button>
        )}
      </div>

      <section>
        <h2 className="section-title">{ui.bring}</h2>
        <ul className="flex flex-wrap gap-2">
          {route.requiredGear.map((g) => (
            <li key={g} className="rounded-md bg-panel px-3 py-2 text-lg font-black lg:text-xl">
              {t(g)}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="section-title">{loc.routes.length > 1 ? ui.pickRoute : ui.route}</h2>
        <div className="flex flex-col gap-2">
          {loc.routes.map((r) => {
            const active = r.id === route.id;
            return (
              <button
                key={r.id}
                onClick={() => selectRoute(r.id)}
                aria-pressed={active}
                className={`rounded-md px-4 py-3 text-left ${
                  active ? 'bg-bone text-ink' : 'bg-panel text-bone hover:bg-line'
                }`}
              >
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-xl font-black">{ui.style[r.style]}</span>
                  <span className="shrink-0 text-base font-bold">
                    {ui.routeSize(r.steps.length, ui.duration(r.estimatedTimeSec))}
                  </span>
                </span>
                <span className={`mt-0.5 block text-base leading-snug ${active ? 'text-ink/75' : 'text-mute'}`}>
                  {t(stripParens(r.title))}
                </span>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => setPlaying(true)}
          className="mt-3 flex h-12 w-full items-center gap-3 rounded-md border-2 border-line px-3 text-base font-black text-bone hover:border-mute active:translate-y-0.5"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-bone text-ink">
            <Play className="ml-0.5 size-3.5 fill-current" />
          </span>
          {ui.playPreview}
          <span className="ml-auto font-bold text-mute">
            {ui.previewLength(Math.round((route.steps.length * PREVIEW_STEP_MS) / 1000))}
          </span>
        </button>
      </section>

      {safe && !safe.code && safe.hint && (
        <section>
          <h2 className="section-title">{ui.whereCode}</h2>
          <p className="border-l-4 border-take pl-3 text-base font-bold leading-snug lg:text-lg">{t(safe.hint)}</p>
        </section>
      )}

      <LootList loc={loc} title={ui.rewards} />

      {route.sourceVideo && (
        <p className="text-sm text-mute">
          {ui.creditBefore(route.sourceVideo.author)}
          <a
            href={route.sourceVideo.url}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-bone"
          >
            {ui.creditLink}
          </a>
        </p>
      )}
    </div>
  );
};

const DoneView: React.FC<{ loc: TacticalLocation }> = ({ loc }) => {
  const { completedIds, setPickerOpen, goToStep } = useAtlasStore();
  const { ui } = useI18n();
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-6xl leading-none text-go lg:text-7xl">{ui.done}</h1>
      <LootList loc={loc} title={ui.checkLoot} />
      <div className="flex flex-wrap gap-x-6">
        <button
          onClick={() => goToStep(BRIEFING)}
          className="flex h-11 items-center gap-2 text-base font-bold text-mute hover:text-bone"
        >
          <RotateCcw className="size-4" />
          {ui.replay}
        </button>
        {!completedIds.includes(loc.id) && (
          <button
            onClick={() => setPickerOpen(true)}
            className="h-11 text-base font-bold text-mute hover:text-bone"
          >
            {ui.notDone}
          </button>
        )}
      </div>
    </div>
  );
};

export const GuidePanel: React.FC = () => {
  const state = useAtlasStore();
  const { currentStepIndex: index, isPlaying, advance, setPlaying, setCompleted, setPickerOpen } = state;
  const { ui, t } = useI18n();
  const { loc, route } = selectCurrent(state);
  const total = route.steps.length;
  const next = route.steps[index + 1];
  const isDone = index >= total;

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [index, route.id]);

  const primary = isPlaying
    ? { label: ui.stopPreview, detail: '', onClick: () => setPlaying(false) }
    : isDone
      ? {
          label: ui.markCleared,
          detail: ui.thenPick,
          onClick: () => {
            setCompleted(loc.id, true);
            setPickerOpen(true);
          },
        }
      : {
          label: index === BRIEFING ? ui.start : next ? ui.next : ui.allDone,
          detail: next ? t(next.title) : ui.countLoot,
          onClick: () => advance(1),
        };

  return (
    <div className="flex h-full min-h-0 flex-col bg-ink">
      {!isDone && index !== BRIEFING && <StepRail route={route} />}

      <div ref={scrollRef} className="fade-scroll min-h-0 flex-1 overflow-y-auto px-3 pb-5 pt-2.5 short:pt-2 lg:px-5 lg:pb-8 lg:pt-6">
        <div key={`${route.id}-${index}`} className="anim-step">
          {isDone ? (
            <DoneView loc={loc} />
          ) : index === BRIEFING ? (
            <Briefing loc={loc} route={route} />
          ) : (
            <StepView loc={loc} route={route} index={index} />
          )}
        </div>
      </div>

      <footer className="shrink-0 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-1 lg:px-5 lg:pb-5">
        <div className="flex gap-2">
          {index !== BRIEFING && (
            <button
              onClick={() => advance(-1)}
              aria-label={ui.previous}
              className="flex w-16 shrink-0 items-center justify-center rounded-md bg-panel text-bone hover:bg-line active:translate-y-0.5"
            >
              <ArrowLeft className="size-7" strokeWidth={3} />
            </button>
          )}
          <button
            onClick={primary.onClick}
            className="flex min-h-[4.25rem] min-w-0 flex-1 items-center gap-3 rounded-md bg-go px-4 py-2 text-left short:min-h-14 short:py-1 text-ink hover:brightness-110 active:translate-y-0.5 lg:min-h-20"
          >
            <span className="min-w-0 flex-1">
              <span className="block text-2xl font-black leading-tight">{primary.label}</span>
              {primary.detail && (
                <span className="line-clamp-1 text-base lg:line-clamp-2 font-bold leading-snug">
                  {next && !isPlaying && `${index + 2}. `}
                  {primary.detail}
                </span>
              )}
            </span>
            {isPlaying ? (
              <Square className="size-7 shrink-0 fill-current" />
            ) : next ? (
              <ActionBlip action={next.action} size={44} onGo />
            ) : (
              <Check className="size-9 shrink-0" strokeWidth={3.5} />
            )}
          </button>
        </div>
        <p className="keyboard-hint mt-2.5 text-sm text-mute">{ui.keyboard}</p>
      </footer>
    </div>
  );
};
