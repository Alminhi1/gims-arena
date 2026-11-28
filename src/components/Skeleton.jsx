/**
 * Skeleton — Dark-red arena loading placeholder blocks and card skeletons.
 *
 * Props:
 * - variant: 'card' | 'line' | 'stat' (default: 'line')
 * - width: string — CSS width for line variant (default: '100%')
 * - height: string — CSS height for line variant (default: '16px')
 * - className: string — optional extra classes
 */
export default function Skeleton({
  variant = 'line',
  width = '100%',
  height = '16px',
  className = '',
}) {
  if (variant === 'card') {
    return (
      <div className={`arena-surface p-3 ${className}`.trim()} aria-hidden="true">
        <div className="arena-skeleton mb-3" style={{ height: '180px', width: '100%' }} />
        <div className="d-flex justify-content-between mb-2">
          <div className="arena-skeleton" style={{ height: '20px', width: '32%' }} />
          <div className="arena-skeleton" style={{ height: '20px', width: '24%' }} />
        </div>
        <div className="arena-skeleton mb-2" style={{ height: '24px', width: '78%' }} />
        <div className="arena-skeleton mb-3" style={{ height: '14px', width: '55%' }} />
        <div className="arena-skeleton" style={{ height: '40px', width: '100%' }} />
      </div>
    );
  }

  if (variant === 'stat') {
    return (
      <div className={`arena-surface p-4 ${className}`.trim()} aria-hidden="true">
        <div className="arena-skeleton mb-3" style={{ height: '14px', width: '55%' }} />
        <div className="arena-skeleton mb-2" style={{ height: '38px', width: '65%' }} />
        <div className="arena-skeleton" style={{ height: '12px', width: '45%' }} />
      </div>
    );
  }

  return (
    <div
      className={`arena-skeleton ${className}`.trim()}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}
