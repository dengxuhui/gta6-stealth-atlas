import React, { useEffect, useRef } from 'react';
import { ArrowLeft, Check, Play, RotateCcw, Square } from 'lucide-react';
import { shotsFor } from '../data/shots';
import { BRIEFING, selectCurrent, useAtlasStore } from '../store/useAtlasStore';
import {
  ACTION_META,
  ROUTE_STYLE_META,
  type Tone,
  type TacticalLocation,
  type TacticalRoute,
} from '../types/tactical';
import {
  floorRank,
  formatClock,
  formatDuration,
  headlineRuns,
  findsCode,
  isUncoded,
  parseSafe,
  splitNote,
  splitSentences,
  stripParens,
  tipRuns,
  withFloor,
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

const Stars: React.FC<{ n: number }> = ({ n }) => (
  <span aria-label={`难度 ${n}，满分 5`} className="tracking-tight">
    {'★'.repeat(n)}
    <span className="text-line">{'★'.repeat(5 - n)}</span>
  </span>
);

/** 顶栏：我在打哪、密码多少。任何时候都在 */
export const GuideBar: React.FC = () => {
  const state = useAtlasStore();
  const { loc } = selectCurrent(state);
  const safe = parseSafe(loc.safeCode);
  const forSafe = !safe?.code || loc.pois.some((p) => p.type === 'safe' && !isUncoded(p.label));
  return (
    <header className="flex h-full items-stretch bg-ink">
      <button
        onClick={() => state.setPickerOpen(true)}
        className="group flex min-w-0 flex-1 items-center gap-3 px-3 text-left lg:px-5"
      >
        <ArrowLeft className="size-6 shrink-0 text-mute group-hover:text-bone" aria-label="换目标" />
        <span className="min-w-0">
          <span className="block truncate text-lg font-black leading-tight lg:text-xl">{loc.name.zh}</span>
          <span className="block truncate text-xs text-mute lg:text-sm">{loc.name.en}</span>
        </span>
      </button>
      {safe && (
        <div className="flex shrink-0 flex-col items-end justify-center px-3 lg:px-5">
          <span className="text-xs leading-none text-mute">{forSafe ? '保险箱' : '门禁密码'}</span>
          {safe.code ? (
            <span className="font-num text-2xl font-extrabold leading-none tracking-wider text-take lg:text-3xl">
              {safe.code}
            </span>
          ) : (
            <span className="mt-1 text-sm font-black leading-none text-take">随机密码</span>
          )}
        </div>
      )}
    </header>
  );
};

/** 步骤条：已完成打勾，当前最亮 */
const StepRail: React.FC<{ route: TacticalRoute }> = ({ route }) => {
  const { currentStepIndex, goToStep, setPlaying } = useAtlasStore();
  const jump = (i: number) => {
    setPlaying(false);
    goToStep(i);
  };
  return (
    <nav aria-label="步骤" className="flex shrink-0 gap-1 px-3 pt-2.5 short:pt-1 lg:px-5 lg:pt-4">
      <button
        onClick={() => jump(BRIEFING)}
        className="rail-btn px-3 text-sm text-mute hover:bg-line hover:text-bone"
      >
        准备
      </button>
      {route.steps.map((s, i) => {
        const done = i < currentStepIndex;
        const active = i === currentStepIndex;
        return (
          <button
            key={s.step}
            onClick={() => jump(i)}
            aria-current={active ? 'step' : undefined}
            aria-label={`第 ${i + 1} 步：${s.title}`}
            className={`rail-btn font-num flex-1 text-xl font-extrabold ${
              active ? 'bg-go text-ink' : done ? 'bg-line text-mute' : 'bg-panel text-mute hover:bg-line'
            }`}
          >
            {done ? <Check className="size-5" strokeWidth={3.5} /> : i + 1}
          </button>
        );
      })}
    </nav>
  );
};

const SafePlate: React.FC<{ safe: SafeInfo; found?: boolean }> = ({ safe, found }) => (
  <div className="rounded-md bg-take px-4 py-2 text-ink">
    {safe.code ? (
      <div className="flex items-center justify-between gap-3">
        <span className="text-base font-black">
          {found ? '记下密码，后面要用' : '输入密码'}
          {safe.hint && <span className="block text-sm font-bold">{safe.hint}</span>}
        </span>
        <span className="font-num text-[2.6rem] font-extrabold leading-none tracking-[0.12em] lg:text-6xl">
          {safe.code}
        </span>
      </div>
    ) : (
      <>
        <span className="text-sm font-bold lg:text-base">密码每局不同，去这里找</span>
        {safe.hint && (
          <span className="block text-lg font-black leading-snug lg:text-xl">{safe.hint}</span>
        )}
      </>
    )}
  </div>
);

const StepView: React.FC<{ loc: TacticalLocation; route: TacticalRoute; index: number }> = ({
  loc,
  route,
  index,
}) => {
  const openVideoAt = useAtlasStore((s) => s.openVideoAt);
  const step = route.steps[index];
  const prev = route.steps[index - 1];
  const act = ACTION_META[step.action];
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
  const climb = changesFloor && floorRank(step.floor) > floorRank(prev.floor) ? '上到' : '下到';

  return (
    <div className="flex flex-col gap-2.5 short:gap-2 lg:gap-4">
      <div className="flex items-center gap-2.5">
        <ActionBlip action={step.action} size={36} />
        <span className={`text-2xl font-black leading-none short:text-xl lg:text-3xl ${TONE_TEXT[act.tone]}`}>
          {act.verb}
          {act.tone === 'danger' && kills > 1 && <span className="font-num"> ×{kills}</span>}
        </span>
        {loc.floors.length > 1 && (
          <span
            className={`ml-auto shrink-0 rounded-md px-3 py-1.5 text-base font-black lg:text-lg ${
              changesFloor ? 'bg-go text-ink' : 'bg-panel text-bone'
            }`}
          >
            {changesFloor ? withFloor(climb, step.floor) : withFloor('在', step.floor)}
          </span>
        )}
      </div>

      <h1
        className={`break-clause text-[1.6rem] short:text-xl font-black leading-[1.25] text-bone ${
          hasShots ? 'lg:text-[clamp(1.6rem,3.7vh,2.4rem)]' : 'lg:text-[clamp(1.8rem,4.7vh,2.6rem)]'
        }`}
      >
        <Runs runs={headlineRuns(step.title)} />
      </h1>

      {needsCode && safe && <SafePlate safe={safe} found={foundHere} />}

      <StepShots routeId={route.id} index={index} />

      <ul className="flex flex-col gap-1.5 text-base leading-normal text-bone/90 lg:gap-3 lg:text-[clamp(1.125rem,2.6vh,1.4rem)] lg:leading-relaxed">
        {splitSentences(step.tip).map((s) => (
          <li key={s} className="border-l-4 border-line pl-3">
            <Runs runs={tipRuns(s, safe?.code)} />
          </li>
        ))}
      </ul>

      {step.videoTimeSec !== undefined && route.sourceVideo && (
        <button
          onClick={() => openVideoAt(step.videoTimeSec!)}
          className="flex h-11 items-center gap-2 self-start text-base font-bold text-mute underline decoration-line decoration-2 underline-offset-4 hover:text-bone"
        >
          <Play className="size-4 fill-current" />
          没看懂？看实录 {formatClock(step.videoTimeSec)}
        </button>
      )}
    </div>
  );
};

const LootList: React.FC<{ loc: TacticalLocation; title: string }> = ({ loc, title }) => (
  <section>
    <h2 className="section-title">{title}</h2>
    <ul className="flex flex-col gap-2">
      {loc.rewards.map((r) => {
        const { main, note } = splitNote(r);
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

/** 行动前：选打法、备装备、看懂图例 */
const Briefing: React.FC<{ loc: TacticalLocation; route: TacticalRoute }> = ({ loc, route }) => {
  const { selectRoute, setPlaying, completedIds, setCompleted } = useAtlasStore();
  const done = completedIds.includes(loc.id);
  const safe = parseSafe(loc.safeCode);
  return (
    <div className="flex flex-col gap-6 lg:gap-7">
      <div className="text-base text-mute">
        <span className="text-go">
          <Stars n={loc.difficulty} />
        </span>
        <span className="mx-2">{stripParens(loc.faction)}</span>
        <span>{loc.region.match(/（(.+)）/)?.[1] ?? loc.region}</span>
        {done && (
          <button
            onClick={() => setCompleted(loc.id, false)}
            className="ml-2 font-bold text-take underline decoration-2 underline-offset-4"
          >
            已清剿，点此取消
          </button>
        )}
      </div>

      <section>
        <h2 className="section-title">带上这些</h2>
        <ul className="flex flex-wrap gap-2">
          {route.requiredGear.map((g) => (
            <li key={g} className="rounded-md bg-panel px-3 py-2 text-lg font-black lg:text-xl">
              {g}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="section-title">{loc.routes.length > 1 ? '选一种打法' : '打法'}</h2>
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
                  <span className="text-xl font-black">{ROUTE_STYLE_META[r.style].label}</span>
                  <span className="text-base font-bold">
                    {r.steps.length} 步，{formatDuration(r.estimatedTimeSec)}
                  </span>
                </span>
                <span className={`mt-0.5 block text-base leading-snug ${active ? 'text-ink/75' : 'text-mute'}`}>
                  {stripParens(r.title)}
                </span>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => setPlaying(true)}
          className="mt-2 flex h-11 items-center gap-2 text-base font-bold text-mute hover:text-bone"
        >
          <Play className="size-4 fill-current" />
          先在地图上预演一遍
        </button>
      </section>

      <section>
        <h2 className="section-title">地图怎么看</h2>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-base font-bold">
          <li>白箭头：你的位置</li>
          <li className="text-go">黄线：照着走</li>
          <li className="text-danger">红点：守卫和监控</li>
          <li className="text-take">绿点：要拿的东西</li>
          <li className="text-leave">蓝点：撤离车船</li>
          <li className="text-[#ff9d47]">橙色门：锁着，要工具或密码</li>
        </ul>
      </section>

      {safe && !safe.code && safe.hint && (
        <section>
          <h2 className="section-title">密码去哪找</h2>
          <p className="border-l-4 border-take pl-3 text-base font-bold leading-snug lg:text-lg">{safe.hint}</p>
        </section>
      )}

      <LootList loc={loc} title="能拿到什么" />

      {route.sourceVideo && (
        <p className="text-sm text-mute">
          路线来自 {route.sourceVideo.author} 的
          <a
            href={route.sourceVideo.url}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-bone"
          >
            实录视频
          </a>
        </p>
      )}
    </div>
  );
};

const DoneView: React.FC<{ loc: TacticalLocation }> = ({ loc }) => {
  const { completedIds, setPickerOpen, goToStep } = useAtlasStore();
  return (
    <div className="flex flex-col gap-6">
      <h1 className="font-display text-6xl leading-none text-go lg:text-7xl">行动完成</h1>
      <LootList loc={loc} title="走之前对一遍" />
      <div className="flex flex-wrap gap-x-6">
        <button
          onClick={() => goToStep(BRIEFING)}
          className="flex h-11 items-center gap-2 text-base font-bold text-mute hover:text-bone"
        >
          <RotateCcw className="size-4" />
          重打一遍
        </button>
        {!completedIds.includes(loc.id) && (
          <button
            onClick={() => setPickerOpen(true)}
            className="h-11 text-base font-bold text-mute hover:text-bone"
          >
            没打完，先换目标
          </button>
        )}
      </div>
    </div>
  );
};

export const GuidePanel: React.FC = () => {
  const state = useAtlasStore();
  const { currentStepIndex: index, isPlaying, advance, setPlaying, setCompleted, setPickerOpen } = state;
  const { loc, route } = selectCurrent(state);
  const total = route.steps.length;
  const next = route.steps[index + 1];
  const isDone = index >= total;

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo(0, 0);
  }, [index, route.id]);

  const primary = isPlaying
    ? { label: '停止预演', detail: '', onClick: () => setPlaying(false) }
    : isDone
      ? {
          label: '记为已清剿',
          detail: '然后选下一个目标',
          onClick: () => {
            setCompleted(loc.id, true);
            setPickerOpen(true);
          },
        }
      : {
          label: index === BRIEFING ? '开始行动' : next ? '下一步' : '全部完成',
          detail: next ? next.title : '清点战利品',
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
              aria-label="上一步"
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
        <p className="keyboard-hint mt-2.5 text-sm text-mute">空格或 → 下一步，← 上一步，M 看全图</p>
      </footer>
    </div>
  );
};
