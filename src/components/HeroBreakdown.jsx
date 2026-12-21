import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * 7 irregular polygonal glass shards that tile 100% seamlessly over the hero portrait.
 * Together they cover the entire (0%..100%)² frame with zero gaps at rest.
 */
const SHARD_POLYGONS = [
  'polygon(0% 0%, 36% 0%, 28% 42%, 0% 36%)',
  'polygon(36% 0%, 72% 0%, 62% 38%, 28% 42%)',
  'polygon(72% 0%, 100% 0%, 100% 44%, 62% 38%)',
  'polygon(0% 36%, 28% 42%, 34% 76%, 0% 72%)',
  'polygon(28% 42%, 62% 38%, 70% 68%, 34% 76%)',
  'polygon(62% 38%, 100% 44%, 100% 100%, 70% 68%)',
  'polygon(0% 72%, 34% 76%, 70% 68%, 100% 100%, 0% 100%)',
];

function generateRandomVectors() {
  return SHARD_POLYGONS.map((_, idx) => {
    // Spread shards outward in varied 3D directions based on rough quadrant + random jitter
    const dirX = idx === 0 || idx === 3 || idx === 6 ? -1 : idx === 2 || idx === 5 ? 1 : Math.random() > 0.5 ? 1 : -1;
    const dirY = idx < 3 ? -1 : idx >= 5 ? 1 : Math.random() > 0.5 ? 1 : -1;
    return {
      tx: dirX * (90 + Math.random() * 145),
      ty: dirY * (65 + Math.random() * 125),
      tz: (Math.random() - 0.35) * 260,
      rx: (Math.random() - 0.5) * 44,
      ry: (Math.random() - 0.5) * 48,
      rz: (Math.random() - 0.5) * 28,
      scale: 0.78 + Math.random() * 0.16,
      delayFactor: 0.85 + Math.random() * 0.32,
    };
  });
}

