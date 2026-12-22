import { useEffect, useRef, useState } from 'react';

/**
 * Reversible scroll observer: animates cleanly BOTH when scrolling DOWN and UP.
 * Pure GPU transform + opacity (zero blur filter) for smooth 60fps on Android.
 */
export function useReveal({ threshold = 0.14, once = false } = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  return [ref, visible];
}

const VARIANT_STYLES = {
  up: {
    hidden: 'opacity-0 translate-y-9 scale-[0.96]',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
  left: {
    hidden: 'opacity-0 -translate-x-10 scale-[0.97]',
    visible: 'opacity-100 translate-x-0 scale-100',
  },
  right: {
    hidden: 'opacity-0 translate-x-10 scale-[0.97]',
    visible: 'opacity-100 translate-x-0 scale-100',
  },
  flip: {
    hidden: 'opacity-0 translate-y-8 [transform:perspective(900px)_rotateX(16deg)_scale(0.95)]',
    visible: 'opacity-100 translate-y-0 [transform:perspective(900px)_rotateX(0deg)_scale(1)]',
  },
};

export function Reveal({ children, className = '', delay = 0, variant = 'up' }) {
  const [ref, visible] = useReveal({ threshold: 0.12, once: false });
  const styles = VARIANT_STYLES[variant] || VARIANT_STYLES.up;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? styles.visible : styles.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function AnimatedCounter({ target, suffix = '', duration = 1200 }) {
  const [ref, visible] = useReveal({ threshold: 0.3, once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let raf;

    const step = (now) => {
      const t = Math.min(Math.max((now - start) / duration, 0), 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setCount(Math.max(0, Math.round(eased * target)));
      if (t < 1) raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [visible, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}
