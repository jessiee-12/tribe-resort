'use client';

import { useEffect, useState } from 'react';
import { useBooking } from '../BookingProvider';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '#pricing', label: 'Stay' },
  { href: '#how-it-works', label: 'Experiences' },
  { href: '#showcase', label: 'Gallery' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#faq', label: 'FAQ' },
];

const SECTION_IDS = ['hero', 'how-it-works', 'showcase', 'testimonials', 'stats', 'pricing', 'faq'];

export default function Navbar() {
  const { open } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [active, setActive] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = SECTION_IDS
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5, 0.75, 1] },
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#hero"
          className={styles.brand}
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          aria-label="Tribe Resort — go to top"
        >
          <span className={styles.brandWord}>TRIBE</span>
          <span className={styles.brandTag}>RESORT</span>
        </a>

        <nav className={styles.nav} aria-label="Primary">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => {
              const id = link.href.replace('#', '');
              const isActive = active === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.ctaWrap}>
          <span className={styles.availability} aria-live="polite">
            <span className={styles.availabilityDot} aria-hidden="true" />
            <span>Limited availability · 2026</span>
          </span>
          <button
            type="button"
            className={styles.cta}
            onClick={() => open()}
          >
            <span>Book Now</span>
          </button>
          <button
            type="button"
            className={styles.burger}
            aria-expanded={drawerOpen}
            aria-controls="mobile-drawer"
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setDrawerOpen((v) => !v)}
          >
            <span className={`${styles.burgerLine} ${drawerOpen ? styles.burgerLineA : ''}`} />
            <span className={`${styles.burgerLine} ${drawerOpen ? styles.burgerLineB : ''}`} />
          </button>
        </div>
      </div>

      <div
        id="mobile-drawer"
        className={`${styles.drawer} ${drawerOpen ? styles.drawerOpen : ''}`}
        aria-hidden={!drawerOpen}
      >
        <ul className={styles.drawerList}>
          {NAV_LINKS.map((link, idx) => (
            <li key={link.href} style={{ transitionDelay: `${idx * 60}ms` }}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
              >
                <span className={styles.drawerIndex}>0{idx + 1}</span>
                <span className={styles.drawerLabel}>{link.label}</span>
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              className={styles.drawerCta}
              onClick={() => {
                setDrawerOpen(false);
                open();
              }}
            >
              Book Your Stay
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
