// AuthPage.jsx: real Log in and Sign up, using Supabase Auth.
import { useEffect, useState } from 'react'
import { Link, useNavigate, useLocation, useSearchParams } from 'react-router'
import { Container, Row, Col } from 'react-bootstrap'
import { Flame, ArrowRight, Mail } from 'lucide-react'

import Button from '../components/Button'
import { TextInput, Checkbox } from '../components/FormField'
import { arenaToast } from '../utils/toast'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../lib/AuthContext'

// Same rule as the Supabase setting: 8+ characters with lowercase, uppercase, digit and symbol.
function passwordProblem(pw) {
  if (pw.length < 8) return 'Use at least 8 characters.'
  if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw) || !/[0-9]/.test(pw) || !/[^A-Za-z0-9]/.test(pw)) {
    return 'Use a lowercase letter, an uppercase letter, a digit and a symbol.'
  }
  return ''
}

// Only allow going back to a page INSIDE our site (stops "open redirect" tricks).
function safeNext(raw) {
  if (raw && raw.startsWith('/') && !raw.startsWith('//') && !raw.includes('\\')) return raw
  return '/'
}

export default function AuthPage({ mode = 'login' }) {
  const isLogin = mode === 'login'
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const next = safeNext(searchParams.get('next'))
  const { user } = useAuth()

  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', agreeTerms: false })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [sentTo, setSentTo] = useState('') // set after a successful sign-up

  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  // Already logged in (or just confirmed the email)? Go on to the page they wanted.
  useEffect(() => {
    if (user) navigate(next, { replace: true })
  }, [user, next, navigate])

  const switchMode = (m) => navigate({ pathname: `/${m}`, search: location.search })

  const validate = () => {
    const errs = {}
    if (!form.email.trim()) errs.email = 'Email is required'
    if (!form.password) errs.password = 'Password is required'
    if (!isLogin) {
      if (!form.name.trim()) errs.name = 'Full name is required'
      const problem = passwordProblem(form.password)
      if (form.password && problem) errs.password = problem
      if (form.password !== form.confirm) errs.confirm = 'Passwords do not match'
      if (!form.agreeTerms) errs.agreeTerms = 'You must accept the arena rules'
    }
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return

    setLoading(true)
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email.trim(),
          password: form.password,
        })
        if (error) {
          // Same message for every problem, so attackers learn nothing.
          setFormError('We could not log you in. Check your email and password, and make sure you confirmed your email.')
          return
        }
        arenaToast.success('Welcome back', 'You are logged in.')
        // The effect above moves them to the next page.
      } else {
        const { error } = await supabase.auth.signUp({
          email: form.email.trim(),
          password: form.password,
          options: {
            data: { full_name: form.name.trim() },
            emailRedirectTo: `${window.location.origin}/login`,
          },
        })
        if (error) {
          setFormError(
            error.code === 'weak_password'
              ? 'That password is too weak. Use 8+ characters with lowercase, uppercase, a digit and a symbol.'
              : 'We could not create the account. Check your details and try again in a minute.',
          )
          return
        }
        setSentTo(form.email.trim())
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main
      className="d-flex align-items-center justify-content-center"
      style={{
        minHeight: '100vh',
        paddingTop: '5rem',
        paddingBottom: '4rem',
        background: 'radial-gradient(ellipse at 65% 10%, rgba(255,45,63,0.14) 0%, transparent 48%), var(--bg)',
      }}
    >
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} sm={10} md={8} lg={6} xl={5}>
            <div className="text-center mb-4">
              <Link to="/" className="arena-wordmark text-decoration-none d-inline-flex justify-content-center">
                <span className="arena-wordmark-mark me-2" aria-hidden="true">
                  <Flame size={18} />
                </span>
                <span className="font-display fw-bold" style={{ fontSize: '1.2rem', letterSpacing: '0.08em' }}>
                  GIMS <span className="text-accent">ARENA</span>
                </span>
              </Link>
            </div>

            <div className="arena-surface arena-hud-brackets p-4 p-md-5">
              {sentTo ? (
                // After sign-up: tell them to check their email
                <div className="text-center">
                  <Mail size={36} className="text-accent mb-3" aria-hidden="true" />
                  <h1 className="h3 mb-3">Check Your Email</h1>
                  <p className="text-muted-arena">
                    If this email can be used, we sent a confirmation link to <strong>{sentTo}</strong>.
                    Click the link to finish. Also check your Spam folder.
                  </p>
                  <Button variant="secondary" size="sm" onClick={() => { setSentTo(''); switchMode('login') }}>
                    Go to Log In
                  </Button>
                </div>
              ) : (
                <>
                  <div className="d-flex mb-4 font-mono" style={{ borderBottom: '1px solid var(--border)' }}>
                    {['login', 'signup'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => switchMode(m)}
                        className="flex-grow-1 pb-3 border-0 bg-transparent text-uppercase fw-bold"
                        style={{
                          fontSize: '0.8rem',
                          letterSpacing: '0.1em',
                          color: mode === m ? 'var(--text)' : 'var(--muted)',
                          borderBottom: mode === m ? '2px solid var(--accent)' : '2px solid transparent',
                          cursor: 'pointer',
                          marginBottom: '-1px',
                        }}
                      >
                        {m === 'login' ? 'Log In' : 'Sign Up'}
                      </button>
                    ))}
                  </div>

                  <div className="font-mono text-accent mb-1" style={{ fontSize: '0.74rem', letterSpacing: '0.12em' }}>
                    {isLogin ? '// RETURNING CHALLENGER' : '// CREATE CHALLENGER ACCOUNT'}
                  </div>
                  <h1 className="h3 mb-4">{isLogin ? 'Welcome Back' : 'Enter the Arena'}</h1>

                  {formError && (
                    <div role="alert" className="font-mono text-accent mb-3" style={{ fontSize: '0.82rem' }}>
                      {formError}
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate>
                    {!isLogin && (
                      <TextInput
                        label="Full Name"
                        type="text"
                        placeholder="e.g. Hamza Tariq"
                        value={form.name}
                        onChange={(e) => setField('name', e.target.value)}
                        error={errors.name}
                        maxLength={100}
                        autoComplete="name"
                        required
                      />
                    )}

                    <TextInput
                      label="Email Address"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setField('email', e.target.value)}
                      error={errors.email}
                      maxLength={254}
                      autoComplete="email"
                      required
                    />

                    <TextInput
                      label="Password"
                      type="password"
                      placeholder="Min 8 characters"
                      value={form.password}
                      onChange={(e) => setField('password', e.target.value)}
                      error={errors.password}
                      hint={!isLogin ? 'Use 8+ characters with lowercase, uppercase, a digit and a symbol.' : ''}
                      maxLength={72}
                      autoComplete={isLogin ? 'current-password' : 'new-password'}
                      required
                    />

                    {!isLogin && (
                      <TextInput
                        label="Confirm Password"
                        type="password"
                        placeholder="Re-enter password"
                        value={form.confirm}
                        onChange={(e) => setField('confirm', e.target.value)}
                        error={errors.confirm}
                        maxLength={72}
                        autoComplete="new-password"
                        required
                      />
                    )}

                    {!isLogin && (
                      <div className="mb-3">
                        <Checkbox
                          label="I accept the GIMS Arena participation rules and understand entry fees are non-refundable."
                          checked={form.agreeTerms}
                          onChange={(e) => setField('agreeTerms', e.target.checked)}
                        />
                        {errors.agreeTerms && (
                          <div className="font-mono mt-1 text-accent" style={{ fontSize: '0.75rem' }}>
                            {errors.agreeTerms}
                          </div>
                        )}
                      </div>
                    )}

                    {isLogin && (
                      <div className="text-end mb-3">
                        <button
                          type="button"
                          className="bg-transparent border-0 font-mono text-muted-arena p-0"
                          style={{ fontSize: '0.78rem', cursor: 'pointer' }}
                          onClick={() => arenaToast.info('Password reset', 'This arrives in the next step.')}
                        >
                          Forgot password?
                        </button>
                      </div>
                    )}

                    <Button
                      variant="primary"
                      size="md"
                      type="submit"
                      className="w-100"
                      loading={loading}
                      iconRight={!loading ? <ArrowRight size={16} /> : null}
                    >
                      {isLogin ? 'Log In' : 'Create Account'}
                    </Button>
                  </form>

                  <div className="text-center mt-4 font-mono text-muted-arena" style={{ fontSize: '0.8rem' }}>
                    {isLogin ? "Don't have an account?" : 'Already registered?'}{' '}
                    <button
                      type="button"
                      className="bg-transparent border-0 text-accent p-0 font-mono fw-bold"
                      style={{ fontSize: '0.8rem', cursor: 'pointer' }}
                      onClick={() => switchMode(isLogin ? 'signup' : 'login')}
                    >
                      {isLogin ? 'Sign up free' : 'Log in'}
                    </button>
                  </div>
                </>
              )}
            </div>

            <p className="text-center text-muted-arena mt-3 mb-0" style={{ fontSize: '0.8rem' }}>
              Browsing events never requires an account.{' '}
              <Link to="/events" className="text-accent">
                Explore Events →
              </Link>
            </p>
          </Col>
        </Row>
      </Container>
    </main>
  )
}