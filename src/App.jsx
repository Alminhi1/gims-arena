// App.jsx: the router and the shell (navbar, footer, chat bubble) around every page.
import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router'
import { MotionConfig } from 'motion/react'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ArenaToaster from './components/ArenaToaster'
import AskArenaChatBubble from './components/AskArenaChatBubble'
import Modal from './components/Modal'
import Button from './components/Button'
import { arenaToast } from './utils/toast'
import { AuthProvider, useAuth } from './lib/AuthContext'

import LandingPage from './pages/LandingPage'
import AuthPage from './pages/AuthPage'
import DesignSystemPage from './pages/DesignSystemPage'
import NotFoundPage from './pages/NotFoundPage'

import ForgotPasswordPage from './pages/ForgotPasswordPage'
import ResetPasswordPage from './pages/ResetPasswordPage'
import ProtectedRoute from './components/ProtectedRoute'
import { Container } from 'react-bootstrap'

// AppShell sits INSIDE the router and the auth provider, so it can use both.
function AppShell() {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  const { user, profile, signOut } = useAuth()
  const [prompt, setPrompt] = useState({ open: false, eventTitle: '' })

  // Every new page starts at the top (unless the address has a #section)
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  const closePrompt = () => setPrompt({ open: false, eventTitle: '' })
  const goTo = (path) => {
    closePrompt()
    navigate(path)
  }

  const handleLogout = async () => {
    await signOut()
    arenaToast.info('Logged out', 'See you in the arena.')
    navigate('/')
  }

  const displayName = profile?.full_name || user?.email || ''

  return (
    <div className="arena-scanlines d-flex flex-column min-vh-100">
      <Navbar
        user={user}
        displayName={displayName}
        onLoginClick={() => navigate('/login')}
        onSignupClick={() => navigate('/signup')}
        onLogoutClick={handleLogout}
      />
      <div className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={<LandingPage onOpenRegister={(ev) => setPrompt({ open: true, eventTitle: ev?.title || '' })} />}
          />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
                    <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Container className="py-5 my-5">
                  <h1>Profile</h1>
                  <p className="text-muted-arena">The real profile page comes in the next step.</p>
                </Container>
              </ProtectedRoute>
            }
          />
          <Route path="/design" element={<DesignSystemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
      <AskArenaChatBubble />
      <ArenaToaster />

      <Modal
        isOpen={prompt.open}
        onClose={closePrompt}
        subtitle="// REGISTER FOR EVENT"
        title={prompt.eventTitle ? `Register: ${prompt.eventTitle}` : 'Sign Up to Compete'}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={closePrompt}>Cancel</Button>
            <Button variant="primary" size="sm" onClick={() => goTo('/signup')}>Create Free Account</Button>
          </>
        }
      >
        <p className="text-muted-arena mb-0">
          Create a free GIMS Arena account to lock your slot, send your entry fee, and receive your personal QR gate pass.
          <br /><br />
          Already registered?{' '}
          <button
            type="button"
            className="bg-transparent border-0 text-accent p-0 font-mono"
            style={{ cursor: 'pointer', fontSize: '0.9rem' }}
            onClick={() => goTo('/login')}
          >
            Log in here →
          </button>
        </p>
      </Modal>
    </div>
  )
}

export default function App() {
  return (
    // MotionConfig: every animation respects the visitor's "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AuthProvider>
          <AppShell />
        </AuthProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}