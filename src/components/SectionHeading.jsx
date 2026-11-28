/**
 * SectionHeading — Consistent HUD-style section header with eyebrow tag, display title, and optional action.
 *
 * Props:
 * - eyebrow: string — short monospace tag above the title (e.g. '// TOURNAMENTS')
 * - title: string — main Oxanium heading
 * - subtitle: string — optional muted description paragraph
 * - align: 'left' | 'center' (default: 'left')
 * - action: ReactNode — optional right-side button or link
 * - className: string — optional wrapper classes
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action = null,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`d-flex flex-column ${
        isCentered ? 'align-items-center text-center' : 'flex-md-row align-items-md-end justify-content-between'
      } gap-3 mb-4 mb-md-5 ${className}`.trim()}
    >
      <div style={{ maxWidth: isCentered ? '680px' : '640px' }}>
        {eyebrow && (
          <div
            className="font-mono text-uppercase mb-2 d-inline-flex align-items-center gap-2"
            style={{
              fontSize: '0.78rem',
              letterSpacing: '0.14em',
              color: 'var(--accent)',
            }}
          >
            <span
              style={{
                width: '18px',
                height: '2px',
                background: 'var(--accent)',
                display: 'inline-block',
              }}
              aria-hidden="true"
            />
            {eyebrow}
          </div>
        )}
        <h2
          className="mb-0"
          style={{
            fontSize: 'clamp(1.7rem, 3.2vw, 2.55rem)',
            lineHeight: 1.12,
          }}
        >
          {title}
        </h2>
        {subtitle && (
          <p className="text-muted-arena mt-2 mb-0" style={{ fontSize: '1.02rem' }}>
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}
