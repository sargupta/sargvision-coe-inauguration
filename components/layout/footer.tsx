export function Footer() {
  return (
    <footer className="relative w-full bg-[color:var(--color-paper)] border-t border-[color:var(--color-ink-200)] pt-20 pb-12">
      <div className="mx-auto max-w-[1280px] px-6 md:px-12 lg:px-16">
        {/* Top — wordmark + bilingual descriptor */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 md:gap-16 pb-16 border-b border-[color:var(--color-ink-200)]">
          <div>
            <div
              className="text-2xl md:text-3xl font-semibold text-[color:var(--color-maroon-900)] tracking-[-0.012em]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              SARGVISION
            </div>
            <div
              className="mt-1 text-base italic text-[color:var(--color-ink-600)]"
              style={{ fontFamily: 'var(--font-spectral)' }}
            >
              AI Centre of Excellence · Eastern India
            </div>
            <div
              lang="bn"
              className="mt-3 text-base text-[color:var(--color-maroon-700)]"
              style={{ fontFamily: 'var(--font-noto-bengali)' }}
            >
              পূর্ব ভারতের জন্য কৃত্রিম বুদ্ধিমত্তা উৎকর্ষ কেন্দ্র
            </div>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 md:flex md:items-baseline gap-x-10 gap-y-3 text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
              {[
                ['Invitation', '#invitation'],
                ['Why Siliguri', '#why-siliguri'],
                ['Programme', '#programme'],
                ['Logistics', '#logistics'],
                ['RSVP', '#rsvp'],
                ['Press', '#press'],
                ['Garden', '#garden'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-[color:var(--color-ink-600)] hover:text-[color:var(--color-saffron-900)] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom — published-by + contact + meta */}
        <div className="pt-10 grid md:grid-cols-[2fr_1fr_1fr] gap-10 text-sm" style={{ fontFamily: 'var(--font-inter)' }}>
          <div className="text-[color:var(--color-ink-600)] max-w-[60ch] leading-[1.7]">
            Published by <strong className="text-[color:var(--color-maroon-900)] font-semibold">SARGVISION Intelligence Pvt. Ltd.</strong>{' '}
            · The inauguration of the Centre for Eastern India, in partnership with academic, industry,
            and civic stakeholders across West Bengal, Bihar, Jharkhand, Odisha, Assam, Sikkim, and the
            wider Northeast.
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-saffron-900)] mb-2">Contact</div>
            <ul className="space-y-1.5 text-[color:var(--color-ink-900)]">
              <li><a href="mailto:rsvp@sargvision.ai" className="hover:text-[color:var(--color-saffron-900)] transition-colors">rsvp@sargvision.ai</a></li>
              <li><a href="mailto:press@sargvision.ai" className="hover:text-[color:var(--color-saffron-900)] transition-colors">press@sargvision.ai</a></li>
              <li><a href="mailto:travel@sargvision.ai" className="hover:text-[color:var(--color-saffron-900)] transition-colors">travel@sargvision.ai</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[color:var(--color-saffron-900)] mb-2">Meta</div>
            <ul className="space-y-1.5 text-[color:var(--color-ink-900)]">
              <li>v1.0 · May 2026</li>
              <li>Siliguri · North Bengal</li>
              <li>21 June 2026</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
