'use client';

import { useEffect, useState } from 'react';
import { ChevronUp, WhatsApp } from '../Icons';
import styles from './FloatingButtons.module.css';

const WA_NUMBER = '15555550123';
const WA_MESSAGE = encodeURIComponent(
  "Hello Tribe Resort — I'd like to enquire about a stay.",
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 800);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className={styles.stack}>
      <button
        type="button"
        className={`${styles.top} ${showTop ? styles.topVisible : ''}`}
        aria-label="Scroll to top"
        onClick={() =>
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      >
        <ChevronUp width={18} height={18} />
      </button>

      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.wa}
        aria-label="Chat with Tribe concierge on WhatsApp"
      >
        <span className={styles.waPing} aria-hidden="true" />
        <span className={styles.waIcon}>
          <WhatsApp width={22} height={22} />
        </span>
        <span className={styles.waLabel}>
          <span className={styles.waLabelTitle}>Chat with Concierge</span>
          <span className={styles.waLabelSub}>Avg reply · 4 minutes</span>
        </span>
      </a>
    </div>
  );
}
