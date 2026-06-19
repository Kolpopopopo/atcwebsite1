import { Check } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const serviceCategories = [
  {
    number: '01',
    title: 'Exam Registration',
    description: 'We handle the entire registration process for all major international exams, ensuring a seamless experience from start to finish.',
    features: [
      'Official channel partner registration',
      'Document upload & verification support',
      'Date selection & seat booking',
      'Payment processing',
      'Confirmation & reminder emails',
      'ID requirements guidance',
    ],
    image: '/images/facility-waiting-lounge.jpg',
  },
  {
    number: '02',
    title: 'Lecture Programs',
    description: 'Our expert-led lecture programs are designed to maximize your scores through proven teaching methodologies and comprehensive study materials.',
    features: [
      'Smart TVs & projectors in every classroom',
      'Computer-based teaching approach',
      'Hybrid learning options available',
      'Updated materials aligned to current test formats',
      'Small class sizes (max 15 students)',
      'Expert facilitators with 5+ years experience',
    ],
    image: '/images/facility-lecture-hall.jpg',
  },
  {
    number: '03',
    title: 'Testing Facilities',
    description: 'Our state-of-the-art testing facilities are engineered to provide the ideal environment for exam success.',
    features: [
      'High-performance computer lab (15-20 stations)',
      'Dual internet redundancy (fibre + backup)',
      '24/7 power (UPS + inverter + generator)',
      'CCTV coverage in all areas',
      'Controlled-access entry',
      'Professional exam administrators',
      'Quiet, distraction-free environment',
    ],
    image: '/images/facility-exam-room.jpg',
  },
  {
    number: '04',
    title: 'Study Resources & Mock Exams',
    description: 'Access comprehensive study materials and realistic mock exams to build confidence and improve performance.',
    features: [
      'Official practice test books',
      'Computer-based mock test software',
      'Weekly full-length mock exams',
      'Score analysis & feedback reports',
      'Personalized improvement plans',
    ],
    image: '/images/facility-computer-lab.jpg',
  },
  {
    number: '05',
    title: 'Post-Exam Support',
    description: 'Our support continues even after your exam is complete, helping you navigate next steps.',
    features: [
      'Score checking assistance',
      'Rebooking for retakes',
      'University admission guidance (GRE/IELTS/TOEFL)',
      'Immigration consultation referrals (CELPIP/IELTS)',
    ],
    image: '/images/facility-conference.jpg',
  },
];

export default function Services() {
  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="bg-deep-twilight py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-light-cyan tracking-[-0.02em] mb-4">
            Our Services
          </h1>
          <p className="text-frosted-blue/60 max-w-[600px] mx-auto leading-relaxed">
            Comprehensive exam services from registration to result support.
          </p>
        </div>
      </section>

      {/* Service Categories */}
      {serviceCategories.map((service, i) => (
        <section
          key={service.number}
          className={`py-[clamp(4rem,8vw,7rem)] ${i % 2 === 0 ? 'bg-white' : 'bg-off-white'} ${
            i > 0 ? 'border-t border-[rgba(0,119,182,0.15)]' : ''
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <ScrollReveal>
                  <span className="font-mono text-[4rem] md:text-[5rem] font-medium text-bright-teal-blue/10 leading-none block mb-2">
                    {service.number}
                  </span>
                  <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.25rem)] text-text-dark tracking-[-0.02em] mb-4">
                    {service.title}
                  </h2>
                  <p className="text-text-secondary leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-text-secondary">
                        <Check size={16} className="text-bright-teal-blue mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <ScrollReveal delay={0.2}>
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-large shadow-lg object-cover aspect-video"
                  />
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}
    </main>
  );
}
