import { useEffect } from 'react';
import { SharinganSVG, SHARINGAN_EVOLUTIONS } from './SharinganEyes';

/**
 * Fullscreen Sharingan activation overlay supporting all 4 evolutions:
 * base (1/2/3 tomoe), mangekyo, ems, and rinne (silent animation).
 */
export default function MangekyoSharingan({ active, eyeType = 'mangekyo', tomoeCount = 3, onFinish }) {
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => {
      onFinish?.();
    }, 1850);
    return () => clearTimeout(timer);
  }, [active, onFinish]);

  if (!active) return null;

  const meta = SHARINGAN_EVOLUTIONS.find((e) => e.id === eyeType) || SHARINGAN_EVOLUTIONS[1];

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[70] pointer-events-none flex items-center justify-center mangekyo-backdrop"
    >
      {/* Radial crimson + violet shockwave */}
      <div className="absolute inset-0 mangekyo-flash" />

      {/* Rotating Eye SVG */}
      <div className="relative flex flex-col items-center mangekyo-eye-pop">
        <div
          className="w-56 h-56 sm:w-72 sm:h-72"
          style={{
            filter: `drop-shadow(0 0 54px ${meta.glow})`,
          }}
        >
          <SharinganSVG type={eyeType} tomoeCount={tomoeCount} spinClass="mangekyo-spin" />
        </div>

        <p className="text-center font-mono text-xs sm:text-sm tracking-[0.38em] uppercase text-red-200/95 mt-5">
          {eyeType === 'base' ? `${meta.name} · ${tomoeCount}-Tomoe` : meta.name}
        </p>
        <p className="text-center font-mono text-[10px] tracking-[0.26em] uppercase text-purple-200/75 mt-1">
          {meta.stage}
        </p>
      </div>
    </div>
  );
}
