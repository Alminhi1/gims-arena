import { useEffect, useRef, useState } from 'react';

/**
 * StatCard — Scoreboard counter card that animates numbers up when scrolled into view.
 *
 * Props:
 * - label: string — stat heading (e.g. 'Registered Competitors')
 * - value: number — target integer value to count toward
 * - prefix: string — optional text before number (e.g. 'PKR ')
 * - suffix: string — optional text after number (e.g. 'K+' or '+')
 * - note: string — short muted caption under the label
 * - icon: ReactNode — optional Lucide icon
 */
export default function StatCard({
  label,
  value = 0,
  prefix = '',
  suffix = '',
  note = '',
  icon = null,
}) {
  const [displayVal, setDisplayVal] = useState(0);
  const cardRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return undefined;

    // Respect prefers-reduced-motion by showing the final value immediately
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayVal(value);
      return undefined;
    }

    const runCount = () => {
      if (hasAnimated.current) return;
      hasAnimated.current = true;

      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayVal(Math.round(eased * value));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          runCount();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={cardRef}
      className="arena-surface arena-hud-brackets p-4 h-100 d-flex flex-column justify-content-between"
    >
      <div className="d-flex align-items-center justify-content-between mb-3">
        <span
          className="font-mono text-uppercase text-muted-arena"
          style={{ fontSize: '0.75rem', letterSpacing: '0.1em' }}
        >
          {label}
        </span>
        {icon && (
          <span
            className="d-grid place-items-center p-2"
            style={{
              background: 'rgba(255, 45, 63, 0.12)',
              border: '1px solid rgba(255, 45, 63, 0.35)',
              color: 'var(--accent)',
            }}
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
      </div>

      <div>
        <div
          className="scoreboard-num fw-bold mb-1"
          style={{
            fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
            lineHeight: 1.05,
            color: 'var(--text)',
          }}
        >
          {prefix}
          {displayVal.toLocaleString()}
          <span className="text-accent">{suffix}</span>
        </div>
        {note && (
          <div className="text-muted-arena" style={{ fontSize: '0.88rem' }}>
            {note}
          </div>
        )}
      </div>
    </div>
  );
}
