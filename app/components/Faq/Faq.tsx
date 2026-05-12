'use client';

import { useState } from 'react';
import { Plus, Minus } from '../Icons';
import styles from './Faq.module.css';

const FAQS = [
  {
    q: 'What does a typical day at Tribe look like?',
    a: 'There is no template. Mornings often begin with breakfast on your terrace, a guided walk, or a quiet hour by the water. Afternoons unfold around chef-led tastings, in-villa spa, or a cultural workshop. Evenings are reserved for ceremony, fire, and conversation. Your concierge will draft a private rhythm before arrival, which you can rewrite at any moment.',
  },
  {
    q: 'How is Tribe different from a traditional luxury resort?',
    a: 'Most resorts deliver service. Tribe delivers belonging. Our experiences are co-created with local elders, artisans, and chefs — not staged for guests, but extended to them. The architecture, food, and ceremonies are rooted in place. Luxury here is measured in honesty, not theatrics.',
  },
  {
    q: 'Are the cultural experiences appropriate for all guests?',
    a: 'Yes. Each experience is curated with cultural sensitivity and educational depth. Our team briefs every guest in advance on context, etiquette, and intention. Participation is always invited, never expected, and our hosts move at the pace each guest is comfortable with.',
  },
  {
    q: 'How private are the villas?',
    a: 'Each of our 26 villas is a fully standalone structure, set within its own envelope of indigenous landscape. Sightlines are never shared between villas. Service is choreographed to be invisible — your villa attends to itself between your moments of presence.',
  },
  {
    q: 'What is your cancellation and rescheduling policy?',
    a: 'Reservations cancelled 60 or more days before arrival receive a full refund less a 5% administrative fee. Within 60 days, deposits are held as credit, redeemable on a future stay within 18 months. Force majeure circumstances are handled with full flexibility on a case-by-case basis.',
  },
  {
    q: 'Do you accommodate dietary requirements and allergies?',
    a: 'Comprehensively. Our chefs adapt every menu to your preferences, intolerances, and ethical choices, with advance notice of dietary needs collected during the pre-arrival consultation. Plant-forward, halal, kosher, gluten-free, and allergen-specific menus are all routine.',
  },
  {
    q: 'Is Tribe family-friendly, or designed for adults only?',
    a: 'Both. Our Signature Stay and Premium Escape welcome guests of all ages, with bespoke experiences for younger travellers. Our Exclusive Private Retreat villas offer the option to be configured as fully adult-only environments for those seeking deeper quiet.',
  },
  {
    q: 'How do I get there, and is transfer included?',
    a: 'Tribe is reachable via private charter, scheduled regional flights, or a scenic two-hour drive from the nearest international airport. Transfers are included with all Premium Escape and Exclusive Private Retreat packages. For Signature Stays, our concierge will arrange transport at preferred partner rates.',
  },
] as const;

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const toggle = (i: number) => setOpenIdx(openIdx === i ? null : i);

  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-heading">
      <div className={`container ${styles.layout}`}>
        <div className={styles.aside}>
          <h2 id="faq-heading" className={styles.heading} data-reveal data-reveal-delay="1">
            Considered <em>answers</em> for considered guests.
          </h2>
          <p className={styles.lead} data-reveal data-reveal-delay="2">
            Eight things our guests typically want to know before arriving.
            Anything else, our concierge is one message away.
          </p>
        </div>

        <ul className={styles.list}>
          {FAQS.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <li key={item.q} className={`${styles.row} ${isOpen ? styles.rowOpen : ''}`}>
                <button
                  type="button"
                  className={styles.q}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-button-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span className={styles.qIdx}>0{i + 1}</span>
                  <span className={styles.qText}>{item.q}</span>
                  <span className={styles.qIcon} aria-hidden="true">
                    {isOpen ? <Minus width={16} height={16} /> : <Plus width={16} height={16} />}
                  </span>
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  className={styles.panel}
                  hidden={!isOpen}
                >
                  <p>{item.a}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
