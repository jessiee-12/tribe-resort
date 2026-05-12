'use client';

import { useEffect } from 'react';

/**
 * Mounts a single IntersectionObserver that fades in elements
 * marked with [data-reveal]. Pure CSS does the animation; this only
 * toggles the `is-visible` class.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const supportsIO = 'IntersectionObserver' in window;
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');

    if (!supportsIO) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
