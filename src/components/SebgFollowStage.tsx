import React, { useMemo, useState } from 'react';
import { ArrowRight, ExternalLink, Gamepad2, Sparkles, Watch } from 'lucide-react';
import { AESTHETIC_RECIPES } from '../data/recipes';
import { useStageProgress } from '../hooks/useStageProgress';
import { DotMatrixGuide, type GuidePose } from './DotMatrixGuide';
import { RecipeHud } from './RecipeHud';

const SEBG_RECIPE = AESTHETIC_RECIPES[3];

interface ChapterConfig {
  id: number;
  label: string;
  pose: GuidePose;
  speech: string;
  guideLeftPct: number;
  guideBottomPct: number;
  bubbleSide: 'top' | 'right' | 'left';
}

const CHAPTERS: ChapterConfig[] = [
  {
    id: 0,
    label: '01 · HERO',
    pose: 'wave',
    speech: "Hi, I'm Seb. Scroll down and I'll show you around.",
    guideLeftPct: 72,
    guideBottomPct: 14,
    bubbleSide: 'top',
  },
  {
    id: 1,
    label: '02 · ABOUT BIO',
    pose: 'point-up',
    speech: 'Thoughtful motion guides attention without ever getting in the way.',
    guideLeftPct: 16,
    guideBottomPct: 14,
    bubbleSide: 'right',
  },
  {
    id: 2,
    label: '03 · JAEGER-LECOULTRE',
    pose: 'point-right',
    speech: 'Interactive Swiss watchmaking configurator—crafted at 60fps.',
    guideLeftPct: 14,
    guideBottomPct: 13,
    bubbleSide: 'top',
  },
  {
    id: 3,
    label: '04 · RESPAWWWM',
    pose: 'point-left',
    speech: 'I built the frontend and interactive scroll choreography here!',
    guideLeftPct: 78,
    guideBottomPct: 13,
    bubbleSide: 'top',
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export const SebgFollowStage: React.FC = () => {
  const {
    containerRef,
    progress,
    isPlaying,
    isManual,
    handleTogglePlay,
    handleScrub,
    handleResetToScroll,
  } = useStageProgress({ autoPlayDurationMs: 7200 });

  const [mouseNorm, setMouseNorm] = useState({ x: 0, y: 0 });
  const [cheering, setCheering] = useState(false);

  // Map scroll progress [0..1] smoothly across the 4 narrative chapters
  const chapterState = useMemo(() => {
    const scaled = progress * (CHAPTERS.length - 1);
    const idx = Math.min(CHAPTERS.length - 1, Math.floor(scaled + 0.0001));
    const nextIdx = Math.min(CHAPTERS.length - 1, idx + 1);
    const localT = scaled - idx;
    const smoothT = localT * localT * (3 - 2 * localT);

    const activeIdx = Math.min(CHAPTERS.length - 1, Math.round(scaled));
    const leftPct = lerp(CHAPTERS[idx].guideLeftPct, CHAPTERS[nextIdx].guideLeftPct, smoothT);
    const bottomPct = lerp(CHAPTERS[idx].guideBottomPct, CHAPTERS[nextIdx].guideBottomPct, smoothT);

    return {
      activeIdx,
      activeChapter: CHAPTERS[activeIdx],
      leftPct,
      bottomPct,
    };
  }, [progress]);

  const handleSpriteClick = () => {
    setCheering(true);
    setTimeout(() => setCheering(false), 1600);
  };

  const activeIdx = chapterState.activeIdx;
  const activeChapter = chapterState.activeChapter;

  // Dynamic background color across chapters (Cobalt Hero -> Alabaster Bio -> Slate Luxury -> Lavender Gaming)
  const stageBg =
    activeIdx === 0
      ? '#1D75F5'
      : activeIdx === 1
        ? '#F7F8FA'
        : activeIdx === 2
          ? '#EEF1F6'
          : '#DDD6FA';

  const isDarkHero = activeIdx === 0;

  return (
    <section
      id="sebg"
      ref={containerRef}
      className="relative h-[340vh] w-full"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        setMouseNorm({ x: Math.max(-1, Math.min(1, nx)), y: Math.max(-1, Math.min(1, ny)) });
      }}
    >
      <div
        className="sticky top-0 flex h-screen w-full flex-col overflow-hidden transition-colors duration-700"
        style={{ backgroundColor: stageBg }}
      >
        {/* Top Portfolio Navigation Bar */}
        <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-20 md:px-12">
          <div className={isDarkHero ? 'text-white' : 'text-[#14171F]'}>
            <div className="font-rounded-display text-sm font-extrabold leading-tight">Sebastian Graf</div>
            <div className={`text-[11px] font-medium ${isDarkHero ? 'text-white/75' : 'text-neutral-500'}`}>
              frontend developer
            </div>
          </div>

          {/* Chapter Step Pills */}
          <div className="hidden items-center gap-1.5 rounded-full border border-black/8 bg-white/75 p-1 backdrop-blur-md md:flex">
            {CHAPTERS.map((ch, i) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleScrub(i / (CHAPTERS.length - 1))}
                className={`font-code rounded-full px-2.5 py-1 text-[10px] font-medium transition-all ${
                  activeIdx === i
                    ? 'bg-[#1D75F5] text-white shadow-sm'
                    : 'text-neutral-500 hover:text-neutral-900'
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            className={`font-rounded-display inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-sm transition-transform hover:scale-[1.03] ${
              isDarkHero
                ? 'bg-white text-[#1D75F5]'
                : 'bg-[#14171F] text-white'
            }`}
          >
            <span>Get in touch</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </header>

        {/* 4 SCROLL-SWITCHED CONTENT SCENES */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 pb-20 md:px-12">
          {/* CHAPTER 0: Cobalt Hero ("I build websites that move.") */}
          <div
            className="absolute inset-0 flex items-center px-6 pb-20 md:px-12 transition-all duration-500"
            style={{
              opacity: activeIdx === 0 ? 1 : 0,
              transform: `translateY(${activeIdx === 0 ? 0 : -36}px)`,
              pointerEvents: activeIdx === 0 ? 'auto' : 'none',
            }}
          >
            <div className="max-w-xl text-white">
              <div className="font-code mb-4 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[10px] tracking-[0.16em] text-white/90">
                <Sparkles className="h-3 w-3" />
                RECIPE 04 · ROUNDED TYPE × DOT-MATRIX SPRITE
              </div>
              <h2 className="font-rounded-display text-5xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-[4.85rem]">
                I build
                <br />
                websites that
                <br />
                move.
              </h2>
              <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-white/80 sm:text-base">
                滚动页面或点击下方播放按钮，看右侧 4×4 Bayer 半调点阵小人如何丝滑走位，秒变你的专属页面讲解员。
              </p>
            </div>
          </div>

          {/* CHAPTER 1: About Bio (echoing frame 00:19) */}
          <div
            className="absolute inset-0 flex items-center justify-end px-6 pb-20 md:px-12 transition-all duration-500"
            style={{
              opacity: activeIdx === 1 ? 1 : 0,
              transform: `translateY(${activeIdx === 1 ? 0 : activeIdx < 1 ? 36 : -36}px)`,
              pointerEvents: activeIdx === 1 ? 'auto' : 'none',
            }}
          >
            <div className="max-w-2xl rounded-3xl border border-black/6 bg-white p-7 shadow-[0_18px_50px_rgba(15,23,42,0.06)] sm:p-10">
              <div className="font-code mb-4 text-[10px] font-semibold tracking-[0.18em] text-[#1D75F5]">
                ABOUT · SCROLL FOLLOW IN ACTION
              </div>
              <p className="font-rounded-display text-2xl font-bold leading-[1.35] text-[#14171F] sm:text-3xl lg:text-[2.1rem]">
                I&apos;m a full-stack developer with a focus on frontend, based in Lausanne, Switzerland.
                For four years I&apos;ve built fast, accessible websites, and I care most about{' '}
                <span className="rounded-lg bg-[#1D75F5]/12 px-2 py-0.5 text-[#1D75F5]">
                  thoughtful motion
                </span>{' '}
                and interaction design.
              </p>
            </div>
          </div>

          {/* CHAPTER 2: Case Study 01 — Jaeger-LeCoultre (echoing frame 00:20) */}
          <div
            className="absolute inset-0 flex items-center justify-end px-6 pb-20 md:px-12 transition-all duration-500"
            style={{
              opacity: activeIdx === 2 ? 1 : 0,
              transform: `translateY(${activeIdx === 2 ? 0 : activeIdx < 2 ? 36 : -36}px)`,
              pointerEvents: activeIdx === 2 ? 'auto' : 'none',
            }}
          >
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-black/10 bg-[#1B1D24] p-5 text-white shadow-[0_24px_60px_rgba(15,23,42,0.18)] sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Watch className="h-4 w-4 text-amber-300" />
                  <span className="font-rounded-display text-xl font-extrabold tracking-tight sm:text-2xl">
                    Jaeger-LeCoultre
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#14171F]">
                  View project <ExternalLink className="h-3 w-3" />
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Mobile Mockup */}
                <div className="hidden flex-col justify-between rounded-2xl border border-white/15 bg-white p-3.5 text-[#14171F] sm:col-span-4 sm:flex">
                  <div className="font-editorial-serif text-center text-xs font-semibold tracking-wider text-neutral-700">
                    REVERSO TRIBUTE
                  </div>
                  <div className="my-3 flex flex-1 items-center justify-center rounded-xl bg-neutral-100 p-3">
                    <div className="flex h-24 w-16 flex-col items-center justify-center rounded-lg border-2 border-neutral-800 bg-gradient-to-b from-slate-800 to-slate-950 text-white shadow-md">
                      <span className="font-editorial-serif text-[9px] tracking-widest text-amber-200">
                        XII
                      </span>
                      <div className="my-1.5 h-5 w-5 rounded-full border border-amber-300/60" />
                      <span className="font-editorial-serif text-[8px] text-amber-200">VI</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[9px] text-neutral-500">
                    <span>Calibre 822</span>
                    <span className="font-semibold text-neutral-900">1833</span>
                  </div>
                </div>

                {/* Desktop Watchmaker Configurator Mockup */}
                <div className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#FAFAFA] p-5 text-[#14171F] sm:col-span-8">
                  <div className="flex items-center justify-between border-b border-black/8 pb-2.5 text-[10px] text-neutral-400">
                    <span className="font-editorial-serif text-xs font-semibold text-neutral-800">
                      JAEGER-LECOULTRE · SWISS HOROLOGY
                    </span>
                    <span className="font-code">CONFIGURATOR</span>
                  </div>
                  <div className="my-5 flex items-center justify-center gap-4">
                    <div className="h-1.5 w-16 rounded-full bg-neutral-300" />
                    <div className="flex h-16 w-24 items-center justify-center rounded-md border-2 border-neutral-800 bg-white shadow-inner">
                      <div className="text-center">
                        <div className="font-editorial-serif text-[10px] font-semibold tracking-widest">
                          DUOFACE
                        </div>
                        <div className="mt-1 h-1.5 w-10 rounded-full bg-amber-600/80 mx-auto" />
                      </div>
                    </div>
                    <div className="h-1.5 w-16 rounded-full bg-neutral-300" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 border-t border-black/8 pt-3 text-[10px]">
                    <div>
                      <div className="text-neutral-400">CASE</div>
                      <div className="font-semibold">Pink Gold 750</div>
                    </div>
                    <div>
                      <div className="text-neutral-400">POWER</div>
                      <div className="font-semibold">45 Hours</div>
                    </div>
                    <div>
                      <div className="text-neutral-400">MOTION</div>
                      <div className="font-semibold text-[#1D75F5]">60fps Spring</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CHAPTER 3: Case Study 02 — Respawwwm (echoing frame 00:21) */}
          <div
            className="absolute inset-0 flex items-center justify-start px-6 pb-20 md:px-12 transition-all duration-500"
            style={{
              opacity: activeIdx === 3 ? 1 : 0,
              transform: `translateY(${activeIdx === 3 ? 0 : 36}px)`,
              pointerEvents: activeIdx === 3 ? 'auto' : 'none',
            }}
          >
            <div className="w-full max-w-3xl overflow-hidden rounded-3xl border border-indigo-950/10 bg-[#EDE9FE] p-5 text-[#14171F] shadow-[0_24px_60px_rgba(79,70,229,0.14)] sm:p-7">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Gamepad2 className="h-5 w-5 text-indigo-600" />
                  <span className="font-rounded-display text-xl font-extrabold tracking-tight sm:text-2xl">
                    Respawwwm
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#14171F] px-3 py-1 text-[11px] font-bold text-white">
                  View project <ExternalLink className="h-3 w-3" />
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                {/* Dark Gaming Hub Desktop Preview */}
                <div className="rounded-2xl bg-[#11131D] p-4 text-white sm:col-span-8">
                  <div className="mb-3 flex items-center justify-between text-[10px] text-indigo-300">
                    <span className="font-code font-semibold tracking-wider">RESPAWN · ARENA</span>
                    <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[9px]">LIVE TOURNAMENTS</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { title: 'VALORANT', accent: 'from-rose-600/80 to-indigo-950' },
                      { title: 'COUNTER-STRIKE', accent: 'from-amber-500/80 to-slate-900' },
                      { title: 'APEX LEGENDS', accent: 'from-cyan-500/80 to-indigo-950' },
                    ].map((game) => (
                      <div
                        key={game.title}
                        className={`flex h-28 flex-col justify-end rounded-xl bg-gradient-to-t ${game.accent} p-2.5`}
                      >
                        <div className="font-code text-[8px] font-semibold tracking-wider text-white">
                          {game.title}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile Companion App Card */}
                <div className="hidden flex-col justify-between rounded-2xl bg-[#161926] p-3.5 text-white sm:col-span-4 sm:flex">
                  <div className="font-code text-[9px] text-indigo-300">MOBILE HUB</div>
                  <div className="my-2 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-600 p-3 text-center">
                    <div className="font-rounded-display text-sm font-extrabold">MATCH READY</div>
                    <div className="mt-1 text-[9px] text-white/80">128-tick · 12ms</div>
                  </div>
                  <div className="font-code text-center text-[9px] text-white/50">SCROLL FOLLOW DEMO</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING SCROLL-FOLLOW DOT-MATRIX SPRITE GUIDE (glides smoothly across all 4 chapters!) */}
        <div
          className="pointer-events-none absolute z-30 flex flex-col items-center transition-[left,bottom] duration-700 ease-out"
          style={{
            left: `${chapterState.leftPct}%`,
            bottom: `${chapterState.bottomPct}%`,
            transform: 'translateX(-50%)',
          }}
        >
          {/* Live Narrator Speech Bubble */}
          <div className="mb-2 max-w-[230px] rounded-2xl border border-black/10 bg-white px-4 py-2.5 text-center shadow-[0_14px_30px_rgba(15,23,42,0.16)] transition-all duration-300 sm:max-w-[260px]">
            <p className="font-rounded-display text-xs font-bold leading-snug text-[#14171F] sm:text-[13px]">
              {cheering ? 'Woohoo! Click me anytime for a celebratory hop!' : activeChapter.speech}
            </p>
          </div>

          {/* Real-time 4x4 Bayer Ordered Halftone Character */}
          <div className="pointer-events-auto">
            <DotMatrixGuide
              pose={cheering ? 'cheer' : activeChapter.pose}
              lookX={mouseNorm.x}
              lookY={mouseNorm.y}
              onClick={handleSpriteClick}
            />
          </div>
        </div>

        {/* Formula HUD */}
        <RecipeHud
          recipe={SEBG_RECIPE}
          progress={progress}
          isPlaying={isPlaying}
          isManual={isManual}
          onTogglePlay={handleTogglePlay}
          onScrub={handleScrub}
          onResetToScroll={handleResetToScroll}
          theme={isDarkHero ? 'dark' : 'light'}
        />
      </div>
    </section>
  );
};
