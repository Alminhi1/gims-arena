/**
 * Badge — Status pill with angular corners and strict semantic colors.
 * Note: --success (#2EE6A6) is reserved strictly for 'Paid' and 'Checked in'.
 *
 * Props:
 * - status: 'Open' | 'Upcoming' | 'Closed' | 'Live' | 'Paid' | 'Pending' | 'Checked in' (default: 'Open')
 * - className: string — optional extra classes
 */
export default function Badge({ status = 'Open', className = '' }) {
  const normalized = String(status).trim().toLowerCase().replace(/\s+/g, '-');
  const isLive = normalized === 'live';

  return (
    <span className={`arena-badge arena-badge--${normalized} ${className}`.trim()}>
      {isLive && <span className="arena-badge-dot" aria-hidden="true" />}
      <span>{status}</span>
    </span>
  );
}
