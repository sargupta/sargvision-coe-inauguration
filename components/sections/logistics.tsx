'use client';

import { BilingualHeading } from '@/components/ui/bilingual-heading';
import { RouteDiagram } from '@/components/ui/visual-companions';
import { Plane, TrainFront, Hotel, Mail } from 'lucide-react';

const ROUTES = [
  {
    icon: Plane,
    en: 'By Air — Bagdogra (IXB)',
    bn: 'বিমানপথ — বাগডোগরা',
    body: 'Direct flights from Delhi, Kolkata, Mumbai, Bangalore, Hyderabad, Chennai, and Guwahati. The Centre is a forty-minute drive from Bagdogra.',
  },
  {
    icon: TrainFront,
    en: 'By Rail — New Jalpaiguri (NJP)',
    bn: 'রেলপথ — নিউ জলপাইগুড়ি',
    body: 'New Jalpaiguri is one of Eastern India\'s principal rail junctions, with direct connections from Kolkata, Patna, Guwahati, and New Delhi. Twenty minutes by road from the Centre.',
  },
  {
    icon: Hotel,
    en: 'Accommodation',
    bn: 'আবাসন',
    body: 'A recommended-hotels block is held at three institutional rates around the Centre and around Sevoke Road. Booking instructions accompany the RSVP confirmation.',
  },
  {
    icon: Mail,
    en: 'Travel Desk',
    bn: 'ভ্রমণ-ডেস্ক',
    body: 'For visa letters, group travel coordination, or accessibility requirements, write to travel@sargvision.ai. Responses within forty-eight hours.',
  },
];

export function Logistics() {
  return (
    <section
      id="logistics"
      className="relative w-full bg-[color:var(--color-paper)] py-20 md:py-28"
      aria-labelledby="logistics-heading"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        <div className="kicker mb-10">Getting to Siliguri · শিলিগুড়িতে আসা</div>

        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
          <BilingualHeading
            id="logistics-heading"
            en="Plain logistics for an institutional day."
            bn="একটি প্রাতিষ্ঠানিক দিনের সাধারণ ব্যবস্থা।"
            size="section"
            className="max-w-[28ch]"
          />
          <RouteDiagram />
        </div>

        <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-x-16 gap-y-16">
          {ROUTES.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.en} className="grid grid-cols-[auto_1fr] gap-6 items-start">
                <span className="mt-1 inline-flex items-center justify-center w-12 h-12 border border-[color:var(--color-saffron-700)] text-[color:var(--color-saffron-900)]">
                  <Icon strokeWidth={1.4} className="w-5 h-5" aria-hidden />
                </span>
                <div>
                  <h3
                    className="text-xl md:text-2xl font-semibold text-[color:var(--color-maroon-900)] leading-tight m-0"
                    style={{ fontFamily: 'var(--font-spectral)' }}
                  >
                    {r.en}
                  </h3>
                  <p
                    lang="bn"
                    className="mt-1 text-base text-[color:var(--color-maroon-700)]"
                    style={{ fontFamily: 'var(--font-noto-bengali)' }}
                  >
                    {r.bn}
                  </p>
                  <p
                    className="mt-3 text-base leading-[1.6] text-[color:var(--color-ink-900)] max-w-[52ch]"
                    style={{ fontFamily: 'var(--font-source-serif)' }}
                  >
                    {r.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
