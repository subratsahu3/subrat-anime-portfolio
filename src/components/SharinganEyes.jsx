import { useState } from 'react';
import { Eye, Sparkles } from 'lucide-react';
import LiquidCard from './LiquidCard';

export const SHARINGAN_EVOLUTIONS = [
  {
    id: 'base',
    name: 'Sharingan',
    stage: 'Base · 1 / 2 / 3 Tomoe',
    description:
      'Awakened through strong emotion and tracked by 1-tomoe, 2-tomoe, and 3-tomoe patterns for perception, chakra reading, genjutsu, and jutsu copying.',
    glow: 'rgba(220, 38, 38, 0.72)',
    badge: 'Tomoe Stages',
  },
  {
    id: 'mangekyo',
    name: 'Mangekyō Sharingan',
    stage: 'Stage II · Trauma Awakening',
    description:
      "Unlocked after severe trauma; each user's pattern differs and grants signature powers (like Tsukuyomi, Amaterasu, Kamui, or Kotoamatsukami) while risking blindness.",
    glow: 'rgba(239, 68, 68, 0.8)',
    badge: 'Unique Pattern',
  },
  {
    id: 'ems',
    name: 'Eternal Mangekyō Sharingan',
    stage: 'EMS · Fused Evolution',
    description:
      'Formed by fusing Mangekyō eyes through close-blood transplantation (such as Madara or Sasuke), removing the blindness drawback.',
    glow: 'rgba(168, 85, 247, 0.78)',
    badge: 'No Blindness',
  },
  {
    id: 'rinne',
    name: 'Rinne Sharingan',
    stage: 'Progenitor · Ōtsutsuki Eye',
    description:
      'The Ōtsutsuki progenitor eye (linked to Kaguya and the Ten-Tails) with a red, tomoe-ringed Rinnegan look.',
    glow: 'rgba(249, 115, 22, 0.8)',
    badge: '9 Tomoe Rings',
  },
];

export function SharinganSVG({ type = 'mangekyo', tomoeCount = 3, className = 'w-full h-full', spinClass = '' }) {
  const uid = `eye-${type}-${tomoeCount}`;

  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-iris`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={type === 'rinne' ? '#dc2626' : '#ef4444'} />
          <stop offset="56%" stopColor="#b91c1c" />
          <stop offset="88%" stopColor="#450a0a" />
          <stop offset="100%" stopColor="#090305" />
        </radialGradient>
        <radialGradient id={`${uid}-halo`} cx="50%" cy="50%" r="50%">
          <stop offset="76%" stopColor="rgba(168,85,247,0)" />
          <stop offset="92%" stopColor={type === 'ems' ? 'rgba(168,85,247,0.52)' : 'rgba(220,38,38,0.45)'} />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>
      </defs>

      <circle cx="120" cy="120" r="118" fill={`url(#${uid}-halo)`} />
      <circle cx="120" cy="120" r="96" fill={`url(#${uid}-iris)`} stroke="#090305" strokeWidth="7" />

      {/* BASE SHARINGAN: 1, 2, or 3 Tomoe */}
      {type === 'base' && (
        <g className={spinClass} style={{ transformOrigin: '120px 120px' }}>
          <circle cx="120" cy="120" r="56" fill="none" stroke="#090305" strokeWidth="4.5" opacity="0.88" />
          {Array.from({ length: tomoeCount }).map((_, i) => {
            const angle = (360 / tomoeCount) * i;
            return (
              <g key={i} transform={`rotate(${angle} 120 120)`}>
                <circle cx="120" cy="64" r="11" fill="#090305" />
                <path
                  d="M128,60 C138,54 140,42 129,40 C131,49 124,54 118,56 Z"
                  fill="#090305"
                />
              </g>
            );
          })}
        </g>
      )}

      {/* MANGEKYO SHARINGAN */}
      {type === 'mangekyo' && (
        <g className={spinClass} style={{ transformOrigin: '120px 120px' }}>
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 120 120)`}>
              <path d="M120,32 C156,52 162,102 120,120 C138,88 128,60 120,32 Z" fill="#090305" />
              <path d="M120,36 C82,58 76,104 120,120 C102,90 108,64 120,36 Z" fill="#090305" opacity="0.92" />
            </g>
          ))}
          <circle cx="120" cy="120" r="64" fill="none" stroke="#090305" strokeWidth="6" opacity="0.88" />
          <circle cx="120" cy="120" r="36" fill="none" stroke="#dc2626" strokeWidth="2.5" opacity="0.7" />
        </g>
      )}

      {/* ETERNAL MANGEKYO SHARINGAN (EMS): Fused layered dual star */}
      {type === 'ems' && (
        <g className={spinClass} style={{ transformOrigin: '120px 120px' }}>
          <circle cx="120" cy="120" r="76" fill="none" stroke="#090305" strokeWidth="5" />
          {[0, 120, 240].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 120 120)`}>
              {/* Outer fused Madara/Sasuke blades */}
              <path d="M120,26 L138,84 L120,120 L102,84 Z" fill="#090305" />
              <path d="M120,34 C156,52 168,94 120,120 C142,88 134,58 120,34 Z" fill="#090305" />
              {/* Inner crimson fusion arcs */}
              <path d="M120,56 C138,68 140,94 120,108 C100,94 102,68 120,56 Z" fill="#dc2626" />
              <path d="M120,66 C130,74 132,90 120,100 C108,90 110,74 120,66 Z" fill="#090305" />
            </g>
          ))}
          <circle cx="120" cy="120" r="52" fill="none" stroke="#090305" strokeWidth="6" />
          <circle cx="120" cy="120" r="32" fill="none" stroke="#a855f7" strokeWidth="2.4" opacity="0.85" />
        </g>
      )}

      {/* RINNE SHARINGAN: Red concentric ripples + 9 orbiting tomoe */}
      {type === 'rinne' && (
        <g className={spinClass} style={{ transformOrigin: '120px 120px' }}>
          {[78, 56, 36].map((r) => (
            <circle key={r} cx="120" cy="120" r={r} fill="none" stroke="#090305" strokeWidth="4.2" />
          ))}
          {[0, 120, 240].map((angle) => (
            <g key={`o-${angle}`} transform={`rotate(${angle} 120 120)`}>
              <circle cx="120" cy="42" r="8" fill="#090305" />
              <path d="M126,39 C133,34 134,26 126,25 C128,31 123,35 119,36 Z" fill="#090305" />
            </g>
          ))}
          {[60, 180, 300].map((angle) => (
            <g key={`m-${angle}`} transform={`rotate(${angle} 120 120)`}>
              <circle cx="120" cy="64" r="7" fill="#090305" />
              <path d="M125,61 C131,57 132,50 125,49 C127,54 123,58 119,59 Z" fill="#090305" />
            </g>
          ))}
          {[20, 140, 260].map((angle) => (
            <g key={`i-${angle}`} transform={`rotate(${angle} 120 120)`}>
              <circle cx="120" cy="84" r="5.5" fill="#090305" />
            </g>
          ))}
        </g>
      )}

      {/* Center pupil */}
      <circle cx="120" cy="120" r="15" fill="#090305" stroke={type === 'ems' ? '#c084fc' : '#ef4444'} strokeWidth="2" />
      <circle cx="120" cy="120" r="5" fill={type === 'ems' ? '#a855f7' : '#ff334b'} opacity="0.9" />
    </svg>
  );
}

