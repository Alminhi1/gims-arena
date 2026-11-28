import { Calendar, MapPin, Trophy, ArrowUpRight } from 'lucide-react';
import Badge from './Badge';
import Button from './Button';
import CountdownTimer from './CountdownTimer';

/**
 * EventCard — Featured tournament card with poster overlay, status badge, fee, prize, date, and countdown.
 *
 * Props:
 * - event: object — { id, title, category, subCategory, status, fee, prize, dateLabel, venue, slotsLeft, targetDate, image }
 * - onRegister: function — callback fired when Register / View button is clicked (receives event)
 * - onSelect: function — optional callback when card details are inspected
 */
export default function EventCard({ event, onRegister, onSelect }) {
  const isClosed = String(event.status).toLowerCase() === 'closed';

  return (
    <article className="arena-card-interactive arena-hud-brackets h-100 d-flex flex-column">
      {/* Poster image with dark-red gradient overlay */}
      <div className="arena-img-overlay" style={{ height: '196px' }}>
        <img
          src={event.image}
          alt={event.title}
          className="w-100 h-100"
          style={{ objectFit: 'cover', display: 'block' }}
          loading="lazy"
        />

        {/* Top badges row */}
        <div
          className="position-absolute top-0 start-0 end-0 p-3 d-flex align-items-center justify-content-between"
          style={{ zIndex: 2 }}
        >
          <span
            className="font-mono text-uppercase px-2 py-1"
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.08em',
              background: 'rgba(7, 7, 11, 0.8)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          >
            {event.subCategory || event.category}
          </span>
          <Badge status={event.status} />
        </div>

        {/* Bottom prize pool tag inside poster */}
        <div
          className="position-absolute bottom-0 start-0 end-0 px-3 pb-2 d-flex align-items-center justify-content-between"
          style={{ zIndex: 2 }}
        >
          <span className="d-inline-flex align-items-center gap-1 font-mono" style={{ fontSize: '0.78rem' }}>
            <Trophy size={14} className="text-accent" />
            <span className="text-muted-arena">PRIZE:</span>
            <strong className="scoreboard-num">{event.prize}</strong>
          </span>
          <span className="font-mono text-muted-arena" style={{ fontSize: '0.72rem' }}>
            {event.slotsLeft}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-3 p-md-4 d-flex flex-column flex-grow-1 justify-content-between gap-3">
        <div>
          <h3 className="h5 mb-2" style={{ lineHeight: 1.25 }}>
            {event.title}
          </h3>

          <div className="d-flex flex-column gap-1 text-muted-arena" style={{ fontSize: '0.88rem' }}>
            <div className="d-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.78rem' }}>
              <Calendar size={14} className="text-accent flex-shrink-0" />
              <span>{event.dateLabel}</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <MapPin size={14} className="text-accent flex-shrink-0" />
              <span>{event.venue}</span>
            </div>
          </div>
        </div>

        {/* Countdown + Fee & Action */}
        <div
          className="pt-3 d-flex flex-column gap-3"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <div className="d-flex align-items-center justify-content-between gap-2">
            <div>
              <div
                className="font-mono text-uppercase text-muted-arena"
                style={{ fontSize: '0.66rem', letterSpacing: '0.08em' }}
              >
                Entry Fee
              </div>
              <div className="scoreboard-num fw-bold" style={{ fontSize: '1.05rem' }}>
                {event.fee}
              </div>
            </div>

            {!isClosed ? (
              <div className="text-end">
                <div
                  className="font-mono text-uppercase text-muted-arena mb-1"
                  style={{ fontSize: '0.66rem', letterSpacing: '0.08em' }}
                >
                  Starts In
                </div>
                <CountdownTimer targetDate={event.targetDate} variant="compact" />
              </div>
            ) : (
              <span className="font-mono text-muted-arena" style={{ fontSize: '0.76rem' }}>
                REGISTRATIONS LOCKED
              </span>
            )}
          </div>

          <div className="d-flex gap-2">
            <Button
              variant={isClosed ? 'secondary' : 'primary'}
              size="sm"
              className="w-100"
              disabled={isClosed}
              iconRight={!isClosed ? <ArrowUpRight size={15} /> : null}
              onClick={() => onRegister?.(event)}
            >
              {isClosed ? 'Closed' : 'Register Now'}
            </Button>
            {onSelect && (
              <Button variant="ghost" size="sm" onClick={() => onSelect(event)}>
                Details
              </Button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
