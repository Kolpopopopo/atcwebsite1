import { Target, Eye, Heart } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const divisions = [
  {
    number: '01',
    title: 'Exam Registration Centre',
    items: [
      'Seamless booking for all major international exams',
      'Official partnerships with testing bodies',
      'Step-by-step application support',
      'Document verification and ID assistance',
    ],
  },
  {
    number: '02',
    title: 'Lecture & Training Academy',
    items: [
      'Certified instructors for each exam type',
      'Small class sizes (max 15 students)',
      'Computer-based learning labs',
      'Hybrid learning (online + onsite)',
      'Mock tests every weekend',
    ],
  },
  {
    number: '03',
    title: 'Testing Facilities',
    items: [
      'Soundproof, noise-cancelling exam rooms',
      'High-performance computers',
      'High-speed fibre internet + backup',
      '24/7 power supply (inverters + generators)',
      'CCTV monitoring for security',
      'Ergonomic seating, climate-controlled',
    ],
  },
];

export default function About() {
  return (
    <main className="pt-[72px]">
      {/* Welcome Section */}
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3">
              <ScrollReveal>
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-bright-teal-blue mb-4 block">
                  About Us
                </span>
                <h1 className="font-display font-bold text-[clamp(2rem,4vw,3.5rem)] text-text-dark tracking-[-0.02em] mb-3">
                  Welcome to Algebra Testing Center
                </h1>
                <p className="font-mono text-text-secondary mb-6 tracking-tight">
                  Precision • Preparation • Performance
                </p>
                <p className="text-text-dark leading-relaxed">
                  Algebra Testing Center is a premier international exam registration and lecture facility designed to support students, professionals, and migrants in achieving their target scores. We provide a world-class, distraction-free environment for CELPIP, PTE, IELTS, TOEFL, and GRE preparation and testing.
                </p>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-2">
              <ScrollReveal delay={0.2}>
                <img
                  src="/images/about-interior.jpg"
                  alt="Algebra Testing Center interior"
                  loading="lazy"
                  decoding="async"
                  className="w-full rounded-large shadow-lg object-cover aspect-[3/4]"
                />
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Core Divisions */}
      <section className="bg-off-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-4">
                Our Core Divisions
              </h2>
              <p className="text-text-secondary max-w-[560px] mx-auto leading-relaxed">
                Three integrated divisions working together to deliver excellence.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {divisions.map((div, i) => (
              <ScrollReveal key={div.number} delay={i * 0.1}>
                <div className="bg-white border border-[rgba(0,119,182,0.15)] rounded-card overflow-hidden h-full">
                  <div className="h-1 bg-gradient-to-r from-bright-teal-blue to-turquoise-surf" />
                  <div className="p-8">
                    <span className="font-mono text-[2.5rem] font-medium text-bright-teal-blue/15 leading-none block mb-3">
                      {div.number}
                    </span>
                    <h3 className="font-display font-semibold text-lg text-text-dark mb-4 tracking-[-0.01em]">
                      {div.title}
                    </h3>
                    <ul className="space-y-2">
                      {div.items.map((item) => (
                        <li key={item} className="text-sm text-text-secondary flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-bright-teal-blue mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ScrollReveal>
              <div className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-light-blue-tint flex items-center justify-center mx-auto mb-4">
                  <Target size={24} className="text-bright-teal-blue" />
                </div>
                <h3 className="font-display font-semibold text-lg text-text-dark mb-3">Mission</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  To empower individuals and organizations with world-class exam preparation, registration, and testing facilities that drive global opportunities and sustainable success.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-light-blue-tint flex items-center justify-center mx-auto mb-4">
                  <Eye size={24} className="text-bright-teal-blue" />
                </div>
                <h3 className="font-display font-semibold text-lg text-text-dark mb-3">Vision</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  To become Africa's leading exam registration and lecture centre, recognized globally for precision, integrity, and exceptional student outcomes.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="text-center p-6">
                <div className="w-12 h-12 rounded-full bg-light-blue-tint flex items-center justify-center mx-auto mb-4">
                  <Heart size={24} className="text-bright-teal-blue" />
                </div>
                <h3 className="font-display font-semibold text-lg text-text-dark mb-3">Values</h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Excellence, Integrity, Innovation, Collaboration, Student-Centricity
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      
    </main>
  );
}
