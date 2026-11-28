import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Container, Row, Col } from 'react-bootstrap';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Zap,
  Search,
  UserPlus,
  QrCode,
  Gamepad2,
  Trophy,
  Users,
  Building2,
  Swords,
  Megaphone,
  Store,
  CheckCircle2,
  Palette,
} from 'lucide-react';

import {
  HERO_COLLAGE,
  MOCK_EVENTS,
  LIVE_STRIP_EVENTS,
  HOW_IT_WORKS_STEPS,
  ARENA_STATS,
  CATEGORY_ITEMS,
  FAQ_ITEMS,
  EXTRA_ASSETS,
} from '../data/mockEvents';
import Button from '../components/Button';
import Badge from '../components/Badge';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import CountdownTimer from '../components/CountdownTimer';
import CategoryMarquee from '../components/CategoryMarquee';
import FAQAccordion from '../components/FAQAccordion';
import Modal from '../components/Modal';
import { arenaToast } from '../utils/toast';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Search, UserPlus, QrCode, Gamepad2];
const STAT_ICONS = [Trophy, Users, Building2, Swords];

/**
 * LandingPage — Stage 1 Main Arena Hub landing page.
 * Sections in order:
 * 1. Hero ("Enter the Arena", spotlights, perspective grid, poster collage)
 * 2. Live & Upcoming Events Strip
 * 3. How It Works (4 steps)
 * 4. Featured Events Grid
 * 5. Animated Stats Counters
 * 6. Category Marquee
 * 7. Become a Campus Ambassador CTA
 * 8. Partner With Us / Book a Stall CTA
 * 9. FAQ Preview
 * (Footer is rendered globally by App.jsx)
 *
 * Props:
 * - onOpenRegister: function(event) — opens registration/sign-up prompt when Register is clicked
 */
