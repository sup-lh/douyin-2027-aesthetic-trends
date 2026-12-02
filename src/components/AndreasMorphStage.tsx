import React, { useMemo, useState } from 'react';
import { AESTHETIC_RECIPES } from '../data/recipes';
import { useStageProgress } from '../hooks/useStageProgress';
import { RecipeHud } from './RecipeHud';

const ANDREAS_RECIPE = AESTHETIC_RECIPES[2];

const SKY_BLUES = ['#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#0284C7'];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

interface MorphTile {
  id: number;
  // Grid position inside the inline badge (8 cols x 4 rows)
  col: number;
  row: number;
  // Starting offset (vw / vh relative to badge center) along bottom cloud horizon
  startX: number;
  startY: number;
  arcX: number;
  stagger: number;
  color: string;
  targetVisible: boolean;
}

// Cloud silhouette mask inside an 8x4 pixel emblem
const BADGE_CLOUD_MASK = [
  0, 0, 1, 1, 1, 0, 0, 0,
  0, 1, 1, 1, 1, 1, 1, 0,
  1, 1, 1, 1, 1, 1, 1, 1,
  0, 1, 1, 1, 1, 1, 1, 0,
];

const BADGE_COLORS = [
  '#E0F2FE', '#BAE6FD', '#BAE6FD', '#7DD3FC', '#38BDF8', '#7DD3FC', '#E0F2FE', '#FFFFFF',
  '#BAE6FD', '#7DD3FC', '#38BDF8', '#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE',
  '#7DD3FC', '#38BDF8', '#0EA5E9', '#0284C7', '#0EA5E9', '#38BDF8', '#7DD3FC', '#BAE6FD',
  '#E0F2FE', '#BAE6FD', '#7DD3FC', '#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE', '#FFFFFF',
];

