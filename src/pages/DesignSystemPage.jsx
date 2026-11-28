import { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Trophy, Users, Sparkles, Flame, CheckCircle2 } from 'lucide-react';

import {
  DESIGN_TOKENS_LIST,
  MOCK_EVENTS,
  CATEGORY_ITEMS,
  FAQ_ITEMS,
  SAMPLE_TICKET_PASS,
} from '../data/mockEvents';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import Badge from '../components/Badge';
import EventCard from '../components/EventCard';
import StatCard from '../components/StatCard';
import CountdownTimer from '../components/CountdownTimer';
import CategoryMarquee from '../components/CategoryMarquee';
import FAQAccordion from '../components/FAQAccordion';
import Skeleton from '../components/Skeleton';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import Modal from '../components/Modal';
import { TextInput, SelectInput, FileUpload, Checkbox } from '../components/FormField';
import TicketPass from '../components/TicketPass';
import { arenaToast } from '../utils/toast';

/**
 * DesignSystemPage (/design) — Interactive style guide showcasing every token,
 * font style, reusable component, and state in the Dark Red Arena kit.
 */
export default function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [loadingBtn, setLoadingBtn] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [track, setTrack] = useState('tekken-8');
  const [agreeRules, setAgreeRules] = useState(true);
  const [passStatus, setPassStatus] = useState('Paid');

  const triggerLoadingDemo = () => {
    setLoadingBtn(true);
    setTimeout(() => {
      setLoadingBtn(false);
      arenaToast.success('Slot Verified', 'Sample loading action completed cleanly.');
    }, 1000);
  };

  return (
    <main style={{ paddingTop: '7rem', paddingBottom: '4rem' }}>
      <Container>
        {/* Header */}
        <div className="arena-surface arena-hud-brackets p-4 p-md-5 mb-5">
          <div className="font-mono text-accent mb-2" style={{ fontSize: '0.78rem', letterSpacing: '0.14em' }}>
            // GIMS ARENA DESIGN SYSTEM
          </div>
          <h1 className="mb-2" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Dark Red Arena — Component Style Guide
          </h1>
          <p className="text-muted-arena mb-0" style={{ maxWidth: '680px' }}>
            Every CSS color token, typography specimen, component variant, and interactive state in
            one reference page.
          </p>
        </div>

        {/* 1. Color Tokens */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 01. COLOR TOKENS"
            title="src/styles/theme.css Palette"
            subtitle="All visual tokens live as CSS variables in one stylesheet. --success is strictly for Paid/Checked-in; --ai is strictly for Ask Arena."
          />
          <Row className="g-3">
            {DESIGN_TOKENS_LIST.map((token) => (
              <Col xs={6} sm={4} lg={3} key={token.name}>
                <div className="arena-surface p-3 h-100">
                  <div
                    className="mb-3"
                    style={{
                      height: '52px',
                      background: token.hex,
                      border: '1px solid var(--border)',
                    }}
                  />
                  <div className="font-mono fw-bold" style={{ fontSize: '0.84rem' }}>
                    {token.name}
                  </div>
                  <div className="font-mono text-accent mb-1" style={{ fontSize: '0.74rem' }}>
                    {token.hex}
                  </div>
                  <div className="text-muted-arena" style={{ fontSize: '0.8rem' }}>
                    {token.usage}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </section>

        {/* 2. Typography */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 02. TYPOGRAPHY"
            title="Oxanium, Barlow & JetBrains Mono"
          />
          <div className="arena-surface p-4 d-flex flex-column gap-3">
            <div>
              <span className="font-mono text-accent" style={{ fontSize: '0.72rem' }}>
                DISPLAY / OXANIUM
              </span>
              <div className="font-display fw-bold" style={{ fontSize: '2.2rem', lineHeight: 1.1 }}>
                ENTER THE ARENA — GUJRAT ESPORTS 2026
              </div>
            </div>
            <div>
              <span className="font-mono text-accent" style={{ fontSize: '0.72rem' }}>
                BODY / BARLOW
              </span>
              <p className="mb-0 text-muted-arena" style={{ fontSize: '1.05rem', maxWidth: '720px' }}>
                Designed for high readability on mobile screens in dark campus halls. Clean spacing,
                strong contrast, and zero generic Bootstrap styling.
              </p>
            </div>
            <div>
              <span className="font-mono text-accent" style={{ fontSize: '0.72rem' }}>
                SCOREBOARD &amp; HUD LABELS / JETBRAINS MONO
              </span>
              <div className="scoreboard-num h4 mb-0">
                PASS #GIMS-26-TK8-0419 • PKR 45,000 • 03D : 14H : 22M
              </div>
            </div>
          </div>
        </section>

        {/* 3. Buttons & Badges */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 03. ACTIONS & STATUS"
            title="Buttons & Badges"
          />
          <Row className="g-4">
            <Col lg={7}>
              <div className="arena-surface p-4 h-100">
                <div className="font-mono text-muted-arena mb-3" style={{ fontSize: '0.76rem' }}>
                  BUTTON VARIANTS, SIZES &amp; LOADING STATE
                </div>
                <div className="d-flex flex-wrap gap-2 mb-3">
                  <Button variant="primary" iconLeft={<Flame size={15} />}>
                    Primary Glow
                  </Button>
                  <Button variant="secondary">Secondary Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                  <Button size="sm" variant="primary">
                    Small
                  </Button>
                  <Button size="md" variant="primary">
                    Medium
                  </Button>
                  <Button size="lg" variant="primary">
                    Large CTA
                  </Button>
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <Button variant="primary" loading={loadingBtn} onClick={triggerLoadingDemo}>
                    {loadingBtn ? 'Verifying...' : 'Test Loading State'}
                  </Button>
                  <Button variant="secondary" disabled>
                    Disabled
                  </Button>
                </div>
              </div>
            </Col>

            <Col lg={5}>
              <div className="arena-surface p-4 h-100">
                <div className="font-mono text-muted-arena mb-3" style={{ fontSize: '0.76rem' }}>
                  ALL 7 BADGE STATES
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <Badge status="Live" />
                  <Badge status="Open" />
                  <Badge status="Upcoming" />
                  <Badge status="Closed" />
                  <Badge status="Pending" />
                  <Badge status="Paid" />
                  <Badge status="Checked in" />
                </div>
                <p className="text-muted-arena mt-3 mb-0" style={{ fontSize: '0.88rem' }}>
                  Green (<code>--success</code>) is reserved strictly for <strong>Paid</strong> and{' '}
                  <strong>Checked in</strong> passes.
                </p>
              </div>
            </Col>
          </Row>
        </section>

        {/* 4. Event Card, StatCard & CountdownTimer */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 04. TOURNAMENT CARDS & COUNTERS"
            title="EventCard, CountdownTimer & StatCard"
          />
          <Row className="g-4 align-items-stretch">
            <Col md={6} xl={4}>
              <EventCard
                event={MOCK_EVENTS[0]}
                onRegister={() =>
                  arenaToast.info('Register Clicked', 'EventCard triggered registration callback.')
                }
              />
            </Col>
            <Col md={6} xl={4}>
              <div className="d-flex flex-column gap-4 h-100">
                <StatCard
                  label="Sample Prize Pool"
                  value={350}
                  prefix="PKR "
                  suffix="K+"
                  note="Scoreboard counter animates in view"
                  icon={<Trophy size={18} />}
                />
                <div className="arena-surface p-4">
                  <div className="font-mono text-muted-arena mb-2" style={{ fontSize: '0.75rem' }}>
                    COUNTDOWN TIMER (FULL &amp; COMPACT)
                  </div>
                  <div className="mb-3">
                    <CountdownTimer targetDate={MOCK_EVENTS[1].targetDate} variant="full" />
                  </div>
                  <CountdownTimer
                    targetDate={MOCK_EVENTS[1].targetDate}
                    variant="compact"
                    label="STARTS:"
                  />
                </div>
              </div>
            </Col>
            <Col xl={4}>
              <div className="d-flex flex-column gap-3">
                <div className="font-mono text-muted-arena" style={{ fontSize: '0.75rem' }}>
                  SKELETON LOADERS
                </div>
                <Skeleton variant="card" />
                <Skeleton variant="stat" />
              </div>
            </Col>
          </Row>
        </section>

        {/* 5. TicketPass (QR Pass Flip) */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 05. CAMPUS GATE QR PASS"
            title="TicketPass (Flip Reveal)"
            subtitle="Switch pass status below and flip the ticket to inspect gate verification rules."
          />
          <div className="d-flex justify-content-center gap-2 mb-4">
            {['Paid', 'Pending', 'Checked in'].map((st) => (
              <Button
                key={st}
                size="sm"
                variant={passStatus === st ? 'primary' : 'secondary'}
                onClick={() => setPassStatus(st)}
              >
                {st}
              </Button>
            ))}
          </div>
          <TicketPass pass={{ ...SAMPLE_TICKET_PASS, status: passStatus }} />
        </section>

        {/* 6. Forms, Modal & Toasts */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 06. FORMS, MODAL & TOASTS"
            title="Re-Themed Form Controls & Overlays"
          />
          <Row className="g-4">
            <Col lg={7}>
              <div className="arena-surface p-4">
                <TextInput
                  label="Team / Gamer Tag"
                  placeholder="e.g. Gujrat Strikers"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  hint="Visible on public tournament brackets"
                  required
                />
                <TextInput
                  label="Validation Error Example"
                  defaultValue="bad-id"
                  error="Player ID must be at least 6 characters"
                />
                <SelectInput
                  label="Tournament Track"
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  options={[
                    { value: 'tekken-8', label: 'Tekken 8: Iron Fist Clash (PKR 800)' },
                    { value: 'pubg-squad', label: 'PUBG Mobile: Campus Royale (PKR 2,000)' },
                    { value: 'speed-prog', label: 'Speed Programming Rush (PKR 1,200)' },
                  ]}
                />
                <FileUpload label="Payment Screenshot Preview" />
                <Checkbox
                  label="I agree to bring my CNIC or University ID for gate check-in."
                  checked={agreeRules}
                  onChange={(e) => setAgreeRules(e.target.checked)}
                />
              </div>
            </Col>

            <Col lg={5}>
              <div className="arena-surface p-4 h-100 d-flex flex-column justify-content-between gap-4">
                <div>
                  <div className="font-mono text-muted-arena mb-3" style={{ fontSize: '0.76rem' }}>
                    SONNER TOAST TRIGGERS
                  </div>
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    <Button
                      size="sm"
                      variant="primary"
                      iconLeft={<CheckCircle2 size={14} />}
                      onClick={() =>
                        arenaToast.success('Pass Verified', 'QR pass #0419 is active for gate scan.')
                      }
                    >
                      Success Toast
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() =>
                        arenaToast.error('Upload Rejected', 'Please attach a clear transfer receipt.')
                      }
                    >
                      Error Toast
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() =>
                        arenaToast.info('Match Starting', 'Tekken 8 Group B reports to Station 04.')
                      }
                    >
                      Info Toast
                    </Button>
                  </div>

                  <div className="font-mono text-muted-arena mb-2" style={{ fontSize: '0.76rem' }}>
                    MODAL DIALOG &amp; AI CHAT PREVIEW
                  </div>
                  <Button variant="secondary" size="sm" onClick={() => setModalOpen(true)}>
                    Open Arena Modal
                  </Button>
                </div>

                <div
                  className="p-3"
                  style={{
                    background: 'rgba(76, 201, 240, 0.08)',
                    border: '1px solid rgba(76, 201, 240, 0.35)',
                  }}
                >
                  <div className="d-flex align-items-center gap-2 font-mono mb-1" style={{ fontSize: '0.76rem', color: 'var(--ai)' }}>
                    <Sparkles size={14} />
                    <span>ASK ARENA FLOATING WIDGET</span>
                  </div>
                  <p className="text-muted-arena mb-0" style={{ fontSize: '0.86rem' }}>
                    Click the glowing cyan <strong>ASK ARENA</strong> button in the bottom-right corner
                    to test the chat panel and typing indicator.
                  </p>
                </div>
              </div>
            </Col>
          </Row>
        </section>

        {/* 7. Marquee, FAQ, Empty & Error States */}
        <section className="mb-5">
          <SectionHeading
            eyebrow="// 07. MARQUEE, FAQ & FEEDBACK STATES"
            title="EmptyState, ErrorState, CategoryMarquee & FAQAccordion"
          />
          <div className="mb-4">
            <CategoryMarquee categories={CATEGORY_ITEMS} />
          </div>
          <Row className="g-4 mb-4">
            <Col md={6}>
              <EmptyState
                actionLabel="Clear Filters"
                onAction={() => arenaToast.info('Filters Cleared', 'Showing all events.')}
              />
            </Col>
            <Col md={6}>
              <ErrorState
                onRetry={() => arenaToast.info('Retrying', 'Attempting to reload arena feed...')}
              />
            </Col>
          </Row>
          <FAQAccordion items={FAQ_ITEMS.slice(0, 3)} />
        </section>
      </Container>

      {/* Modal Demo */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        subtitle="// MODAL COMPONENT"
        title="Confirm Arena Action"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              iconLeft={<Users size={14} />}
              onClick={() => {
                setModalOpen(false);
                arenaToast.success('Confirmed', 'Modal action executed.');
              }}
            >
              Confirm
            </Button>
          </>
        }
      >
        <p className="text-muted-arena mb-0">
          This reusable modal traps focus cleanly, closes on Escape or backdrop click, and animates
          only <code>transform</code> and <code>opacity</code>.
        </p>
      </Modal>
    </main>
  );
}
