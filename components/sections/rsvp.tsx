'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { easing } from '@/lib/tokens';

const AUDIENCES = [
  { v: 'state-government',  en: 'State Government',  bn: 'রাজ্য সরকার' },
  { v: 'union-ministry',    en: 'Union Ministry / IndiaAI Mission', bn: 'কেন্দ্রীয় মন্ত্রণালয়' },
  { v: 'academic',          en: 'Academic Partner',  bn: 'শিক্ষায়তনিক অংশীদার' },
  { v: 'industry',          en: 'Industry',          bn: 'শিল্প' },
  { v: 'philanthropy',      en: 'Philanthropy / Foundation', bn: 'দাতব্য সংস্থা' },
  { v: 'press',             en: 'Press',             bn: 'সংবাদমাধ্যম' },
  { v: 'civil-society',     en: 'Civil Society / Public', bn: 'নাগরিক সমাজ' },
];

/** Map persona-router rsvpAudience strings to the audience select values */
const PERSONA_TO_AUDIENCE: Record<string, string> = {
  'State Government': 'state-government',
  'Union Ministry':   'union-ministry',
  'Academic Partner': 'academic',
  'Industry':         'industry',
  'Philanthropy':     'philanthropy',
  'Press':            'press',
  'Public':           'civil-society',
};

