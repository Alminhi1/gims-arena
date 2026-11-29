// AuthShell: the centered card with the logo, used by the forgot/reset password pages.
import { Link } from 'react-router'
import { Container, Row, Col } from 'react-bootstrap'
import { Flame } from 'lucide-react'

export default function AuthShell({ eyebrow, title, children }) {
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
              <div className="font-mono text-accent mb-1" style={{ fontSize: '0.74rem', letterSpacing: '0.12em' }}>
                {eyebrow}
              </div>
              <h1 className="h3 mb-4">{title}</h1>
              {children}
            </div>
          </Col>
        </Row>
      </Container>
    </main>
  )
}