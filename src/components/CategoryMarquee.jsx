import {
  Gamepad2,
  Terminal,
  Swords,
  Crosshair,
  Layers,
  ShieldAlert,
  Cpu,
  Trophy,
} from 'lucide-react';

/**
 * CategoryMarquee — Smooth continuous scrolling strip of tournament tracks.
 * Pauses on hover and stops automatically when user prefers reduced motion.
 *
 * Props:
 * - categories: array of { name: string, count: string, icon: string }
 */
const ICON_MAP = {
  Gamepad2,
  Terminal,
  Swords,
  Crosshair,
  Layers,
  ShieldAlert,
  Cpu,
  Trophy,
};

export default function CategoryMarquee({ categories = [] }) {
  // Duplicate items once for seamless infinite scroll loop
  const loopItems = [...categories, ...categories];

  return (
    <div className="arena-marquee py-2" aria-label="Tournament categories">
      <div className="arena-marquee-track">
        {loopItems.map((cat, idx) => {
          const IconComponent = ICON_MAP[cat.icon] || Gamepad2;
          return (
            <div
              key={`${cat.name}-${idx}`}
              className="arena-surface px-4 py-3 d-flex align-items-center gap-3 flex-shrink-0"
              style={{
                clipPath: 'var(--clip-cut-sm)',
                minWidth: '220px',
              }}
            >
              <span
                className="d-inline-flex align-items-center justify-content-center p-2"
                style={{
                  background: 'rgba(255, 45, 63, 0.12)',
                  border: '1px solid rgba(255, 45, 63, 0.35)',
                  color: 'var(--accent)',
                }}
                aria-hidden="true"
              >
                <IconComponent size={18} />
              </span>
              <div>
                <div className="font-display fw-bold" style={{ fontSize: '0.98rem' }}>
                  {cat.name}
                </div>
                <div className="font-mono text-muted-arena" style={{ fontSize: '0.74rem' }}>
                  {cat.count}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
