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

import LandingPage from './pages/LandingPage'
import DesignSystemPage from './pages/DesignSystemPage'
import NotFoundPage from './pages/NotFoundPage'

// AppShell sits INSIDE the router, so it can use useNavigate (page change without reload).
function AppShell() {
  const navigate = useNavigate()
  const { pathname, hash } = useLocation()
  // Remembers which event the visitor clicked "Register" on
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

  return (
    <div className="arena-scanlines d-flex flex-column min-vh-100">
      <Navbar onLoginClick={() => navigate('/login')} onSignupClick={() => navigate('/signup')} />
      <div className="flex-grow-1">
        <Routes>
          <Route
            path="/"
            element={<LandingPage onOpenRegister={(ev) => setPrompt({ open: true, eventTitle: ev?.title || '' })} />}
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
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  )
}