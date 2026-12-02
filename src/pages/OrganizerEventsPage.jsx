// OrganizerEventsPage: "My Events" for organizers and admins. Shows every event they own, drafts included.
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { Container } from 'react-bootstrap'
import { Plus } from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Skeleton from '../components/Skeleton'
import { arenaToast } from '../utils/toast'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/AuthContext'
import { formatDateLabel, formatFee } from '../lib/events'

const STATUS_TEXT = { draft: 'DRAFT', published: 'PUBLISHED', cancelled: 'CANCELLED' }

export default function OrganizerEventsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)
  const [busyId, setBusyId] = useState('')

  // Load only the events this person owns
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setLoadError(false)
    supabase
      .from('events')
      .select('id, title, status, starts_at, fee, fee_type, capacity')
      .eq('organizer_id', user.id)
      .order('starts_at', { ascending: true })
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) setLoadError(true)
        else setEvents(data)
        setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [user.id, reloadKey])

  // Publish (visible to everyone) or move back to draft (hidden)
  const setStatus = async (ev, status) => {
    setBusyId(ev.id)
    const { data, error } = await supabase
      .from('events')
      .update({ status })
      .eq('id', ev.id)
      .select('id')
    setBusyId('')
    if (error || !data || data.length === 0) {
      arenaToast.error('Could not update', 'Please try again.')
      return
    }
    setEvents((list) => list.map((e) => (e.id === ev.id ? { ...e, status } : e)))
    arenaToast.success(status === 'published' ? 'Event published' : 'Moved back to draft', ev.title)
  }

  return (
    <main style={{ paddingTop: '7rem', paddingBottom: '4rem', minHeight: '100vh' }}>
      <Container style={{ maxWidth: 960 }}>
        <SectionHeading
          eyebrow="// ORGANIZER PANEL"
          title="My Events"
          subtitle="Drafts are visible only to you. Publish an event to show it to everyone."
          action={
            <Button
              variant="primary"
              size="sm"
              iconLeft={<Plus size={14} />}
              onClick={() => navigate('/organizer/events/new')}
            >
              New Event
            </Button>
          }
        />

        <div className="mt-4">
          {loading ? (
            <Skeleton variant="card" />
          ) : loadError ? (
            <ErrorState onRetry={() => setReloadKey((k) => k + 1)} />
          ) : events.length === 0 ? (
            <EmptyState title="No Events Yet" description="Create your first event to see it here." />
          ) : (
            <div className="d-flex flex-column gap-3">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="arena-surface p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
                >
                  <div style={{ minWidth: 0 }}>
                    {/* Shown as plain text */}
                    <div className="fw-semibold text-truncate">{ev.title}</div>
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.76rem' }}>
                      <span className={ev.status === 'published' ? '' : 'text-accent'}>
                        {STATUS_TEXT[ev.status]}
                      </span>
                      {' · '}
                      {formatDateLabel(ev.starts_at)}
                      {' · '}
                      {formatFee(ev)}
                      {' · '}
                      {ev.capacity} slots
                    </div>
                  </div>

                  <div className="d-flex gap-2 flex-shrink-0">
                    <Link to={`/organizer/events/${ev.id}/edit`} className="arena-btn arena-btn--ghost arena-btn--sm">
                      Edit
                    </Link>
                    {ev.status === 'published' && (
                      <Link to={`/events/${ev.id}`} className="arena-btn arena-btn--ghost arena-btn--sm">
                        View
                      </Link>
                    )}
                    {ev.status === 'draft' && (
                      <Button variant="primary" size="sm" loading={busyId === ev.id} onClick={() => setStatus(ev, 'published')}>
                        Publish
                      </Button>
                    )}
                    {ev.status === 'published' && (
                      <Button variant="secondary" size="sm" loading={busyId === ev.id} onClick={() => setStatus(ev, 'draft')}>
                        Unpublish
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Container>
    </main>
  )
}