import { useEffect, useState } from 'react';

/**
 * CountdownTimer — Scoreboard-style live countdown to an event start time.
 *
 * Props:
 * - targetDate: string | Date — ISO date string or Date object in the future
 * - variant: 'full' | 'compact' (default: 'full')
 * - label: string — optional tiny prefix label in compact mode
 */
function calculateTimeLeft(targetDate) {
  const targetMs = new Date(targetDate).getTime();
  const diff = Math.max(0, targetMs - Date.now());

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: diff === 0,
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function CountdownTimer({ targetDate, variant = 'full', label = '' }) {
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (variant === 'compact') {
    return (
      <span
        className="scoreboard-num d-inline-flex align-items-center gap-1"
        style={{ fontSize: '0.8rem', color: 'var(--text)' }}
      >
        {label && <span className="text-muted-arena me-1">{label}</span>}
        <span>{pad(timeLeft.days)}d</span>
        <span className="text-accent">:</span>
        <span>{pad(timeLeft.hours)}h</span>
        <span className="text-accent">:</span>
        <span>{pad(timeLeft.minutes)}m</span>
        <span className="text-accent">:</span>
        <span>{pad(timeLeft.seconds)}s</span>
      </span>
    );
  }

  const units = [
    { key: 'DAYS', val: pad(timeLeft.days) },
    { key: 'HRS', val: pad(timeLeft.hours) },
    { key: 'MIN', val: pad(timeLeft.minutes) },
    { key: 'SEC', val: pad(timeLeft.seconds) },
  ];

  return (
    <div className="d-flex align-items-center gap-2" role="timer" aria-label="Event countdown">
      {units.map((u) => (
        <div
          key={u.key}
          className="text-center px-2 py-1"
          style={{
            minWidth: '48px',
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            clipPath: 'var(--clip-cut-sm)',
          }}
        >
          <div
            className="scoreboard-num fw-bold"
            style={{ fontSize: '1.05rem', lineHeight: 1.15, color: 'var(--text)' }}
          >
            {u.val}
          </div>
          <div
            className="font-mono text-muted-arena"
            style={{ fontSize: '0.62rem', letterSpacing: '0.1em' }}
          >
            {u.key}
          </div>
        </div>
      ))}
    </div>
  );
}
