import type { Metadata } from 'next';
import Link from 'next/link';
import { designSystemData } from '@/lib/designSystem';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SiphonLoaderStage, SiphonThinkingStage } from '@/components/MotionMarks';
import { DialogDemo, TabsDemo } from '@/components/DesignSystemDemos';
import '../styles/design-system.css';

export const metadata: Metadata = {
  title: designSystemData.meta.title,
  description: designSystemData.meta.description
};

export default function DesignSystemPage() {
  return (
    <>
      <a className="ds-skip" href="#main">
        Skip to content
      </a>

      <header className="ds-header">
        <div className="sp-container ds-header__inner">
          <a className="ds-logo" href="#top" aria-label="Siphon design system home">
            <img
              className="ds-theme-mark"
              src="/01_Logo/SVG/siphon-lockup-horizontal-black.svg"
              alt="Siphon"
              width={842}
              height={248}
            />
          </a>
          <nav className="ds-nav" aria-label="Design system sections">
            {designSystemData.nav.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle showLabel />
        </div>
      </header>

      <main id="main">
        <section className="ds-hero" id="top">
          <div className="sp-container ds-hero__inner">
            <div>
              <p className="sp-eyebrow sp-text-tertiary">Siphon Design System · v1.0</p>
              <h1 className="ds-hero__title">
                Build.
                <br />
                Explore.
                <br />
                Create.
              </h1>
              <p className="ds-hero__lead">
                One monochrome, rounded system for product and web. The mark, motion and type come straight from the
                Siphon brand guidelines.
              </p>
              <div className="ds-actions">
                <a className="sp-btn sp-btn--primary" href="#components">
                  Browse components
                </a>
                <a className="sp-btn sp-btn--secondary" href="#color">
                  See the tokens
                </a>
                <Link className="sp-btn sp-btn--secondary" href="/">
                  View the pitch page
                </Link>
              </div>
            </div>
            <aside className="sp-card sp-card--inverse ds-hero__panel" aria-label="Brand principles">
              <img
                className="ds-inverse-mark"
                src="/01_Logo/SVG/siphon-mark-black.svg"
                alt="Siphon mark"
                width={187}
                height={128}
              />
              <p className="sp-text-secondary">
                Three drops pull apart, stretch and join back into one. Scattered ideas, one place.
              </p>
              <div className="ds-row" style={{ justifyContent: 'center' }}>
                <span className="sp-badge">Monochrome</span>
                <span className="sp-badge">Rounded</span>
                <span className="sp-badge">Fluid</span>
              </div>
            </aside>
          </div>
        </section>

        {/* ============================== PRODUCT ============================== */}
        <section className="ds-section" id="product">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Product</p>
              <h2>One Naira workspace for frontier AI</h2>
              <p>
                Siphon (<code>usesiphon.dev</code>) is an AI chat and workspace web app and mobile PWA. It pairs with an
                open-source terminal coding CLI (<code>@usesiphon/cli</code>) and is built for users in Nigeria to reach
                frontier AI models with prepaid, Naira-denominated Compute Packs.
              </p>
            </div>

            <div className="ds-grid ds-grid--2">
              <article className="sp-card sp-card--inverse">
                <p className="sp-eyebrow sp-text-tertiary">Tagline</p>
                <p className="sp-text-subheading" style={{ marginTop: '0.75rem' }}>
                  One Naira workspace for frontier AI chat, document analysis, code canvas, and terminal coding—no
                  dollar cards or monthly subscriptions required.
                </p>
              </article>
              <article className="sp-card">
                <p className="sp-eyebrow sp-text-tertiary">Short description</p>
                <p className="sp-text-secondary" style={{ marginTop: '0.75rem' }}>
                  Siphon is an AI workspace and terminal coding agent built for Nigeria. Buy fixed Naira-denominated
                  Compute Packs via Paystack (₦1,500–₦25,000) and spend Compute Units across frontier AI models for
                  chat, file and image uploads, web search, code and document canvas, and CLI coding—with zero
                  recurring USD subscriptions.
                </p>
              </article>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Core capabilities</h3>
              <p>What the product does, in short.</p>
            </div>
            <div className="ds-grid ds-grid--2">
              {designSystemData.capabilities.map((cap) => (
                <article key={cap.title} className="sp-card">
                  <h3 className="sp-card__title">{cap.title}</h3>
                  <p className="sp-text-secondary" style={{ marginTop: '0.5rem' }}>
                    {cap.code ? (
                      <>
                        <code>{cap.code}</code> {cap.description}
                      </>
                    ) : (
                      cap.description
                    )}
                  </p>
                </article>
              ))}
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Compute Packs and platforms</h3>
              <p>Fixed packs bought through Paystack&apos;s hosted checkout. Spend Compute Units on usage only.</p>
            </div>
            <div className="ds-row">
              {designSystemData.packAmounts.map((amount) => (
                <span key={amount} className="sp-badge sp-badge--solid">
                  {amount}
                </span>
              ))}
              {designSystemData.platforms.map((platform) => (
                <span key={platform} className="sp-badge sp-badge--outline">
                  {platform}
                </span>
              ))}
            </div>
            <p className="ds-note">
              Compute Packs are closed-loop usage credits. They are not cash and cannot be withdrawn or transferred.
            </p>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Extended overview</h3>
            </div>
            <p className="sp-text-body" style={{ maxWidth: 'var(--sp-measure)' }}>
              Siphon gives Nigerian developers, students, founders and creators instant access to multiple frontier AI
              models under one roof—through the web, mobile PWA and the <code>@usesiphon/cli</code> terminal tool.
              Instead of managing foreign virtual cards or recurring monthly subscriptions, users buy fixed, closed-loop
              Naira Compute Packs through Paystack&apos;s hosted checkout and spend Compute Units strictly on usage
              across chat, document processing, code generation and Private Chat Mode.
            </p>
          </div>
        </section>

        {/* ============================== IDENTITY ============================== */}
        <section className="ds-section" id="identity">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Foundations</p>
              <h2>Modern. Intelligent. Fluid.</h2>
              <p>
                Siphon draws scattered ideas into one place and helps them take shape. The identity is monochrome and
                rounded, so the work stays in front. Keep the logo exactly as supplied.
              </p>
            </div>

            <div className="ds-grid ds-grid--3">
              {designSystemData.principles.map((p) => (
                <article key={p.title} className="sp-card">
                  <h3 className="sp-card__title">{p.title}</h3>
                  <p className="sp-text-secondary" style={{ marginTop: '0.5rem' }}>
                    {p.description}
                  </p>
                </article>
              ))}
            </div>
            <p className="ds-note" style={{ marginBottom: '2.5rem' }}>
              Voice: short, direct and calm. Verbs first. Sentence case.
            </p>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Logo lockups</h3>
              <p>
                Use the horizontal lockup by default and the stacked lockup in square or narrow spaces. Use the mark
                alone when the brand is already clear.
              </p>
            </div>
            <div className="ds-grid ds-grid--3">
              <article className="sp-card">
                <div className="ds-logo-preview ds-logo-preview--horizontal">
                  <img
                    className="ds-theme-mark"
                    src="/01_Logo/SVG/siphon-lockup-horizontal-black.svg"
                    alt="Siphon horizontal lockup"
                    width={842}
                    height={248}
                  />
                </div>
                <h3 className="sp-card__title" style={{ marginTop: '1rem' }}>
                  Horizontal lockup
                </h3>
                <p className="sp-text-caption sp-text-tertiary" style={{ marginTop: '0.25rem' }}>
                  Default. Minimum width 96 px · 25 mm.
                </p>
              </article>
              <article className="sp-card sp-card--inverse">
                <div className="ds-logo-preview ds-logo-preview--stacked">
                  <img
                    className="ds-inverse-mark"
                    src="/01_Logo/SVG/siphon-lockup-stacked-black.svg"
                    alt="Siphon stacked lockup"
                    width={500}
                    height={500}
                  />
                </div>
                <h3 className="sp-card__title" style={{ marginTop: '1rem' }}>
                  Stacked lockup
                </h3>
                <p className="sp-text-caption sp-text-tertiary" style={{ marginTop: '0.25rem' }}>
                  For square or narrow spaces. Minimum width 64 px · 18 mm.
                </p>
              </article>
              <article className="sp-card">
                <div className="ds-logo-preview">
                  <div className="ds-mark-row">
                    <figure>
                      <img
                        className="ds-theme-mark"
                        src="/01_Logo/SVG/siphon-mark-black.svg"
                        alt="Siphon mark at 16 px"
                        style={{ width: '16px', height: 'auto' }}
                        width={187}
                        height={128}
                      />
                      <figcaption>16 px</figcaption>
                    </figure>
                    <figure>
                      <img
                        className="ds-theme-mark"
                        src="/01_Logo/SVG/siphon-mark-black.svg"
                        alt="Siphon mark at 32 px"
                        style={{ width: '32px', height: 'auto' }}
                        width={187}
                        height={128}
                      />
                      <figcaption>32 px</figcaption>
                    </figure>
                    <figure>
                      <img
                        className="ds-theme-mark"
                        src="/01_Logo/SVG/siphon-mark-black.svg"
                        alt="Siphon mark at 64 px"
                        style={{ width: '64px', height: 'auto' }}
                        width={187}
                        height={128}
                      />
                      <figcaption>64 px</figcaption>
                    </figure>
                  </div>
                </div>
                <h3 className="sp-card__title" style={{ marginTop: '1rem' }}>
                  The mark
                </h3>
                <p className="sp-text-caption sp-text-tertiary" style={{ marginTop: '0.25rem' }}>
                  Minimum width 16 px · 5 mm. Clear space = one lobe width (x) on every side.
                </p>
              </article>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">App icon, favicon and avatar</h3>
              <p>
                Off-white mark on soft charcoal, centered, filling about 62% of the tile. The tile corner radius is
                22.5% of its width.
              </p>
            </div>
            <div className="ds-grid ds-grid--4">
              <div className="ds-asset-tile">
                <img
                  className="ds-app-icon"
                  src="/02_App_Icon/siphon-app-icon-dark-128.png"
                  alt="Dark app icon"
                  width={128}
                  height={128}
                />
                <p className="sp-text-caption sp-text-tertiary" style={{ margin: 0 }}>
                  App icon · dark
                </p>
              </div>
              <div className="ds-asset-tile">
                <img
                  className="ds-app-icon ds-app-icon--light"
                  src="/02_App_Icon/siphon-app-icon-light-128.png"
                  alt="Light app icon"
                  width={128}
                  height={128}
                />
                <p className="sp-text-caption sp-text-tertiary" style={{ margin: 0 }}>
                  App icon · light
                </p>
              </div>
              <div className="ds-asset-tile">
                <div className="ds-favicons">
                  <img src="/03_Favicon/favicon-16.png" alt="Favicon 16 px" width={16} height={16} />
                  <img src="/03_Favicon/favicon-32.png" alt="Favicon 32 px" width={32} height={32} />
                  <img src="/03_Favicon/favicon-48.png" alt="Favicon 48 px" width={48} height={48} />
                </div>
                <p className="sp-text-caption sp-text-tertiary" style={{ margin: 0 }}>
                  Favicon · 16 / 32 / 48 px
                </p>
              </div>
              <div className="ds-asset-tile">
                <img
                  className="sp-avatar sp-avatar--lg"
                  src="/04_Social/avatar-dark-400.png"
                  alt="Siphon avatar"
                  width={400}
                  height={400}
                />
                <p className="sp-text-caption sp-text-tertiary" style={{ margin: 0 }}>
                  Social avatar · 400 px
                </p>
              </div>
            </div>
            <p className="ds-note">
              Do not stretch, rotate, recolor, outline or add shadows to the logo. Do not place it on low-contrast
              backgrounds.
            </p>
          </div>
        </section>

        {/* ============================== COLOR ============================== */}
        <section className="ds-section" id="color">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Color</p>
              <h2>Monochrome, with room to breathe</h2>
              <p>
                Soft charcoal (#141416) and soft off-white (#FAFAFA / #F4F4F5) carry the brand. Greys support text
                and depth and are never used as accents. There are no status colors: alerts use icons and border weight
                instead.
              </p>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Brand palette</h3>
              <p>Five core colors. CMYK values are approximate; use rich black (C60 M40 Y40 K100) for large print areas.</p>
            </div>
            <div className="ds-grid ds-grid--3">
              {designSystemData.palette.map((swatch) => (
                <div key={swatch.name} className="ds-swatch">
                  <div className="ds-swatch__chip" style={{ background: swatch.hex }} />
                  <div className="ds-swatch__meta">
                    <span className="ds-swatch__name">{swatch.name}</span>
                    <span>{swatch.spec}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="ds-note" style={{ marginBottom: '2.5rem' }}>
              Support tints between these five colors (#FFFFFF, #F4F4F5, #D4D4D8, #52525B, #3F3F46, #2E2E33, #1B1B1E)
              give accessible text contrast and surface depth. They stay strictly neutral. Full values are in{' '}
              <code>tokens.json</code>.
            </p>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Semantic tokens</h3>
              <p>
                Components use these names only. They flip with the theme: toggle the header button to see them change.
              </p>
            </div>
            <div className="ds-grid ds-grid--tokens">
              {designSystemData.semanticTokens.map((token) => (
                <div key={token.name} className="ds-token">
                  <div className="ds-token__preview" style={token.style}>
                    {token.sample}
                  </div>
                  <span className="ds-token__name">{token.name}</span>
                  <span className="ds-token__use">{token.use}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== TYPE ============================== */}
        <section className="ds-section" id="type">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Typography</p>
              <h2>DM Sans does the work. Audiowide signs it.</h2>
              <p>
                Audiowide is for the wordmark and short display moments only. DM Sans carries headlines, body and
                interface text. Both are self-hosted in <code>06_Fonts</code>.
              </p>
            </div>

            <div className="ds-grid ds-grid--2">
              <article className="sp-card ds-font-card">
                <div>
                  <p className="sp-eyebrow sp-text-tertiary">Brand display · weight 400</p>
                  <p className="ds-font-sample ds-font-sample--brand">siphon</p>
                  <p className="sp-text-secondary">
                    Audiowide Regular. Wordmark and short display lines only. Never set paragraphs in it.
                  </p>
                </div>
                <p className="sp-text-caption sp-text-tertiary">
                  SIL Open Font License · <code>--sp-font-brand</code>
                </p>
              </article>
              <article className="sp-card ds-font-card">
                <div>
                  <p className="sp-eyebrow sp-text-tertiary">Text and interface · weights 400–700</p>
                  <p className="ds-font-sample ds-font-sample--sans">Aa Bb Cc 012345</p>
                  <p className="sp-text-secondary">
                    DM Sans. Variable font covering regular, medium, semibold and bold in one file.
                  </p>
                  <div className="ds-weights">
                    <span style={{ fontWeight: 400 }}>400 Regular</span>
                    <span style={{ fontWeight: 500 }}>500 Medium</span>
                    <span style={{ fontWeight: 600 }}>600 Semibold</span>
                    <span style={{ fontWeight: 700 }}>700 Bold</span>
                  </div>
                </div>
                <p className="sp-text-caption sp-text-tertiary">
                  SIL Open Font License · <code>--sp-font-sans</code>
                </p>
              </article>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Type scale</h3>
              <p>Five sizes cover marketing and product UI.</p>
            </div>
            <div>
              {designSystemData.typeScale.map((t) => (
                <div key={t.name} className="ds-type-row">
                  <div className="ds-type-meta">
                    <strong>{t.name}</strong>
                    <span>{t.meta}</span>
                    <code>{t.token}</code>
                  </div>
                  <div className={`ds-specimen ${t.className}`}>{t.sample}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== SPACE, RADIUS, SHADOWS ============================== */}
        <section className="ds-section" id="space">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Spacing, shape and depth</p>
              <h2>4 px grid, rounded geometry</h2>
              <p>
                Spacing steps are multiples of 4 px. Corners run from 6 px inside inputs up to 36 px on sheets and
                pills for actions.
              </p>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Spacing scale</h3>
              <p>Use semantic spacing tokens for padding and gaps.</p>
            </div>
            <div className="ds-space-list">
              {designSystemData.spacingTokens.map((sp) => (
                <div key={sp.token} className="ds-space-row">
                  <code>{sp.token}</code>
                  <span>{sp.px}</span>
                  <span className="ds-space-bar" style={{ width: `var(${sp.token})` }} />
                </div>
              ))}
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Radius</h3>
              <p>App icon tiles use 22.5% of the width. UI corners step from 6 px to 36 px, with pills for controls.</p>
            </div>
            <div className="ds-grid ds-grid--4">
              {designSystemData.radii.map((r) => (
                <div key={r.token} className="ds-shape">
                  <div className="ds-shape__box" style={{ borderRadius: `var(${r.token})` }} />
                  <span>{r.label}</span>
                </div>
              ))}
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Elevation</h3>
              <p>Shadows are theme-aware. Prefer borders over heavy shadows for dense interface areas.</p>
            </div>
            <div className="ds-shadow-grid">
              {designSystemData.shadows.map((shadow) => (
                <div key={shadow} className="ds-shadow" style={{ boxShadow: `var(${shadow})` }}>
                  <span>{shadow}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== MOTION ============================== */}
        <section className="ds-section" id="motion">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Motion</p>
              <h2>Fluid, never fussy</h2>
              <p>
                The brand moves like liquid: drops gather, stretch and merge. Use the supplied <code>07_Motion</code>{' '}
                assets for hero and AI states, and the CSS helpers for small interface feedback. Under reduced motion
                all loops on this page hold a still frame.
              </p>
            </div>

            <div className="ds-grid ds-grid--3">
              <article className="sp-card">
                <div className="ds-stage">
                  <SiphonLoaderStage />
                </div>
                <h3 className="sp-card__title" style={{ marginTop: '1rem' }}>
                  Loader
                </h3>
                <p className="sp-text-secondary" style={{ marginTop: '0.25rem' }}>
                  Gathers as one drop, springs open into the logo, then pulls back. 3.4 s loop.
                </p>
                <p className="sp-text-caption sp-text-tertiary" style={{ marginTop: '0.5rem' }}>
                  SVG · Lottie · GIF · static SVG · <code>--sp-duration-loader</code>
                </p>
              </article>
              <article className="sp-card">
                <div className="ds-stage">
                  <SiphonThinkingStage />
                </div>
                <h3 className="sp-card__title" style={{ marginTop: '1rem' }}>
                  AI thinking
                </h3>
                <p className="sp-text-secondary" style={{ marginTop: '0.25rem' }}>
                  The drops orbit, merge and separate while the model works. 3 s loop.
                </p>
                <p className="sp-text-caption sp-text-tertiary" style={{ marginTop: '0.5rem' }}>
                  SVG · Lottie · GIF · static SVG · <code>--sp-duration-thinking</code>
                </p>
              </article>
              <article className="sp-card sp-card--inverse ds-chat">
                <div className="ds-chat__msg">Help me name my new project</div>
                <div className="ds-chat__row">
                  <span className="sp-typing" aria-hidden="true">
                    <span className="sp-typing__dot" />
                    <span className="sp-typing__dot" />
                    <span className="sp-typing__dot" />
                  </span>
                  <span className="sp-shimmer-text">Thinking…</span>
                </div>
                <p className="sp-text-caption sp-text-secondary" style={{ margin: 0 }}>
                  Inline indicator. Three drops on a 1.2 s loop with a 2 s shimmer label. Both stop under reduced
                  motion.
                </p>
              </article>
            </div>

            <div className="ds-grid ds-grid--2" style={{ marginTop: '1rem' }}>
              <article className="sp-card ds-kv">
                <p className="sp-eyebrow sp-text-tertiary">Durations</p>
                {designSystemData.durations.map((d) => (
                  <div key={d.token} className="ds-kv__row">
                    <code>{d.token}</code>
                    <span>{d.detail}</span>
                  </div>
                ))}
              </article>
              <article className="sp-card ds-kv">
                <p className="sp-eyebrow sp-text-tertiary">Easings</p>
                {designSystemData.easings.map((e) => (
                  <div key={e.token} className="ds-kv__row">
                    <code>{e.token}</code>
                    <span>{e.detail}</span>
                  </div>
                ))}
                <p className="ds-note" style={{ marginTop: '0.5rem' }}>
                  The spring and in-out curves come from the loader keyframes. Under <code>prefers-reduced-motion</code>,
                  loops stop and elements hold a calm static state.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ============================== COMPONENTS ============================== */}
        <section className="ds-section" id="components">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Components</p>
              <h2>Built from tokens</h2>
              <p>
                Every component uses semantic tokens only, so light and dark themes need no component overrides. All
                controls show a visible focus ring and respect reduced motion.
              </p>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Buttons</h3>
                <p>Pill shape, 44 px default height. Use one primary action per view.</p>
              </div>
              <div className="ds-demo">
                <div className="ds-row">
                  <button className="sp-btn sp-btn--primary" type="button">
                    Get started
                  </button>
                  <button className="sp-btn sp-btn--secondary" type="button">
                    Learn more
                  </button>
                  <button className="sp-btn sp-btn--ghost" type="button">
                    Cancel
                  </button>
                  <button className="sp-btn sp-btn--ghost sp-btn--icon" type="button" aria-label="Add item">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </button>
                  <button className="sp-btn sp-btn--primary" type="button" disabled>
                    Disabled
                  </button>
                </div>
                <div className="ds-row">
                  <button className="sp-btn sp-btn--primary sp-btn--sm" type="button">
                    Small
                  </button>
                  <button className="sp-btn sp-btn--secondary" type="button">
                    Default
                  </button>
                  <button className="sp-btn sp-btn--primary sp-btn--lg" type="button">
                    Large
                  </button>
                </div>
                <div className="ds-inverse-strip sp-on-inverse">
                  <button className="sp-btn sp-btn--primary" type="button">
                    Primary on inverse
                  </button>
                  <button className="sp-btn sp-btn--secondary" type="button">
                    Secondary
                  </button>
                  <button className="sp-btn sp-btn--ghost" type="button">
                    Ghost
                  </button>
                </div>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Form fields</h3>
                <p>Labels are caption size. Hints explain, errors say how to fix the problem.</p>
              </div>
              <div className="ds-demo">
                <div className="ds-form-grid">
                  <div className="sp-field">
                    <label className="sp-field__label" htmlFor="demo-name">
                      Project name
                    </label>
                    <input
                      className="sp-input"
                      id="demo-name"
                      type="text"
                      placeholder="Untitled project"
                      aria-describedby="demo-name-hint"
                    />
                    <span className="sp-field__hint" id="demo-name-hint">
                      Shown in your workspace.
                    </span>
                  </div>
                  <div className="sp-field">
                    <label className="sp-field__label" htmlFor="demo-model">
                      Model
                    </label>
                    <select className="sp-select" id="demo-model" defaultValue="Siphon balanced">
                      <option>Siphon fast</option>
                      <option>Siphon balanced</option>
                      <option>Siphon deep</option>
                    </select>
                    <span className="sp-field__hint">Balanced suits most writing tasks.</span>
                  </div>
                  <div className="sp-field sp-field--invalid">
                    <label className="sp-field__label" htmlFor="demo-email">
                      Work email
                    </label>
                    <input
                      className="sp-input"
                      id="demo-email"
                      type="email"
                      defaultValue="not-an-email"
                      aria-invalid="true"
                      aria-describedby="demo-email-error"
                    />
                    <span className="sp-field__error" id="demo-email-error">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7.5v5" />
                        <path d="M12 16h.01" />
                      </svg>
                      Enter an email address like name@studio.com.
                    </span>
                  </div>
                  <div className="sp-field">
                    <label className="sp-field__label" htmlFor="demo-disabled">
                      Workspace
                    </label>
                    <input className="sp-input" id="demo-disabled" type="text" defaultValue="Siphon Studio" disabled />
                    <span className="sp-field__hint">Managed by your team plan.</span>
                  </div>
                  <div className="sp-field ds-span-all">
                    <label className="sp-field__label" htmlFor="demo-brief">
                      Brief
                    </label>
                    <textarea className="sp-textarea" id="demo-brief" placeholder="What are you building?" />
                    <span className="sp-field__hint">A sentence or two is enough to start.</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Selection controls</h3>
                <p>Checkbox, radio and switch share one focus ring and one accent across light and dark themes.</p>
              </div>
              <div className="ds-demo">
                <div className="ds-row" style={{ gap: '2rem', alignItems: 'flex-start' }}>
                  <div className="ds-col">
                    <label className="sp-check">
                      <input type="checkbox" defaultChecked /> <span>Auto-save drafts</span>
                    </label>
                    <label className="sp-check">
                      <input type="checkbox" /> <span>Email me a weekly summary</span>
                    </label>
                    <label className="sp-check">
                      <input type="checkbox" disabled /> <span>Invite-only workspace</span>
                    </label>
                  </div>
                  <div className="ds-col">
                    <label className="sp-check sp-radio">
                      <input type="radio" name="demo-plan" defaultChecked /> <span>Starter</span>
                    </label>
                    <label className="sp-check sp-radio">
                      <input type="radio" name="demo-plan" /> <span>Studio</span>
                    </label>
                    <label className="sp-check sp-radio">
                      <input type="radio" name="demo-plan" /> <span>Team</span>
                    </label>
                  </div>
                  <div className="ds-col">
                    <label className="sp-check">
                      <input className="sp-switch" type="checkbox" role="switch" defaultChecked />{' '}
                      <span>Show suggestions</span>
                    </label>
                    <label className="sp-check">
                      <input className="sp-switch" type="checkbox" role="switch" /> <span>Compact view</span>
                    </label>
                    <label className="sp-check">
                      <input className="sp-switch" type="checkbox" role="switch" disabled /> <span>Beta features</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Badges and avatars</h3>
                <p>Badges name a state with words or a dot. Avatars are circular; the inverse avatar carries the brand mark.</p>
              </div>
              <div className="ds-demo">
                <div className="ds-row">
                  <span className="sp-badge">Draft</span>
                  <span className="sp-badge sp-badge--solid">Live</span>
                  <span className="sp-badge sp-badge--outline">v1.0</span>
                  <span className="sp-badge sp-badge--dot">Synced</span>
                </div>
                <div className="ds-row">
                  <span className="sp-avatar sp-avatar--sm">DM</span>
                  <span className="sp-avatar">SB</span>
                  <span className="sp-avatar sp-avatar--inverse">SP</span>
                  <span className="sp-avatar sp-avatar--lg">AL</span>
                  <img
                    className="sp-avatar sp-avatar--xl"
                    src="/04_Social/avatar-light-400.png"
                    alt="Siphon brand avatar"
                    width={400}
                    height={400}
                  />
                </div>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Cards</h3>
                <p>28 px corners. The inverse card is for brand moments and emphasis, not for dense data.</p>
              </div>
              <div className="ds-grid ds-grid--2" style={{ marginBottom: 0 }}>
                <article className="sp-card">
                  <div className="sp-card__header">
                    <div>
                      <h4 className="sp-card__title">Weekly summary</h4>
                      <p className="sp-card__description">Draft · edited 2 minutes ago</p>
                    </div>
                    <span className="sp-badge">Draft</span>
                  </div>
                  <p className="sp-text-secondary">
                    Siphon grouped 34 notes into five themes and flagged one open question.
                  </p>
                  <div className="sp-card__footer">
                    <button className="sp-btn sp-btn--ghost sp-btn--sm" type="button">
                      Dismiss
                    </button>
                    <button className="sp-btn sp-btn--primary sp-btn--sm" type="button">
                      Publish
                    </button>
                  </div>
                </article>
                <article className="sp-card sp-card--inverse">
                  <div className="sp-card__header">
                    <div>
                      <h4 className="sp-card__title">Siphon Pro</h4>
                      <p className="sp-card__description">Unlimited projects and deeper thinking.</p>
                    </div>
                    <span className="sp-badge">New</span>
                  </div>
                  <p className="sp-text-secondary">Explore longer threads and keep every idea in one place.</p>
                  <div className="sp-card__footer">
                    <button className="sp-btn sp-btn--secondary sp-btn--sm" type="button">
                      Compare plans
                    </button>
                    <button className="sp-btn sp-btn--primary sp-btn--sm" type="button">
                      Upgrade
                    </button>
                  </div>
                </article>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Alerts</h3>
                <p>No color coding. Emphasis comes from an icon, a title and border weight.</p>
              </div>
              <div className="ds-demo">
                <div className="sp-alert" role="status">
                  <svg
                    className="sp-alert__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 11v5" />
                    <path d="M12 8h.01" />
                  </svg>
                  <div className="sp-alert__content">
                    <p className="sp-alert__title">Sync complete</p>
                    <p className="sp-alert__body">All 24 files are up to date across your devices.</p>
                  </div>
                </div>
                <div className="sp-alert sp-alert--strong" role="alert">
                  <svg
                    className="sp-alert__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 4 3.5 19.5h17L12 4Z" />
                    <path d="M12 10v4.5" />
                    <path d="M12 17h.01" />
                  </svg>
                  <div className="sp-alert__content">
                    <p className="sp-alert__title">Action needed</p>
                    <p className="sp-alert__body">
                      This share link expires in 24 hours. Create a new link to keep access.
                    </p>
                  </div>
                </div>
                <div className="sp-alert sp-alert--inverse" role="status">
                  <svg
                    className="sp-alert__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 3.5l1.9 5.2 5.2 1.9-5.2 1.9L12 17.7l-1.9-5.2L4.9 10.6l5.2-1.9L12 3.5Z" />
                    <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
                  </svg>
                  <div className="sp-alert__content">
                    <p className="sp-alert__title">New model available</p>
                    <p className="sp-alert__body">Siphon deep now handles longer documents. Switch any time.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Tabs</h3>
                <p>Pill tablist with a solid active tab. Arrow keys move between tabs.</p>
              </div>
              <div className="ds-demo">
                <TabsDemo />
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Dialog</h3>
                <p>
                  Native <code>&lt;dialog&gt;</code> with a soft backdrop. Escape closes it.
                </p>
              </div>
              <div className="ds-demo">
                <DialogDemo />
              </div>
            </div>

            <div className="ds-group">
              <div className="ds-group__head">
                <h3 className="sp-text-subheading">Loading states</h3>
                <p>Skeleton blocks use the 2 s shimmer and hold a flat fill under reduced motion.</p>
              </div>
              <div className="ds-demo">
                <div className="ds-grid ds-grid--2" style={{ marginBottom: 0 }}>
                  <div className="sp-card ds-skeleton-card" aria-hidden="true">
                    <div className="ds-skeleton-head">
                      <div className="sp-skeleton sp-skeleton--circle" style={{ width: '2.5rem' }} />
                      <div className="sp-skeleton sp-skeleton--text" style={{ flex: 1 }} />
                    </div>
                    <div className="sp-skeleton sp-skeleton--text" style={{ width: '92%' }} />
                    <div className="sp-skeleton sp-skeleton--text" style={{ width: '78%' }} />
                    <div className="sp-skeleton sp-skeleton--block" style={{ height: '5rem' }} />
                  </div>
                  <div className="sp-card ds-skeleton-card">
                    <p className="sp-text-caption sp-text-tertiary" style={{ margin: 0 }}>
                      Skeleton primitives
                    </p>
                    <div className="sp-skeleton sp-skeleton--text" style={{ width: '85%' }} />
                    <div className="sp-skeleton sp-skeleton--text" style={{ width: '60%' }} />
                    <div className="sp-skeleton sp-skeleton--block" style={{ height: '4rem' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== ASSETS ============================== */}
        <section className="ds-section" id="assets">
          <div className="sp-container">
            <div className="ds-section__head">
              <p className="sp-eyebrow sp-text-tertiary">Assets</p>
              <h2>Brand asset index</h2>
              <p>
                Everything in the kit, ready to drop in. Link directly to the SVG and PNG folders. Never redraw,
                re-space or recolor the logo.
              </p>
            </div>

            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th scope="col">Folder</th>
                    <th scope="col">Contents</th>
                  </tr>
                </thead>
                <tbody>
                  {designSystemData.assetIndex.map((row) => (
                    <tr key={row.folder}>
                      <td>
                        <code>{row.folder}</code>
                      </td>
                      <td>{row.contents}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ds-subhead">
              <h3 className="sp-text-subheading">Quick start</h3>
              <p>Import order matters: fonts, tokens, base, motion, components.</p>
            </div>
            <div className="ds-snippets">
              <pre>
                <code>{`<link rel="stylesheet" href="06_Fonts/fonts.css">
<link rel="stylesheet" href="08_Design_System/tokens.css">
<link rel="stylesheet" href="08_Design_System/base.css">
<link rel="stylesheet" href="08_Design_System/motion.css">
<link rel="stylesheet" href="08_Design_System/components.css">`}</code>
              </pre>
              <pre>
                <code>{`<!-- 03_Favicon/head-snippet.html -->
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">`}</code>
              </pre>
            </div>
          </div>
        </section>
      </main>

      <footer className="ds-footer">
        <div className="sp-container ds-footer__inner">
          <img
            className="ds-theme-mark"
            src="/01_Logo/SVG/siphon-lockup-horizontal-black.svg"
            alt="Siphon"
            width={842}
            height={248}
          />
          <p>
            Siphon Design System · Version 1.0 · December 2026 · Based on{' '}
            <a href="/Siphon_Brand_Guidelines.pdf">Siphon Brand Guidelines 1.0</a>
          </p>
        </div>
      </footer>
    </>
  );
}