export function Rsvp() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [defaultAudience, setDefaultAudience] = useState<string>('');

  // Read persona from sessionStorage so Persona Router routes to a pre-filled form
  useEffect(() => {
    try {
      const p = sessionStorage.getItem('coe.persona');
      if (p && PERSONA_TO_AUDIENCE[p]) setDefaultAudience(PERSONA_TO_AUDIENCE[p]);
    } catch {}
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const fd = new FormData(e.currentTarget);
    const name        = String(fd.get('name') ?? '');
    const institution = String(fd.get('institution') ?? '');
    const email       = String(fd.get('email') ?? '');
    const mobile      = String(fd.get('mobile') ?? '');
    const audienceV   = String(fd.get('audience') ?? '');
    const note        = String(fd.get('note') ?? '');
    const audienceLabel = AUDIENCES.find((a) => a.v === audienceV)?.en ?? audienceV;

    // Open the user's email client with the RSVP pre-filled — works without backend
    const subject = `RSVP · ${name} · ${institution}`;
    const body =
      `Name: ${name}\n` +
      `Institution: ${institution}\n` +
      `Email: ${email}\n` +
      (mobile ? `Mobile: ${mobile}\n` : '') +
      `Audience: ${audienceLabel}\n\n` +
      (note ? `Note:\n${note}\n\n` : '') +
      `— Sent from the SARGVISION AI CoE inauguration site\n`;
    const mailto =
      `mailto:rsvp@sargvision.ai?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    try { window.location.href = mailto; } catch {}

    // Optional — POST to /api/rsvp if a route exists. Silently no-op if not.
    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, institution, email, mobile, audience: audienceV, note }),
      });
    } catch {
      // No backend yet — mailto handles it
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  return (
    <section
      id="rsvp"
      className="relative w-full bg-[color:var(--color-maroon-900)] text-[color:var(--color-paper)] py-20 md:py-28 overflow-hidden"
      aria-labelledby="rsvp-heading"
    >
      {/* Saffron rule band */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[color:var(--color-saffron-700)]" aria-hidden />

      <div className="mx-auto max-w-[1180px] px-6 md:px-12 lg:px-16">
        <div
          className="kicker mb-10"
          style={{ color: 'var(--color-saffron-500)' }}
        >
          Respond · উত্তর দিন
        </div>

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-16 lg:gap-24 items-start">
          <div className="lg:sticky lg:top-32">
            <h2
              id="rsvp-heading"
              className="flex flex-col gap-4 m-0 font-semibold text-[color:var(--color-paper)] leading-[1.05]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              <span className="text-4xl md:text-6xl tracking-[-0.012em]">
                We would be grateful for the courtesy of a reply.
              </span>
              <span
                lang="bn"
                className="text-2xl md:text-3xl text-[color:var(--color-saffron-500)] leading-[1.2]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                আপনার উত্তরের জন্য আমরা কৃতজ্ঞ থাকব।
              </span>
            </h2>
            <p
              className="mt-10 text-lg leading-[1.55] text-[color:var(--color-ink-200)] max-w-[48ch] italic"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              The response inbox is monitored by the Founder's Office. Confirmations are sent within
              forty-eight hours, with hotel-block instructions, accreditation details, and a copy of the
              Detailed Project Report.
            </p>
          </div>

          {/* Form */}
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, ease: easing.cinematic }}
              className="border-l-2 border-[color:var(--color-saffron-700)] pl-8 py-4"
            >
              <h3
                className="text-3xl md:text-4xl font-semibold leading-tight m-0 text-[color:var(--color-paper)]"
                style={{ fontFamily: 'var(--font-spectral)' }}
              >
                Thank you.
              </h3>
              <p
                lang="bn"
                className="mt-2 text-xl text-[color:var(--color-saffron-500)]"
                style={{ fontFamily: 'var(--font-noto-bengali)' }}
              >
                ধন্যবাদ।
              </p>
              <p
                className="mt-6 text-lg leading-[1.6] text-[color:var(--color-ink-200)] max-w-[52ch]"
                style={{ fontFamily: 'var(--font-source-serif)' }}
              >
                Your response has been received. A confirmation, accreditation details, and an embargoed
                copy of the Detailed Project Report will reach you within forty-eight hours.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-7" noValidate>
              <Field label="Full name" labelBn="পূর্ণ নাম" name="name" required />
              <Field label="Institution" labelBn="প্রতিষ্ঠান" name="institution" required />
              <Field label="Email" labelBn="ইমেল" name="email" type="email" required />
              <Field label="Mobile (optional)" labelBn="মোবাইল (ঐচ্ছিক)" name="mobile" type="tel" />

              <div>
                <Label en="Reading audience" bn="পরিচয়" />
                <select
                  key={defaultAudience /* re-mount to pick up the prefill */}
                  name="audience"
                  required
                  defaultValue={defaultAudience}
                  className="mt-2 w-full bg-transparent border-b border-[color:var(--color-ink-200)] focus:border-[color:var(--color-saffron-700)] text-lg py-3 text-[color:var(--color-paper)] focus:outline-none transition-colors"
                  style={{ fontFamily: 'var(--font-source-serif)' }}
                >
                  <option value="" disabled className="bg-[color:var(--color-maroon-900)]">
                    Select audience…
                  </option>
                  {AUDIENCES.map((a) => (
                    <option key={a.v} value={a.v} className="bg-[color:var(--color-maroon-900)]">
                      {a.en} · {a.bn}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label en="Note to the Founder's Office (optional)" bn="মন্তব্য (ঐচ্ছিক)" />
                <textarea
                  name="note"
                  rows={4}
                  className="mt-2 w-full bg-transparent border border-[color:var(--color-ink-200)] focus:border-[color:var(--color-saffron-700)] text-lg p-4 text-[color:var(--color-paper)] focus:outline-none transition-colors resize-none"
                  style={{ fontFamily: 'var(--font-source-serif)' }}
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-4 bg-[color:var(--color-saffron-900)] hover:bg-[color:var(--color-saffron-700)] disabled:opacity-60 text-[color:var(--color-paper)] px-8 py-4 text-lg font-medium transition-colors"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {submitting ? 'Sending…' : 'Send response'}
                  <span aria-hidden>→</span>
                </button>
                <p
                  className="mt-4 text-xs uppercase tracking-[0.18em] text-[color:var(--color-ink-400)]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Or write directly to rsvp@sargvision.ai
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Label({ en, bn }: { en: string; bn: string }) {
  return (
    <span className="flex items-baseline gap-3">
      <span
        className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-saffron-500)]"
        style={{ fontFamily: 'var(--font-inter)' }}
      >
        {en}
      </span>
      <span lang="bn" className="text-sm text-[color:var(--color-ink-200)]" style={{ fontFamily: 'var(--font-noto-bengali)' }}>
        {bn}
      </span>
    </span>
  );
}

function Field({
  label,
  labelBn,
  name,
  type = 'text',
  required,
}: {
  label: string;
  labelBn: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <Label en={label} bn={labelBn} />
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full bg-transparent border-b border-[color:var(--color-ink-200)] focus:border-[color:var(--color-saffron-700)] text-lg py-3 text-[color:var(--color-paper)] focus:outline-none transition-colors"
        style={{ fontFamily: 'var(--font-source-serif)' }}
      />
    </div>
  );
}
