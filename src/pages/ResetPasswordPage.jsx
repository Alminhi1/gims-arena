// ResetPasswordPage: opened from the email link. Lets the user choose a new password.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import AuthShell from '../components/AuthShell'
import Button from '../components/Button'
import { TextInput } from '../components/FormField'
import { arenaToast } from '../utils/toast'
import { passwordProblem } from '../utils/password'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/AuthContext'

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()
  const [form, setForm] = useState({ password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [loading, setLoading] = useState(false)

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    const errs = {}
    const problem = passwordProblem(form.password)
    if (problem) errs.password = problem
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match'
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: form.password })
      if (error) {
        if (error.code === 'same_password') {
          setFormError('Choose a password different from your old one.')
        } else if (error.code === 'weak_password') {
          setFormError('That password is too weak. Use 8+ characters with lowercase, uppercase, a digit and a symbol.')
        } else {
          setFormError('Could not change the password. The link may have expired. Request a new one.')
        }
        return
      }
      // Log out everywhere, then ask for the new password once
      await supabase.auth.signOut()
      arenaToast.success('Password changed', 'Log in with your new password.')
      navigate('/login', { replace: true })
    } finally {
      setLoading(false)
    }
  }

  // Still checking the link
  if (authLoading) {
    return <div className="py-5 my-5 text-center text-muted-arena">Checking your link…</div>
  }

  // No valid reset session: the link is wrong or expired
  if (!user) {
    return (
      <AuthShell eyebrow="// ACCOUNT RECOVERY" title="Link Not Valid">
        <p className="text-muted-arena">This reset link is not valid or has expired.</p>
        <Link to="/forgot-password" className="text-accent">Request a new link</Link>
      </AuthShell>
    )
  }

  return (
    <AuthShell eyebrow="// ACCOUNT RECOVERY" title="Choose a New Password">
      {formError && (
        <div role="alert" className="font-mono text-accent mb-3" style={{ fontSize: '0.82rem' }}>
          {formError}
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <TextInput
          label="New Password"
          type="password"
          value={form.password}
          onChange={(e) => setField('password', e.target.value)}
          error={errors.password}
          hint="Use 8+ characters with lowercase, uppercase, a digit and a symbol."
          maxLength={72}
          autoComplete="new-password"
          required
        />
        <TextInput
          label="Confirm New Password"
          type="password"
          value={form.confirm}
          onChange={(e) => setField('confirm', e.target.value)}
          error={errors.confirm}
          maxLength={72}
          autoComplete="new-password"
          required
        />
        <Button variant="primary" size="md" type="submit" className="w-100" loading={loading}>
          Save New Password
        </Button>
      </form>
    </AuthShell>
  )
}