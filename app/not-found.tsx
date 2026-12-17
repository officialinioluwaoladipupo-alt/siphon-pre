import Link from 'next/link';

export default function NotFound() {
  return (
    <main
      className="sp-container"
      style={{ paddingBlock: 'clamp(4rem, 12vw, 8rem)', maxWidth: '42rem' }}
    >
      <p className="sp-eyebrow sp-text-tertiary">404 · Page not found</p>
      <h1 style={{ marginTop: 'var(--sp-space-4)', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
        This page does not exist.
      </h1>
      <p className="sp-text-secondary" style={{ marginTop: 'var(--sp-space-4)' }}>
        The Siphon pitch overview and design system are available below.
      </p>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--sp-space-3)',
          marginTop: 'var(--sp-space-6)'
        }}
      >
        <Link className="sp-btn sp-btn--primary" href="/">
          View pitch overview
        </Link>
        <Link className="sp-btn sp-btn--secondary" href="/design-system">
          View design system
        </Link>
      </div>
    </main>
  );
}
