import { SearchX } from 'lucide-react';
import Button from './Button';

/**
 * EmptyState — HUD-framed empty feedback block when filters/lists have no items.
 *
 * Props:
 * - title: string — short heading (default: 'No Events Found')
 * - description: string — helpful explanation
 * - actionLabel: string — optional button label (e.g. 'Reset Filters')
 * - onAction: function — optional button click handler
 * - icon: ReactNode — optional custom icon
 */
export default function EmptyState({
  title = 'No Events Found',
  description = 'No tournaments match your current filter. Try clearing filters or checking back soon.',
  actionLabel = '',
  onAction,
  icon = null,
}) {
  return (
    <div className="arena-surface arena-hud-brackets p-4 p-md-5 text-center mx-auto" style={{ maxWidth: '520px' }}>
      <div
        className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
        style={{
          width: '56px',
          height: '56px',
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          clipPath: 'var(--clip-cut-sm)',
          color: 'var(--accent)',
        }}
        aria-hidden="true"
      >
        {icon || <SearchX size={26} />}
      </div>
      <h4 className="mb-2">{title}</h4>
      <p className="text-muted-arena mb-4">{description}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
