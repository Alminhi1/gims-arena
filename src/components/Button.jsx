/**
 * Button — Angular cut-corner button for Dark Red Arena.
 *
 * Props:
 * - variant: 'primary' | 'secondary' | 'ghost' | 'danger' (default: 'primary')
 * - size: 'sm' | 'md' | 'lg' (default: 'md')
 * - loading: boolean — shows spinner and disables clicks (default: false)
 * - disabled: boolean (default: false)
 * - type: 'button' | 'submit' | 'reset' (default: 'button')
 * - iconLeft: ReactNode — optional Lucide icon before label
 * - iconRight: ReactNode — optional Lucide icon after label
 * - className: string — extra CSS classes
 * - onClick: function — click handler
 * - children: ReactNode — button text/content
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  type = 'button',
  iconLeft = null,
  iconRight = null,
  className = '',
  onClick,
  children,
  ...rest
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={`arena-btn arena-btn--${variant} arena-btn--${size} ${className}`.trim()}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <span className="arena-spinner" aria-hidden="true" />
      ) : (
        iconLeft && <span className="d-inline-flex align-items-center">{iconLeft}</span>
      )}
      <span>{children}</span>
      {!loading && iconRight && (
        <span className="d-inline-flex align-items-center">{iconRight}</span>
      )}
    </button>
  );
}
