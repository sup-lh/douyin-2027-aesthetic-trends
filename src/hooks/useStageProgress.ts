import { useCallback, useEffect, useRef, useState } from 'react';

interface UseStageProgressOptions {
  autoPlayDurationMs?: number;
}

export function useStageProgress(options: UseStageProgressOptions = {}) {
  const { autoPlayDurationMs = 5200 } = options;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [manualProgress, setManualProgress] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const progress = manualProgress !== null ? manualProgress : scrollProgress;

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / scrollable;
      const clamped = Math.min(1, Math.max(0, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTime = performance.now();
    let current = manualProgress !== null ? manualProgress : scrollProgress;
    if (current >= 0.99) current = 0;

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      current += dt / autoPlayDurationMs;
      if (current >= 1) {
        setManualProgress(1);
        setIsPlaying(false);
        return;
      }
      setManualProgress(current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, autoPlayDurationMs]);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && progress >= 0.98) {
        setManualProgress(0);
      }
      return !prev;
    });
  }, [progress]);

  const handleScrub = useCallback((value: number) => {
    setIsPlaying(false);
    setManualProgress(Math.min(1, Math.max(0, value)));
  }, []);

  const handleResetToScroll = useCallback(() => {
    setIsPlaying(false);
    setManualProgress(null);
  }, []);

  return {
    containerRef,
    progress,
    isPlaying,
    isManual: manualProgress !== null,
    handleTogglePlay,
    handleScrub,
    handleResetToScroll,
  };
}
