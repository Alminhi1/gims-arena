// EventsPage: the public list of events, with search, filters and "Show more".
import { useEffect, useMemo, useState } from 'react'
import { Container, Row, Col, Form } from 'react-bootstrap'
import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'

import { fetchPublicEvents } from '../lib/events'
import EventCard from '../components/EventCard'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Badge from '../components/Badge'
import EmptyState from '../components/EmptyState'
import ErrorState from '../components/ErrorState'
import Skeleton from '../components/Skeleton'
import { useNavigate } from 'react-router'

const STATUS_FILTERS = ['All', 'Live', 'Open', 'Upcoming', 'Closed']
const CATEGORY_FILTERS = ['All', 'Gaming', 'Programming', 'Other']
const SORT_OPTIONS = [
  { value: 'date-asc', label: 'Date (Soonest)' },
  { value: 'date-desc', label: 'Date (Latest)' },
  { value: 'fee-asc', label: 'Fee (Lowest)' },
  { value: 'name-asc', label: 'Name A→Z' },
]
const PAGE_SIZE = 6

export default function EventsPage() {
  const navigate = useNavigate()
  const openEvent = (ev) => navigate(`/events/${ev.id}`)
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sort, setSort] = useState('date-asc')
  const [visible, setVisible] = useState(PAGE_SIZE)

  // Load the events from the database (again when "Try again" is clicked)
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setLoadError(false)
    fetchPublicEvents()
      .then((data) => {
        if (!cancelled) setEvents(data)
      })
      .catch(() => {
        if (!cancelled) setLoadError(true)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  // Start from the first 6 again whenever a filter changes
  useEffect(() => {
    setVisible(PAGE_SIZE)
  }, [search, statusFilter, categoryFilter, sort])

  const filtered = useMemo(() => {
    let list = [...events]
    const q = search.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.venue.toLowerCase().includes(q),
      )
    }
    if (statusFilter !== 'All') list = list.filter((e) => e.status === statusFilter)
    if (categoryFilter !== 'All') list = list.filter((e) => e.category === categoryFilter)

    if (sort === 'date-asc') list.sort((a, b) => new Date(a.targetDate) - new Date(b.targetDate))
    if (sort === 'date-desc') list.sort((a, b) => new Date(b.targetDate) - new Date(a.targetDate))
    if (sort === 'name-asc') list.sort((a, b) => a.title.localeCompare(b.title))
    if (sort === 'fee-asc') list.sort((a, b) => a.feeValue - b.feeValue)
    return list
  }, [events, search, statusFilter, categoryFilter, sort])

  const hasActiveFilters = search.trim() || statusFilter !== 'All' || categoryFilter !== 'All'

  const clearFilters = () => {
    setSearch('')
    setStatusFilter('All')
    setCategoryFilter('All')
  }

  const shown = filtered.slice(0, visible)

  return (
    <main style={{ paddingTop: '7rem', paddingBottom: '4rem', minHeight: '100vh' }}>
      <Container>
        <div className="mb-5">
          <SectionHeading
            eyebrow="// ALL TOURNAMENTS"
            title="Browse Events"
            subtitle="Gaming brackets and coding contests across GIMS Gujrat. No account needed to explore."
            action={
              hasActiveFilters && (
                <Button variant="ghost" size="sm" iconLeft={<X size={14} />} onClick={clearFilters}>
                  Clear Filters
                </Button>
              )
            }
          />
        </div>

        {/* Search + filters */}
        <div
          className="p-3 p-md-4 mb-4"
          style={{ background: 'var(--surface)', border: '1px solid var(--border)', clipPath: 'var(--clip-cut-md)' }}
        >
          <Row className="g-3 align-items-end">
            <Col xs={12} lg={5}>
              <label htmlFor="event-search" className="arena-field-label">
                Search Events
              </label>
              <div className="position-relative">
                <span
                  className="position-absolute top-50 translate-middle-y"
                  style={{ left: '0.9rem', color: 'var(--muted)', pointerEvents: 'none' }}
                  aria-hidden="true"
                >
                  <Search size={16} />
                </span>
                <input
                  id="event-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by title, category, venue…"
                  maxLength={80}
                  className="arena-control form-control"
                  style={{ paddingLeft: '2.4rem' }}
                />
              </div>
            </Col>

            <Col xs={12} md={6} lg={4}>
              <div className="arena-field-label mb-2">Status</div>
              <div className="d-flex flex-wrap gap-2">
                {STATUS_FILTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatusFilter(s)}
                    aria-pressed={statusFilter === s}
                    className="font-mono px-2 py-1 border-0"
                    style={{
                      fontSize: '0.76rem',
                      letterSpacing: '0.07em',
                      cursor: 'pointer',
                      clipPath: 'var(--clip-cut-sm)',
                      background: statusFilter === s ? 'var(--accent)' : 'var(--surface-2)',
                      color: statusFilter === s ? 'var(--bg)' : 'var(--muted)',
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Col>

            <Col xs={12} md={6} lg={3}>
              <div className="d-flex gap-2 flex-wrap">
                <div className="flex-grow-1">
                  <label htmlFor="event-sort" className="arena-field-label">
                    Sort
                  </label>
                  <Form.Select
                    id="event-sort"
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="arena-control form-select"
                    style={{ fontSize: '0.84rem' }}
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value} style={{ background: '#101018' }}>
                        {o.label}
                      </option>
                    ))}
                  </Form.Select>
                </div>
              </div>
            </Col>

            <Col xs={12}>
              <div className="arena-field-label mb-2">Track</div>
              <div className="d-flex flex-wrap gap-2">
                {CATEGORY_FILTERS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategoryFilter(c)}
                    aria-pressed={categoryFilter === c}
                    className="font-mono px-2 py-1 border-0"
                    style={{
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                      clipPath: 'var(--clip-cut-sm)',
                      background: categoryFilter === c ? 'var(--accent)' : 'var(--surface-2)',
                      color: categoryFilter === c ? 'var(--bg)' : 'var(--muted)',
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </Col>
          </Row>
        </div>

        {/* Result count */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <span className="font-mono text-muted-arena" style={{ fontSize: '0.78rem' }}>
            {loading
              ? 'Loading events…'
              : `${filtered.length} TOURNAMENT${filtered.length !== 1 ? 'S' : ''} FOUND`}
          </span>
          {hasActiveFilters && statusFilter !== 'All' && <Badge status={statusFilter} />}
        </div>

        {/* Loading, error, empty, or the list */}
        {loading ? (
          <Row className="g-4">
            {[1, 2, 3].map((n) => (
              <Col xs={12} md={6} xl={4} key={n}>
                <Skeleton variant="card" />
              </Col>
            ))}
          </Row>
        ) : loadError ? (
          <ErrorState onRetry={() => setReloadKey((k) => k + 1)} />
        ) : filtered.length === 0 ? (
          hasActiveFilters ? (
            <EmptyState
              title="No Matching Events"
              description="Try a different search, status or track."
              actionLabel="Clear All Filters"
              onAction={clearFilters}
            />
          ) : (
            <EmptyState title="No Events Yet" description="No tournaments are published right now. Check back soon." />
          )
        ) : (
          <>
            <Row className="g-4">
              <AnimatePresence mode="popLayout">
                {shown.map((event, idx) => (
                  <Col xs={12} md={6} xl={4} key={event.id}>
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <EventCard event={event} onRegister={openEvent} onSelect={openEvent} />
                    </motion.div>
                  </Col>
                ))}
              </AnimatePresence>
            </Row>

            {filtered.length > visible && (
              <div className="text-center mt-5">
                <Button variant="secondary" size="md" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Show More ({filtered.length - visible} left)
                </Button>
              </div>
            )}
          </>
        )}
      </Container>
    </main>
  )
}