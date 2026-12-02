// EventFormPage: create a new event, or edit one of your own. Organizers and admins only.
import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router'
import { Container, Row, Col } from 'react-bootstrap'
import { ArrowLeft } from 'lucide-react'

import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import Modal from '../components/Modal'
import Skeleton from '../components/Skeleton'
import ErrorState from '../components/ErrorState'
import { TextInput, SelectInput, FileUpload } from '../components/FormField'
import { arenaToast } from '../utils/toast'
import { shrinkImage } from '../utils/image'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/AuthContext'
import { EVENT_COLUMNS, posterUrl, fromCampusInput, toCampusInput } from '../lib/events'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const CATEGORY_OPTIONS = [
  { value: 'gaming', label: 'Gaming' },
  { value: 'programming', label: 'Programming' },
  { value: 'other', label: 'Other' },
]
const FEE_TYPE_OPTIONS = [
  { value: 'per_person', label: 'Per person' },
  { value: 'per_team', label: 'Per team' },
]
const STATUS_OPTIONS = [
  { value: 'draft', label: 'Draft (hidden from everyone)' },
  { value: 'published', label: 'Published (visible to everyone)' },
  { value: 'cancelled', label: 'Cancelled (visible, registration closed)' },
]

const EMPTY = {
  title: '', category: 'gaming', description: '', rules: '',
  fee: '0', fee_type: 'per_person', prize_text: '',
  team_min: '1', team_max: '1', capacity: '50',
  venue: '', contact: '',
  starts_at: '', ends_at: '', registration_opens_at: '', registration_closes_at: '',
  status: 'draft',
}

// The same limits as the database. The database checks them again, so nobody can skip this.
function validate(f) {
  const e = {}
  const whole = (v, min, max) => {
    const n = Number(v)
    return v !== '' && Number.isInteger(n) && n >= min && n <= max
  }
  const title = f.title.trim()
  if (title.length < 3 || title.length > 120) e.title = 'Title must be 3 to 120 characters'
  if (f.description.length > 4000) e.description = 'Maximum 4000 characters'
  if (f.rules.length > 4000) e.rules = 'Maximum 4000 characters'
  if (!whole(f.fee, 0, 1000000)) e.fee = 'Whole number from 0 to 1,000,000'
  if (f.prize_text.length > 200) e.prize_text = 'Maximum 200 characters'
  if (!whole(f.team_min, 1, 20)) e.team_min = 'Whole number from 1 to 20'
  if (!whole(f.team_max, 1, 20)) e.team_max = 'Whole number from 1 to 20'
  else if (!e.team_min && Number(f.team_max) < Number(f.team_min)) e.team_max = 'Must be at least the minimum'
  if (!whole(f.capacity, 1, 5000)) e.capacity = 'Whole number from 1 to 5000'
  if (f.venue.length > 200) e.venue = 'Maximum 200 characters'
  if (f.contact.length > 200) e.contact = 'Maximum 200 characters'
  if (!f.starts_at) e.starts_at = 'Start date and time is required'
  if (f.ends_at && f.starts_at && f.ends_at <= f.starts_at) e.ends_at = 'Must be after the start'
  if (f.registration_opens_at && f.registration_closes_at && f.registration_closes_at < f.registration_opens_at) {
    e.registration_closes_at = 'Must not be before registration opens'
  }
  return e
}

