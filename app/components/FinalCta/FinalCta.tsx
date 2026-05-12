'use client';

import Image from 'next/image';
import { useBooking } from '../BookingProvider';
import { ArrowUpRight } from '../Icons';
import styles from './FinalCta.module.css';

export default function FinalCta() {
  const { open } = useBooking();
  return (
    <section id="cta" className={styles.section} aria-labelledby="cta-heading">
      <div className={styles.bg}>
        <Image
          src="/cta/final-cta-beach.png"
          alt=""
          fill
          sizes="100vw"
          className={styles.bgImage}
        />
        <div className={styles.veil} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <h2 id="cta-heading" className={styles.heading} data-reveal data-reveal-delay="1">
          <span>Your escape</span>
          <span className={styles.italic}>starts here.</span>
        </h2>
        <p className={styles.sub} data-reveal data-reveal-delay="2">
          Limited villas remain for the 2026 season. Reserve a stay, or join the
          waitlist for our exclusive private retreat windows.
        </p>
        <div className={styles.actions} data-reveal data-reveal-delay="3">
          <button type="button" className={styles.primary} onClick={() => open()}>
            <span>Reserve Your Experience</span>
            <ArrowUpRight width={18} height={18} />
          </button>
          <button
            type="button"
            className={styles.secondary}
            onClick={() => open('Waitlist')}
          >
            Join the Waitlist
          </button>
        </div>
        <p className={styles.note} data-reveal data-reveal-delay="4">
          <span className={styles.noteDot} aria-hidden="true" />
          Limited Availability — Currently 14 villas across 2026 season
        </p>
      </div>
    </section>
  );
}
