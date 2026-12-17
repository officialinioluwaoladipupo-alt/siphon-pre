import Link from 'next/link';
import { pitchData } from '@/lib/pitch';
import { ThemeToggle } from '@/components/ThemeToggle';
import { RevealObserver } from '@/components/RevealObserver';
import { SiphonHeroMark } from '@/components/MotionMarks';
import './styles/pitch.css';

export default function PitchPage() {
  return (
    <>
      <RevealObserver />
      <a className="pt-skip" href="#main">
        Skip to content
      </a>

      <header className="pt-header">
        <div className="sp-container pt-header__inner">
          <a className="pt-logo" href="#top" aria-label="Siphon pitch home">
            <img
              className="pt-theme-mark"
              src="/01_Logo/SVG/siphon-lockup-horizontal-black.svg"
              alt="Siphon"
              width={842}
              height={248}
            />
          </a>
          <nav className="pt-nav" aria-label="Pitch sections">
            {pitchData.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="sp-btn sp-btn--primary sp-btn--sm" href={pitchData.contact.mailto}>
            Request deck
          </a>
          <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <section className="pt-hero" id="top">
          <div className="sp-container pt-hero__inner">
            <div data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">PRE-SEED · LAGOS, NIGERIA · COMING SOON</p>
              <h1 className="pt-hero__title">One Naira workspace for every frontier AI model.</h1>
              <p className="pt-hero__lead">
                No dollar cards. No $20/month subscriptions. Pay in Naira with Paystack, switch between Claude,
                GPT, and DeepSeek in one place, and code from your terminal with <code>@usesiphon/cli</code>.
              </p>
              <div className="sp-alert pt-hero__status" role="status">
                <svg
                  className="sp-alert__icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5" />
                  <path d="M12 7.5h.01" />
                </svg>
                <div className="sp-alert__content">
                  <p className="sp-alert__title">Pre-launch status</p>
                  <p className="sp-alert__body">
                    Website (<code>usesiphon.dev</code>) is currently in development and not live yet.
                  </p>
                </div>
              </div>
              <div className="pt-actions">
                <a className="sp-btn sp-btn--primary" href={pitchData.contact.mailto}>
                  Request Pitch Deck
                </a>
                <a className="sp-btn sp-btn--secondary" href="#pricing">
                  See pricing
                </a>
              </div>
            </div>

            <aside className="sp-card sp-card--inverse pt-hero__panel" aria-label="Siphon at a glance" data-reveal>
              <SiphonHeroMark />
              <dl className="pt-snapshot">
                {pitchData.snapshot.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="sp-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--sp-space-2)' }}>
                {pitchData.badges.map((badge) => (
                  <span key={badge} className="sp-badge">
                    {badge}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ============================== 1. PROBLEM ============================== */}
        <section className="pt-section" id="problem">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">01 · The Problem</p>
              <h2>Using frontier AI in Nigeria is unnecessarily hard.</h2>
            </div>
            <div className="pt-grid pt-grid--3">
              {pitchData.problems.map((item) => (
                <article key={item.num} className="sp-card pt-card" data-reveal>
                  <p className="pt-card__num">{item.num}</p>
                  <h3 className="sp-card__title">{item.title}</h3>
                  <p className="sp-text-secondary" style={{ marginTop: '0.5rem' }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== 2. SOLUTION ============================== */}
        <section className="pt-section" id="solution">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">02 · The Solution</p>
              <h2>Pay as you go. All your AI tools under one roof.</h2>
              <p>Siphon brings everything into one simple workspace on web, mobile (PWA), and your terminal:</p>
            </div>
            <div className="pt-grid">
              {pitchData.solutions.map((item) => (
                <article key={item.title} className="sp-card pt-card" data-reveal>
                  <h3 className="sp-card__title">
                    {item.title}
                    {item.codeBadge ? (
                      <>
                        {' '}
                        (<code>{item.codeBadge}</code>)
                      </>
                    ) : null}
                  </h3>
                  <p className="sp-text-secondary" style={{ marginTop: '0.5rem' }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== 3. PRICING ============================== */}
        <section className="pt-section" id="pricing">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">03 · Simple Naira Pricing</p>
              <h2>Buy a pack when you need it. See exactly what you spend.</h2>
              <p>
                No subscriptions. Users buy fixed <strong>Naira Compute Packs</strong> via Paystack (
                <code>1 CU = ₦1</code>):
              </p>
            </div>

            <div className="pt-table-wrap" data-reveal>
              <table className="pt-table">
                <thead>
                  <tr>
                    <th scope="col">Pack</th>
                    <th scope="col">Price</th>
                    <th scope="col">What You Get</th>
                    <th scope="col">Best For</th>
                  </tr>
                </thead>
                <tbody>
                  {pitchData.computePacks.map((pack) => (
                    <tr key={pack.name}>
                      <td>{pack.name}</td>
                      <td data-label="Price">{pack.price}</td>
                      <td data-label="What You Get">{pack.units}</td>
                      <td data-label="Best For">{pack.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pt-note">
              Before you send a message, Siphon shows you the exact cost—zero hidden fees, zero surprise bills.
            </p>
          </div>
        </section>

        {/* ============================== 4. BUSINESS MODEL ============================== */}
        <section className="pt-section" id="model">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">04 · Why the Business Works</p>
              <h2>Prepaid revenue. Strong margins. Zero customer debt.</h2>
            </div>
            <dl className="pt-kv" data-reveal>
              <div>
                <dt>Paid upfront</dt>
                <dd>
                  Every Compute Pack is settled in Naira via Paystack (<code>T+1</code>) before any AI tokens are used.
                </dd>
              </div>
              <div>
                <dt>Healthy unit economics</dt>
                <dd>
                  Out of every payout, <strong>60%</strong> refills our API float, <strong>8%</strong> covers servers
                  and ops, <strong>5%</strong> sits in reserve for disputes/FX swings, and <strong>27%</strong> is net
                  profit.
                </dd>
              </div>
              <div>
                <dt>Built-in guardrails</dt>
                <dd>
                  Balances stop cleanly at zero—no overdrafts, no unpaid bills, and{' '}
                  <strong>100% reserve coverage</strong> at all times.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* ============================== 5. COMPLIANCE ============================== */}
        <section className="pt-section" id="compliance">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">05 · Built for Nigerian Compliance from Day 1</p>
              <h2>A software merchant—not a bank or FX app.</h2>
            </div>
            <div className="pt-grid pt-grid--3">
              {pitchData.complianceItems.map((item) => (
                <article key={item.title} className="sp-card pt-card" data-reveal>
                  <h3 className="sp-card__title">{item.title}</h3>
                  <p className="sp-text-secondary" style={{ marginTop: '0.5rem' }}>
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== 6. ASK ============================== */}
        <section className="pt-section" id="ask">
          <div className="sp-container">
            <div className="pt-section__head" data-reveal>
              <p className="sp-eyebrow sp-text-tertiary">06 · The Ask</p>
              <h2>Help us make Siphon Nigeria&apos;s default AI workspace.</h2>
              <p>We&apos;re raising pre-seed funding to:</p>
            </div>
            <div className="pt-grid pt-grid--3">
              {pitchData.askItems.map((item) => (
                <article key={item.num} className="sp-card pt-card" data-reveal>
                  <p className="pt-card__num">{item.num}</p>
                  <p className="sp-text">
                    <strong>{item.lead}</strong> {item.rest}
                  </p>
                </article>
              ))}
            </div>

            <div className="sp-card sp-card--inverse pt-contact" style={{ marginTop: 'var(--sp-space-6)' }} data-reveal>
              <div>
                <p className="sp-eyebrow sp-text-tertiary">Founder contact</p>
                <p className="sp-text-subheading" style={{ marginTop: 'var(--sp-space-3)' }}>
                  Request the pitch deck
                </p>
              </div>
              <div className="pt-contact__row">
                <span>Email</span>
                <span>
                  <a href={pitchData.contact.mailto}>{pitchData.contact.email}</a>
                </span>
              </div>
              <div className="pt-contact__row">
                <span>Website</span>
                <span>
                  <code>{pitchData.contact.websiteDomain}</code> {pitchData.contact.websiteStatus}
                </span>
              </div>
              <div className="pt-contact__row">
                <span>Location</span>
                <span>{pitchData.contact.location}</span>
              </div>
              <div className="pt-actions">
                <a className="sp-btn sp-btn--primary" href={pitchData.contact.mailto}>
                  Request Pitch Deck
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="pt-footer">
        <div className="sp-container pt-footer__inner">
          <img
            className="pt-theme-mark"
            src="/01_Logo/SVG/siphon-lockup-horizontal-black.svg"
            alt="Siphon"
            width={842}
            height={248}
          />
          <p>
            Siphon · Pre-seed pitch · Lagos, Nigeria · <Link href="/design-system">Design system</Link>
          </p>
        </div>
      </footer>
    </>
  );
}
