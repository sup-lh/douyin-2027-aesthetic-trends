import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AESTHETIC_RECIPES } from '../data/recipes';
import { useStageProgress } from '../hooks/useStageProgress';
import { RecipeHud } from './RecipeHud';

const PEAR_RECIPE = AESTHETIC_RECIPES[0];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const PearCurtainStage: React.FC = () => {
  const {
    containerRef,
    progress,
    isPlaying,
    isManual,
    handleTogglePlay,
    handleScrub,
    handleResetToScroll,
  } = useStageProgress({ autoPlayDurationMs: 5600 });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const progressRef = useRef(0);
  const [imgLoaded, setImgLoaded] = useState(false);

  progressRef.current = progress;

  useEffect(() => {
    const img = new Image();
    img.src = '/art/pear-classical-portrait.jpg';
    img.onload = () => {
      portraitImgRef.current = img;
      setImgLoaded(true);
    };
  }, []);

  // Real-time Canvas Velvet Curtain Reveal + Oil Brush Smear + Sculptural Act II Backdrop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let time = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      time += 0.014;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const p = progressRef.current;
      const ptr = pointerRef.current;

      ctx.clearRect(0, 0, w, h);

      // Curtain sweep normalized progress: starts right edge (1.08) and sweeps past left edge (-0.22)
      const revealP = smoothstep(0.08, 0.88, p);
      const curtainCenterX = w * (1.12 - revealP * 1.38);
      const curtainHalfWidth = w * (0.24 + Math.sin(revealP * Math.PI) * 0.14);

      // 1. ACT II (UNVEILED SCENE — drawn on the RIGHT of the sweeping curtain, directly echoing frame 00:04)
      if (revealP > 0.01) {
        ctx.save();
        ctx.beginPath();
        // Clip everything to the right of the curved curtain spine
        ctx.moveTo(w + 10, -10);
        for (let y = 0; y <= h + 20; y += 20) {
          const ny = y / h;
          const wave =
            Math.sin(ny * Math.PI * 1.45 - time * 1.1 + revealP * 3.2) * (44 * Math.sin(revealP * Math.PI)) +
            (ptr.x - 0.5) * 18;
          ctx.lineTo(curtainCenterX + wave, y);
        }
        ctx.lineTo(w + 10, h + 10);
        ctx.closePath();
        ctx.clip();

        // Rich cerulean gallery sky gradient
        const skyGrad = ctx.createLinearGradient(0, 0, w, h);
        skyGrad.addColorStop(0, '#2B7CD3');
        skyGrad.addColorStop(0.55, '#1D5CA8');
        skyGrad.addColorStop(1, '#123A70');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, w, h);

        // Sweeping luminous golden silk ribbon (inspired by frame 00:04!)
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(-w * 0.05, h * 0.82);
        ctx.bezierCurveTo(
          w * 0.16,
          h * (0.36 + Math.sin(time * 0.7) * 0.03),
          w * 0.42,
          h * 0.12,
          w * 0.64,
          h * 0.44
        );
        ctx.bezierCurveTo(w * 0.76, h * 0.62, w * 0.88, h * 0.25, w * 1.08, h * 0.15);
        ctx.lineWidth = Math.max(26, w * 0.036);
        const ribbonGrad = ctx.createLinearGradient(0, h * 0.8, w, h * 0.15);
        ribbonGrad.addColorStop(0, '#D9C7A3');
        ribbonGrad.addColorStop(0.45, '#F3E5C3');
        ribbonGrad.addColorStop(0.75, '#B69254');
        ribbonGrad.addColorStop(1, '#E6D6B0');
        ctx.strokeStyle = ribbonGrad;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(10, 18, 35, 0.35)';
        ctx.shadowBlur = 32;
        ctx.stroke();

        // Sculptural dark velvety impasto mountain/wave form in lower right (echoing 00:04 textured dark wool/brushstroke wave)
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h + 20);
        ctx.bezierCurveTo(
          w * 0.26,
          h * 0.42,
          w * 0.56,
          h * (0.14 + (ptr.y - 0.5) * 0.04),
          w * 0.82,
          h * 0.26
        );
        ctx.bezierCurveTo(w * 0.94, h * 0.32, w * 1.02, h * 0.45, w + 20, h * 0.42);
        ctx.lineTo(w + 20, h + 20);
        ctx.closePath();

        const velvetMass = ctx.createRadialGradient(
          w * 0.56,
          h * 0.38,
          w * 0.04,
          w * 0.62,
          h * 0.68,
          w * 0.72
        );
        velvetMass.addColorStop(0, '#5E5B56');
        velvetMass.addColorStop(0.32, '#2B2B2E');
        velvetMass.addColorStop(0.68, '#141518');
        velvetMass.addColorStop(1, '#090A0D');
        ctx.fillStyle = velvetMass;
        ctx.fill();

        // Fine tactile brush-fur / woven tapestry strokes across the dark sculptural form
        ctx.clip();
        ctx.strokeStyle = 'rgba(235, 226, 206, 0.11)';
        ctx.lineWidth = 1.2;
        const rows = 46;
        for (let i = 0; i < rows; i++) {
          const yBase = h * 0.18 + (i / rows) * h * 0.86;
          ctx.beginPath();
          for (let x = w * 0.16; x <= w + 10; x += 28) {
            const nx = x / w;
            const yOff =
              Math.sin(nx * 10 + i * 0.38 + time * 0.6) * 14 +
              Math.cos(nx * 24 - i * 0.2) * 4;
            if (x === w * 0.16) ctx.moveTo(x, yBase + yOff);
            else ctx.lineTo(x, yBase + yOff);
          }
          ctx.stroke();
        }
        ctx.restore();
        ctx.restore();
      }

      // 2. DIRECTIONAL OIL-PAINT SMEAR / MOTION TRAIL JUST LEFT OF THE CURTAIN EDGE (echoing 00:03)
      const img = portraitImgRef.current;
      const smearIntensity = Math.sin(revealP * Math.PI);
      if (img && smearIntensity > 0.02) {
        const rightBoxX = w * 0.46;
        const rightBoxW = w * 0.54;
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const boxAspect = rightBoxW / h;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;
        if (imgAspect > boxAspect) {
          sw = img.naturalHeight * boxAspect;
          sx = (img.naturalWidth - sw) * 0.5;
        } else {
          sh = img.naturalWidth / boxAspect;
          sy = (img.naturalHeight - sh) * 0.14;
        }

        // Draw subtle horizontal directional motion-blur ghosts trailing left from the sweeping curtain
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, 0);
        for (let y = 0; y <= h + 20; y += 20) {
          const ny = y / h;
          const wave =
            Math.sin(ny * Math.PI * 1.45 - time * 1.1 + revealP * 3.2) * (44 * smearIntensity) +
            (ptr.x - 0.5) * 18;
          ctx.lineTo(curtainCenterX + wave, y);
        }
        ctx.lineTo(0, h + 10);
        ctx.closePath();
        ctx.clip();

        const layers = 6;
        for (let i = 1; i <= layers; i++) {
          const shift = -i * 18 * smearIntensity;
          ctx.globalAlpha = (0.14 * smearIntensity) / i;
          ctx.drawImage(img, sx, sy, sw, sh, rightBoxX + shift, 0, rightBoxW, h);
        }
        ctx.restore();
      }

      // 3. PHYSICAL SILK-VELVET THEATRE CURTAIN SHEET SWEEPING SMOOTHLY ACROSS THE FRAME
      if (smearIntensity > 0.005) {
        const leftEdgeX = curtainCenterX - curtainHalfWidth;
        const rightEdgeX = curtainCenterX + curtainHalfWidth;

        ctx.save();
        ctx.beginPath();
        for (let y = 0; y <= h + 24; y += 20) {
          const ny = y / h;
          const waveL =
            Math.sin(ny * Math.PI * 1.45 - time * 1.1 + revealP * 3.2) * (44 * smearIntensity) +
            (ptr.x - 0.5) * 18;
          const x = leftEdgeX + waveL;
          if (y === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let y = h + 24; y >= 0; y -= 20) {
          const ny = y / h;
          const waveR =
            Math.sin(ny * Math.PI * 1.45 - time * 1.1 + revealP * 3.2 + 0.9) * (36 * smearIntensity) +
            (ptr.x - 0.5) * 18;
          ctx.lineTo(rightEdgeX + waveR, y);
        }
        ctx.closePath();

        // Continuous multi-stop silk-velvet lighting gradient (smooth specular ridges, zero harsh banding)
        const drapeGrad = ctx.createLinearGradient(leftEdgeX, 0, rightEdgeX, 0);
        const peakAlpha = Math.min(0.95, 0.38 + smearIntensity * 0.58);
        drapeGrad.addColorStop(0.0, 'rgba(18, 22, 34, 0.0)');
        drapeGrad.addColorStop(0.14, `rgba(14, 16, 22, ${(peakAlpha * 0.72).toFixed(3)})`);
        drapeGrad.addColorStop(0.28, `rgba(54, 52, 56, ${(peakAlpha * 0.92).toFixed(3)})`);
        drapeGrad.addColorStop(0.42, `rgba(12, 13, 18, ${peakAlpha.toFixed(3)})`);
        drapeGrad.addColorStop(0.56, `rgba(74, 70, 68, ${(peakAlpha * 0.94).toFixed(3)})`);
        drapeGrad.addColorStop(0.70, `rgba(16, 17, 22, ${(peakAlpha * 0.96).toFixed(3)})`);
        drapeGrad.addColorStop(0.84, `rgba(48, 46, 52, ${(peakAlpha * 0.62).toFixed(3)})`);
        drapeGrad.addColorStop(1.0, 'rgba(18, 22, 34, 0.0)');
        ctx.fillStyle = drapeGrad;
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [imgLoaded]);

  const revealP = smoothstep(0.08, 0.88, progress);
  const actOneOpacity = 1 - smoothstep(0.28, 0.62, progress);
  const actTwoOpacity = smoothstep(0.55, 0.86, progress);
  // Clip path synced roughly with the curtain spine so Act I smoothly gives way to Act II
  const actOneClipRight = Math.max(0, Math.min(100, revealP * 112));

  return (
    <section
      id="pear"
      ref={containerRef}
      className="relative h-[270vh] w-full bg-[#2368B8]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* ACT I LAYER: Cerulean Editorial Canvas + Museum Classical Oil Painting */}
        <div
          className="absolute inset-0 bg-[#2368B8]"
          style={{
            clipPath: `inset(0 ${actOneClipRight}% 0 0)`,
          }}
        >
          {/* Right Classical Oil Portrait */}
          <div className="absolute inset-y-0 right-0 w-full overflow-hidden md:w-[56%]">
            <img
              src="/art/pear-classical-portrait.jpg"
              alt="Classical Renaissance draped figure oil painting"
              className="h-full w-full object-cover object-top transition-transform duration-300"
              style={{
                transform: `scale(${1.04 + progress * 0.08}) translateX(${-progress * 20}px)`,
                filter: `blur(${Math.sin(revealP * Math.PI) * 3.5}px)`,
              }}
            />
            {/* Museum chiaroscuro & seamless cerulean feather blend */}
            <div className="pointer-events-none absolute inset-y-0 -left-4 w-48 bg-gradient-to-r from-[#2368B8] via-[#2368B8]/85 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#16457E]/55 via-transparent to-black/20" />
          </div>

          {/* Left Editorial Typography */}
          <div
            className="relative z-10 flex h-full flex-col justify-between px-6 pb-20 pt-20 text-white md:px-14 lg:px-20"
            style={{
              opacity: actOneOpacity,
              transform: `translateY(${-progress * 26}px)`,
            }}
          >
            {/* Top Minimal Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4 text-[11px] tracking-[0.22em] text-white/75">
              <span className="font-editorial-serif text-lg tracking-normal text-white">Pear</span>
              <div className="font-code flex items-center gap-6 text-[10px]">
                <span className="hidden sm:inline">RECIPE 01 · SERIF × OIL PAINTING</span>
                <span>ABOUT ↗</span>
              </div>
            </div>

            {/* Hero Serif Display */}
            <div className="max-w-xl">
              <h2 className="font-editorial-serif text-5xl font-normal leading-[1.02] tracking-[-0.015em] text-white sm:text-6xl lg:text-[4.65rem]">
                Pear makes you appear.
              </h2>
              <p className="font-editorial-serif mt-5 max-w-md text-xl leading-snug text-white/85 sm:text-2xl">
                Not an agency on the clock,
                <br />a partner in the upside.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="font-code group inline-flex items-center gap-2.5 border border-white/40 bg-[#122640]/45 px-4 py-2.5 text-[11px] tracking-[0.18em] text-white backdrop-blur-sm transition-all hover:border-white hover:bg-white hover:text-[#18447A]"
                >
                  <span>REQUEST INTRODUCTION</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Editorial Bottom Footnote */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/75 md:flex-row md:items-end">
              <span className="font-code text-[10px] tracking-[0.2em] text-white/60">
                01 / SCROLL TO PULL THE CURTAIN
              </span>
              <p className="max-w-md text-[11px] leading-relaxed text-white/80">
                We&apos;re built around editorial craftsmanship, where high-contrast serif typography meets
                museum-grade oil chiaroscuro — revealing timeless brand presence through theatrical motion.
              </p>
            </div>
          </div>
        </div>

        {/* REAL-TIME CANVAS LAYER: Velvet Theatre Curtain + Smear + Unveiled Act II Artwork */}
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" />

        {/* ACT II UNVEILED EDITORIAL CONTENT (appears gracefully behind the pulled velvet curtain) */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-6 pb-24 pt-20 text-white md:px-14 lg:px-20"
          style={{
            opacity: actTwoOpacity,
            transform: `translateY(${(1 - actTwoOpacity) * 32}px)`,
          }}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4 text-[11px] tracking-[0.22em] text-white/80">
            <span className="font-editorial-serif text-lg tracking-normal text-white">Pear · Act II</span>
            <span className="font-code text-[10px]">CURTAIN UNVEILED</span>
          </div>

          <div className="max-w-2xl">
            <span className="font-code mb-3 inline-block rounded-full border border-[#E6D6B0]/40 bg-black/25 px-3 py-1 text-[10px] tracking-[0.2em] text-[#F3E5C3]">
              TIMELESS PRESENCE · 古典贵气配方
            </span>
            <h3 className="font-editorial-serif text-4xl font-normal leading-[1.06] text-white sm:text-5xl lg:text-6xl">
              Crafted in permanence,
              <br />
              <span className="italic text-[#F3E5C3]">unveiled in motion.</span>
            </h3>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              大面积钴蓝天色托举高对比衬线体，古典油画赋予历史沉淀感；当厚重丝绒帷幕携笔触拖影扫过视野，静态画廊瞬间转为剧场级品牌叙事。
            </p>
          </div>

          <div className="grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-5 text-xs">
            <div>
              <div className="font-code text-[10px] text-[#F3E5C3]/80">TYPOGRAPHY</div>
              <div className="mt-1 font-medium text-white">Cormorant Garamond</div>
            </div>
            <div>
              <div className="font-code text-[10px] text-[#F3E5C3]/80">MATERIAL</div>
              <div className="mt-1 font-medium text-white">古典油画 × 剧场丝绒</div>
            </div>
            <div>
              <div className="font-code text-[10px] text-[#F3E5C3]/80">MOTION</div>
              <div className="mt-1 font-medium text-white">Curtain Reveal 拉帘揭幕</div>
            </div>
          </div>
        </div>

        {/* Formula HUD */}
        <RecipeHud
          recipe={PEAR_RECIPE}
          progress={progress}
          isPlaying={isPlaying}
          isManual={isManual}
          onTogglePlay={handleTogglePlay}
          onScrub={handleScrub}
          onResetToScroll={handleResetToScroll}
          theme="dark"
        />
      </div>
    </section>
  );
};
