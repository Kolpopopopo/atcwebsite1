import ScrollReveal from '../components/ScrollReveal';

const lecturePricing = [
  { exam: 'IELTS', price: '₦25,000 - ₦60,000', duration: '4-8 weeks', includes: 'Materials, mock tests, speaking practice' },
  { exam: 'PTE', price: '₦25,000 - ₦50,000', duration: '3-6 weeks', includes: 'Computer training, AI mock tests' },
  { exam: 'CELPIP', price: '₦25,000 - ₦50,000', duration: '3-6 weeks', includes: 'Canadian focus, all modules' },
  { exam: 'TOEFL', price: '₦30,000 - ₦50,000', duration: '4-6 weeks', includes: 'Academic strategies, practice exams' },
  { exam: 'GRE', price: '₦50,000 - ₦120,000', duration: '6-10 weeks', includes: 'Verbal, Quant, AWA, full mocks' },
];

const registrationFees = [
  'IELTS Registration: Official fee + ₦5,000 service charge',
  'PTE Registration: Official fee + ₦5,000 service charge',
  'CELPIP Registration: Official fee + ₦5,000 service charge',
  'TOEFL Registration: Official fee + ₦5,000 service charge',
  'GRE Registration: Official fee + ₦5,000 service charge',
];

const mockPackages = [
  { package: 'Single Mock Test', price: '₦5,000' },
  { package: '5 Mock Tests Bundle', price: '₦20,000' },
  { package: '10 Mock Tests Bundle', price: '₦35,000' },
  { package: 'Unlimited Mock Tests (3 months)', price: '₦50,000' },
];

const tutoring = [
  { format: 'One-on-One', price: '₦15,000 per hour' },
  { format: 'Pair Tutoring', price: '₦10,000 per person per hour' },
  { format: 'Group of 3-5', price: '₦8,000 per person per hour' },
];

export default function Pricing() {
  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="bg-deep-twilight py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-light-cyan tracking-[-0.02em] mb-4">
            Pricing
          </h1>
          <p className="text-frosted-blue/60 max-w-[600px] mx-auto leading-relaxed">
            Transparent pricing for all our services.
          </p>
        </div>
      </section>

      {/* Lecture Pricing */}
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl text-text-dark tracking-[-0.02em] mb-6">
              Lecture Program Pricing
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse">
                <thead>
                  <tr className="bg-bright-teal-blue text-white">
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Exam</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Price Range</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Duration</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Includes</th>
                  </tr>
                </thead>
                <tbody>
                  {lecturePricing.map((row, i) => (
                    <tr key={row.exam} className={i % 2 === 0 ? 'bg-white' : 'bg-light-blue-tint'}>
                      <td className="px-4 py-3 text-sm font-medium text-text-dark">{row.exam}</td>
                      <td className="px-4 py-3 text-sm font-mono text-bright-teal-blue">{row.price}</td>
                      <td className="px-4 py-3 text-sm text-text-secondary">{row.duration}</td>
                      <td className="px-4 py-3 text-sm text-text-secondary">{row.includes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Registration Fees */}
      <section className="bg-off-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl text-text-dark tracking-[-0.02em] mb-6">
              Registration Service Fees
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="bg-white border border-[rgba(0,119,182,0.15)] rounded-card p-6">
              <ul className="space-y-3">
                {registrationFees.map((fee) => (
                  <li key={fee} className="flex items-center gap-3 text-sm text-text-secondary">
                    <span className="w-2 h-2 rounded-full bg-bright-teal-blue shrink-0" />
                    {fee}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mock Exam Packages */}
      <section className="bg-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl text-text-dark tracking-[-0.02em] mb-6">
              Mock Exam Packages
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse">
                <thead>
                  <tr className="bg-bright-teal-blue text-white">
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Package</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPackages.map((row, i) => (
                    <tr key={row.package} className={i % 2 === 0 ? 'bg-white' : 'bg-light-blue-tint'}>
                      <td className="px-4 py-3 text-sm text-text-dark">{row.package}</td>
                      <td className="px-4 py-3 text-sm font-mono text-bright-teal-blue">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Private Tutoring */}
      <section className="bg-off-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl text-text-dark tracking-[-0.02em] mb-6">
              Private Tutoring
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] border-collapse">
                <thead>
                  <tr className="bg-bright-teal-blue text-white">
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Format</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {tutoring.map((row, i) => (
                    <tr key={row.format} className={i % 2 === 0 ? 'bg-white' : 'bg-light-blue-tint'}>
                      <td className="px-4 py-3 text-sm text-text-dark">{row.format}</td>
                      <td className="px-4 py-3 text-sm font-mono text-bright-teal-blue">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