export default function EventFormPage() {
  const { eventId } = useParams()
  const isEdit = Boolean(eventId)
  const navigate = useNavigate()
  const { user } = useAuth()

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState(isEdit ? 'loading' : 'ready') // 'loading' | 'ready' | 'missing' | 'error'
  const [reloadKey, setReloadKey] = useState(0)
  const [saving, setSaving] = useState(false)
  const [posterPath, setPosterPath] = useState(null) // the poster already saved
  const [posterFile, setPosterFile] = useState(null) // a new poster the user just picked
  const [pickerKey, setPickerKey] = useState(0)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }))
  const field = (key) => ({
    value: form[key],
    onChange: (e) => setField(key, e.target.value),
    error: errors[key],
  })

  // Edit mode: load the event (only if it belongs to this person)
  useEffect(() => {
    if (!isEdit) return
    let cancelled = false
    setState('loading')
    supabase
      .from('events')
      .select(EVENT_COLUMNS)
      .eq('id', eventId)
      .eq('organizer_id', user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) return setState('error')
        if (!data) return setState('missing')
        setForm({
          title: data.title, category: data.category, description: data.description, rules: data.rules,
          fee: String(data.fee), fee_type: data.fee_type, prize_text: data.prize_text,
          team_min: String(data.team_min), team_max: String(data.team_max), capacity: String(data.capacity),
          venue: data.venue, contact: data.contact,
          starts_at: toCampusInput(data.starts_at), ends_at: toCampusInput(data.ends_at),
          registration_opens_at: toCampusInput(data.registration_opens_at),
          registration_closes_at: toCampusInput(data.registration_closes_at),
          status: data.status,
        })
        setPosterPath(data.poster_path)
        setState('ready')
      })
    return () => {
      cancelled = true
    }
  }, [isEdit, eventId, user.id, reloadKey])

  const handlePosterPick = (file) => {
    if (file && !ALLOWED_TYPES.includes(file.type)) {
      setErrors((e) => ({ ...e, poster: 'Please choose a JPG, PNG or WebP image.' }))
      setPosterFile(null)
      setPickerKey((k) => k + 1)
      return
    }
    setErrors((e) => ({ ...e, poster: undefined }))
    setPosterFile(file)
  }

  const removeFromStorage = (path) => {
    if (path) supabase.storage.from('event-posters').remove([path]) // best effort
  }

  const handleSave = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      arenaToast.error('Check the form', 'Some fields need attention.')
      return
    }

    setSaving(true)
    let newPosterPath = null
    try {
      // 1. Upload the new poster first (shrunk in the browser)
      if (posterFile) {
        const blob = await shrinkImage(posterFile)
        if (blob.size > 2 * 1024 * 1024) {
          setErrors({ poster: 'The poster is still too big. Try a smaller picture.' })
          return
        }
        const path = `${user.id}/${crypto.randomUUID()}.jpg`
        const { error: upErr } = await supabase.storage
          .from('event-posters')
          .upload(path, blob, { contentType: 'image/jpeg', upsert: false })
        if (upErr) {
          setErrors({ poster: 'Poster upload failed. Please try again.' })
          return
        }
        newPosterPath = path
      }

      // 2. Save the event row
      const fields = {
        title: form.title.trim(),
        category: form.category,
        description: form.description.trim(),
        rules: form.rules.trim(),
        fee: Number(form.fee),
        fee_type: form.fee_type,
        prize_text: form.prize_text.trim(),
        team_min: Number(form.team_min),
        team_max: Number(form.team_max),
        capacity: Number(form.capacity),
        venue: form.venue.trim(),
        contact: form.contact.trim(),
        starts_at: fromCampusInput(form.starts_at),
        ends_at: fromCampusInput(form.ends_at),
        registration_opens_at: fromCampusInput(form.registration_opens_at),
        registration_closes_at: fromCampusInput(form.registration_closes_at),
        status: form.status,
        poster_path: newPosterPath ?? posterPath,
      }

      let saved = false
      if (isEdit) {
        const { data, error } = await supabase.from('events').update(fields).eq('id', eventId).select('id')
        saved = !error && data && data.length > 0
      } else {
        const { error } = await supabase.from('events').insert({ ...fields, organizer_id: user.id })
        saved = !error
      }

      if (!saved) {
        removeFromStorage(newPosterPath) // do not leave an unused poster behind
        arenaToast.error('Could not save', 'Check the values and try again.')
        return
      }

      // 3. A new poster replaced the old one: delete the old file
      if (newPosterPath && posterPath) removeFromStorage(posterPath)

      arenaToast.success(isEdit ? 'Event updated' : 'Event created', fields.title)
      navigate('/organizer', { replace: true })
    } catch {
      arenaToast.error('Something went wrong', 'Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    setDeleting(true)
    const { data, error } = await supabase.from('events').delete().eq('id', eventId).select('id')
    setDeleting(false)
    if (error || !data || data.length === 0) {
      arenaToast.error('Could not delete', 'Please try again.')
      return
    }
    removeFromStorage(posterPath)
    arenaToast.success('Event deleted', form.title)
    navigate('/organizer', { replace: true })
  }

  if (state === 'loading') {
    return (
      <main style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh' }}>
        <Container style={{ maxWidth: 820 }}>
          <Skeleton variant="card" />
        </Container>
      </main>
    )
  }
  if (state === 'missing' || state === 'error') {
    return (
      <main style={{ paddingTop: '8rem', paddingBottom: '4rem', minHeight: '100vh' }}>
        <Container style={{ maxWidth: 820 }}>
          {state === 'missing' ? (
            <ErrorState
              title="Event Not Found"
              message="This event does not exist, or it is not yours to edit."
              retryLabel="Back to My Events"
              onRetry={() => navigate('/organizer')}
            />
          ) : (
            <ErrorState onRetry={() => setReloadKey((k) => k + 1)} />
          )}
        </Container>
      </main>
    )
  }

  const dateInput = { type: 'datetime-local', style: { colorScheme: 'dark' } }

  return (
    <main style={{ paddingTop: '7rem', paddingBottom: '4rem', minHeight: '100vh' }}>
      <Container style={{ maxWidth: 820 }}>
        <Link
          to="/organizer"
          className="d-inline-flex align-items-center gap-1 font-mono text-muted-arena mb-3"
          style={{ fontSize: '0.76rem', letterSpacing: '0.08em' }}
        >
          <ArrowLeft size={13} />
          <span>BACK TO MY EVENTS</span>
        </Link>
        <SectionHeading
          eyebrow="// ORGANIZER PANEL"
          title={isEdit ? 'Edit Event' : 'New Event'}
          subtitle="Times are campus time (Pakistan). Money is in whole PKR."
        />

        <form onSubmit={handleSave} noValidate className="mt-4">
          {/* Basics */}
          <div className="arena-surface p-4 mb-4">
            <h2 className="h5 mb-3">Basics</h2>
            <TextInput label="Title" required maxLength={120} {...field('title')} />
            <SelectInput label="Category" options={CATEGORY_OPTIONS} {...field('category')} />
            <TextInput label="Description" as="textarea" rows={4} maxLength={4000} {...field('description')} />
            <TextInput
              label="Rules"
              as="textarea"
              rows={5}
              maxLength={4000}
              hint="Write one rule per line. Each line becomes a numbered rule."
              {...field('rules')}
            />
          </div>

          {/* Money and teams */}
          <div className="arena-surface p-4 mb-4">
            <h2 className="h5 mb-3">Fee, Prize and Teams</h2>
            <Row>
              <Col md={6}>
                <TextInput label="Entry fee (PKR)" type="number" min={0} max={1000000} step={1} {...field('fee')} />
              </Col>
              <Col md={6}>
                <SelectInput label="Fee is charged" options={FEE_TYPE_OPTIONS} {...field('fee_type')} />
              </Col>
            </Row>
            <TextInput
              label="Prize"
              placeholder="e.g. PKR 10,000 for the winner"
              maxLength={200}
              {...field('prize_text')}
            />
            <Row>
              <Col md={4}>
                <TextInput label="Min team size" type="number" min={1} max={20} step={1} {...field('team_min')} />
              </Col>
              <Col md={4}>
                <TextInput label="Max team size" type="number" min={1} max={20} step={1} {...field('team_max')} />
              </Col>
              <Col md={4}>
                <TextInput label="Capacity" type="number" min={1} max={5000} step={1} {...field('capacity')} />
              </Col>
            </Row>
            <div className="text-muted-arena" style={{ fontSize: '0.82rem' }}>
              For solo events set both team sizes to 1.
            </div>
          </div>

          {/* Where and when */}
          <div className="arena-surface p-4 mb-4">
            <h2 className="h5 mb-3">Place and Dates</h2>
            <TextInput label="Venue" maxLength={200} {...field('venue')} />
            <TextInput label="Organizer contact" placeholder="Name and phone number" maxLength={200} {...field('contact')} />
            <Row>
              <Col md={6}>
                <TextInput label="Event starts" required {...dateInput} {...field('starts_at')} />
              </Col>
              <Col md={6}>
                <TextInput label="Event ends (optional)" {...dateInput} {...field('ends_at')} />
              </Col>
              <Col md={6}>
                <TextInput label="Registration opens (optional)" {...dateInput} {...field('registration_opens_at')} />
              </Col>
              <Col md={6}>
                <TextInput label="Registration closes (optional)" {...dateInput} {...field('registration_closes_at')} />
              </Col>
            </Row>
          </div>

          {/* Poster */}
          <div className="arena-surface p-4 mb-4">
            <h2 className="h5 mb-3">Poster</h2>
            {isEdit && (
              <div className="mb-3">
                <div className="arena-field-label mb-2">Current poster</div>
                <img
                  src={posterUrl({ id: eventId, category: form.category, poster_path: posterPath })}
                  alt="Current poster"
                  style={{ maxWidth: '100%', maxHeight: 180, objectFit: 'cover' }}
                />
              </div>
            )}
            <FileUpload
              key={pickerKey}
              label={isEdit ? 'Replace poster (optional)' : 'Poster (optional)'}
              prompt="Click to choose a poster"
              hint="JPG, PNG or WebP. It is shrunk before upload. Max 2 MB."
              accept="image/jpeg,image/png,image/webp"
              onFileChange={handlePosterPick}
            />
            {errors.poster && (
              <div role="alert" className="font-mono text-accent" style={{ fontSize: '0.78rem' }}>
                {errors.poster}
              </div>
            )}
            <div className="text-muted-arena mt-2" style={{ fontSize: '0.82rem' }}>
              Without a poster, the site shows a stock photo. Use your own graphics, never official game logos.
            </div>
          </div>

          {/* Status */}
          <div className="arena-surface p-4 mb-4">
            <h2 className="h5 mb-3">Visibility</h2>
            <SelectInput label="Status" options={STATUS_OPTIONS} {...field('status')} />
          </div>

          <div className="d-flex flex-wrap gap-3 justify-content-between">
            <div className="d-flex gap-3">
              <Button variant="primary" size="md" type="submit" loading={saving}>
                {isEdit ? 'Save Changes' : 'Create Event'}
              </Button>
              <Button variant="ghost" size="md" type="button" onClick={() => navigate('/organizer')}>
                Cancel
              </Button>
            </div>
            {isEdit && (
              <Button variant="danger" size="md" type="button" onClick={() => setConfirmDelete(true)}>
                Delete Event
              </Button>
            )}
          </div>
        </form>
      </Container>

      <Modal
        isOpen={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        subtitle="// DELETE EVENT"
        title="Delete this event?"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)}>
              Keep it
            </Button>
            <Button variant="danger" size="sm" loading={deleting} onClick={handleDelete}>
              Yes, delete
            </Button>
          </>
        }
      >
        <p className="text-muted-arena mb-0">
          This cannot be undone. If people have already registered, set the status to <strong>Cancelled</strong> instead.
        </p>
      </Modal>
    </main>
  )
}