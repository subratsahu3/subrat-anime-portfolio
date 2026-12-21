import { useEffect, useMemo, useState } from 'react';

const MODES = [
  { id: 'logo-cutout', label: '01 · Logo Cutout Reveal' },
  { id: 'letter-grid', label: '02 · Letter Grid Reveal' },
  { id: 'portfolio-zoom', label: '03 · Portfolio Zoom' },
  { id: 'counter', label: '04 · Counter Preloader' },
  { id: 'rapid-image', label: '05 · Rapid Image Reveal' },
  { id: 'curtain', label: '06 · Curtain Reveal' },
  { id: 'video-cinema', label: '07 · Cinematic Video Reveal' },
];

const GRID_LETTERS = ['S', 'U', 'B', 'R', 'A', 'T', '·', 'S', 'A', 'H', 'U', '•'];

const RAPID_FRAMES = [
  { src: '/images/hero-portrait.jpg', tag: 'AI SYSTEMS', sub: 'ARCHITECT' },
  { src: '/images/github-profile.png', tag: '@SUBRATSAHU3', sub: 'OPEN SOURCE' },
  { src: '/images/hero-portrait.jpg', tag: 'SPECLAB', sub: 'PYPI TOOLKIT' },
  { src: '/images/github-profile.png', tag: 'REEL · 2026', sub: 'PORTFOLIO' },
];

