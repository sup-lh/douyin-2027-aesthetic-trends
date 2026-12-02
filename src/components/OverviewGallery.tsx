import React from 'react';
import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { AESTHETIC_RECIPES } from '../data/recipes';

export const OverviewGallery: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="overview" className="relative bg-[#F8F8F6] px-5 pb-20 pt-24 text-[#141518] md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Top Archival Editorial Header (mirroring Alex's summary spec layout) */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs tracking-wide text-neutral-500">
              <span className="font-code inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-800">
                <Sparkles className="h-3 w-3 text-[#1D75F5]" />
                2027 AESTHETIC TRENDS · VOL. 02
              </span>
              <span>浩辰 Alex (AI 版) · 4 组网站审美配方</span>
            </div>

            <h1 className="text-3xl font-medium tracking-tight text-[#111215] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              高级感网页设计的
              <span className="font-italic-serif italic text-[#2368B8]"> 四组核心配方</span>
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              拆解 2027 高级感设计第二期的四大标杆案例：用
              <strong className="font-medium text-neutral-900">「字体人格 × 材质画面 × 滚动动效」</strong>
              三维配方构建可交互、可滚动体验、可一键复制复刻提示词的活体设计实验室。
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToSection('pear')}
              className="inline-flex items-center gap-2 rounded-full bg-[#141518] px-5 py-2.5 text-xs font-medium text-white transition-transform hover:scale-[1.02] hover:bg-black"
            >
              <span>开始沉浸式体验</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('prompts')}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white px-4 py-2.5 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-50"
            >
              <span>查看复刻提示词</span>
            </button>
          </div>
        </div>

        {/* 2x2 Editorial Recipe Matrix */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {AESTHETIC_RECIPES.map((recipe) => (
            <button
              key={recipe.id}
              type="button"
              onClick={() => scrollToSection(recipe.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-white p-4 text-left shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-black/18 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
            >
              {/* Card Header Meta */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="font-code text-xs font-semibold text-neutral-400">{recipe.number}</span>
                  <span className="font-code text-xs font-semibold tracking-wider text-neutral-900">
                    {recipe.codeName}
                  </span>
                </div>
                <span className="font-code inline-flex items-center gap-1 text-[11px] text-neutral-400 transition-colors group-hover:text-neutral-900">
                  <span>体验动效</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              {/* Bespoke Visual Miniature Preview */}
              <div className="relative mb-4 aspect-[16/9] w-full overflow-hidden rounded-xl border border-black/6">
                {recipe.id === 'pear' && (
                  <div className="relative flex h-full w-full bg-[#2368B8]">
                    <div className="flex w-[58%] flex-col justify-center px-5 text-white">
                      <span className="font-code mb-1.5 text-[9px] uppercase tracking-[0.2em] text-white/60">
                        Serif · Oil Painting
                      </span>
                      <div className="font-editorial-serif text-2xl leading-[1.05] sm:text-[1.7rem]">
                        Pear makes you appear.
                      </div>
                      <div className="mt-2.5 inline-flex w-fit rounded-sm border border-white/30 px-2 py-0.5 font-code text-[8px] tracking-widest text-white/80">
                        CURTAIN REVEAL
                      </div>
                    </div>
                    <div className="relative w-[42%] overflow-hidden">
                      <img
                        src="/art/pear-classical-portrait.jpg"
                        alt="Classical oil portrait"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#2368B8] to-transparent" />
                    </div>
                  </div>
                )}

                {recipe.id === 'topology' && (
                  <div
                    className="relative flex h-full w-full flex-col justify-between p-5"
                    style={{
                      background:
                        'radial-gradient(ellipse 95% 65% at 54% 48%, #06070A 0%, #06070A 9%, #22D3EE 13%, #F8FAFC 17%, #F59E0B 21%, #E2E8F0 25%, #3B82F6 31%, #FFFFFF 37%, #FB7185 43%, #E2E8F0 49%, #22D3EE 57%, #F8FAFC 65%, #A855F7 73%, #F1F5F9 84%, #FFFFFF 100%)',
                    }}
                  >
                    <div className="flex items-center justify-between text-[9px] font-medium tracking-widest text-neutral-700/80">
                      <span className="font-thin-sans text-[11px] font-medium lowercase tracking-tight text-neutral-900">
                        topology
                      </span>
                      <span className="font-code uppercase">SCROLL ZOOM</span>
                    </div>
                    <div className="font-thin-sans text-2xl font-light tracking-[-0.03em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)] sm:text-3xl">
                      Meet us
                      <br />
                      at the edge.
                    </div>
                  </div>
                )}

                {recipe.id === 'andreas' && (
                  <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white px-5">
                    {/* Top-right sky-blue pixel cloud cluster */}
                    <div className="absolute right-3 top-3 grid grid-cols-5 gap-0.5 opacity-95">
                      {[
                        '#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9',
                        '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#38BDF8',
                        '#FFFFFF', '#E0F2FE', '#BAE6FD', '#7DD3FC', '#BAE6FD',
                      ].map((c, idx) => (
                        <span key={idx} className="h-2.5 w-2.5" style={{ backgroundColor: c }} />
                      ))}
                    </div>
                    <div className="font-italic-serif text-center text-2xl italic leading-tight text-[#181A1F] sm:text-[1.75rem]">
                      <span className="inline-flex items-center gap-2">
                        <span>Design</span>
                        <span className="inline-grid grid-cols-4 gap-[1px] rounded-[2px] align-middle">
                          {['#BAE6FD', '#38BDF8', '#0EA5E9', '#7DD3FC', '#7DD3FC', '#0EA5E9', '#38BDF8', '#BAE6FD'].map(
                            (c, i) => (
                              <span key={i} className="h-2 w-2" style={{ backgroundColor: c }} />
                            )
                          )}
                        </span>
                        <span>Engineer</span>
                      </span>
                      <div className="text-neutral-500">who ships with vision</div>
                    </div>
                    {/* Bottom sky-blue pixel horizon */}
                    <div className="absolute inset-x-0 bottom-0 flex h-5 items-end justify-between px-1">
                      {['#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE', '#7DD3FC', '#38BDF8', '#0EA5E9', '#38BDF8', '#BAE6FD'].map(
                        (c, i) => (
                          <span
                            key={i}
                            className="w-full transition-all duration-500 group-hover:-translate-y-0.5"
                            style={{
                              height: `${10 + ((i * 7) % 12)}px`,
                              backgroundColor: c,
                            }}
                          />
                        )
                      )}
                    </div>
                  </div>
                )}

                {recipe.id === 'sebg' && (
                  <div className="relative flex h-full w-full items-center justify-between overflow-hidden bg-[#1D75F5] px-5 text-white">
                    <div className="z-10 max-w-[58%]">
                      <div className="mb-1 text-[10px] font-semibold text-white/75">Sebastian Graf</div>
                      <div className="font-rounded-display text-2xl font-extrabold leading-[1.06] sm:text-[1.65rem]">
                        I build websites that move.
                      </div>
                    </div>
                    {/* Stylized Dot-Matrix Sprite Preview */}
                    <div className="relative flex flex-col items-end">
                      <div className="mb-1.5 rounded-lg bg-white px-2.5 py-1 text-[9px] font-semibold text-[#14171F] shadow-sm">
                        Hi, I&apos;m Seb!
                      </div>
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-white/25 bg-[radial-gradient(#111_1.2px,transparent_1.2px),radial-gradient(#fff_1.2px,#d9e5f8_1.2px)] bg-[length:4px_4px] shadow-inner transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
                        <div className="flex gap-2.5 -translate-y-1">
                          <span className="h-2.5 w-2 rounded-full bg-[#111]" />
                          <span className="h-2.5 w-2 rounded-full bg-[#111]" />
                        </div>
                        <div className="absolute bottom-4 h-1.5 w-4 rounded-b-full border-b-2 border-[#111]" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Recipe Formula Strip */}
              <div className="mb-2 flex flex-wrap items-center gap-1.5 text-xs font-medium text-neutral-900">
                <span className="rounded-md bg-neutral-100 px-2 py-0.5">{recipe.fontLabelCn}</span>
                <span className="text-neutral-300">×</span>
                <span className="rounded-md bg-neutral-100 px-2 py-0.5">{recipe.materialLabelCn}</span>
                <span className="text-neutral-300">×</span>
                <span className="font-code rounded-md bg-[#141518] px-2 py-0.5 text-[11px] text-white">
                  {recipe.motionLabelEn}
                </span>
              </div>

              <p className="text-xs leading-relaxed text-neutral-500">“{recipe.quoteCn}”</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