export default function LandingPage({ onOpenRegister }) {
  const pageRef = useRef(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !pageRef.current) return undefined;

    // GSAP ScrollTrigger ONLY for landing-page scroll reveal effects (transform + opacity only)
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal-group').forEach((group) => {
        const items = group.querySelectorAll('.gsap-reveal-item');
        if (!items.length) return;

        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleAmbassadorClick = () => {
    arenaToast.info(
      'Campus Ambassador Applications',
      'Rep GIMS Arena at your university! Full application form unlocks in Stage 3.'
    );
  };

  const handlePartnerClick = () => {
    arenaToast.success(
      'Partner & Stall Inquiry Logged',
      'Our GIMS sponsorship desk (arena@gims.edu.pk) handles stall bookings.'
    );
  };

  return (
    <main ref={pageRef}>
      {/* ================================================================
          1. HERO SECTION — Spotlights, Perspective Grid Floor & Poster Collage
         ================================================================ */}
      <section
        className="position-relative overflow-hidden"
        style={{
          paddingTop: 'clamp(6.5rem, 11vw, 8.5rem)',
          paddingBottom: 'clamp(4rem, 7vw, 6rem)',
          background:
            'radial-gradient(circle at 75% 22%, rgba(255, 45, 63, 0.14) 0%, transparent 45%), var(--bg)',
        }}
      >
        {/* Top Red Spotlight Beams + Perspective Grid Floor */}
        <div className="arena-spotlights" aria-hidden="true">
          <div className="arena-spotlight-beam arena-spotlight-beam--left" />
          <div className="arena-spotlight-beam arena-spotlight-beam--center" />
          <div className="arena-spotlight-beam arena-spotlight-beam--right" />
        </div>
        <div className="arena-grid-floor" aria-hidden="true" />

        <Container className="position-relative" style={{ zIndex: 2 }}>
          <Row className="align-items-center gy-5">
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  className="d-inline-flex align-items-center gap-2 px-3 py-1 mb-3 font-mono"
                  style={{
                    fontSize: '0.76rem',
                    letterSpacing: '0.1em',
                    background: 'rgba(255, 45, 63, 0.12)',
                    border: '1px solid rgba(255, 45, 63, 0.45)',
                    clipPath: 'var(--clip-cut-sm)',
                    color: 'var(--text)',
                  }}
                >
                  <Zap size={14} className="text-accent" />
                  <span>GIMS GUJRAT • SEASON 2026</span>
                </div>

                <h1
                  className="text-uppercase mb-3"
                  style={{
                    fontSize: 'clamp(2.5rem, 6vw, 4.35rem)',
                    fontWeight: 800,
                    lineHeight: 0.98,
                    letterSpacing: '0.02em',
                  }}
                >
                  Enter the <span className="text-accent">Arena</span>
                </h1>

                <p
                  className="text-muted-arena mb-4"
                  style={{ fontSize: 'clamp(1.02rem, 1.8vw, 1.18rem)', maxWidth: '520px' }}
                >
                  GIMS Gujrat’s student-run esports and programming battleground. Compete in
                  Tekken 8, PUBG Mobile, Valorant, and speed coding—pay your entry fee and unlock
                  your personal campus QR pass.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4">
                  <Button
                    variant="primary"
                    size="lg"
                    iconRight={<ArrowRight size={18} />}
                    onClick={() =>
                      document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    Explore Events
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() =>
                      document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })
                    }
                  >
                    How It Works
                  </Button>
                </div>

                <div className="d-flex flex-wrap align-items-center gap-4 pt-2">
                  <div>
                    <div className="scoreboard-num fw-bold h4 mb-0">PKR 350K+</div>
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.72rem' }}>
                      TOTAL PRIZE POOL
                    </div>
                  </div>
                  <div style={{ width: '1px', height: '32px', background: 'var(--border)' }} />
                  <div>
                    <div className="scoreboard-num fw-bold h4 mb-0">18 CAMPUSES</div>
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.72rem' }}>
                      OPEN INTER-UNIVERSITY
                    </div>
                  </div>
                  <div style={{ width: '1px', height: '32px', background: 'var(--border)' }} />
                  <Link
                    to="/design"
                    className="d-inline-flex align-items-center gap-1 font-mono text-accent"
                    style={{ fontSize: '0.78rem' }}
                  >
                    <Palette size={14} />
                    <span>VIEW DESIGN KIT</span>
                  </Link>
                </div>
              </motion.div>
            </Col>

            {/* Right: Event Poster Collage */}
            <Col lg={6}>
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="position-relative"
              >
                <Row className="g-3">
                  {/* Large main poster */}
                  <Col xs={12}>
                    <div
                      className="arena-surface arena-hud-brackets arena-img-overlay"
                      style={{ height: '240px' }}
                    >
                      <img
                        src={HERO_COLLAGE[0].image}
                        alt={HERO_COLLAGE[0].title}
                        className="w-100 h-100"
                        style={{ objectFit: 'cover', display: 'block' }}
                      />
                      <div
                        className="position-absolute bottom-0 start-0 end-0 p-3 d-flex align-items-end justify-content-between"
                        style={{ zIndex: 2 }}
                      >
                        <div>
                          <div className="font-mono text-accent" style={{ fontSize: '0.72rem' }}>
                            // {HERO_COLLAGE[0].tag}
                          </div>
                          <div className="font-display fw-bold h5 mb-0">
                            {HERO_COLLAGE[0].title}
                          </div>
                        </div>
                        <Badge status="Live" />
                      </div>
                    </div>
                  </Col>

                  {/* Two bottom collage posters */}
                  {HERO_COLLAGE.slice(1).map((poster) => (
                    <Col xs={6} key={poster.id}>
                      <div
                        className="arena-surface arena-hud-brackets arena-img-overlay"
                        style={{ height: '165px' }}
                      >
                        <img
                          src={poster.image}
                          alt={poster.title}
                          className="w-100 h-100"
                          style={{ objectFit: 'cover', display: 'block' }}
                        />
                        <div
                          className="position-absolute bottom-0 start-0 end-0 p-3"
                          style={{ zIndex: 2 }}
                        >
                          <div className="font-mono text-accent" style={{ fontSize: '0.68rem' }}>
                            {poster.tag}
                          </div>
                          <div className="font-display fw-bold" style={{ fontSize: '0.96rem' }}>
                            {poster.title}
                          </div>
                        </div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </motion.div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ================================================================
          2. LIVE & UPCOMING EVENTS STRIP
         ================================================================ */}
      <section
        aria-label="Live and upcoming tournaments"
        style={{
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <Container className="py-3">
          <Row className="g-3">
            {LIVE_STRIP_EVENTS.map((item) => (
              <Col xs={12} sm={6} xl={3} key={item.id}>
                <div
                  className="p-3 h-100 d-flex flex-column justify-content-between gap-2"
                  style={{
                    background: 'var(--surface-2)',
                    border: '1px solid var(--border)',
                    clipPath: 'var(--clip-cut-sm)',
                  }}
                >
                  <div className="d-flex align-items-center justify-content-between gap-2">
                    <Badge status={item.status} />
                    <CountdownTimer targetDate={item.targetDate} variant="compact" />
                  </div>
                  <div>
                    <div className="font-display fw-bold" style={{ fontSize: '0.98rem' }}>
                      {item.title}
                    </div>
                    <div className="font-mono text-muted-arena" style={{ fontSize: '0.72rem' }}>
                      {item.meta}
                    </div>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================================================================
          3. HOW IT WORKS (4 STEPS)
         ================================================================ */}
      <section id="how-it-works" className="py-5 my-md-4">
        <Container>
          <SectionHeading
            eyebrow="// ARENA PROTOCOL"
            title="From Sign-Up to Main Stage in 4 Steps"
            subtitle="Browse freely with zero friction. Only create an account when you are ready to lock in your tournament slot."
          />

          <Row className="g-4 gsap-reveal-group">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] || Search;
              return (
                <Col xs={12} sm={6} lg={3} key={item.step} className="gsap-reveal-item">
                  <div className="arena-card-interactive arena-hud-brackets p-4 h-100">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span
                        className="scoreboard-num fw-bold text-accent"
                        style={{ fontSize: '1.35rem' }}
                      >
                        {item.step}
                      </span>
                      <span
                        className="p-2 d-inline-flex align-items-center justify-content-center"
                        style={{
                          background: 'rgba(255, 45, 63, 0.12)',
                          border: '1px solid rgba(255, 45, 63, 0.35)',
                          color: 'var(--accent)',
                        }}
                        aria-hidden="true"
                      >
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="h5 mb-2">{item.title}</h3>
                    <p className="text-muted-arena mb-0" style={{ fontSize: '0.94rem' }}>
                      {item.description}
                    </p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      <div className="arena-section-divider" />

      {/* ================================================================
          4. FEATURED EVENTS GRID
         ================================================================ */}
      <section id="events" className="py-5 my-md-4">
        <Container>
          <SectionHeading
            eyebrow="// FEATURED BRACKETS"
            title="Featured Gaming & Coding Events"
            subtitle="Pick your track—console 1v1s, mobile & PC squads, or live algorithmic contests."
            action={
              <Link to="/design">
                <Button variant="secondary" size="sm">
                  Inspect Card States
                </Button>
              </Link>
            }
          />

          <Row className="g-4 gsap-reveal-group">
            {MOCK_EVENTS.map((event) => (
              <Col xs={12} md={6} xl={4} key={event.id} className="gsap-reveal-item">
                <EventCard
                  event={event}
                  onRegister={(ev) => onOpenRegister?.(ev)}
                  onSelect={(ev) => setSelectedEvent(ev)}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ================================================================
          5. ANIMATED STATS COUNTERS
         ================================================================ */}
      <section
        className="py-5"
        style={{
          background:
            'linear-gradient(180deg, var(--surface) 0%, var(--bg) 100%)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <Container>
          <SectionHeading
            eyebrow="// SCOREBOARD TELEMETRY"
            title="Built for the Region’s Biggest Student Clash"
            align="center"
          />
          <Row className="g-4 gsap-reveal-group">
            {ARENA_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx] || Trophy;
              return (
                <Col xs={12} sm={6} lg={3} key={stat.id} className="gsap-reveal-item">
                  <StatCard
                    label={stat.label}
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    note={stat.note}
                    icon={<Icon size={18} />}
                  />
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* ================================================================
          6. CATEGORY MARQUEE
         ================================================================ */}
      <section className="py-5">
        <Container className="mb-3">
          <div className="d-flex align-items-center justify-content-between">
            <span
              className="font-mono text-uppercase text-accent"
              style={{ fontSize: '0.78rem', letterSpacing: '0.14em' }}
            >
              // ARENA DISCIPLINES
            </span>
            <span className="font-mono text-muted-arena d-none d-sm-inline" style={{ fontSize: '0.74rem' }}>
              HOVER TO PAUSE
            </span>
          </div>
        </Container>
        <CategoryMarquee categories={CATEGORY_ITEMS} />
      </section>

      {/* ================================================================
          7. BECOME A CAMPUS AMBASSADOR CTA
         ================================================================ */}
      <section id="ambassadors" className="py-5">
        <Container>
          <div
            className="arena-surface arena-hud-brackets overflow-hidden"
            style={{
              background:
                'linear-gradient(125deg, #151521 0%, #0D0D14 65%, rgba(255, 45, 63, 0.16) 100%)',
            }}
          >
            <Row className="g-0 align-items-center">
              <Col lg={7} className="p-4 p-md-5">
                <div
                  className="font-mono text-uppercase text-accent mb-2 d-inline-flex align-items-center gap-2"
                  style={{ fontSize: '0.76rem', letterSpacing: '0.12em' }}
                >
                  <Megaphone size={15} />
                  <span>CAMPUS AMBASSADOR PROGRAM</span>
                </div>
                <h2 className="mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)' }}>
                  Become a Campus Ambassador
                </h2>
                <p className="text-muted-arena mb-4" style={{ maxWidth: '540px' }}>
                  Studying outside GIMS? Represent GIMS Arena at your own university, rally squads
                  from your department, and earn VIP backstage access plus ambassador rewards.
                </p>

                <Row className="g-2 mb-4">
                  {[
                    'Free entry pass for top campus leads',
                    'Official GIMS Arena merch & certificate',
                    'Priority bracket seeding for your squads',
                  ].map((perk) => (
                    <Col xs={12} sm={6} key={perk}>
                      <div className="d-flex align-items-center gap-2" style={{ fontSize: '0.92rem' }}>
                        <CheckCircle2 size={16} className="text-accent flex-shrink-0" />
                        <span>{perk}</span>
                      </div>
                    </Col>
                  ))}
                </Row>

                <Button variant="primary" size="md" onClick={handleAmbassadorClick}>
                  Apply as Ambassador
                </Button>
              </Col>

              <Col lg={5}>
                <div className="arena-img-overlay h-100" style={{ minHeight: '260px' }}>
                  <img
                    src={EXTRA_ASSETS.keyboardImg}
                    alt="Red-backlit gaming keyboard at GIMS Arena"
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', display: 'block', minHeight: '260px' }}
                    loading="lazy"
                  />
                </div>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      {/* ================================================================
          8. PARTNER WITH US / BOOK A STALL CTA
         ================================================================ */}
      <section id="partners" className="py-4 pb-5">
        <Container>
          <div className="arena-surface arena-hud-brackets p-4 p-md-5">
            <Row className="align-items-center gy-4">
              <Col lg={8}>
                <div
                  className="font-mono text-uppercase text-accent mb-2 d-inline-flex align-items-center gap-2"
                  style={{ fontSize: '0.76rem', letterSpacing: '0.12em' }}
                >
                  <Store size={15} />
                  <span>SPONSORS &amp; CAMPUS STALLS</span>
                </div>
                <h2 className="mb-2" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.15rem)' }}>
                  Partner With Us or Book a Stall
                </h2>
                <p className="text-muted-arena mb-0" style={{ maxWidth: '620px' }}>
                  Showcase your PC hardware, software brand, university society, or food stall in
                  front of 1,400+ tech-savvy students across Gujrat.
                </p>
              </Col>
              <Col lg={4} className="d-flex flex-wrap justify-content-lg-end gap-2">
                <Button variant="secondary" size="md" onClick={handlePartnerClick}>
                  Book a Campus Stall
                </Button>
              </Col>
            </Row>
          </div>
        </Container>
      </section>

      <div className="arena-section-divider" />

      {/* ================================================================
          9. FAQ PREVIEW
         ================================================================ */}
      <section id="faq" className="py-5 my-md-3">
        <Container>
          <Row className="gy-4">
            <Col lg={4}>
              <SectionHeading
                eyebrow="// BRIEFING"
                title="Frequently Asked Questions"
                subtitle="Quick answers on entry fees, inter-university registration, and QR pass gate verification."
              />
            </Col>
            <Col lg={8}>
              <FAQAccordion items={FAQ_ITEMS} />
            </Col>
          </Row>
        </Container>
      </section>

      {/* Event Details Quick Preview Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        subtitle={selectedEvent?.subCategory}
        title={selectedEvent?.title || ''}
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setSelectedEvent(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={selectedEvent?.status === 'Closed'}
              onClick={() => {
                const ev = selectedEvent;
                setSelectedEvent(null);
                onOpenRegister?.(ev);
              }}
            >
              Register for Event
            </Button>
          </>
        }
      >
        {selectedEvent && (
          <div className="d-flex flex-column gap-3">
            <div className="arena-img-overlay" style={{ height: '180px' }}>
              <img
                src={selectedEvent.image}
                alt={selectedEvent.title}
                className="w-100 h-100"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between">
              <Badge status={selectedEvent.status} />
              <span className="font-mono text-muted-arena" style={{ fontSize: '0.8rem' }}>
                {selectedEvent.dateLabel} • {selectedEvent.venue}
              </span>
            </div>
            <p className="text-muted-arena mb-0">{selectedEvent.description}</p>
            <div
              className="p-3 d-flex justify-content-between"
              style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}
            >
              <div>
                <div className="font-mono text-muted-arena" style={{ fontSize: '0.7rem' }}>
                  ENTRY FEE
                </div>
                <div className="scoreboard-num fw-bold">{selectedEvent.fee}</div>
              </div>
              <div className="text-end">
                <div className="font-mono text-muted-arena" style={{ fontSize: '0.7rem' }}>
                  PRIZE POOL
                </div>
                <div className="scoreboard-num fw-bold text-accent">{selectedEvent.prize}</div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
