import { AlertTriangle, RotateCcw } from 'lucide-react';
import Button from './Button';

/**
 * ErrorState — HUD-framed error alert panel with retry trigger.
 *
 * Props:
 * - title: string — short error title (default: 'Arena Feed Interrupted')
 * - message: string — plain-language explanation of what failed
 * - retryLabel: string — button text (default: 'Try Again')
 * - onRetry: function — optional retry callback
 */
export default function ErrorState({
  title = 'Arena Feed Interrupted',
  message = 'Something went wrong while loading tournament data. Please retry in a moment.',
  retryLabel = 'Try Again',
  onRetry,
}) {
  return (
    <div
      className="arena-surface arena-hud-brackets p-4 p-md-5 text-center mx-auto"
      style={{ maxWidth: '520px', borderColor: 'rgba(255, 45, 63, 0.5)' }}
      role="alert"
    >
      <div
        className="mx-auto mb-3 d-inline-flex align-items-center justify-content-center"
        style={{
          width: '56px',
          height: '56px',
          background: 'rgba(255, 45, 63, 0.12)',
          border: '1px solid var(--accent)',
          clipPath: 'var(--clip-cut-sm)',
          color: 'var(--accent)',
        }}
        aria-hidden="true"
      >
        <AlertTriangle size={26} />
      </div>
      <h4 className="mb-2">{title}</h4>
      <p className="text-muted-arena mb-4">{message}</p>
      {onRetry && (
        <Button variant="danger" size="sm" iconLeft={<RotateCcw size={15} />} onClick={onRetry}>
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
