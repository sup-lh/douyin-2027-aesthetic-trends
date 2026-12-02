import React, { useState } from 'react';
import { Check, Copy, Layers, Sparkles, Terminal } from 'lucide-react';
import { AESTHETIC_RECIPES } from '../data/recipes';

export const PromptWorkbench: React.FC = () => {
  const [selectedId, setSelectedId] = useState<'pear' | 'topology' | 'andreas' | 'sebg'>('pear');
  const [lang, setLang] = useState<'cn' | 'en'>('cn');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeRecipe = AESTHETIC_RECIPES.find((r) => r.id === selectedId) ?? AESTHETIC_RECIPES[0];

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <section id="prompts" className="relative bg-[#F8F8F6] px-5 py-24 text-[#141518] md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Header (mirroring frame 00:22-00:24 "05 复刻提示词") */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-black/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="font-code mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
              <Terminal className="h-3.5 w-3.5 text-[#1D75F5]" />
              <span>05 · 复刻提示词 &amp; 审美配方手册</span>
            </div>
            <h2 className="text-2xl font-medium tracking-tight text-[#111215] sm:text-3xl">
              拿走即用的 Vibe-Coding 复刻文档
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-neutral-500 sm:text-sm">
            “以上这些网站的字体、材质和动效，我也都整理成了文档。” —— 选择任意一组审美配方，一键复制色板、字体参数或完整 AI 复刻提示词。
          </p>
        </div>

        {/* Recipe Tabs */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {AESTHETIC_RECIPES.map((recipe) => {
              const isActive = recipe.id === selectedId;
              return (
                <button
                  key={recipe.id}
                  type="button"
                  onClick={() => setSelectedId(recipe.id)}
                  className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    isActive
                      ? 'border-[#141518] bg-[#141518] text-white shadow-sm'
                      : 'border-black/10 bg-white text-neutral-600 hover:border-black/25 hover:text-neutral-900'
                  }`}
                >
                  <span className="font-code text-[10px] opacity-70">{recipe.number}</span>
                  <span>{recipe.codeName}</span>
                  <span className="hidden opacity-60 sm:inline">· {recipe.motionLabelCn}</span>
                </button>
              );
            })}
          </div>

          {/* Language Toggle */}
          <div className="inline-flex rounded-full border border-black/10 bg-white p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setLang('cn')}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                lang === 'cn' ? 'bg-[#141518] text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              中文 Prompt
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                lang === 'en' ? 'bg-[#141518] text-white' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              English Prompt
            </button>
          </div>
        </div>

        {/* Main Spec + Prompt Split Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Recipe Design Tokens & Engineering Breakdown */}
          <div className="flex flex-col justify-between rounded-2xl border border-black/8 bg-white p-6 shadow-[0_2px_16px_rgba(0,0,0,0.03)] lg:col-span-5">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-code text-[11px] font-semibold text-[#1D75F5]">
                    RECIPE {activeRecipe.number} · {activeRecipe.codeName}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-[#111215]">{activeRecipe.titleCn}</h3>
                </div>
                <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-[11px] font-medium text-neutral-700">
                  {activeRecipe.vibeTag}
                </span>
              </div>

              {/* 3-Axis Breakdown */}
              <div className="grid grid-cols-1 gap-2.5 rounded-xl border border-black/6 bg-[#FAFAF8] p-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-400">字体 Typography</span>
                  <span className="font-medium text-neutral-900">
                    {activeRecipe.fontLabelCn} · {activeRecipe.fontStack}
                  </span>
                </div>
                <div className="h-px bg-black/6" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-400">材质 Material</span>
                  <span className="font-medium text-neutral-900">
                    {activeRecipe.materialLabelCn} ({activeRecipe.materialLabelEn})
                  </span>
                </div>
                <div className="h-px bg-black/6" />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-neutral-400">动效 Motion</span>
                  <span className="font-code font-medium text-neutral-900">
                    {activeRecipe.motionLabelEn} · {activeRecipe.motionLabelCn}
                  </span>
                </div>
              </div>

              {/* Click-to-Copy Color Tokens */}
              <div>
                <div className="mb-2 flex items-center justify-between text-[11px] font-medium text-neutral-500">
                  <span>核心色板（点击复制 Hex）</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {activeRecipe.colors.map((color) => {
                    const key = `color-${color.hex}`;
                    const isCopied = copiedKey === key;
                    return (
                      <button
                        key={color.hex}
                        type="button"
                        onClick={() => copyText(key, color.hex)}
                        className="flex items-center gap-2.5 rounded-xl border border-black/8 bg-white px-2.5 py-2 text-left transition-colors hover:border-black/25"
                      >
                        <span
                          className="h-6 w-6 shrink-0 rounded-lg border border-black/10"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-medium text-neutral-900">
                            {color.name}
                          </div>
                          <div className="font-code text-[10px] text-neutral-500">
                            {isCopied ? 'Copied!' : color.hex}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Engineering Notes */}
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-neutral-500">
                  <Layers className="h-3.5 w-3.5" />
                  <span>本项目工程实现亮点</span>
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-600">
                  {activeRecipe.engineeringNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D75F5]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Dark Editorial Prompt Terminal (directly echoing frame 00:22-00:24) */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-black/15 bg-[#121318] text-white shadow-[0_18px_48px_rgba(15,23,42,0.16)] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="font-code ml-2 text-[11px] text-white/55">
                  {activeRecipe.number}_{activeRecipe.id}_{lang}.prompt.md
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    `prompt-${activeRecipe.id}-${lang}`,
                    lang === 'cn' ? activeRecipe.promptCn : activeRecipe.promptEn
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
              >
                {copiedKey === `prompt-${activeRecipe.id}-${lang}` ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>已复制</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>复制提示词</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex-1 p-6">
              <div className="font-code mb-4 flex items-center gap-2 text-[11px] text-sky-300/80">
                <Sparkles className="h-3.5 w-3.5" />
                <span>原声解说：“{activeRecipe.quoteCn}”</span>
              </div>

              <pre className="font-code whitespace-pre-wrap rounded-xl border border-white/10 bg-black/35 p-5 text-xs leading-7 text-neutral-100 sm:text-[13px]">
                {lang === 'cn' ? activeRecipe.promptCn : activeRecipe.promptEn}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.03] px-5 py-3 text-[11px] text-white/55">
              <span>提示：可直接贴入 Antigravity / Cursor / v0 复刻同款美学</span>
              <span className="font-code">douyin-2027-aesthetic-trends</span>
            </div>
          </div>
        </div>

        {/* Clean Footer Attribution */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-black/10 pt-6 text-xs text-neutral-500 sm:flex-row">
          <div>
            灵感源自抖音作品《2027 审美趋势 | 高级感设计第二期》· 浩辰 Alex (AI 版)
          </div>
          <div className="font-code text-[11px] text-neutral-400">
            React · TypeScript · Tailwind · WebGL GLSL · 4×4 Bayer Dithering
          </div>
        </footer>
      </div>
    </section>
  );
};
