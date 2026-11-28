import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'react-bootstrap';
import { Flame, MapPin, Mail, ShieldCheck } from 'lucide-react';

/**
 * Footer — Dark Red Arena site footer with campus location, quick links, and design kit link.
 *
 * Props:
 * - campusName: string — institution label (default: 'GIMS, Gujrat')
 * - email: string — contact email placeholder (default: 'arena@gims.edu.pk')
 */
export default function Footer({
  campusName = 'GIMS, Gujrat',
  email = 'arena@gims.edu.pk',
}) {
  return (
    <footer
      className="pt-5 pb-4 mt-5"
      style={{
        background: 'linear-gradient(180deg, var(--bg) 0%, #050508 100%)',
        borderTop: '1px solid var(--border)',
      }}
    >
      <Container>
        <Row className="gy-4 pb-4">
          <Col lg={5}>
            <div className="arena-wordmark mb-3">
              <span className="arena-wordmark-mark" aria-hidden="true">
                <Flame size={18} />
              </span>
              <span>
                GIMS <span className="text-accent">ARENA</span>
              </span>
            </div>
            <p className="text-muted-arena mb-3" style={{ maxWidth: '380px' }}>
              Student-led gaming and programming tournament hub at {campusName}. Built for
              competitors across Gujrat and invited campuses.
            </p>
            <div className="d-flex flex-wrap gap-3 font-mono" style={{ fontSize: '0.8rem' }}>
              <span className="d-inline-flex align-items-center gap-2 text-muted-arena">
                <MapPin size={14} className="text-accent" />
                {campusName}
              </span>
              <span className="d-inline-flex align-items-center gap-2 text-muted-arena">
                <Mail size={14} className="text-accent" />
                {email}
              </span>
            </div>
          </Col>

          <Col xs={6} lg={2}>
            <div
              className="font-mono text-uppercase mb-3"
              style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--accent)' }}
            >
              Navigate
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0 text-muted-arena">
              <li>
                <a href="/#events" className="hover-text-light">
                  Events
                </a>
              </li>
              <li>
                <a href="/#how-it-works">How It Works</a>
              </li>
              <li>
                <a href="/#ambassadors">Ambassadors</a>
              </li>
              <li>
                <a href="/#partners">Partners</a>
              </li>
            </ul>
          </Col>

          <Col xs={6} lg={2}>
            <div
              className="font-mono text-uppercase mb-3"
              style={{ fontSize: '0.75rem', letterSpacing: '0.12em', color: 'var(--accent)' }}
            >
              Design Kit
            </div>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-0 text-muted-arena">
              <li>
                <Link to="/">Landing Page</Link>
              </li>
              <li>
                <Link to="/design">Style Guide (/design)</Link>
              </li>
              <li>
                <a href="/#faq">FAQ</a>
              </li>
            </ul>
          </Col>

          <Col lg={3}>
            <div className="arena-surface p-3 arena-hud-brackets">
              <div className="d-flex align-items-center gap-2 mb-2">
                <ShieldCheck size={16} className="text-accent" />
                <span className="font-display fw-bold" style={{ fontSize: '0.92rem' }}>
                  Verified Campus Entry
                </span>
              </div>
              <p className="text-muted-arena mb-0" style={{ fontSize: '0.84rem' }}>
                Every paid participant receives a personal QR gate pass for fast check-in at the
                GIMS main entrance.
              </p>
            </div>
          </Col>
        </Row>

        <div className="arena-section-divider mb-3" />

        <div
          className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2 font-mono text-muted-arena"
          style={{ fontSize: '0.76rem' }}
        >
          <span>© 2026 GIMS ARENA • DESIGN KIT (STAGE 1)</span>
          <span>THEME: DARK RED ARENA • FRONT-END PROTOTYPE</span>
        </div>
      </Container>
    </footer>
  );
}
