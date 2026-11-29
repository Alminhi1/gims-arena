// ForgotPasswordPage: asks for an email and sends a reset link.
import { useState } from 'react'
import { Link } from 'react-router'
import { Mail } from 'lucide-react'
import AuthShell from '../components/AuthShell'
import Button from '../components/Button'
import { TextInput } from '../components/FormField'
import { supabase } from '../lib/supabaseClient'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!value) {
      setError('Email is required')
      return
    }
    setError('')
    setLoading(true)
    try {
      const { error: err } = await supabase.auth.resetPasswordForEmail(value, {
        redirectTo: `${window.location.origin}/reset-password`,
      })
      if (err?.status === 429) {
        setError('Too many attempts. Please wait a minute and try again.')
        return
      }
      // The same message whether the email exists or not (attackers learn nothing).
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell eyebrow="// ACCOUNT RECOVERY" title="Forgot Password">
      {sent ? (
        <div className="text-center">
          <Mail size={36} className="text-accent mb-3" aria-hidden="true" />
          <p className="text-muted-arena">
            If an account exists for <strong>{email.trim()}</strong>, we sent a reset link.
            Check your inbox and your Spam folder.
          </p>
          <Link to="/login" className="text-accent">Back to Log In</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <TextInput
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={error}
            maxLength={254}
            autoComplete="email"
            required
          />
          <Button variant="primary" size="md" type="submit" className="w-100 mb-3" loading={loading}>
            Send Reset Link
          </Button>
          <div className="text-center">
            <Link to="/login" className="text-accent font-mono" style={{ fontSize: '0.8rem' }}>
              Back to Log In
            </Link>
          </div>
        </form>
      )}
    </AuthShell>
  )
}