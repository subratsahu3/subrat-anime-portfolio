import { useRef, useState } from 'react';
import { ArrowUpRight, BadgeCheck, Github, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Collector-grade dynamic 3D transparent crystal Profile Card:
 * - Animated rotating crimson-red / white / royal-purple crystal border
 * - Real-time 3D perspective tilt + inner layer parallax (translateZ)
 * - Dynamic holographic foil sheen & cursor-tracked specular prism glare
 * - Sci-fi floating corner crystal brackets + live role chips (zero phone number)
 */
export default function ProfileCard() {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -9, gx: 50, gy: 28, active: false });

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 20,
      ry: (px - 0.5) * 24,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 4, ry: -9, gx: 50, gy: 28, active: false });
  };

  return (
    <div
      className="relative w-[300px] sm:w-[356px] select-none"
      style={{ perspective: '1300px' }}
    >
      {/* Layered volumetric crimson + purple backlight */}
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[2.5rem] blur-[55px] pointer-events-none transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at 22% 20%, rgba(239,68,68,0.72), transparent 52%), radial-gradient(circle at 80% 78%, rgba(147,51,234,0.82), transparent 54%)',
          opacity: tilt.active ? 0.85 : 0.52,
        }}
      />

      {/* Outer rotating neon crystal bezel */}
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative rounded-[1.85rem] p-[1.5px] overflow-hidden will-change-transform"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(${tilt.active ? 22 : 0}px)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 85ms ease-out, box-shadow 260ms ease'
            : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 380ms ease',
          boxShadow: tilt.active
            ? '0 40px 95px rgba(0,0,0,0.8), 0 0 48px -6px rgba(239,68,68,0.78), 0 0 58px -6px rgba(147,51,234,0.8)'
            : '0 28px 72px rgba(0,0,0,0.68), 0 0 36px -8px rgba(220,38,38,0.6), 0 0 44px -10px rgba(147,51,234,0.64)',
        }}
      >
        {/* Spinning conic gradient border */}
        <div
          aria-hidden="true"
          className="profile-border-spin pointer-events-none absolute top-1/2 left-1/2 w-[180%] h-[180%]"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(255,255,255,0.08) 0deg, #ef4444 65deg, rgba(255,255,255,0.92) 110deg, #9333ea 165deg, rgba(255,255,255,0.06) 245deg, #dc2626 310deg, #a855f7 360deg)',
          }}
        />

        {/* Inner transparent 3D crystal body */}
        <div
          className="relative rounded-[1.75rem] p-3.5 overflow-hidden"
          style={{
            background:
              'linear-gradient(148deg, rgba(20,10,30,0.68) 0%, rgba(10,5,18,0.52) 48%, rgba(28,8,22,0.58) 100%)',
            backdropFilter: 'blur(16px) saturate(180%)',
            WebkitBackdropFilter: 'blur(16px) saturate(180%)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Floating crystal corner reticle brackets */}
          <span aria-hidden="true" className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-white/60 rounded-tl-sm z-30 pointer-events-none" />
          <span aria-hidden="true" className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-red-400/80 rounded-tr-sm z-30 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-purple-400/80 rounded-bl-sm z-30 pointer-events-none" />
          <span aria-hidden="true" className="absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-white/60 rounded-br-sm z-30 pointer-events-none" />

          {/* Cursor-tracked holographic prism glare */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-20 transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 0.95 : 0.35,
              background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.32) 0%, rgba(239,68,68,0.18) 28%, rgba(168,85,247,0.2) 52%, transparent 74%)`,
            }}
          />

          {/* Continuous subtle holographic foil sweep */}
          <div
            aria-hidden="true"
            className="profile-foil-sweep absolute inset-y-0 left-0 w-1/2 pointer-events-none z-20 opacity-25"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), rgba(168,85,247,0.28), transparent)',
            }}
          />

          {/* Portrait frame */}
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-[#06030a] border border-white/15">
            <img
              src="/images/github-profile.png"
              alt="Subrat Sahu GitHub profile portrait"
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out"
              style={{
                transform: tilt.active ? 'scale(1.07)' : 'scale(1.01)',
              }}
            />

            {/* Dramatic chromatic glaze + deep vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(145deg, rgba(220,38,38,0.18) 0%, transparent 45%, rgba(147,51,234,0.26) 100%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#030206] via-[#030206]/65 to-transparent" />

            {/* Top badges floating forward in 3D */}
            <div
              className="absolute top-3 left-3 right-3 flex items-center justify-between z-10"
              style={{ transform: 'translateZ(26px)' }}
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.14em] text-white bg-black/55 border border-white/30 backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                Online
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono text-purple-100 bg-black/55 border border-purple-400/40 backdrop-blur-md">
                <Sparkles className="w-3 h-3 text-red-400" />
                {PROFILE.handle}
              </span>
            </div>

            {/* Bottom identity stack */}
            <div
              className="absolute bottom-3.5 left-4 right-4 z-10"
              style={{ transform: 'translateZ(30px)' }}
            >
              <div className="flex items-center gap-1.5">
                <h3 className="text-[1.35rem] font-black tracking-tight text-white uppercase leading-none">
                  Subrat Sahu<span className="text-mix">.</span>
                </h3>
                <BadgeCheck className="w-4 h-4 text-purple-300 shrink-0" />
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {['AI Systems', 'PyPI', 'Open Source'].map((chip) => (
                  <span
                    key={chip}
                    className="px-2 py-0.5 rounded-md text-[9.5px] font-mono uppercase tracking-wider text-white/90 bg-white/[0.08] border border-white/20 backdrop-blur-sm"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <p className="inline-flex items-center gap-1 text-[11px] text-white/65 mt-2">
                <MapPin className="w-3 h-3 text-red-400" />
                Baliapal, Odisha · Remote
              </p>
            </div>
          </div>

          {/* Crisp transparent metrics strip */}
          <div
            className="mt-3 grid grid-cols-3 divide-x divide-white/15 rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-md py-2.5 text-center"
            style={{ transform: 'translateZ(18px)' }}
          >
            <div>
              <p className="text-sm font-black text-white">50+</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/55">Projects</p>
            </div>
            <div>
              <p className="text-sm font-black text-mix">10+</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/55">Systems</p>
            </div>
            <div>
              <p className="text-sm font-black text-white">DOI</p>
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/55">Zenodo</p>
            </div>
          </div>

          {/* Direct GitHub CTA */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 w-full rounded-xl py-2.5 px-4 flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-white border border-white/25 bg-gradient-to-r from-red-600/35 to-purple-600/40 hover:from-red-600/55 hover:to-purple-600/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition relative z-30"
          >
            <span className="inline-flex items-center gap-2">
              <Github className="w-3.5 h-3.5 text-purple-200" />
              Open GitHub
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-red-200" />
          </a>
        </div>
      </div>
    </div>
  );
}
