import { useState } from 'react';
import { RefreshCw, MapPin, Calendar, ShieldCheck } from 'lucide-react';
import Badge from './Badge';
import Button from './Button';

/**
 * TicketPass — Ticket-style QR entry pass with SVG placeholder QR and 3D flip/reveal animation.
 *
 * Props:
 * - pass: object — { passCode, playerName, university, eventTitle, category, venue, dateLabel, status, seatOrSlot, rulesNote }
 */

// Deterministic placeholder QR matrix pattern (SVG visual only; swap for real QR generator in backend integration)
const QR_PATTERN = [
  '111111101010101111111',
  '100000100110001000001',
  '101110101001101011101',
  '101110100101001011101',
  '101110101110101011101',
  '100000100010001000001',
  '111111101010101111111',
  '000000001100100000000',
  '101101110011011010110',
  '010010001100100101001',
  '110110110101111001101',
  '001001010010001110010',
  '101110101101101010111',
  '000000001010001001000',
  '111111100110111011010',
  '100000101001000100101',
  '101110101110110111011',
  '101110100101001000100',
  '101110101011101101110',
  '100000100100010010001',
  '111111101101101011101',
];

function PlaceholderQR({ code }) {
  return (
    <div
      className="p-2 d-inline-block"
      style={{
        background: '#F4F4F7',
        border: '2px solid var(--accent)',
        boxShadow: '0 0 22px var(--glow)',
      }}
    >
      <svg
        viewBox="0 0 21 21"
        width="132"
        height="132"
        role="img"
        aria-label={`Placeholder QR code for pass ${code}`}
        style={{ display: 'block', shapeRendering: 'crispEdges' }}
      >
        <rect width="21" height="21" fill="#F4F4F7" />
        {QR_PATTERN.map((row, y) =>
          row.split('').map((cell, x) =>
            cell === '1' ? (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#07070B" />
            ) : null
          )
        )}
      </svg>
    </div>
  );
}

export default function TicketPass({ pass }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="arena-ticket-perspective mx-auto" style={{ maxWidth: '420px' }}>
      <div className={`arena-ticket-inner ${flipped ? 'arena-ticket-inner--flipped' : ''}`}>
        {/* FRONT FACE */}
        <div
          className="arena-ticket-face arena-surface arena-hud-brackets p-4"
          style={{
            background:
              'linear-gradient(160deg, #151520 0%, #0D0D14 65%, rgba(176, 16, 31, 0.22) 100%)',
          }}
        >
          {/* Top header */}
          <div className="d-flex align-items-center justify-content-between mb-3">
            <div>
              <div
                className="font-mono text-accent text-uppercase"
                style={{ fontSize: '0.7rem', letterSpacing: '0.14em' }}
              >
                GIMS ARENA • GATE PASS
              </div>
              <div className="font-mono fw-bold" style={{ fontSize: '0.88rem' }}>
                {pass.passCode}
              </div>
            </div>
            <Badge status={pass.status} />
          </div>

          {/* QR Code Centerpiece */}
          <div className="text-center py-3 my-2" style={{ background: 'rgba(7, 7, 11, 0.55)', border: '1px solid var(--border)' }}>
            <PlaceholderQR code={pass.passCode} />
            <div className="font-mono text-muted-arena mt-2" style={{ fontSize: '0.72rem' }}>
              SCAN AT GIMS MAIN ENTRANCE
            </div>
          </div>

          {/* Perforated ticket divider */}
          <div className="d-flex align-items-center my-3" aria-hidden="true">
            <div
              style={{
                flex: 1,
                borderTop: '2px dashed var(--border)',
              }}
            />
          </div>

          {/* Attendee & Event Details */}
          <div className="mb-3">
            <div className="font-display fw-bold h5 mb-1">{pass.eventTitle}</div>
            <div className="font-mono text-accent mb-2" style={{ fontSize: '0.78rem' }}>
              {pass.playerName} • {pass.university}
            </div>
            <div className="d-flex flex-column gap-1 text-muted-arena" style={{ fontSize: '0.85rem' }}>
              <span className="d-inline-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.76rem' }}>
                <Calendar size={14} className="text-accent" />
                {pass.dateLabel}
              </span>
              <span className="d-inline-flex align-items-center gap-2">
                <MapPin size={14} className="text-accent" />
                {pass.venue}
              </span>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            className="w-100"
            iconLeft={<RefreshCw size={14} />}
            onClick={() => setFlipped(true)}
          >
            Flip Pass for Rules &amp; Seed
          </Button>
        </div>

        {/* BACK FACE */}
        <div
          className="arena-ticket-face arena-ticket-face--back arena-surface arena-hud-brackets p-4 d-flex flex-column justify-content-between"
          style={{
            background:
              'linear-gradient(160deg, #13131E 0%, #09090F 100%)',
          }}
        >
          <div>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <span className="font-mono text-accent" style={{ fontSize: '0.75rem', letterSpacing: '0.12em' }}>
                PASS VERIFICATION
              </span>
              <ShieldCheck size={18} className="text-success-arena" />
            </div>

            <div className="p-3 mb-3" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <div className="font-mono text-muted-arena" style={{ fontSize: '0.7rem' }}>
                ASSIGNED BRACKET / SEED
              </div>
              <div className="font-display fw-bold mt-1">{pass.seatOrSlot}</div>
              <div className="font-mono text-muted-arena mt-2" style={{ fontSize: '0.7rem' }}>
                TRACK
              </div>
              <div className="font-display">{pass.category}</div>
            </div>

            <div className="mb-3">
              <div className="font-mono text-uppercase text-muted-arena mb-1" style={{ fontSize: '0.72rem' }}>
                Gate &amp; Arena Rules
              </div>
              <p className="text-muted-arena mb-0" style={{ fontSize: '0.9rem' }}>
                {pass.rulesNote}
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="sm"
            className="w-100"
            iconLeft={<RefreshCw size={14} />}
            onClick={() => setFlipped(false)}
          >
            Show Front QR Code
          </Button>
        </div>
      </div>
    </div>
  );
}
