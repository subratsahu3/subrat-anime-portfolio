import { useRef } from 'react';

/**
 * Interactive Liquid Glass card with:
 * - Subtle 3D perspective tilt matching the cinematic motion of aswin-dev-portfolio
 * - Mouse-tracking liquid specular refraction spotlight (--mx, --my)
 */
export default function LiquidCard({ children, className = '', onClick, as = 'div', href, target, rel }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -5;
    const ry = ((x / rect.width) - 0.5) * 5;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  const commonProps = {
    ref,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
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
