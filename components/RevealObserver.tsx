'use client';

import { useEffect } from 'react';

export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!('IntersectionObserver' in window) || reveals.length === 0) return;

    reveals.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const group = Array.from(parent.children).filter((child) => child.hasAttribute('data-reveal'));
      const delay = Math.min(Math.max(group.indexOf(el), 0), 5) * 70;
      el.style.setProperty('--pt-reveal-delay', `${delay}ms`);
    });

    root.classList.add('pt-motion');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.classList.remove('pt-motion');
    };
  }, []);

  return null;
}
