import { ClipboardCheck, GraduationCap, Monitor, BookOpen, Headphones } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const services = [
  {
    icon: ClipboardCheck,
    title: 'Exam Registration',
    description: 'Seamless registration for CELPIP, PTE, IELTS, TOEFL, and GRE with step-by-step guidance.',
  },
  {
    icon: GraduationCap,
    title: 'Expert Lectures',
    description: 'Comprehensive lecture programs designed by certified instructors to maximize your scores.',
  },
  {
    icon: Monitor,
    title: 'Testing Facilities',
    description: 'State-of-the-art computer labs with noise cancellation and zero distractions.',
  },
  {
    icon: BookOpen,
    title: 'Study Materials',
    description: 'Curated practice tests, mock exams, and updated study resources.',
  },
  {
    icon: Headphones,
    title: 'Result Support',
    description: 'Post-exam consultation, score analysis, and rebooking assistance.',
  },
];

export default function WhatWeOfferSection() {
  const firstRow = services.slice(0, 3);
  const secondRow = services.slice(3, 5);

  return (
    <section className="bg-off-white py-[clamp(4rem,8vw,7rem)] border-t border-[rgba(0,119,182,0.15)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-[560px] mb-12">
            <h2 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-4">
              What We Offer
            </h2>
            <p className="text-text-secondary leading-relaxed">
              Comprehensive exam services designed to take you from registration to your target score.
            </p>
          </div>
        </ScrollReveal>

        {/* First row: 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {firstRow.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 0.1}>
              <ServiceCard {...service} />
            </ScrollReveal>
          ))}
        </div>

        {/* Second row: 2 cards, centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[800px] mx-auto">
          {secondRow.map((service, i) => (
            <ScrollReveal key={service.title} delay={(i + 3) * 0.1}>
              <ServiceCard {...service} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="group bg-white border border-[rgba(0,119,182,0.15)] rounded-card p-8 shadow-card will-change-transform hover:border-sky-aqua/40 hover:shadow-card-hover hover:-translate-y-1 h-full">
      <div className="w-12 h-12 rounded-full bg-light-blue-tint flex items-center justify-center mb-5 transition-transform duration-150 group-hover:scale-110">
        <Icon size={24} className="text-bright-teal-blue transition-colors duration-50 group-hover:text-[#00b4d8]" />
      </div>
      <h3 className="font-display font-semibold text-lg text-text-dark mb-2 tracking-[-0.01em]">
        {title}
      </h3>
      <p className="text-sm text-text-secondary leading-relaxed">
        {description}
      </p>
    </div>
  );
}