import { useRef } from 'react';

/**
 * Interactive 3D crystal card with smooth mouse-tracking perspective tilt
 * and specular spotlight (auto-disabled on touch devices for smooth 60fps Android).
 */
export default function LiquidCard({ children, className = '', onClick, as = 'div', href, target, rel }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = (y / rect.height - 0.5) * -10;
    const ry = (x / rect.width - 0.5) * 12;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-6px) scale(1.015)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)';
  };

  const commonProps = {
    ref,
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    className: `liquid-card ${className}`,
  };

  if (as === 'a') {
    return (
      <a {...commonProps} href={href} target={target} rel={rel} onClick={onClick}>
        {children}
      </a>
    );
  }

  if (as === 'button') {
    return (
      <button {...commonProps} type="button" onClick={onClick}>
        {children}
      </button>
    );
  }

  return <div {...commonProps}>{children}</div>;
}