export const AndreasMorphStage: React.FC = () => {
  const {
    containerRef,
    progress,
    isPlaying,
    isManual,
    handleTogglePlay,
    handleScrub,
    handleResetToScroll,
  } = useStageProgress({ autoPlayDurationMs: 5200 });

  const [hoveredPixel, setHoveredPixel] = useState<number | null>(null);

  // Deterministic bottom sky-blue pixel cloud horizon (32 cols x 4 rows)
  const horizonRows = useMemo(() => {
    const cols = 32;
    const rows = 4;
    const cells: { col: number; row: number; color: string; opacity: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Sculpted puffy cloud contour across the viewport bottom
        const puff =
          Math.sin(c * 0.42) * 0.55 +
          Math.cos(c * 0.19 + 1.1) * 0.55 +
          Math.sin(c * 0.85) * 0.22;
        const threshold = (rows - 1 - r) * 0.45 - 0.55;
        if (puff > threshold || r === rows - 1) {
          const paletteIdx = Math.min(
            SKY_BLUES.length - 1,
            Math.max(0, Math.floor(((r + 0.8) / rows) * 4.5 + ((c * 3 + r * 7) % 3) * 0.6))
          );
          cells.push({
            col: c,
            row: r,
            color: SKY_BLUES[paletteIdx],
            opacity: r === 0 ? 0.82 : 1,
          });
        }
      }
    }
    return cells;
  }, []);

  // Top-right floating sky-blue pixel cloud cluster (echoing frame 00:12-00:13)
  const cornerCloud = useMemo(() => {
    const pattern = [
      [0, 0, 1, 2, 3, 4, 3, 2],
      [0, 1, 2, 3, 4, 5, 4, 3],
      [1, 2, 3, 4, 3, 4, 3, 2],
      [0, 0, 1, 2, 2, 3, 2, 1],
      [0, 0, 0, 0, 1, 2, 1, 0],
    ];
    return pattern;
  }, []);

  // Flying morph pixel tiles that detach from the bottom cloud and drill straight into the headline!
  const morphTiles = useMemo<MorphTile[]>(() => {
    const tiles: MorphTile[] = [];
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 8; col++) {
        const idx = row * 8 + col;
        const spread = (col - 3.5) * 62 + ((idx * 29) % 44) - 22;
        tiles.push({
          id: idx,
          col,
          row,
          startX: spread,
          startY: 290 + row * 26 + ((idx * 17) % 36),
          arcX: (col - 3.5) * 24,
          stagger: ((col * 3 + row * 5) % 10) * 0.022,
          color: BADGE_COLORS[idx],
          targetVisible: BADGE_CLOUD_MASK[idx] === 1,
        });
      }
    }
    return tiles;
  }, []);

  // Master morph progress: 0 = "Designer who / ships with vision", 1 = "Design [☁] Engineer / who ships growth"
  const morphP = smoothstep(0.14, 0.78, progress);
  const badgeExpand = smoothstep(0.24, 0.72, progress);
  const designerTailFade = 1 - smoothstep(0.16, 0.42, progress);
  const engineerFade = smoothstep(0.45, 0.76, progress);
  const line2OldFade = 1 - smoothstep(0.25, 0.54, progress);
  const line2NewFade = smoothstep(0.48, 0.80, progress);

  return (
    <section id="andreas" ref={containerRef} className="relative h-[280vh] w-full bg-white text-[#181A1F]">
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden bg-white">
        {/* Top Minimal Portfolio Nav (echoing frame 00:11-00:16) */}
        <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-20 md:px-12">
          <div className="flex items-center gap-6 text-xs font-medium text-neutral-600">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-neutral-900 font-italic-serif text-sm italic text-white">
              A
            </span>
            <span className="text-neutral-900">Work</span>
            <span>About</span>
            <span className="hidden sm:inline">Writing</span>
            <span className="hidden sm:inline">Play</span>
          </div>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="rounded-full bg-[#141518] px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-[1.03] hover:bg-black"
          >
            Book a call
          </button>
        </header>

        {/* Top-Right Ambient Sky-Blue Pixel Cloud Cluster */}
        <div
          className="pointer-events-none absolute right-6 top-28 z-0 hidden flex-col gap-1 transition-transform duration-500 sm:flex md:right-14"
          style={{
            transform: `translate3d(${-morphP * 48}px, ${morphP * 24}px, 0) scale(${1 - morphP * 0.14})`,
            opacity: 1 - morphP * 0.25,
          }}
        >
          {cornerCloud.map((row, rIdx) => (
            <div key={rIdx} className="flex gap-1">
              {row.map((val, cIdx) => (
                <span
                  key={cIdx}
                  className="h-4 w-4 rounded-[2px] md:h-5 md:w-5"
                  style={{
                    backgroundColor: val === 0 ? 'transparent' : SKY_BLUES[val],
                  }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* CENTERPIECE HEADLINE WITH LIVE PIXEL CLOUD SCROLL MORPH */}
        <main className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
          <div className="font-code mb-5 inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-sky-50/70 px-3 py-1 text-[10px] tracking-[0.16em] text-sky-700">
            <span>RECIPE 03 · ITALIC SERIF × PIXEL CLOUDS</span>
          </div>

          {/* Line 1: "Designer who"  ==>  "Design [☁ pixel cloud] Engineer" */}
          <h2 className="font-italic-serif flex flex-wrap items-center justify-center text-5xl font-normal italic leading-[1.08] tracking-[-0.02em] text-[#141518] sm:text-6xl md:text-7xl lg:text-[5.2rem]">
            <span>Design</span>

            {/* "er who" collapses smoothly as the cloud drills in */}
            <span
              className="inline-block overflow-hidden whitespace-nowrap align-baseline"
              style={{
                maxWidth: `${designerTailFade * 240}px`,
                opacity: designerTailFade,
                transform: `translateY(${(1 - designerTailFade) * -10}px)`,
              }}
            >
              er who
            </span>

            {/* INLINE PIXEL-CLOUD TARGET SLOT where the flying bottom cloud pixels dock! */}
            <span
              className="relative mx-1 inline-flex items-center justify-center align-middle"
              style={{
                width: `${badgeExpand * 108}px`,
                height: '56px',
                marginLeft: `${badgeExpand * 14}px`,
                marginRight: `${badgeExpand * 14}px`,
              }}
            >
              {/* The 32 flying cloud pixels converging directly into the headline */}
              <span className="relative block h-[48px] w-[96px]">
                {morphTiles.map((tile) => {
                  const localP = smoothstep(0.08 + tile.stagger, 0.72 + tile.stagger, progress);
                  // Curved quadratic bezier trajectory from bottom sky-blue cloud horizon into the headline slot
                  const inv = 1 - localP;
                  const x =
                    inv * inv * tile.startX +
                    2 * inv * localP * tile.arcX +
                    localP * localP * 0;
                  const y =
                    inv * inv * tile.startY +
                    2 * inv * localP * (tile.startY * 0.26 - 30) +
                    localP * localP * 0;

                  const scale = tile.targetVisible
                    ? 0.55 + localP * 0.45
                    : Math.max(0, 1 - localP * 1.45);
                  const opacity = tile.targetVisible
                    ? smoothstep(0.04, 0.25, localP)
                    : Math.max(0, 0.85 * (1 - localP * 1.6));

                  const isHovered = hoveredPixel === tile.id;

                  return (
                    <span
                      key={tile.id}
                      onMouseEnter={() => setHoveredPixel(tile.id)}
                      onMouseLeave={() => setHoveredPixel(null)}
                      className="pointer-events-auto absolute h-[11px] w-[11px] rounded-[1.5px] transition-colors duration-200"
                      style={{
                        left: `${tile.col * 12}px`,
                        top: `${tile.row * 12}px`,
                        backgroundColor: isHovered ? '#0284C7' : tile.color,
                        transform: `translate3d(${x}px, ${y}px, 0) scale(${isHovered ? scale * 1.25 : scale})`,
                        opacity,
                        boxShadow:
                          localP > 0.65 && tile.targetVisible
                            ? '0 2px 10px rgba(14, 165, 233, 0.22)'
                            : 'none',
                      }}
                    />
                  );
                })}
              </span>
            </span>

            {/* "Engineer" slides in gracefully on the right */}
            <span
              className="inline-block overflow-hidden whitespace-nowrap align-baseline"
              style={{
                maxWidth: `${engineerFade * 360}px`,
                opacity: engineerFade,
                transform: `translateX(${(1 - engineerFade) * 24}px)`,
              }}
            >
              Engineer
            </span>
          </h2>

          {/* Line 2 Cross-Morph: "ships with vision" ==> "who ships growth" */}
          <div className="font-italic-serif relative mt-3 h-[4.5rem] w-full text-4xl font-normal italic leading-[1.12] tracking-[-0.02em] text-[#141518] sm:h-[5.4rem] sm:text-6xl md:text-7xl lg:h-[6.2rem] lg:text-[5rem]">
            <div
              className="absolute inset-0 flex items-center justify-center whitespace-nowrap"
              style={{
                opacity: line2OldFade,
                transform: `translateY(${(1 - line2OldFade) * -18}px)`,
                filter: `blur(${(1 - line2OldFade) * 4}px)`,
              }}
            >
              ships with vision
            </div>
            <div
              className="absolute inset-0 flex items-center justify-center whitespace-nowrap"
              style={{
                opacity: line2NewFade,
                transform: `translateY(${(1 - line2NewFade) * 18}px)`,
                filter: `blur(${(1 - line2NewFade) * 4}px)`,
              }}
            >
              who ships <span className="ml-3 text-[#0284C7]">growth</span>
            </div>
          </div>

          {/* Crisp Editorial Bio Paragraph */}
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-neutral-500 sm:text-[15px]">
            I&apos;m Andreas, making precise, joyful interfaces and the tools to build them — from first
            sketch to production so your team ships and your business grows.
          </p>
        </main>

        {/* BOTTOM SKY-BLUE PIXEL CLOUD HORIZON (parts softly as tiles fly upward into the title) */}
        <div className="relative z-10 h-28 w-full overflow-hidden sm:h-36">
          <div
            className="mx-auto grid h-full w-full max-w-none grid-cols-[repeat(32,minmax(0,1fr))] grid-rows-4 gap-[2px] px-1 transition-transform duration-300"
            style={{
              transform: `translateY(${morphP * 28}px)`,
            }}
          >
            {Array.from({ length: 128 }).map((_, idx) => {
              const r = Math.floor(idx / 32);
              const c = idx % 32;
              const match = horizonRows.find((cell) => cell.col === c && cell.row === r);
              // Center cloud pixels dip slightly as their tiles ascend into the headline
              const centerDist = Math.abs(c - 15.5) / 16;
              const liftFade = centerDist < 0.35 && r < 2 ? 1 - morphP * 0.85 : 1;

              return (
                <div
                  key={idx}
                  className="h-full w-full rounded-[2px] transition-all duration-300 hover:scale-95 hover:brightness-95"
                  style={{
                    backgroundColor: match ? match.color : 'transparent',
                    opacity: match ? match.opacity * liftFade : 0,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Formula HUD */}
        <RecipeHud
          recipe={ANDREAS_RECIPE}
          progress={progress}
          isPlaying={isPlaying}
          isManual={isManual}
          onTogglePlay={handleTogglePlay}
          onScrub={handleScrub}
          onResetToScroll={handleResetToScroll}
          theme="light"
        />
      </div>
    </section>
  );
};