export default function HeroBreakdown() {
  const [p, setP] = useState(0); // 0 = intact seamless portrait, 1 = scattered in 3D
  const [vectors, setVectors] = useState(() => generateRandomVectors());
  const wasScatteredRef = useRef(false);

  useEffect(() => {
    let raf = null;
    const update = () => {
      const vh = window.innerHeight || 800;
      const raw = window.scrollY / (vh * 0.72);
      const clamped = Math.min(Math.max(raw, 0), 1);

      // Re-randomize shard break-apart vectors every time user scrolls down & back up!
      if (clamped > 0.3) {
        wasScatteredRef.current = true;
      } else if (clamped < 0.02 && wasScatteredRef.current) {
        wasScatteredRef.current = false;
        setVectors(generateRandomVectors());
      }

      setP(clamped);
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Smooth cubic ease for responsive scroll feel
  const ease = p * p * (3 - 2 * p);

  return (
    <section
      id="hero"
      className="relative pt-24 sm:pt-28 pb-12 px-4 sm:px-6 overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Ambient drifting halos for 3D liquid glass refraction */}
      <div
        className="reiatsu-halo halo-drift-a w-[460px] h-[460px] -top-24 -left-32"
        style={{ background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)' }}
      />
      <div
        className="reiatsu-halo halo-drift-b w-[480px] h-[480px] top-12 -right-28"
        style={{ background: 'radial-gradient(circle, #dc2626 0%, #f97316 35%, transparent 72%)' }}
      />

      <div className="max-w-6xl mx-auto" style={{ transformStyle: 'preserve-3d' }}>
        <div
          className="relative min-h-[540px] sm:min-h-[610px] rounded-[2rem] overflow-visible glass-panel border border-white/15 flex items-center"
          style={{
            transform: `translate3d(0, 0, ${-ease * 28}px) rotateX(${ease * 3.5}deg) scale(${1 - ease * 0.03})`,
            transformStyle: 'preserve-3d',
            borderColor: `rgba(192, 132, 252, ${0.15 + ease * 0.35})`,
            transition: 'transform 70ms linear, border-color 120ms linear',
          }}
        >
          {/* Clipped background surface for clean intact liquid-glass corners */}
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden pointer-events-none">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(135deg, rgba(168,85,247,0.08) 0%, transparent 45%, rgba(249,115,22,0.09) 100%)',
              }}
            />
          </div>

          {/* 7 Irregular 3D Polygon Glass Shards of the Hero Portrait */}
          <div
            className="absolute inset-0 hero-split-mask rounded-[2rem]"
            style={{
              perspective: '1300px',
              transformStyle: 'preserve-3d',
              overflow: ease > 0.02 ? 'visible' : 'hidden',
            }}
          >
            {SHARD_POLYGONS.map((clipPath, idx) => {
              const v = vectors[idx];
              const localEase = Math.min(ease * v.delayFactor, 1);
              return (
                <div
                  key={idx}
                  aria-hidden="true"
                  className="absolute inset-0 will-change-transform rounded-[2rem]"
                  style={{
                    clipPath,
                    backgroundImage: 'url(/images/hero-portrait.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: '72% 25%',
                    transform: `translate3d(${v.tx * localEase}px, ${v.ty * localEase}px, ${v.tz * localEase}px) rotateX(${v.rx * localEase}deg) rotateY(${v.ry * localEase}deg) rotateZ(${v.rz * localEase}deg) scale(${1 - (1 - v.scale) * localEase})`,
                    opacity: 1 - localEase * 0.78,
                    filter:
                      localEase > 0.04
                        ? `brightness(${1 + localEase * 0.16}) contrast(1.06) drop-shadow(0 0 ${Math.round(localEase * 18)}px rgba(168,85,247,0.65))`
                        : 'none',
                    transformStyle: 'preserve-3d',
                    transition: 'transform 55ms linear, opacity 65ms linear',
                  }}
                >
                  {/* Specular liquid glass edge sheen visible as shards break apart */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        idx % 2 === 0
                          ? 'linear-gradient(135deg, rgba(192,132,252,0.45) 0%, rgba(255,255,255,0.16) 45%, transparent 72%)'
                          : 'linear-gradient(225deg, rgba(251,146,60,0.42) 0%, rgba(255,255,255,0.16) 45%, transparent 72%)',
                      opacity: localEase * 0.7,
                    }}
                  />
                </div>
              );
            })}

            {/* Blending vignette for crisp text readability */}
            <div
              className="absolute inset-0 rounded-[2rem] pointer-events-none"
              style={{
                background:
                  'linear-gradient(95deg, #050508 0%, rgba(5,5,8,0.92) 32%, rgba(5,5,8,0.42) 58%, rgba(5,5,8,0.15) 100%)',
                opacity: 1 - ease * 0.35,
              }}
            />
            <div
              className="absolute inset-0 rounded-[2rem] pointer-events-none"
              style={{
                background:
                  'linear-gradient(0deg, #050508 0%, transparent 28%, transparent 80%, rgba(5,5,8,0.45) 100%)',
              }}
            />
          </div>

          {/* Glowing 3D X-Prism Geometric Frame (reel-inspired cutout accent) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute right-[18%] top-1/2 -translate-y-1/2 w-[360px] h-[360px] pointer-events-none"
            style={{
              transform: `translateY(-50%) scale(${1 + ease * 0.12}) rotate(${ease * 12}deg)`,
              opacity: Math.max(0.1, 0.55 - ease * 0.45),
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[2px] rotate-[42deg]"
              style={{
                background: 'linear-gradient(90deg, transparent, #a855f7, #ffffff, #dc2626, transparent)',
                boxShadow: '0 0 22px rgba(168,85,247,0.85), 0 0 32px rgba(220,38,38,0.65)',
              }}
            />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[2px] -rotate-[42deg]"
              style={{
                background: 'linear-gradient(90deg, transparent, #f97316, #ffffff, #7c3aed, transparent)',
                boxShadow: '0 0 22px rgba(249,115,22,0.85), 0 0 32px rgba(124,58,237,0.65)',
              }}
            />
          </div>

          {/* Subtle glowing diagonal Getsuga × Kyoka slash divider */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 left-[10%] w-[2px] origin-top slash-glow pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, #a855f7 32%, #ffffff 50%, #f97316 72%, transparent 100%)',
              boxShadow: '0 0 24px rgba(168,85,247,0.7), 0 0 28px rgba(249,115,22,0.5)',
              transform: `rotate(8.2deg) translateY(${-ease * 65}px)`,
              opacity: Math.max(0, 0.65 - ease * 0.8),
            }}
          />

          {/* Left-aligned Hero Content — floats in 3D & re-arranges smoothly on scroll up */}
          <div
            className="relative z-10 max-w-2xl px-7 sm:px-12 lg:px-16 py-16"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div
              className="inline-flex items-center gap-2.5 mb-5 will-change-transform"
              style={{
                transform: `translate3d(${-ease * 52}px, ${-ease * 26}px, ${ease * 30}px) rotateX(${ease * 12}deg)`,
                opacity: 1 - ease * 0.92,
              }}
            >
              <span className="h-[2px] w-7 bg-reiatsu rounded-full" />
              <p className="font-mono text-[11px] sm:text-xs tracking-[0.26em] uppercase text-white/80">
                {PROFILE.eyebrow}
              </p>
            </div>

            <h1
              className="text-5xl sm:text-7xl lg:text-[5rem] font-black tracking-[-0.04em] leading-[0.95] text-white will-change-transform"
              style={{
                transform: `translate3d(${-ease * 78}px, ${-ease * 12}px, ${ease * 55}px) rotateY(${ease * 10}deg)`,
                opacity: 1 - ease * 0.88,
                filter: ease > 0.05 ? `blur(${(ease * 3).toFixed(2)}px)` : 'none',
              }}
            >
              {PROFILE.shortName}
              <span className="text-reiatsu">.</span>
            </h1>

            <p
              className="mt-5 font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-reiatsu font-medium will-change-transform"
              style={{
                transform: `translate3d(${-ease * 42}px, ${ease * 14}px, ${ease * 22}px)`,
                opacity: 1 - ease * 0.92,
              }}
            >
              {PROFILE.role}
            </p>

            <p
              className="mt-4 text-base sm:text-lg text-white/75 max-w-md leading-relaxed will-change-transform"
              style={{
                transform: `translate3d(${-ease * 28}px, ${ease * 28}px, ${ease * 10}px)`,
                opacity: 1 - ease * 0.94,
              }}
            >
              {PROFILE.tagline}
            </p>

            {/* CTAs */}
            <div
              className="mt-9 flex flex-wrap items-center gap-4 will-change-transform"
              style={{
                transform: `translate3d(0, ${ease * 40}px, ${ease * 40}px)`,
                opacity: 1 - ease * 0.95,
              }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  const el = document.getElementById('projects');
                  if (!el) return;
                  e.preventDefault();
                  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88), behavior: 'smooth' });
                }}
                className="btn-reiatsu inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4 relative z-10" />
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  const el = document.getElementById('contact');
                  if (!el) return;
                  e.preventDefault();
                  window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 88), behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white/90 glass-chip hover:border-purple-400/50 hover:bg-white/10 transition"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
