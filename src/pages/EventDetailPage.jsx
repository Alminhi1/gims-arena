// EventDetailPage: one event in full. Anyone can open it (no login needed).
import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import { Container, Row, Col } from 'react-bootstrap'
import {
  Calendar, MapPin, Users, ArrowLeft, ShieldCheck, Info, Gamepad2, Terminal, Phone, Trophy,
} from 'lucide-react'

import { fetchPublicEvent, toCardEvent, formatDateLabel, teamLabel } from '../lib/events'
import { useAuth } from '../lib/AuthContext'
import { arenaToast } from '../utils/toast'
import Badge from '../components/Badge'
import Button from '../components/Button'
import CountdownTimer from '../components/CountdownTimer'
import ErrorState from '../components/ErrorState'
import Skeleton from '../components/Skeleton'

export default function EventDetailPage() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()

  const [row, setRow] = useState(null)
  const [state, setState] = useState('loading') // 'loading' | 'ready' | 'missing' | 'error'
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    setState('loading')
    fetchPublicEvent(eventId)
      .then((data) => {
        if (cancelled) return
        if (data) {
          setRow(data)
          setState('ready')
        } else {
          setState('missing')
        }
      })
      .catch(() => {
        if (!cancelled) setState('error')
      })
    return () => {
      cancelled = true
    }
  }, [eventId, reloadKey])

  if (state === 'loading') {
    return (
      <main style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh' }}>
        <Container>
          <Skeleton variant="card" />
        </Container>
      </main>
    )
  }

  if (state === 'missing' || state === 'error') {
    return (
      <main style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh' }}>
        <Container>
          {state === 'missing' ? (
            <ErrorState
              title="Event Not Found"
              message="This event does not exist, is not published yet, or has been removed."
              retryLabel="Browse Events"
              onRetry={() => navigate('/events')}
            />
          ) : (
            <ErrorState onRetry={() => setReloadKey((k) => k + 1)} />
          )}
        </Container>
      </main>
    )
  }

  const event = toCardEvent(row)
  const isClosed = event.status === 'Closed'
  const isCancelled = row.status === 'cancelled'
  const CategoryIcon = row.category === 'programming' ? Terminal : Gamepad2
  const rules = row.rules.split('\n').map((r) => r.trim()).filter(Boolean)

  // Timeline built from the real dates
  const timeline = [
    row.registration_opens_at && { when: row.registration_opens_at, label: 'Registration opens' },
    row.registration_closes_at && { when: row.registration_closes_at, label: 'Registration closes' },
    { when: row.starts_at, label: 'Event starts' },
    row.ends_at && { when: row.ends_at, label: 'Event ends' },
  ]
    .filter(Boolean)
    .sort((a, b) => new Date(a.when) - new Date(b.when))

  const handleRegister = () => {
    if (!user) {
      // Not logged in: log in first, then come back to this same event
      navigate(`/login?next=${encodeURIComponent(`/events/${row.id}`)}`)
      return
    }
    arenaToast.info('Registration', 'The registration form arrives in the next phase.')
  }

  return (
    <main style={{ paddingTop: '7rem', paddingBottom: '4rem', minHeight: '100vh' }}>
      {/* Poster banner */}
      <div className="arena-img-overlay mb-0 position-relative" style={{ height: 'clamp(220px, 30vw, 380px)' }}>
        <img
          src={event.image}
          alt={event.title}
          className="w-100 h-100"
          style={{ objectFit: 'cover', display: 'block' }}
        />
        <div
          className="position-absolute bottom-0 start-0 end-0 p-4 p-md-5 d-flex align-items-end justify-content-between gap-3"
          style={{ zIndex: 2, background: 'linear-gradient(to top, rgba(7,7,11,0.98) 0%, transparent 80%)' }}
        >
          <div>
            <Link
              to="/events"
              className="d-inline-flex align-items-center gap-1 font-mono text-muted-arena mb-3"
              style={{ fontSize: '0.76rem', letterSpacing: '0.08em' }}
            >
              <ArrowLeft size={13} />
              <span>BACK TO EVENTS</span>
            </Link>
            <h1
              className="mb-2"
              style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)', lineHeight: 1.1, textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}
            >
              {event.title}
            </h1>
            <div className="d-flex flex-wrap align-items-center gap-2">
              <Badge status={event.status} />
              <span
                className="font-mono px-2 py-1"
                style={{ fontSize: '0.72rem', background: 'rgba(7,7,11,0.7)', border: '1px solid var(--border)' }}
              >
                {event.subCategory}
              </span>
            </div>
          </div>
          {!isClosed && (
            <div className="text-end d-none d-md-block">
              <div className="font-mono text-muted-arena mb-1" style={{ fontSize: '0.68rem' }}>
                STARTS IN
              </div>
              <CountdownTimer targetDate={event.targetDate} variant="full" />
            </div>
          )}
        </div>
      </div>

      <Container className="mt-4 mt-md-5">
        <Row className="g-4">
          {/* Main column */}
          <Col lg={8}>
            {isCancelled && (
              <div role="alert" className="arena-surface p-3 mb-4 font-mono text-accent" style={{ fontSize: '0.85rem' }}>
                This event has been cancelled.
              </div>
            )}

            {!isClosed && (
              <div className="d-md-none mb-4">
                <div className="font-mono text-muted-arena mb-2" style={{ fontSize: '0.72rem' }}>
                  STARTS IN
                </div>
                <CountdownTimer targetDate={event.targetDate} variant="full" />
              </div>
            )}

            <div className="arena-surface p-4 mb-4">
              <h2 className="h5 mb-3">About This Event</h2>
              {/* Shown as plain text (never as HTML). pre-line keeps the organizer's line breaks. */}
              <p className="text-muted-arena mb-0" style={{ lineHeight: 1.75, whiteSpace: 'pre-line' }}>
                {row.description || 'The organizer has not added a description yet.'}
              </p>
            </div>

            <div className="arena-surface p-4 mb-4">
              <h2 className="h5 mb-4">Timeline</h2>
              <div className="d-flex flex-column gap-3">
                {timeline.map((item, idx) => (
                  <div key={item.label} className="d-flex gap-3 align-items-start">
                    <div
                      className="font-mono flex-shrink-0 px-2 py-1"
                      style={{
                        fontSize: '0.74rem',
                        minWidth: '150px',
                        background: 'var(--surface-2)',
                        border: '1px solid var(--border)',
                        color: 'var(--accent)',
                      }}
                    >
                      {formatDateLabel(item.when)}
                    </div>
                    <div
                      className="pt-1"
                      style={{
                        borderLeft: idx < timeline.length - 1 ? '1px solid var(--border)' : 'none',
                        paddingLeft: '1rem',
                      }}
                    >
                      <span style={{ fontSize: '0.94rem' }}>{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="arena-surface p-4">
              <div className="d-flex align-items-center gap-2 mb-4">
                <ShieldCheck size={18} className="text-accent" />
                <h2 className="h5 mb-0">Rules</h2>
              </div>
              {rules.length === 0 ? (
                <p className="text-muted-arena mb-0">No special rules were published for this event.</p>
              ) : (
                <ol className="d-flex flex-column gap-3 ps-0 mb-0" style={{ listStyle: 'none' }}>
                  {rules.map((rule, idx) => (
                    <li key={idx} className="d-flex gap-3 align-items-start">
                      <span className="scoreboard-num flex-shrink-0 font-mono text-accent fw-bold" style={{ fontSize: '1rem', lineHeight: '1.5' }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-muted-arena" style={{ fontSize: '0.94rem', lineHeight: 1.65 }}>
                        {rule}
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </Col>

          {/* Sidebar */}
          <Col lg={4}>
            <div className="arena-surface arena-hud-brackets p-4 mb-4 position-sticky" style={{ top: '7rem' }}>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex gap-3" style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                  <div className="flex-grow-1">
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.68rem', letterSpacing: '0.08em' }}>
                      ENTRY FEE
                    </div>
                    <div className="scoreboard-num fw-bold h5 mb-0">{event.fee}</div>
                  </div>
                  <div className="flex-grow-1 text-end">
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.68rem', letterSpacing: '0.08em' }}>
                      PRIZE
                    </div>
                    <div className="fw-bold mb-0 text-accent" style={{ fontSize: '0.95rem' }}>{event.prize}</div>
                  </div>
                </div>

                <div className="d-flex flex-column gap-2">
                  <div className="d-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.82rem' }}>
                    <Calendar size={14} className="text-accent flex-shrink-0" />
                    <span>{event.dateLabel}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.88rem' }}>
                    <MapPin size={14} className="text-accent flex-shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.88rem' }}>
                    <Users size={14} className="text-accent flex-shrink-0" />
                    <span>{teamLabel(row)} · up to {row.capacity} participants</span>
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.88rem' }}>
                    <CategoryIcon size={14} className="text-accent flex-shrink-0" />
                    <span>{event.category}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.88rem' }}>
                    <Phone size={14} className="text-accent flex-shrink-0" />
                    <span>{row.contact || 'Contact not provided'}</span>
                  </div>
                </div>

                <Button
                  variant={isClosed ? 'secondary' : 'primary'}
                  size="md"
                  className="w-100"
                  disabled={isClosed}
                  onClick={handleRegister}
                >
                  {isClosed ? 'Registration Closed' : user ? 'Register Now — Get QR Pass' : 'Log In to Register'}
                </Button>

                {!isClosed && (
                  <div
                    className="d-flex align-items-start gap-2 p-2"
                    style={{ background: 'rgba(255,45,63,0.08)', border: '1px solid rgba(255,45,63,0.3)' }}
                  >
                    <Info size={14} className="text-accent flex-shrink-0 mt-1" />
                    <span className="text-muted-arena" style={{ fontSize: '0.8rem' }}>
                      Everyone who registers gets a personal QR pass and a short code for the gate.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  )
}