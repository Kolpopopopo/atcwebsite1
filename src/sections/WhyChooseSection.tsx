import ScrollReveal from '../components/ScrollReveal';

const pillars = [
  {
    number: '01',
    title: 'Exam Excellence',
    description: 'Proven track record of high pass rates and exceptional student scores across all exam types.',
  },
  {
    number: '02',
    title: 'Certified Instructors',
    description: 'All lecturers are officially certified and trained by exam governing bodies.',
  },
  {
    number: '03',
    title: 'Silent Environment',
    description: 'Soundproof testing rooms engineered for total focus and zero distractions.',
  },
  {
    number: '04',
    title: 'Dedicated Support',
    description: 'End-to-end support from registration to results — we never leave you guessing.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-4">
              Why Algebra Testing Center?
            </h2>
            <p className="text-text-secondary max-w-[500px] mx-auto leading-relaxed">
              Four pillars that define our commitment to your success.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.number} delay={i * 0.1}>
              <div className="bg-light-blue-tint rounded-card p-8 relative overflow-hidden h-full border-l-[3px] border-bright-teal-blue">
                <span className="font-mono text-[3rem] font-medium text-bright-teal-blue/20 leading-none block mb-3">
                  {pillar.number}
                </span>
                <h3 className="font-display font-semibold text-lg text-text-dark mb-2 tracking-[-0.01em]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
