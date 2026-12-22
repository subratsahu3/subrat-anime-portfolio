import { useEffect, useRef } from 'react';

/**
 * GPU-friendly floating crimson & royal-purple ember field.
 * Uses layered translucent arcs instead of expensive Canvas shadowBlur
 * so Android & mobile GPUs run smoothly at 60fps.
 */
export default function ReiatsuCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let isMobile = window.innerWidth < 768;
    let width = 0;
    let height = 0;
    let raf = null;

    const setSize = () => {
      isMobile = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    setSize();
    window.addEventListener('resize', setSize, { passive: true });

    const palette = [
      '239, 68, 68',
      '220, 38, 38',
      '147, 51, 234',
      '168, 85, 247',
    ];

    const count = isMobile ? 22 : 44;
    const embers = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -(Math.random() * 0.4 + 0.12),
      alpha: Math.random() * 0.48 + 0.22,
      pulse: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
    }));

    let paused = false;
    const onVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const draw = (time) => {
      if (!paused) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < embers.length; i++) {
          const p = embers[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) {
            p.y = height + 10;
            p.x = Math.random() * width;
          } else if (p.x < -10) {
            p.x = width + 10;
          } else if (p.x > width + 10) {
            p.x = -10;
          }

          const flicker = 0.7 + Math.sin(time * 0.002 + p.pulse) * 0.3;
          const a = p.alpha * flicker;

          // Cheap soft outer halo (replaces costly shadowBlur)
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${a * 0.2})`;
          ctx.fill();

          // Crisp inner core
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${a})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setSize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-85"
    />
  );
}