export default function EyeSection({ onAwakenEye }) {
  const [tomoeStage, setTomoeStage] = useState(3);

  return (
    <section id="eyes" className="border-t border-white/5 py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden">
      <div
        className="reiatsu-halo halo-drift-a w-[460px] h-[460px] -left-24 top-12"
        style={{ background: 'radial-gradient(circle, #dc2626 0%, #7c3aed 48%, transparent 74%)', opacity: 0.24 }}
      />
      <div
        className="reiatsu-halo halo-drift-b w-[420px] h-[420px] right-0 bottom-8"
        style={{ background: 'radial-gradient(circle, #a855f7 0%, #f97316 55%, transparent 75%)', opacity: 0.2 }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] uppercase text-reiatsu font-medium mb-3 inline-flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-red-400" />
              Dōjutsu · Visual Evolution
            </p>
            <h2 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] uppercase text-white">
              Sharingan Eyes<span className="text-reiatsu">.</span>
            </h2>
          </div>

          <p className="font-mono text-xs text-white/55">
            Click any eye to awaken it fullscreen with sound
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SHARINGAN_EVOLUTIONS.map((eye) => (
            <LiquidCard
              key={eye.id}
              as="button"
              onClick={() => onAwakenEye(eye.id, eye.id === 'base' ? tomoeStage : 3)}
              className="rounded-3xl p-6 text-left flex flex-col items-center group cursor-pointer h-full"
            >
              {/* Animated Eye Preview */}
              <div
                className="relative w-32 h-32 mb-5 transition-transform duration-500 group-hover:scale-110"
                style={{
                  filter: `drop-shadow(0 0 22px ${eye.glow})`,
                }}
              >
                <SharinganSVG
                  type={eye.id}
                  tomoeCount={eye.id === 'base' ? tomoeStage : 3}
                  spinClass="group-hover:animate-[spin_3s_linear_infinite]"
                />
              </div>

              <span className="glass-chip-reiatsu px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-[0.18em] text-purple-100 mb-3">
                {eye.badge}
              </span>

              <h3 className="text-lg font-bold text-white text-center group-hover:text-red-200 transition-colors">
                {eye.name}
              </h3>
              <p className="text-[11px] font-mono text-white/45 mt-1 text-center">
                {eye.stage}
              </p>

              {/* Interactive 1/2/3 Tomoe Stage Toggle on Base Sharingan */}
              {eye.id === 'base' && (
                <div
                  className="mt-3 flex items-center gap-1.5 relative z-20"
                  onClick={(e) => e.stopPropagation()}
                >
                  {[1, 2, 3].map((n) => (
                    <span
                      key={n}
                      role="button"
                      tabIndex={0}
                      onClick={() => setTomoeStage(n)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setTomoeStage(n);
                      }}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono border transition cursor-pointer ${
                        tomoeStage === n
                          ? 'bg-red-600/35 border-red-400/70 text-white'
                          : 'bg-white/[0.04] border-white/10 text-white/55 hover:text-white'
                      }`}
                    >
                      {n}T
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-4 text-xs text-white/65 leading-relaxed text-center flex-1">
                {eye.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-purple-200/80 group-hover:text-orange-300 transition-colors">
                <Eye className="w-3.5 h-3.5" />
                Awaken
              </span>
            </LiquidCard>
          ))}
        </div>
      </div>
    </section>
  );
}
