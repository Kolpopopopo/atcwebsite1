import ScrollReveal from '../components/ScrollReveal';

const partners = [
  'Cambridge Assessment English',
  'IDP Education',
  'ETS',
  'Pearson',
  'Paragon Testing',
  'BestBrain Academy',
  'British Council',
  'GMAC',
];

export default function TrustedBySection() {
  return (
    <section className="bg-white py-16 md:py-20 overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <p className="text-xs font-medium uppercase tracking-[0.15em] text-bright-teal-blue text-center mb-8">
            Trusted by Leading Institutions
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="relative w-full overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...partners, ...partners].map((partner, i) => (
                <span key={i} className="inline-flex items-center mx-6 md:mx-8">
                  <span
                    className={`font-display text-lg md:text-xl tracking-tight ${
                      partner === 'BestBrain Academy'
                        ? 'text-bright-teal-blue font-semibold'
                        : 'text-text-secondary/40'
                    }`}
                  >
                    {partner}
                  </span>
                  <span className="w-1 h-1 rounded-full bg-[rgba(0,119,182,0.15)] ml-6 md:ml-8" />
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
