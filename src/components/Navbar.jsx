import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Container } from 'react-bootstrap'
import { Menu, X, Flame } from 'lucide-react'
import Button from './Button'

/**
 * Navbar: sticky top bar that shrinks and blurs on scroll.
 * Props:
 * - user: the logged-in user or null
 * - displayName: text shown for the logged-in user
 * - onLoginClick, onSignupClick, onLogoutClick: button actions
 * - activeSection: optional active link label
 */
const NAV_LINKS = [
  { label: 'Ambassadors', target: 'ambassadors' },
  { label: 'Partners', target: 'partners' },
  { label: 'FAQ', target: 'faq' },
]

export default function Navbar({
  user = null,
  displayName = '',
  role = '',
  onLoginClick,
  onSignupClick,
  onLogoutClick,
  activeSection = '',
}) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleSectionClick = (sectionId) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className={`arena-navbar ${scrolled ? 'arena-navbar--scrolled' : ''}`}>
      <Container>
        <nav className="d-flex align-items-center justify-content-between gap-3" aria-label="Main navigation">
          {/* Logo wordmark */}
          <Link to="/" className="arena-wordmark text-decoration-none">
            <span className="arena-wordmark-mark" aria-hidden="true">
              <Flame size={18} />
            </span>
            <span>
              GIMS <span className="text-accent">ARENA</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="d-none d-lg-flex align-items-center gap-2">
            {NAV_LINKS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleSectionClick(item.target)}
                className={`btn btn-link text-decoration-none arena-nav-link ${
                  activeSection === item.target ? 'active' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
           <Link
              to="/events"
              className={`arena-nav-link ${location.pathname === '/events' ? 'active' : ''}`}
            >
              Events
            </Link>
            <Link
              to="/design"
              className={`arena-nav-link ${location.pathname === '/design' ? 'active' : ''}`}
            >
              Design Kit
            </Link>
          </div>

          {/* Desktop Auth area */}
          <div className="d-none d-lg-flex align-items-center gap-2">
            {user ? (
              <>
              {(role === 'organizer' || role === 'admin') && (
                  <Link to="/organizer" className="arena-nav-link">
                    Organizer
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="text-muted-arena font-mono text-truncate text-decoration-none"
                  style={{ fontSize: '0.8rem', maxWidth: '170px' }}
                  title="Open my profile"
                >
                  {displayName}
                </Link>
                <Button variant="ghost" size="sm" onClick={onLogoutClick}>
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={onLoginClick}>
                  Login
                </Button>
                <Button variant="primary" size="sm" onClick={onSignupClick}>
                  Sign up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="d-lg-none arena-btn arena-btn--secondary arena-btn--sm p-2"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="arena-mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="arena-mobile-menu"
            className="d-lg-none mt-3 p-3 arena-surface arena-hud-brackets"
            style={{ background: 'rgba(16, 16, 24, 0.97)' }}
          >
            <div className="d-flex flex-column gap-1 mb-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => handleSectionClick(item.target)}
                  className="btn btn-link text-start text-decoration-none arena-nav-link py-2"
                >
                  {item.label}
                </button>
              ))}
              <Link
                to="/events"
                className={`arena-nav-link py-2 ${location.pathname === '/events' ? 'active' : ''}`}
              >
                Events
              </Link>
              <Link
                to="/design"
                className={`arena-nav-link py-2 ${location.pathname === '/design' ? 'active' : ''}`}
              >
                Design Kit
              </Link>
            </div>
            {user ? (
              <div>
                {(role === 'organizer' || role === 'admin') && (
                  <Link to="/organizer" className="arena-nav-link d-block py-2">
                    Organizer
                  </Link>
                )}
                <Link
                  to="/profile"
                  className="d-block text-muted-arena font-mono text-truncate text-decoration-none mb-2"
                  style={{ fontSize: '0.8rem' }}
                >
                  {displayName}
                </Link>
                <Button variant="secondary" size="sm" className="w-100" onClick={onLogoutClick}>
                  Log out
                </Button>
              </div>
            ) : (
              <div className="d-grid gap-2" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <Button variant="secondary" size="sm" onClick={onLoginClick}>
                  Login
                </Button>
                <Button variant="primary" size="sm" onClick={onSignupClick}>
                  Sign up
                </Button>
              </div>
            )}
          </div>
        )}
      </Container>
    </header>
  )
}