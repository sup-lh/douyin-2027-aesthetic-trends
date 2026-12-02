import React, { useEffect, useRef } from 'react';
import { AESTHETIC_RECIPES } from '../data/recipes';
import { useStageProgress } from '../hooks/useStageProgress';
import { RecipeHud } from './RecipeHud';

const TOPOLOGY_RECIPE = AESTHETIC_RECIPES[1];

const VERTEX_SHADER = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  varying vec2 v_uv;
  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_progress;
  uniform vec2 u_mouse;

  // Spectral thin-film iridescence cosine palette
  vec3 iridescence(float phase) {
    vec3 a = vec3(0.55, 0.56, 0.60);
    vec3 b = vec3(0.45, 0.44, 0.42);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.05, 0.35, 0.68);
    return a + b * cos(6.28318 * (c * phase + d));
  }

  void main() {
    vec2 uv = v_uv;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    // Mouse subtle parallax drift
    vec2 m = (u_mouse - 0.5) * vec2(0.16, 0.12);

    // Smooth camera dive / zoom progression
    float z = smoothstep(0.0, 1.0, u_progress);
    float zoom = mix(1.0, 0.34, pow(z, 0.85));

    // Elliptical foreshortening in hero (00:06) flattening into direct vortex dive (00:09)
    float ySquash = mix(1.55, 1.06, smoothstep(0.05, 0.72, z));
    vec2 centerShift = mix(vec2(0.04, 0.05), vec2(0.0, 0.0), smoothstep(0.0, 0.65, z));
    vec2 q = (p - centerShift - m * (1.0 - z * 0.5)) * vec2(1.0, ySquash) * zoom;

    // Gentle organic vortex twist as you dive in
    float angle = atan(q.y, q.x);
    float rRaw = length(q);
    float wobble = sin(angle * 2.0 + u_time * 0.65 + z * 3.0) * (0.012 + z * 0.024)
                 + cos(angle * 3.0 - u_time * 0.45) * (0.008 + z * 0.014);
    float r = max(0.0001, rRaw + wobble * smoothstep(0.02, 0.28, rRaw));

    // Concentric sinusoidal topographic wave rings
    float freq = mix(68.0, 42.0, z);
    float wavePhase = r * freq - u_time * 1.45 - z * 16.0;
    float wave = sin(wavePhase);
    float slope = cos(wavePhase);

    // 3D studio lighting on pearlescent silver-white wave crests
    vec3 lightDir = normalize(vec3(-0.35 + m.x * 1.5, 0.65, 0.85));
    vec2 radialDir = normalize(q + vec2(0.0001));
    vec3 normal = normalize(vec3(radialDir * slope * 0.62, 1.0));
    float diff = clamp(dot(normal, lightDir), 0.0, 1.0);
    float spec = pow(clamp(dot(reflect(-lightDir, normal), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);

    // Pearl silver base color (bright studio look from 00:06-00:08)
    vec3 pearlDark = vec3(0.70, 0.73, 0.78);
    vec3 pearlBright = vec3(0.975, 0.982, 0.995);
    vec3 baseCol = mix(pearlDark, pearlBright, smoothstep(-0.85, 0.85, wave) * 0.72 + diff * 0.35);

    // Thin-film laser spectral dispersion along wave flanks & grazing angles (periodic in angle -> zero seam)
    float filmPhase = r * 4.2 + slope * 0.24 - u_time * 0.14 + z * 1.3 + sin(angle * 2.0 + u_time * 0.2) * 0.14;
    vec3 rainbow = iridescence(filmPhase);
    float dispersionMask = pow(abs(slope), 1.4) * mix(0.28, 0.88, smoothstep(0.18, 0.82, z));
    // Extra prismatic flare near center & outer diagonal grazing angles
    float centerBoost = smoothstep(0.55, 0.06, r) * mix(0.22, 0.72, z);
    float colorStrength = clamp(dispersionMask + centerBoost * 0.55, 0.0, 0.92);

    vec3 col = mix(baseCol, mix(baseCol, rainbow, 0.88), colorStrength);
    col += vec3(1.0) * spec * 0.32;

    // Subtle crisp metallic contour line on crests
    float ridge = smoothstep(0.86, 0.99, wave);
    col = mix(col, vec3(1.0), ridge * 0.25);

    // Obsidian vortex singularity opening as Scroll Zoom deepens (00:09-00:10)
    float holeRadius = mix(0.008, 0.23, smoothstep(0.32, 0.96, z));
    float organicHole = rRaw + sin(angle * 2.0 + 0.8 + u_time * 0.5) * (holeRadius * 0.14)
                             + cos(angle * 3.0 - u_time * 0.4) * (holeRadius * 0.07);
    float holeMask = smoothstep(holeRadius * 0.82, holeRadius * 1.18, organicHole);

    // Dark iridescent inner rim around the black vortex mouth
    float innerRim = (1.0 - smoothstep(holeRadius * 1.0, holeRadius * 1.75, organicHole)) * holeMask;
    col = mix(col, iridescence(filmPhase + 0.35) * 1.12, innerRim * smoothstep(0.3, 0.85, z) * 0.75);

    vec3 obsidian = vec3(0.024, 0.028, 0.042);
    col = mix(obsidian, col, holeMask);

    // Subtle dark gradient in lower-left during hero state for crisp white thin typography readability
    float textScrim = smoothstep(0.65, 0.0, length(uv - vec2(0.15, 0.28))) * (1.0 - smoothstep(0.1, 0.55, z));
    col = mix(col, col * 0.62, textScrim * 0.55);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export const TopologyZoomStage: React.FC = () => {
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
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  progressRef.current = progress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { antialias: true, powerPreference: 'high-performance' });

    let rafId = 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      if (gl) {
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    // WebGL primary path
    if (gl) {
      const compile = (type: number, source: string) => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader);
          return null;
        }
        return shader;
      };

      const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
      const program = gl.createProgram();

      if (vs && fs && program) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);

          const buffer = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
          gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
            gl.STATIC_DRAW
          );

          const posLoc = gl.getAttribLocation(program, 'a_pos');
          gl.enableVertexAttribArray(posLoc);
          gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

          const uRes = gl.getUniformLocation(program, 'u_res');
          const uTime = gl.getUniformLocation(program, 'u_time');
          const uProgress = gl.getUniformLocation(program, 'u_progress');
          const uMouse = gl.getUniformLocation(program, 'u_mouse');

          const renderGl = (now: number) => {
            const t = (now - startTime) * 0.001;
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.uniform1f(uTime, t);
            gl.uniform1f(uProgress, progressRef.current);
            gl.uniform2f(uMouse, mouseRef.current.x, 1.0 - mouseRef.current.y);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            rafId = requestAnimationFrame(renderGl);
          };

          rafId = requestAnimationFrame(renderGl);
          return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
          };
        }
      }
    }

    // Graceful Canvas 2D Fallback (concentric iridescent rings + obsidian vortex)
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => window.removeEventListener('resize', resize);
    }

    const render2d = (now: number) => {
      const t = (now - startTime) * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      const z = progressRef.current;

      ctx.fillStyle = '#F3F5F8';
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const maxR = Math.hypot(w, h) * 0.65;
      const ringCount = 34;

      for (let i = ringCount; i >= 1; i--) {
        const frac = i / ringCount;
        const radius = frac * maxR * (1 + z * 1.4);
        const hue = (i * 22 + t * 40 + z * 180) % 360;
        ctx.beginPath();
        ctx.ellipse(cx, cy, radius, radius * (0.64 + z * 0.3), 0, 0, Math.PI * 2);
        ctx.lineWidth = Math.max(4, maxR / ringCount);
        ctx.strokeStyle =
          i % 2 === 0
            ? `hsla(${hue}, ${Math.round(35 + z * 55)}%, 76%, 0.85)`
            : 'rgba(248, 250, 252, 0.92)';
        ctx.stroke();
      }

      if (z > 0.3) {
        const holeR = ((z - 0.3) / 0.7) * Math.min(w, h) * 0.34;
        ctx.beginPath();
        ctx.arc(cx, cy, holeR, 0, Math.PI * 2);
        ctx.fillStyle = '#06070A';
        ctx.fill();
      }

      rafId = requestAnimationFrame(render2d);
    };

    rafId = requestAnimationFrame(render2d);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Typography transitions
  const heroFade = 1 - smoothstep(0.15, 0.56, progress);
  const heroScale = 1 + smoothstep(0.0, 0.6, progress) * 0.48;
  const vortexReveal = smoothstep(0.56, 0.92, progress);

  return (
    <section
      id="topology"
      ref={containerRef}
      className="relative h-[300vh] w-full bg-[#F3F5F8]"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseRef.current = {
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        };
      }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* WebGL Holographic Laser Ripple & Vortex Canvas */}
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

        {/* Minimal Topology Top Navigation */}
        <div className="pointer-events-none relative z-20 flex items-center justify-between px-6 pt-20 md:px-14 lg:px-20">
          <div className="flex items-center gap-2">
            <span className="font-thin-sans text-lg font-medium tracking-[-0.03em] text-neutral-900">
              topology
            </span>
          </div>
          <div className="font-code hidden items-center gap-7 text-[10px] font-medium tracking-[0.18em] text-neutral-800/80 md:flex">
            <span>ABOUT</span>
            <span>INVESTMENTS</span>
            <span>TEAM</span>
            <span>FRONTIER</span>
            <span>CONTACT</span>
          </div>
        </div>

        {/* HERO TYPOGRAPHY (scales & flies past the viewer during Scroll Zoom) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-end px-6 pb-28 md:px-14 lg:px-20"
          style={{
            opacity: heroFade,
            transform: `scale(${heroScale}) translateZ(0)`,
            transformOrigin: '25% 65%',
          }}
        >
          <div className="max-w-2xl">
            <h2 className="font-thin-sans text-6xl font-light leading-[0.98] tracking-[-0.04em] text-white drop-shadow-[0_6px_28px_rgba(15,23,42,0.35)] sm:text-7xl lg:text-[6rem]">
              Meet us
              <br />
              at the edge.
            </h2>
            <p className="font-thin-sans mt-5 max-w-sm text-base font-light leading-relaxed text-white/95 drop-shadow-[0_2px_12px_rgba(15,23,42,0.45)] sm:text-lg">
              We&apos;re an early stage emerging tech venture firm.
            </p>
          </div>
        </div>

        {/* INNER VORTEX WORDMARK (emerges inside the obsidian singularity, echoing frame 00:10 "jump.") */}
        <div
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
          style={{
            opacity: vortexReveal,
            transform: `scale(${0.72 + vortexReveal * 0.28})`,
          }}
        >
          <span className="font-code mb-2 text-[10px] tracking-[0.26em] text-cyan-300/80">
            VORTEX CORE · SCROLL ZOOM
          </span>
          <div className="font-thin-sans text-5xl font-extralight tracking-[-0.04em] text-white sm:text-6xl lg:text-7xl">
            jump.
          </div>
          <p className="mt-3 max-w-xs text-xs font-light tracking-wide text-white/65 sm:text-sm">
            无衬线细体 × 镭射波纹 · 一秒坠入未来漩涡
          </p>
        </div>

        {/* Formula HUD */}
        <RecipeHud
          recipe={TOPOLOGY_RECIPE}
          progress={progress}
          isPlaying={isPlaying}
          isManual={isManual}
          onTogglePlay={handleTogglePlay}
          onScrub={handleScrub}
          onResetToScroll={handleResetToScroll}
          theme={progress > 0.62 ? 'dark' : 'light'}
        />
      </div>
    </section>
  );
};
