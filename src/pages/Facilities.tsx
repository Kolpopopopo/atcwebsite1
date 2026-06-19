import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

const facilities = [
  {
    label: 'Featured Facility',
    title1: 'Silent',
    title2: 'Testing',
    description: 'Engineered for absolute silence. Our exam rooms feature acoustic foam panels, white-noise generators, and climate control to eliminate every distraction.',
    image: '/images/facility-exam-room.jpg',
    index: '01',
  },
  {
    label: 'Premium',
    title1: 'Focus',
    title2: 'Environment',
    description: 'High-performance computers, ergonomic seating, and 24/7 power backup ensure your exam day runs flawlessly.',
    image: '/images/facility-computer-lab.jpg',
    index: '02',
  },
  {
    label: 'Training',
    title1: 'Modern',
    title2: 'Learning',
    description: 'Smart TVs, projectors, and hybrid-ready AV systems create an immersive lecture experience for every learning style.',
    image: '/images/facility-lecture-hall.jpg',
    index: '03',
  },
  {
    label: 'Comfort',
    title1: 'Relax',
    title2: 'Prepare',
    description: 'A serene pre-exam space designed to calm nerves and help you enter your test in the right mindset.',
    image: '/images/facility-waiting-lounge.jpg',
    index: '04',
  },
];

export default function Facilities() {
  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="bg-deep-twilight py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-light-cyan tracking-[-0.02em] mb-4">
            Our Facilities
          </h1>
          <p className="text-frosted-blue/60 max-w-[600px] mx-auto leading-relaxed">
            World-class infrastructure designed for exam excellence.
          </p>
        </div>
      </section>

      {/* Featured Spotlight Sections */}
      {facilities.map((facility, i) => (
        <section
          key={facility.index}
          className={`py-[clamp(4rem,8vw,7rem)] ${i % 2 === 0 ? 'bg-white' : 'bg-off-white'} ${
            i > 0 ? 'border-t border-[rgba(0,119,182,0.15)]' : ''
          }`}
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <FeaturedSpotlight {...facility} reverse={i % 2 === 1} />
            </ScrollReveal>
          </div>
        </section>
      ))}

      {/* Features Highlight */}
      <section className="bg-deep-twilight py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h2 className="font-display font-bold text-2xl text-light-cyan tracking-[-0.02em] mb-8 text-center">
              Features Across All Rooms
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-[800px] mx-auto">
            {[
              'Noise cancellation from outside world',
              'Zero distractions policy',
              'CCTV monitoring for security',
              'Controlled temperature (20-22°C)',
              'Air purification systems',
            ].map((feature, i) => (
              <ScrollReveal key={feature} delay={i * 0.08}>
                <div className="flex items-center gap-3 text-frosted-blue/70 text-sm">
                  <span className="w-2 h-2 rounded-full bg-turquoise-surf shrink-0" />
                  {feature}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

function FeaturedSpotlight({
  label,
  title1,
  title2,
  description,
  image,
  index,
  reverse,
}: {
  label: string;
  title1: string;
  title2: string;
  description: string;
  image: string;
  index: string;
  reverse: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16 ${
        reverse ? 'md:flex-row-reverse' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Text Block */}
      <div className="relative z-10 flex w-full max-w-[320px] shrink-0 flex-col items-center text-center md:w-[280px] md:items-start md:text-left lg:w-[320px] lg:pt-4">
        <div className="mb-6 flex items-center gap-3 md:mb-8">
          <div
            className="h-px bg-light-cyan transition-[width] duration-300"
            style={{
              width: isHovered ? 48 : 32,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <span
            className="text-[10px] font-medium uppercase tracking-[0.25em] text-text-secondary md:text-xs"
          >
            {label}
          </span>
        </div>

        <h2 className="relative">
          <span
            className="block text-4xl font-normal tracking-tight text-text-dark sm:text-5xl md:text-5xl lg:text-6xl font-display transition-transform duration-300"
            style={{
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {title1}
          </span>
          <span
            className="block text-4xl font-normal tracking-tight text-text-dark sm:text-5xl md:text-5xl lg:text-6xl font-display transition-transform duration-300"
            style={{
              transform: isHovered ? 'translateX(12px)' : 'translateX(0)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {title2}
          </span>
        </h2>

        <p
          className="mt-6 max-w-[260px] text-sm leading-relaxed md:mt-8 md:max-w-[240px] lg:mt-10 text-text-secondary transition-[transform,opacity] duration-300"
          style={{
            opacity: isHovered ? 1 : 0.6,
            transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {description}
        </p>

        <div className="mt-6 flex items-center gap-4 md:mt-8 lg:mt-10">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full border transition-[transform,opacity,background-color,border-color] duration-200 md:h-11 md:w-11"
            style={{
              borderColor: isHovered ? '#03045e' : 'rgba(0,119,182,0.3)',
              backgroundColor: isHovered ? '#03045e' : 'transparent',
              color: isHovered ? '#caf0f8' : '#03045e',
              transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 md:h-4 md:w-4"
              style={{
                transform: isHovered ? 'rotate(45deg)' : 'rotate(0deg)',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          </div>
          <span
            className="text-[10px] font-medium uppercase tracking-widest transition-[transform,opacity] duration-200 md:text-xs text-text-secondary"
            style={{
              opacity: isHovered ? 1 : 0.5,
              transform: isHovered ? 'translateX(0)' : 'translateX(-8px)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              transitionDelay: isHovered ? '60ms' : '0ms',
            }}
          >
            Explore
          </span>
        </div>
      </div>

      {/* Image Block */}
      <div
        className="relative transition-transform duration-300 flex-1"
        style={{
          transform: isHovered ? 'translateX(4px) translateY(-4px)' : 'translateX(0) translateY(0)',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div
          className="absolute -inset-3 border transition-[transform,opacity] duration-300 md:-inset-4 rounded-large"
          style={{
            borderColor: isHovered ? 'rgba(0,119,182,0.15)' : 'transparent',
            transform: isHovered ? 'scale(1.01)' : 'scale(1)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
        <div className="relative h-[280px] w-full overflow-hidden rounded-large sm:h-[320px] md:h-[360px] lg:h-[420px]">
          <div
            className="absolute -inset-1 transition-opacity duration-300 rounded-large"
            style={{
              opacity: isHovered ? 1 : 0,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <img
            src={image}
            alt={`${title1} ${title2}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500"
            style={{
              transform: isHovered ? 'scale(1.02)' : 'scale(1)',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-deep-twilight/10 via-transparent to-transparent transition-opacity duration-700 rounded-large"
            style={{
              opacity: isHovered ? 1 : 0,
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>
        <span
          className="absolute -bottom-6 right-0 font-mono text-xs text-text-secondary transition-[transform,opacity] duration-300 md:-bottom-8 md:text-sm"
          style={{
            opacity: isHovered ? 1 : 0.4,
            transform: isHovered ? 'translateY(12px)' : 'translateY(0)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {index}
        </span>
      </div>
    </div>
  );
}
