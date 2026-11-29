// ProfilePage: the logged-in user edits their own details.
import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { TextInput, SelectInput } from '../components/FormField'
import { arenaToast } from '../utils/toast'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/AuthContext'

const TYPE_OPTIONS = [
  { value: 'gims_student', label: 'GIMS student' },
  { value: 'external_student', label: 'Student from another university' },
  { value: 'outsider', label: 'Not a student (general public)' },
]

export default function ProfilePage() {
  const { user, profile, refreshProfile } = useAuth()
  const [form, setForm] = useState({ full_name: '', phone: '', university_name: '', participant_type: 'outsider' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  // Fill the form when the saved profile arrives (or changes after a save)
  useEffect(() => {
    if (profile) {
      setForm({
        full_name: profile.full_name ?? '',
        phone: profile.phone ?? '',
        university_name: profile.university_name ?? '',
        participant_type: profile.participant_type ?? 'outsider',
      })
    }
  }, [profile])

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const validate = () => {
    const errs = {}
    if (!form.full_name.trim()) errs.full_name = 'Full name is required'
    if (form.phone.trim() && !/^[0-9+()\-\s]{7,20}$/.test(form.phone.trim())) {
      errs.phone = 'Use 7 to 20 digits (you may use + - and spaces)'
    }
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return

    setSaving(true)
    try {
      // Only these 4 columns. The database allows nothing else (role can never be changed here).
      const { data, error } = await supabase
        .from('profiles')
        .update({
          full_name: form.full_name.trim(),
          phone: form.phone.trim(),
          university_name: form.university_name.trim(),
          participant_type: form.participant_type,
        })
        .eq('id', user.id)
        .select('id')

      if (error || !data || data.length === 0) {
        arenaToast.error('Could not save', 'Please try again.')
        return
      }
      await refreshProfile()
      arenaToast.success('Profile saved', 'Your details are updated.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Container className="py-5 my-5" style={{ maxWidth: 720 }}>
      <SectionHeading
        eyebrow="// MY ACCOUNT"
        title="Profile"
        subtitle="These details appear on your registrations and QR pass."
      />

      {!profile ? (
        <p className="text-muted-arena">Loading your profile…</p>
      ) : (
        <div className="arena-surface arena-hud-brackets p-4 p-md-5 mt-4">
          <form onSubmit={handleSubmit} noValidate>
            <TextInput label="Email" type="email" value={user.email ?? ''} disabled readOnly hint="Your login email cannot be changed here." />
            <TextInput
              label="Full Name"
              value={form.full_name}
              onChange={(e) => setField('full_name', e.target.value)}
              error={errors.full_name}
              maxLength={100}
              autoComplete="name"
              required
            />
            <TextInput
              label="Phone"
              type="tel"
              placeholder="e.g. 0300 1234567"
              value={form.phone}
              onChange={(e) => setField('phone', e.target.value)}
              error={errors.phone}
              hint="Needed to register for events."
              maxLength={20}
              autoComplete="tel"
            />
            <TextInput
              label="University / Institute"
              placeholder="e.g. GIMS Gujrat"
              value={form.university_name}
              onChange={(e) => setField('university_name', e.target.value)}
              maxLength={120}
            />
            <SelectInput
              label="Who are you?"
              options={TYPE_OPTIONS}
              value={form.participant_type}
              onChange={(e) => setField('participant_type', e.target.value)}
              hint="This decides how you enter the campus: outsiders show their QR pass at the gate."
            />
            <Button variant="primary" size="md" type="submit" loading={saving}>
              Save Profile
            </Button>
          </form>
        </div>
      )}
    </Container>
  )
}