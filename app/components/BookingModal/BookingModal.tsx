'use client';

import { useEffect, useRef, useState } from 'react';
import { useBooking } from '../BookingProvider';
import { Close, ArrowUpRight, Check } from '../Icons';
import styles from './BookingModal.module.css';

const PACKAGES = [
  'Signature Stay',
  'Premium Escape',
  'Exclusive Private Retreat',
  'Waitlist',
] as const;

export default function BookingModal() {
  const { isOpen, preset, close } = useBooking();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const firstFieldRef = useRef<HTMLInputElement | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [pkg, setPkg] = useState<string>(PACKAGES[1]);

  useEffect(() => {
    if (isOpen) {
      if (preset && (PACKAGES as readonly string[]).includes(preset)) {
        setPkg(preset);
      }
      document.body.style.overflow = 'hidden';
      setTimeout(() => firstFieldRef.current?.focus(), 60);
    } else {
      document.body.style.overflow = '';
      setSubmitted(false);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, preset]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, close]);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div
      className={`${styles.root} ${isOpen ? styles.open : ''}`}
      aria-hidden={!isOpen}
    >
      <button
        type="button"
        className={styles.scrim}
        aria-label="Close booking"
        onClick={close}
        tabIndex={isOpen ? 0 : -1}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-title"
        className={styles.dialog}
      >
        <div className={styles.dialogInner}>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close"
            onClick={close}
          >
            <Close width={18} height={18} />
          </button>

          {!submitted ? (
            <>
              <header className={styles.head}>
                <span className="eyebrow eyebrow--gold">Reservation enquiry</span>
                <h2 id="book-title" className={styles.title}>
                  Begin your <em>Tribe</em> story.
                </h2>
                <p className={styles.lede}>
                  We accept by reservation only. Share a few details and your
                  concierge will reply within 12 hours, in your time zone.
                </p>
              </header>

              <form className={styles.form} onSubmit={onSubmit} noValidate>
                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>First name</span>
                    <input
                      ref={firstFieldRef}
                      name="first"
                      required
                      autoComplete="given-name"
                      className={styles.input}
                      placeholder="Amara"
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Last name</span>
                    <input
                      name="last"
                      required
                      autoComplete="family-name"
                      className={styles.input}
                      placeholder="Okafor"
                    />
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    autoComplete="email"
                    className={styles.input}
                    placeholder="amara@example.com"
                  />
                </label>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>Arrival</span>
                    <input
                      type="date"
                      name="arrival"
                      min={today}
                      className={styles.input}
                    />
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Departure</span>
                    <input
                      type="date"
                      name="departure"
                      min={today}
                      className={styles.input}
                    />
                  </label>
                </div>

                <div className={styles.row}>
                  <label className={styles.field}>
                    <span className={styles.label}>Guests</span>
                    <select
                      name="guests"
                      defaultValue="2"
                      className={styles.select}
                    >
                      {Array.from({ length: 8 }).map((_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1} {i === 0 ? 'guest' : 'guests'}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Package</span>
                    <select
                      name="package"
                      value={pkg}
                      onChange={(e) => setPkg(e.target.value)}
                      className={styles.select}
                    >
                      {PACKAGES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className={styles.field}>
                  <span className={styles.label}>Anything we should know?</span>
                  <textarea
                    name="notes"
                    rows={3}
                    className={styles.textarea}
                    placeholder="Anniversary, dietary needs, accessibility, dream itinerary…"
                  />
                </label>

                <div className={styles.summary} aria-hidden="true">
                  <div className={styles.summaryRow}>
                    <span>Selected package</span>
                    <strong>{pkg}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Response window</span>
                    <strong>Within 12 hours</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>Reservation type</span>
                    <strong>Concierge-led</strong>
                  </div>
                </div>

                <div className={styles.actions}>
                  <button type="button" className={styles.cancel} onClick={close}>
                    Cancel
                  </button>
                  <button type="submit" className={styles.submit}>
                    <span>Submit Enquiry</span>
                    <ArrowUpRight width={16} height={16} />
                  </button>
                </div>

                <p className={styles.foot}>
                  By submitting you agree to our hospitality privacy policy. We
                  never share guest information.
                </p>
              </form>
            </>
          ) : (
            <div className={styles.success} role="status" aria-live="polite">
              <span className={styles.successCheck}>
                <Check width={28} height={28} />
              </span>
              <h2 className={styles.title}>
                Your enquiry is <em>received.</em>
              </h2>
              <p className={styles.lede}>
                A member of the Tribe concierge team will write to you within 12
                hours. In the meantime, we&rsquo;ve held a tentative slot for{' '}
                <strong>{pkg}</strong>. Welcome ahead of time.
              </p>
              <button type="button" className={styles.submit} onClick={close}>
                <span>Close</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
