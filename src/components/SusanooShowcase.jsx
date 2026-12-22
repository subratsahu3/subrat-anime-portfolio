import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import LiquidCard from './LiquidCard';
import ProjectArtwork from './ProjectArtwork';

/**
 * Madara Uchiha Susanoo formation from LEGS -> HEAD as you scroll into #projects,
 * synchronized with your project cards appearing ONE BY ONE smoothly.
 */
export default function SusanooShowcase({ projects, onOpenProject, replayKey }) {
  const sectionRef = useRef(null);
  const [susanooProgress, setSusanooProgress] = useState(0); // 0 (legs) -> 1 (full head)
  const [revealedCount, setRevealedCount] = useState(0);

  // Drive Susanoo rise from scroll position inside #projects
  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Begins rising as top approaches 88% of viewport; completes smoothly across section
      const start = vh * 0.88;
      const totalSpan = Math.max(rect.height * 0.65, 520);
      const raw = (start - rect.top) / totalSpan;
      const clamped = Math.min(Math.max(raw, 0), 1);

      setSusanooProgress(clamped);

      // Sync project cards smoothly BOTH when scrolling down and back up
      const targetVisible = Math.min(
        projects.length,
        Math.floor(clamped * (projects.length + 1.4))
      );
      setRevealedCount(targetVisible);
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [projects.length]);

  // Support manual replay trigger (e.g., clicking "Awaken Susanoo")
  useEffect(() => {
    if (replayKey === 0) return;
    setRevealedCount(0);
    setSusanooProgress(0);

    const start = performance.now();
    const duration = 2200;
    let raf;

    const animate = (now) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setSusanooProgress(eased);
      setRevealedCount(Math.min(projects.length, Math.ceil(eased * projects.length)));
      if (t < 1) raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [replayKey, projects.length]);

  const clipTopPercent = Math.round((1 - susanooProgress) * 100);
  const stageLabel =
    susanooProgress < 0.12
      ? 'Awakening Chakra'
      : susanooProgress < 0.35
      ? 'Phase I · Greaves & Legs'
      : susanooProgress < 0.62
      ? 'Phase II · Ribcage & Torso'
      : susanooProgress < 0.86
      ? 'Phase III · Armored Arms & Blades'
      : 'Complete Susanoo · Crown & Gaze';

  return (
    <div ref={sectionRef} className="relative">
      {/* Sticky Background Madara Uchiha Susanoo SVG (forms from LEGS -> HEAD) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden flex items-start justify-center"
      >
        <div className="sticky top-16 w-full max-w-4xl h-[620px] sm:h-[760px] flex items-center justify-center opacity-55">
          {/* Outer royal-indigo aura behind Susanoo */}
          <div
            className="absolute inset-x-10 bottom-10 h-3/4 rounded-full blur-[120px] transition-opacity duration-500"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(99,102,241,0.48) 0%, rgba(124,58,237,0.34) 40%, rgba(220,38,38,0.16) 72%, transparent 100%)',
              opacity: 0.2 + susanooProgress * 0.75,
            }}
          />

          {/* Clip-path reveals Susanoo cleanly from bottom (legs) to top (head) */}
          <div
            className="relative w-full h-full flex items-center justify-center transition-[clip-path] duration-150 ease-out"
            style={{
              clipPath: `inset(${clipTopPercent}% 0% 0% 0%)`,
            }}
          >
            <svg
              viewBox="0 0 600 760"
              className="w-full h-full max-h-[760px]"
              style={{
                filter:
                  'drop-shadow(0 0 22px rgba(99,102,241,0.65)) drop-shadow(0 0 42px rgba(124,58,237,0.45))',
              }}
            >
              <defs>
                <linearGradient id="susanoo-armor" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#3b0764" stopOpacity="0.88" />
                  <stop offset="48%" stopColor="#4f46e5" stopOpacity="0.72" />
                  <stop offset="82%" stopColor="#7c3aed" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#c084fc" stopOpacity="0.92" />
                </linearGradient>
                <linearGradient id="susanoo-blade" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="55%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#f97316" />
                </linearGradient>
              </defs>

              {/* Wings / Chakra Mantle */}
              <path
                d="M300,240 L108,168 L58,318 L178,340 Z"
                fill="url(#susanoo-armor)"
                fillOpacity="0.22"
                stroke="#818cf8"
                strokeWidth="1.5"
              />
              <path
                d="M300,240 L492,168 L542,318 L422,340 Z"
                fill="url(#susanoo-armor)"
                fillOpacity="0.22"
                stroke="#818cf8"
                strokeWidth="1.5"
              />

              {/* Legs & Armored Greaves (forms FIRST at bottom) */}
              <g fill="url(#susanoo-armor)" fillOpacity="0.34" stroke="#a855f7" strokeWidth="1.8">
                <path d="M236,520 L276,520 L264,718 L206,718 L220,620 Z" />
                <path d="M324,520 L364,520 L380,620 L394,718 L336,718 Z" />
                {/* Knee plates */}
                <polygon points="224,606 274,606 266,642 222,642" fill="#4f46e5" fillOpacity="0.48" />
                <polygon points="326,606 376,606 378,642 334,642" fill="#4f46e5" fillOpacity="0.48" />
              </g>

              {/* Waist & Tasset Skirt Armor */}
              <g fill="url(#susanoo-armor)" fillOpacity="0.36" stroke="#c084fc" strokeWidth="1.6">
                <polygon points="214,442 386,442 406,542 300,564 194,542" />
                <line x1="252" y1="448" x2="236" y2="544" stroke="#818cf8" strokeWidth="1.5" />
                <line x1="348" y1="448" x2="364" y2="544" stroke="#818cf8" strokeWidth="1.5" />
              </g>

              {/* Ribcage & Armored Torso */}
              <g fill="url(#susanoo-armor)" fillOpacity="0.32" stroke="#a855f7" strokeWidth="1.8">
                <path d="M192,256 L408,256 L384,442 L216,442 Z" />
                {/* Energy ribcage slats */}
                {[296, 330, 364, 398].map((y) => (
                  <path
                    key={y}
                    d={`M222,${y} Q300,${y + 18} 378,${y}`}
                    fill="none"
                    stroke="#c4b5fd"
                    strokeWidth="2.2"
                    opacity="0.72"
                  />
                ))}
              </g>

              {/* Upper & Lower Armored Arms + Twin Energy Blades */}
              <g fill="url(#susanoo-armor)" fillOpacity="0.3" stroke="#818cf8" strokeWidth="1.7">
                {/* Left upper arm */}
                <path d="M192,262 L112,320 L132,418 L178,402 L168,342 L208,312 Z" />
                {/* Right upper arm */}
                <path d="M408,262 L488,320 L468,418 L422,402 L432,342 L392,312 Z" />
                {/* Left lower blade */}
                <path
                  d="M128,406 L44,240 L74,228 L154,394 Z"
                  fill="url(#susanoo-blade)"
                  fillOpacity="0.32"
                  stroke="#a855f7"
                />
                {/* Right lower blade */}
                <path
                  d="M472,406 L556,240 L526,228 L446,394 Z"
                  fill="url(#susanoo-blade)"
                  fillOpacity="0.32"
                  stroke="#f97316"
                />
              </g>

              {/* Shoulder Pauldrons */}
              <polygon points="160,248 228,224 220,296 148,292" fill="#4338ca" fillOpacity="0.46" stroke="#c084fc" strokeWidth="1.8" />
              <polygon points="440,248 372,224 380,296 452,292" fill="#4338ca" fillOpacity="0.46" stroke="#c084fc" strokeWidth="1.8" />

              {/* Madara Horned Kabuto Head & Glowing Eyes (forms LAST at top) */}
              <g>
                {/* Horns */}
                <path
                  d="M254,158 L194,88 L236,130 Z"
                  fill="#a855f7"
                  fillOpacity="0.72"
                  stroke="#e9d5ff"
                  strokeWidth="1.4"
                />
                <path
                  d="M346,158 L406,88 L364,130 Z"
                  fill="#a855f7"
                  fillOpacity="0.72"
                  stroke="#e9d5ff"
                  strokeWidth="1.4"
                />
                {/* Center crest */}
                <path
                  d="M300,72 L318,144 L300,158 L282,144 Z"
                  fill="url(#susanoo-blade)"
                  fillOpacity="0.85"
                />
                {/* Helmet */}
                <path
                  d="M236,162 C250,124 350,124 364,162 L354,234 L300,254 L246,234 Z"
                  fill="url(#susanoo-armor)"
                  fillOpacity="0.62"
                  stroke="#e9d5ff"
                  strokeWidth="2"
                />
                {/* Face mask slit */}
                <polygon points="262,180 338,180 326,214 274,214" fill="#090714" opacity="0.88" />
                {/* Glowing Fierce Eyes */}
                <polygon
                  points="272,190 294,195 276,202"
                  fill="#fef08a"
                  style={{ filter: 'drop-shadow(0 0 10px #facc15)' }}
                />
                <polygon
                  points="328,190 306,195 324,202"
                  fill="#fef08a"
                  style={{ filter: 'drop-shadow(0 0 10px #facc15)' }}
                />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Live Susanoo Formation Progress HUD */}
      <div className="relative z-10 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel rounded-2xl px-5 py-3.5 border border-purple-400/25">
        <div className="flex items-center gap-3">
          <Sparkles className="w-4 h-4 text-purple-300 shrink-0" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-purple-200/95">
            {stageLabel}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-36 sm:w-48 h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-150"
              style={{
                width: `${Math.round(susanooProgress * 100)}%`,
                background: 'linear-gradient(90deg, #4f46e5, #a855f7, #dc2626, #f97316)',
                boxShadow: '0 0 12px rgba(168,85,247,0.8)',
              }}
            />
          </div>
          <span className="font-mono text-[11px] text-white/75 w-10 text-right">
            {Math.round(susanooProgress * 100)}%
          </span>
        </div>
      </div>

      {/* Project Cards: 3D flip-rise entrance one by one synced smoothly with Susanoo */}
      <div
        className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        style={{ perspective: '1200px' }}
      >
        {projects.map((project, idx) => {
          const isShown = idx < revealedCount;
          const colTilt = idx % 3 === 0 ? -8 : idx % 3 === 2 ? 8 : 0;
          return (
            <div
              key={project.id}
              style={{
                transitionDelay: isShown ? `${(idx % 3) * 70}ms` : '0ms',
                transform: isShown
                  ? 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)'
                  : `perspective(950px) rotateX(16deg) rotateY(${colTilt}deg) translateY(34px) scale(0.93)`,
                transformStyle: 'preserve-3d',
              }}
              className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                isShown ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <LiquidCard
                as="button"
                onClick={() => onOpenProject(idx)}
                className="w-full text-left rounded-2xl flex flex-col h-full group cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10">
                  <ProjectArtwork variant={project.variant} id={project.id} />
                  <span className="absolute top-3 left-3 font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-white/85 backdrop-blur-md">
                    {project.id}
                  </span>
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 border border-white/15 flex items-center justify-center text-white/70 group-hover:text-white group-hover:border-orange-400/60 group-hover:bg-gradient-to-br group-hover:from-purple-600/70 group-hover:to-orange-500/70 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col relative z-10">
                  <h3 className="text-lg font-bold text-white group-hover:text-purple-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-white/50 mt-1">
                    {project.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.04] border border-white/10 text-white/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tinted lower category bar */}
                <div
                  className="px-5 py-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.18em] relative z-10"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(124, 58, 237, 0.16) 0%, rgba(220, 38, 38, 0.14) 65%, rgba(249, 115, 22, 0.16) 100%)',
                  }}
                >
                  <span className="text-purple-200/90">{project.category}</span>
                  <span className="text-white/40 group-hover:text-orange-300 transition-colors">
                    Inspect →
                  </span>
                </div>
              </LiquidCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
