'use client';

import { useEffect, useState } from 'react';

interface ThemeToggleProps {
  showLabel?: boolean;
  className?: string;
}

export function ThemeToggle({ showLabel = false, className = '' }: ThemeToggleProps) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const sync = () => {
      const attr = root.getAttribute('data-theme');
      setDark(attr ? attr === 'dark' : media.matches);
    };

    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const handleToggle = () => {
    const nextDark = !dark;
    document.documentElement.setAttribute('data-theme', nextDark ? 'dark' : 'light');
    setDark(nextDark);
  };

  return (
    <button
      className={`sp-btn sp-btn--ghost sp-btn--sm ${showLabel ? '' : 'sp-btn--icon'} ${className}`.trim()}
      id="theme-toggle"
      type="button"
      onClick={handleToggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 3.5a8.5 8.5 0 0 0 0 17z" fill="currentColor" stroke="none" />
      </svg>
      {showLabel ? <span id="theme-label">{dark ? 'Light' : 'Dark'}</span> : null}
    </button>
  );
}