export default function Preloader({ onComplete }) {
  const mode = useMemo(() => MODES[Math.floor(Math.random() * MODES.length)], []);
  const [progress, setProgress] = useState(0);
  const [frameIdx, setFrameIdx] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = mode.id === 'rapid-image' ? 1400 : 1280;
    let raf;

    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (mode.id === 'rapid-image') {
        setFrameIdx(Math.min(RAPID_FRAMES.length - 1, Math.floor(t * RAPID_FRAMES.length)));
      }

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setExiting(true), 160);
        setTimeout(() => {
          setDone(true);
          onComplete?.();
        }, 1020);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode.id, onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] select-none pointer-events-none overflow-hidden ${
        mode.id === 'curtain' || mode.id === 'video-cinema' ? 'bg-transparent' : 'bg-[#030206]'
      } ${exiting && !['curtain', 'video-cinema', 'logo-cutout', 'portfolio-zoom'].includes(mode.id) ? 'preloader-exit' : ''}`}
    >
      {/* Shared cinematic corner reticle brackets + ambient bloom */}
      {!exiting && mode.id !== 'curtain' && (
        <>
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full blur-[135px] opacity-42 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(220,38,38,0.65) 0%, rgba(147,51,234,0.65) 48%, transparent 74%)',
            }}
          />
          <span className="absolute top-6 left-6 w-5 h-5 border-t border-l border-white/35" />
          <span className="absolute top-6 right-6 w-5 h-5 border-t border-r border-red-400/60" />
          <span className="absolute bottom-6 left-6 w-5 h-5 border-b border-l border-purple-400/60" />
          <span className="absolute bottom-6 right-6 w-5 h-5 border-b border-r border-white/35" />
          <span className="absolute bottom-7 left-10 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
            {mode.label}
          </span>
          <span className="absolute bottom-7 right-10 font-mono text-[10px] uppercase tracking-[0.28em] text-mix font-semibold">
            {String(progress).padStart(3, '0')}%
          </span>
        </>
      )}

      {/* Razor-thin global progress ribbon across bottom edge */}
      {!exiting && (
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/5 z-30">
          <div
            className="h-full bg-mix shadow-[0_0_16px_rgba(239,68,68,0.9),0_0_18px_rgba(147,51,234,0.85)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      {/* 01. LOGO CUTOUT REVEAL */}
      {mode.id === 'logo-cutout' && (
        <div
          className={`absolute inset-0 bg-[#030206]/95 flex flex-col items-center justify-center ${
            exiting ? 'loader-cutout-exit' : ''
          }`}
        >
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full p-[2px] flex items-center justify-center overflow-hidden shadow-[0_0_70px_rgba(220,38,38,0.45),0_0_70px_rgba(147,51,234,0.5)]">
            <div
              className="profile-border-spin absolute top-1/2 left-1/2 w-[180%] h-[180%]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, #ef4444 70deg, #ffffff 115deg, #9333ea 180deg, transparent 250deg, #dc2626 320deg, transparent 360deg)',
              }}
            />
            <div className="relative w-full h-full rounded-full bg-[#050309] flex items-center justify-center">
              <span className="text-[6.5rem] sm:text-[8.5rem] font-black leading-none tracking-tighter text-mix drop-shadow-[0_0_32px_rgba(220,38,38,0.6)]">
                S.
              </span>
            </div>
          </div>
          <p className="mt-8 font-mono text-xs tracking-[0.52em] uppercase text-white/75">
            Subrat Sahu
          </p>
        </div>
      )}

      {/* 02. LETTER GRID REVEAL */}
      {mode.id === 'letter-grid' && (
        <div className="absolute inset-0 bg-[#030206]/96 flex flex-col items-center justify-center px-6">
          <div className="grid grid-cols-6 gap-2.5 sm:gap-4 max-w-2xl w-full relative z-10">
            {GRID_LETTERS.map((ch, idx) => (
              <div
                key={idx}
                style={{ animationDelay: `${idx * 52}ms` }}
                className="loader-letter-in relative overflow-hidden aspect-square rounded-xl border border-white/22 bg-white/[0.04] backdrop-blur-md flex items-center justify-center font-black text-2xl sm:text-4xl text-white shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1.5px_0_rgba(255,255,255,0.45),inset_1px_0_0_rgba(239,68,68,0.35),inset_-1px_0_0_rgba(168,85,247,0.38)]"
              >
                <span className={idx === 6 || idx === 11 ? 'text-mix' : ''}>{ch}</span>
              </div>
            ))}
          </div>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.4em] text-white/50">
            Initializing 3D Experience
          </p>
        </div>
      )}

      {/* 03. PORTFOLIO ZOOM */}
      {mode.id === 'portfolio-zoom' && (
        <div className="absolute inset-0 bg-[#030206]/96 flex items-center justify-center">
          <div
            className={`relative w-72 sm:w-[440px] aspect-[16/10] rounded-3xl p-[1.5px] overflow-hidden shadow-[0_0_80px_rgba(220,38,38,0.55),0_0_90px_rgba(147,51,234,0.6)] ${
              exiting ? 'loader-portfolio-exit' : ''
            }`}
          >
            <div
              className="profile-border-spin absolute top-1/2 left-1/2 w-[180%] h-[180%]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent, #ef4444 90deg, #fff 125deg, #9333ea 190deg, transparent 270deg, #dc2626 330deg)',
              }}
            />
            <div className="relative w-full h-full rounded-[1.4rem] overflow-hidden bg-[#050309]">
              <img
                src="/images/hero-portrait.jpg"
                alt=""
                className="w-full h-full object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030206]/92 via-[#030206]/25 to-purple-950/35" />
              <div className="profile-foil-sweep absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="font-black text-3xl sm:text-4xl tracking-[0.08em] uppercase text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
                  SUBRAT<span className="text-mix">.</span>
                </p>
                <span className="mt-2 px-3 py-0.5 rounded-full font-mono text-[10px] tracking-[0.26em] uppercase text-white/90 bg-black/45 border border-white/25 backdrop-blur-md">
                  Entering Portfolio · {String(progress).padStart(2, '0')}%
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 04. COUNTER PRELOADER */}
      {mode.id === 'counter' && (
        <div className="absolute inset-0 bg-[#030206]/96">
          <div className="absolute top-10 left-10 sm:top-14 sm:left-14">
            <span className="font-mono text-7xl sm:text-[7.5rem] font-black leading-none tracking-tighter text-white drop-shadow-[0_0_28px_rgba(220,38,38,0.45)]">
              {String(progress).padStart(2, '0')}
              <span className="text-mix">%</span>
            </span>
          </div>
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6">
            <p className="font-mono text-[10px] tracking-[0.44em] uppercase text-purple-300/80 mb-3">
              AI Systems · 3D Crystal UI
            </p>
            <p className="text-3xl sm:text-5xl font-black tracking-[0.28em] uppercase text-white">
              SUBRAT <span className="text-mix">SAHU</span>
            </p>
            <div className="mt-6 w-64 sm:w-80 h-[3px] bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-mix rounded-full shadow-[0_0_18px_rgba(239,68,68,0.9),0_0_18px_rgba(147,51,234,0.9)]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      )}

      {/* 05. RAPID IMAGE REVEAL */}
      {mode.id === 'rapid-image' && (
        <div className="absolute inset-0 bg-[#030206]/96 flex flex-col items-center justify-center px-6">
          <div
            key={frameIdx}
            className="loader-rapid-frame relative w-64 sm:w-80 aspect-[4/5] rounded-2xl p-[1.5px] bg-mix shadow-[0_0_65px_rgba(220,38,38,0.6),0_0_70px_rgba(147,51,234,0.6)]"
          >
            <div className="relative w-full h-full rounded-[0.9rem] overflow-hidden bg-[#050309]">
              <img
                src={RAPID_FRAMES[frameIdx].src}
                alt=""
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030206]/95 via-transparent to-purple-950/25" />
              <div className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-black/60 border border-white/25 font-mono text-[10px] tracking-[0.2em] text-white/90">
                {String(frameIdx + 1).padStart(2, '0')} / {String(RAPID_FRAMES.length).padStart(2, '0')}
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-mono text-[10px] tracking-[0.3em] text-purple-300 uppercase">
                  {RAPID_FRAMES[frameIdx].sub}
                </p>
                <p className="text-xl font-black tracking-[0.06em] text-white uppercase mt-0.5">
                  {RAPID_FRAMES[frameIdx].tag}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 06. CURTAIN REVEAL */}
      {mode.id === 'curtain' && (
        <>
          <div
            className={`absolute inset-y-0 left-0 w-1/2 bg-[#030206] border-r border-red-500/55 flex items-center justify-end pr-3 sm:pr-5 shadow-[20px_0_60px_rgba(220,38,38,0.3)] ${
              exiting ? 'loader-curtain-left' : ''
            }`}
          >
            <span className="text-5xl sm:text-7xl font-black tracking-tight text-white">SUB</span>
          </div>
          <div
            className={`absolute inset-y-0 right-0 w-1/2 bg-[#030206] border-l border-purple-500/55 flex items-center justify-start pl-3 sm:pl-5 shadow-[-20px_0_60px_rgba(147,51,234,0.3)] ${
              exiting ? 'loader-curtain-right' : ''
            }`}
          >
            <span className="text-5xl sm:text-7xl font-black tracking-tight text-mix">RAT.</span>
          </div>
          {/* Glowing vertical energy seam flashing right down the center */}
          <div
            className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-[2px] z-20 transition-opacity duration-300 ${
              exiting ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background: 'linear-gradient(180deg, transparent, #ef4444, #ffffff, #a855f7, transparent)',
              boxShadow: '0 0 28px rgba(239,68,68,0.95), 0 0 42px rgba(147,51,234,0.95)',
            }}
          />
        </>
      )}

      {/* 07. CINEMATIC VIDEO REVEAL */}
      {mode.id === 'video-cinema' && (
        <>
          <div
            className={`absolute top-0 inset-x-0 h-[50%] bg-[#030206] border-b border-red-500/40 ${
              exiting ? 'loader-bar-up' : ''
            }`}
          />
          <div
            className={`absolute bottom-0 inset-x-0 h-[50%] bg-[#030206] border-t border-purple-500/40 ${
              exiting ? 'loader-bar-down' : ''
            }`}
          />
          {!exiting && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.05] border border-white/20 font-mono text-[10px] uppercase tracking-[0.32em] text-red-300 mb-4 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_#ef4444]" />
                REC · REEL 2026
              </div>
              <h2 className="text-4xl sm:text-7xl font-black uppercase tracking-[0.16em] text-white drop-shadow-[0_0_40px_rgba(147,51,234,0.5)]">
                SUBRAT <span className="text-mix">SAHU</span>
              </h2>
              {/* Horizontal anamorphic lens flare line */}
              <div
                className="mt-5 h-[2px] w-72 sm:w-96 rounded-full"
                style={{
                  background: 'linear-gradient(90deg, transparent, #ef4444, #ffffff, #a855f7, transparent)',
                  boxShadow: '0 0 24px rgba(239,68,68,0.85), 0 0 36px rgba(147,51,234,0.85)',
                }}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
