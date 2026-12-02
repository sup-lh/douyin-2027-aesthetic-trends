import React, { useState } from 'react';
import { Check, Copy, Pause, Play, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { AestheticRecipe } from '../data/recipes';

interface RecipeHudProps {
  recipe: AestheticRecipe;
  progress: number;
  isPlaying: boolean;
  isManual: boolean;
  onTogglePlay: () => void;
  onScrub: (value: number) => void;
  onResetToScroll: () => void;
  theme?: 'dark' | 'light';
}

export const RecipeHud: React.FC<RecipeHudProps> = ({
  recipe,
  progress,
  isPlaying,
  isManual,
  onTogglePlay,
  onScrub,
  onResetToScroll,
  theme = 'dark',
}) => {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(recipe.promptCn);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const isDark = theme === 'dark';

  return (
    <div className="pointer-events-auto absolute bottom-5 left-5 right-5 z-30 flex items-end justify-between gap-3 md:left-8 md:right-8">
      {/* Left: Formula Pill & Interactive Scrubber */}
      <div
        className={`flex flex-wrap items-center gap-3 rounded-full border px-3.5 py-2 backdrop-blur-xl transition-all duration-300 ${
          isDark
            ? 'border-white/15 bg-black/55 text-white shadow-[0_12px_40px_rgba(0,0,0,0.35)]'
            : 'border-black/10 bg-white/82 text-[#141518] shadow-[0_12px_36px_rgba(15,23,42,0.1)]'
        }`}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2 text-left"
          title="展开或收起配方控制栏"
        >
          <span
            className={`font-code inline-flex h-5 items-center rounded-full px-2 text-[10px] font-medium tracking-wider ${
              isDark ? 'bg-white/15 text-white' : 'bg-black/8 text-[#141518]'
            }`}
          >
            {recipe.number} · {recipe.codeName}
          </span>
          <span className="hidden text-xs font-medium opacity-85 sm:inline">
            {recipe.fontLabelCn} × {recipe.materialLabelCn} × {recipe.motionLabelEn}
          </span>
          <SlidersHorizontal className="h-3.5 w-3.5 opacity-60 sm:hidden" />
        </button>

        {expanded && (
          <>
            <span className={`hidden h-3.5 w-px sm:block ${isDark ? 'bg-white/20' : 'bg-black/15'}`} />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause animation' : 'Auto-play animation'}
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                  isDark ? 'bg-white/15 hover:bg-white/25' : 'bg-black/8 hover:bg-black/15'
                }`}
              >
                {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-[0.5px]" />}
              </button>

              <input
                type="range"
                min={0}
                max={100}
                step={0.5}
                value={Math.round(progress * 1000) / 10}
                onChange={(e) => onScrub(Number(e.target.value) / 100)}
                aria-label={`${recipe.codeName} motion progress`}
                className="hud-range w-24 sm:w-32"
              />

              <span className="font-code w-9 text-right text-[11px] tabular-nums opacity-75">
                {Math.round(progress * 100)}%
              </span>

              {isManual && (
                <button
                  type="button"
                  onClick={onResetToScroll}
                  title="恢复跟随页面滚动"
                  className={`flex h-6 items-center gap-1 rounded-full px-2 text-[10px] font-medium transition-colors ${
                    isDark ? 'bg-white/15 hover:bg-white/25' : 'bg-black/8 hover:bg-black/15'
                  }`}
                >
                  <RotateCcw className="h-2.5 w-2.5" />
                  <span className="hidden md:inline">跟随滚动</span>
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Right: 1-Click Copy Prompt Pill */}
      <button
        type="button"
        onClick={handleCopy}
        className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium backdrop-blur-xl transition-all duration-200 ${
          isDark
            ? 'border-white/15 bg-black/55 text-white hover:bg-black/75'
            : 'border-black/10 bg-white/85 text-[#141518] hover:bg-white'
        }`}
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 opacity-75" />}
        <span>{copied ? '已复制提示词' : '复刻 Prompt'}</span>
      </button>
    </div>
  );
};
