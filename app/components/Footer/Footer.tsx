import { Logomark, Instagram, Twitter, Linkedin } from '../Icons';
import NewsletterForm from './NewsletterForm';
import styles from './Footer.module.css';

const COLS = [
  {
    title: 'Stay',
    links: [
      { label: 'Signature Stay', href: '#pricing' },
      { label: 'Premium Escape', href: '#pricing' },
      { label: 'Private Retreat', href: '#pricing' },
      { label: 'Group Buy-out', href: '#cta' },
    ],
  },
  {
    title: 'Experiences',
    links: [
      { label: 'Cultural Evenings', href: '#how-it-works' },
      { label: 'Chef’s Table', href: '#features' },
      { label: 'Wellness', href: '#features' },
      { label: 'Excursions', href: '#features' },
    ],
  },
  {
    title: 'House',
    links: [
      { label: 'About', href: '#features' },
      { label: 'Sustainability', href: '#features' },
      { label: 'Press', href: '#trusted-by' },
      { label: 'Careers', href: '#cta' },
    ],
  },
] as const;

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <a href="#hero" className={styles.brand} aria-label="Tribe Resort">
            <Logomark className={styles.brandMark} />
            <span className={styles.brandWord}>TRIBE</span>
            <span className={styles.brandTag}>RESORT</span>
          </a>
          <p className={styles.brandLine}>
            <em>Where culture, luxury, and nature meet.</em> A private resort
            on the edge of an ancient coastline — open by reservation only.
          </p>

          <div className={styles.socials} aria-label="Tribe on social">
            <a href="#" aria-label="Instagram" className={styles.social}>
              <Instagram width={18} height={18} />
            </a>
            <a href="#" aria-label="X (formerly Twitter)" className={styles.social}>
              <Twitter width={18} height={18} />
            </a>
            <a href="#" aria-label="LinkedIn" className={styles.social}>
              <Linkedin width={18} height={18} />
            </a>
          </div>
        </div>

        {COLS.map((col) => (
          <nav key={col.title} aria-label={col.title} className={styles.col}>
            <h3 className={styles.colTitle}>{col.title}</h3>
            <ul className={styles.colList}>
              {col.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className={`${styles.col} ${styles.newsletterCol}`}>
          <h3 className={styles.colTitle}>Newsletter</h3>
          <p className={styles.newsletterText}>
            Quiet dispatches — new openings, limited windows, and occasional
            essays. Eight a year, no more.
          </p>
          <NewsletterForm />
          <p className={styles.disclaimer}>
            By subscribing you agree to our quiet correspondence policy.
          </p>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copy}>
          &copy; {new Date().getFullYear()} Tribe Resort &nbsp;·&nbsp; All rights reserved
        </p>
        <ul className={styles.legal}>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
          <li><a href="#">Press</a></li>
          <li><a href="#">Imprint</a></li>
        </ul>
        <p className={styles.crafted}>
          Designed and built with intention — Coastal Reserve, East Africa.
        </p>
      </div>
    </footer>
  );
}
