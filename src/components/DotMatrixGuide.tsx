import React, { useEffect, useRef } from 'react';

export type GuidePose = 'wave' | 'point-up' | 'point-right' | 'point-left' | 'cheer';

interface DotMatrixGuideProps {
  pose: GuidePose;
  lookX: number; // -1 to 1
  lookY: number; // -1 to 1
  onClick?: () => void;
  className?: string;
}

// Authentic 4x4 Bayer ordered dithering threshold matrix (normalized 0..1)
const BAYER_4X4 = [
  [0 / 16, 8 / 16, 2 / 16, 10 / 16],
  [12 / 16, 4 / 16, 14 / 16, 6 / 16],
  [3 / 16, 11 / 16, 1 / 16, 9 / 16],
  [15 / 16, 7 / 16, 13 / 16, 5 / 16],
];

const BUF_W = 104;
const BUF_H = 112;

export const DotMatrixGuide: React.FC<DotMatrixGuideProps> = ({
  pose,
  lookX,
  lookY,
  onClick,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const poseRef = useRef<GuidePose>(pose);
  const lookRef = useRef({ x: lookX, y: lookY });

  poseRef.current = pose;
  lookRef.current = { x: lookX, y: lookY };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const offscreen = document.createElement('canvas');
    offscreen.width = BUF_W;
    offscreen.height = BUF_H;
    const octx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!octx) return;

    const pixelScale = 3;
    canvas.width = BUF_W * pixelScale;
    canvas.height = BUF_H * pixelScale;

    let rafId = 0;
    const start = performance.now();

    const drawShadedEllipse = (
      x: number,
      y: number,
      rx: number,
      ry: number,
      lightOffsetX: number,
      lightOffsetY: number,
      bright: number,
      dark: number
    ) => {
      const grad = octx.createRadialGradient(
        x + lightOffsetX,
        y + lightOffsetY,
        Math.min(rx, ry) * 0.12,
        x,
        y,
        Math.max(rx, ry) * 1.15
      );
      grad.addColorStop(0, `rgb(${bright},${bright},${bright})`);
      grad.addColorStop(0.62, `rgb(${Math.round((bright + dark) * 0.54)},${Math.round((bright + dark) * 0.54)},${Math.round((bright + dark) * 0.54)})`);
      grad.addColorStop(1, `rgb(${dark},${dark},${dark})`);
      octx.fillStyle = grad;
      octx.beginPath();
      octx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      octx.fill();
    };

    const drawLimb = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      width: number,
      shade = 195
    ) => {
      octx.save();
      octx.lineCap = 'round';
      octx.lineWidth = width;
      octx.strokeStyle = `rgb(${shade},${shade},${shade})`;
      octx.beginPath();
      octx.moveTo(x1, y1);
      octx.lineTo(x2, y2);
      octx.stroke();

      // Subtle rim highlight along top of arm
      octx.lineWidth = Math.max(1.5, width * 0.35);
      octx.strokeStyle = 'rgb(245,245,245)';
      octx.beginPath();
      octx.moveTo(x1, y1 - 1.5);
      octx.lineTo(x2, y2 - 1.5);
      octx.stroke();
      octx.restore();
    };

    const renderFrame = (now: number) => {
      const t = (now - start) * 0.001;
      const currentPose = poseRef.current;
      const gaze = lookRef.current;

      // Idle breathing & cheerful hop
      const hop = currentPose === 'cheer' ? Math.abs(Math.sin(t * 9.5)) * -7 : Math.sin(t * 2.4) * 1.8;
      const cx = BUF_W * 0.52;
      const cy = BUF_H * 0.44 + hop;

      octx.clearRect(0, 0, BUF_W, BUF_H);

      // 1. Torso / Rounded sweater body
      drawShadedEllipse(cx, cy + 38, 26, 23, -7, -10, 238, 72);

      // Crewneck collar shadow ring
      octx.strokeStyle = 'rgb(64,64,64)';
      octx.lineWidth = 2.4;
      octx.beginPath();
      octx.arc(cx, cy + 20, 12, 0.25, Math.PI - 0.25);
      octx.stroke();

      // 2. Ears
      drawShadedEllipse(cx - 21, cy + 2, 4.5, 5.5, -1, -2, 235, 95);
      drawShadedEllipse(cx + 21, cy + 2, 4.5, 5.5, -1, -2, 235, 95);

      // 3. Head (3D shaded sphere)
      drawShadedEllipse(cx, cy, 21.5, 22, -7, -8, 250, 82);

      // 4. Sculpted puffy hair dome / beanie cap (matches Seb's iconic silhouette in 00:17-00:21)
      drawShadedEllipse(cx - 1, cy - 16, 22, 13.5, -6, -6, 178, 36);
      drawShadedEllipse(cx + 9, cy - 19, 10, 8, -3, -3, 198, 52);
      drawShadedEllipse(cx - 12, cy - 14, 9.5, 8.5, -3, -3, 175, 42);

      // 5. Eyes with live cursor tracking + natural periodic blink
      const blinkCycle = t % 3.8;
      const isBlinking = blinkCycle > 3.62 && blinkCycle < 3.76;
      const ex = gaze.x * 3.2;
      const ey = gaze.y * 2.2;

      const leftEyeX = cx - 7.2 + ex;
      const rightEyeX = cx + 7.2 + ex;
      const eyeY = cy + 0.5 + ey;

      // Eyebrows
      octx.strokeStyle = 'rgb(28,28,28)';
      octx.lineWidth = 2.2;
      octx.lineCap = 'round';
      const browLift = currentPose === 'cheer' || currentPose === 'wave' ? -1.4 : 0;
      octx.beginPath();
      octx.moveTo(leftEyeX - 4, eyeY - 7.5 + browLift);
      octx.quadraticCurveTo(leftEyeX, eyeY - 9.5 + browLift, leftEyeX + 3.5, eyeY - 7.5 + browLift);
      octx.moveTo(rightEyeX - 3.5, eyeY - 7.5 + browLift);
      octx.quadraticCurveTo(rightEyeX, eyeY - 9.5 + browLift, rightEyeX + 4, eyeY - 7.5 + browLift);
      octx.stroke();

      if (isBlinking) {
        octx.strokeStyle = 'rgb(18,18,18)';
        octx.lineWidth = 2.2;
        octx.beginPath();
        octx.moveTo(leftEyeX - 3.5, eyeY);
        octx.lineTo(leftEyeX + 3.5, eyeY);
        octx.moveTo(rightEyeX - 3.5, eyeY);
        octx.lineTo(rightEyeX + 3.5, eyeY);
        octx.stroke();
      } else {
        // White sclera highlight + crisp dark pupil
        octx.fillStyle = 'rgb(255,255,255)';
        octx.beginPath();
        octx.ellipse(leftEyeX, eyeY, 4.3, 5.1, 0, 0, Math.PI * 2);
        octx.ellipse(rightEyeX, eyeY, 4.3, 5.1, 0, 0, Math.PI * 2);
        octx.fill();

        octx.fillStyle = 'rgb(14,14,14)';
        octx.beginPath();
        octx.ellipse(leftEyeX + ex * 0.25, eyeY + ey * 0.2, 2.3, 3.0, 0, 0, Math.PI * 2);
        octx.ellipse(rightEyeX + ex * 0.25, eyeY + ey * 0.2, 2.3, 3.0, 0, 0, Math.PI * 2);
        octx.fill();

        // Catchlight spark
        octx.fillStyle = 'rgb(255,255,255)';
        octx.fillRect(leftEyeX - 1, eyeY - 1.5, 1.5, 1.5);
        octx.fillRect(rightEyeX - 1, eyeY - 1.5, 1.5, 1.5);
      }

      // Friendly smile
      octx.strokeStyle = 'rgb(24,24,24)';
      octx.lineWidth = 2.1;
      octx.beginPath();
      const smileWidth = currentPose === 'cheer' ? 7.2 : 5.6;
      octx.arc(cx + ex * 0.45, cy + 8.5 + ey * 0.3, smileWidth, 0.2, Math.PI - 0.2);
      octx.stroke();

      // 6. Dynamic Pose Arms & Hands (Waving / Pointing Up / Pointing Right / Pointing Left / Cheer)
      if (currentPose === 'wave') {
        const waveAngle = Math.sin(t * 7.2) * 0.38;
        const handX = cx - 34 + Math.sin(waveAngle) * 7;
        const handY = cy + 6 - Math.cos(waveAngle) * 14;
        drawLimb(cx - 20, cy + 31, handX, handY, 8.5, 200);
        // Open waving hand palm + tiny fingers
        drawShadedEllipse(handX, handY - 3, 6.2, 6.2, -2, -2, 250, 120);
        for (let f = -1; f <= 1; f++) {
          drawLimb(handX + f * 3, handY - 7, handX + f * 4.5, handY - 13, 2.8, 232);
        }
      } else if (currentPose === 'point-up') {
        const bob = Math.sin(t * 4.2) * 2.5;
        const handX = cx + 29;
        const handY = cy + 16 + bob;
        drawLimb(cx + 19, cy + 31, handX, handY, 8, 200);
        drawShadedEllipse(handX, handY, 5.5, 5.5, -1, -2, 248, 120);
        // Index finger pointing up-right
        drawLimb(handX + 2, handY - 2, handX + 11, handY - 10, 3.2, 242);
      } else if (currentPose === 'point-right') {
        const nudge = Math.sin(t * 4.5) * 3;
        const handX = cx + 33 + nudge;
        const handY = cy + 24;
        drawLimb(cx + 18, cy + 32, handX, handY, 8, 205);
        drawShadedEllipse(handX, handY, 5.4, 5.4, -1, -2, 248, 118);
        drawLimb(handX + 3, handY - 1, handX + 13, handY - 2, 3.2, 246);
      } else if (currentPose === 'point-left') {
        const nudge = Math.sin(t * 4.5) * 3;
        const handX = cx - 33 - nudge;
        const handY = cy + 22;
        drawLimb(cx - 18, cy + 32, handX, handY, 8, 205);
        drawShadedEllipse(handX, handY, 5.4, 5.4, -1, -2, 248, 118);
        drawLimb(handX - 3, handY - 1, handX - 13, handY - 3, 3.2, 246);
      } else if (currentPose === 'cheer') {
        const sway = Math.sin(t * 10) * 4;
        drawLimb(cx - 20, cy + 28, cx - 35, cy - 6 + sway, 8, 210);
        drawShadedEllipse(cx - 35, cy - 8 + sway, 5.8, 5.8, -1, -2, 252, 120);
        drawLimb(cx + 20, cy + 28, cx + 35, cy - 6 - sway, 8, 210);
        drawShadedEllipse(cx + 35, cy - 8 - sway, 5.8, 5.8, -1, -2, 252, 120);
      }

      // 7. Apply 4x4 Bayer Ordered Halftone Dithering onto visible canvas!
      const imgData = octx.getImageData(0, 0, BUF_W, BUF_H).data;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let y = 0; y < BUF_H; y++) {
        for (let x = 0; x < BUF_W; x++) {
          const idx = (y * BUF_W + x) * 4;
          const alpha = imgData[idx + 3];
          if (alpha < 45) continue;

          const lum = imgData[idx] / 255;
          const threshold = BAYER_4X4[y & 3][x & 3];

          // Crisp monochrome dot-matrix pixel: white highlight dot vs deep charcoal ink dot
          const isBright = lum > threshold;
          ctx.fillStyle = isBright ? '#F8FAFC' : '#14171F';
          ctx.fillRect(x * pixelScale, y * pixelScale, pixelScale, pixelScale);
        }
      }

      // Playful dot sparkles during cheer click!
      if (currentPose === 'cheer') {
        ctx.fillStyle = '#F8FAFC';
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + t * 2.5;
          const dist = 42 + Math.sin(t * 8 + i) * 5;
          const sx = Math.round((cx + Math.cos(ang) * dist) * pixelScale);
          const sy = Math.round((cy - 4 + Math.sin(ang) * dist * 0.7) * pixelScale);
          ctx.fillRect(sx, sy, 4, 4);
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Interactive dot-matrix guide Seb"
      title="点一下点阵小人试试！"
      className={`group relative cursor-pointer select-none focus:outline-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="h-auto w-[170px] drop-shadow-[0_14px_24px_rgba(15,23,42,0.18)] transition-transform duration-200 group-hover:scale-[1.04] sm:w-[215px] md:w-[245px]"
        style={{ imageRendering: 'pixelated' }}
      />
    </button>
  );
};
