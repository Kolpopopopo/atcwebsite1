import CountUp from '../components/CountUp';
import ScrollReveal from '../components/ScrollReveal';

const stats = [
  { value: 15, suffix: '+', label: 'Years of Excellence' },
  { value: 500, suffix: '+', label: 'Students Enrolled' },
  { value: 98, suffix: '%', label: 'Pass Rate' },
  { value: 50, suffix: '+', label: 'Expert Faculty' },
];

export default function StatsSection() {
  return (
    <section className="bg-off-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)] cv-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ScrollReveal className="max-w-[720px] mx-auto text-center mb-12" stagger={120}>
          <div className="mb-4">
            <span className="text-xs uppercase tracking-[0.2em] text-sky-aqua font-medium">
              Performance at a glance
            </span>
          </div>
          <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-4">
            The statistics behind every success story
          </h2>
          <p className="text-text-secondary leading-relaxed">
            Real outcomes powered by expert faculty, modern facilities, and focused exam preparation.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.12}>
              <div className="bg-white border border-[rgba(0,119,182,0.15)] rounded-[1.5rem] p-8 h-full shadow-sm hover:shadow-card-hover transition-shadow duration-300">
                <div className="text-[2.75rem] font-display font-semibold text-bright-teal-blue leading-tight">
                  <CountUp end={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
