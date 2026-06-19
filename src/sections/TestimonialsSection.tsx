import { useState, useCallback } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Chinedu O.',
    exam: 'IELTS',
    before: '6.5',
    after: '8.0',
    quote: 'I scored 8.0 in IELTS after just 4 weeks at ATC. The mock tests were identical to the real exam!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Amina K.',
    exam: 'CELPIP',
    before: '7',
    after: '9',
    quote: 'The CELPIP registration was seamless and the lecture notes were gold. Highly recommend.',
    rating: 5,
  },
  {
    id: 3,
    name: 'David E.',
    exam: 'PTE',
    before: '58',
    after: '72',
    quote: 'Best testing environment in Lagos. Zero distractions, professional staff.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Fatima B.',
    exam: 'GRE',
    before: '155',
    after: '167',
    quote: 'My GRE quant score jumped from 155 to 167. The instructors know exactly what ETS looks for.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Emmanuel T.',
    exam: 'TOEFL',
    before: '85',
    after: '105',
    quote: 'From registration to results, ATC handled everything. I felt supported throughout.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Grace N.',
    exam: 'IELTS',
    before: '7.0',
    after: '8.5',
    quote: 'The study materials are constantly updated. I always had the latest practice tests.',
    rating: 5,
  },
];

const gradientColors: { [key: string]: string } = {
  IELTS: 'from-[#0077b6] to-[#00b4d8]',
  CELPIP: 'from-[#00b4d8] to-[#48cae4]',
  PTE: 'from-[#023e8a] to-[#0077b6]',
  GRE: 'from-[#03045e] to-[#023e8a]',
  TOEFL: 'from-[#0077b6] to-[#90e0ef]',
};

// ─── MOBILE: Swipeable Card Stack (Framer Motion — only on mobile) ───
interface SwipeCardProps {
  testimonial: (typeof testimonials)[0];
  index: number;
  currentIndex: number;
  total: number;
  onSwipe: (direction: 'left' | 'right') => void;
}

function SwipeCard({ testimonial, index, currentIndex, total, onSwipe }: SwipeCardProps) {
  const [exitX, setExitX] = useState(0);
  const isCurrentCard = index === currentIndex;
  const isPrevCard = index === (currentIndex + 1) % total;
  const isNextCard = index === (currentIndex + 2) % total;

  if (!isCurrentCard && !isPrevCard && !isNextCard) return null;

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 80) {
      setExitX(info.offset.x);
      setTimeout(() => {
        onSwipe(info.offset.x > 0 ? 'right' : 'left');
        setExitX(0);
      }, 150);
    }
  };

  const initials = testimonial.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <motion.div
      key={testimonial.id}
      className="absolute w-full h-full rounded-2xl cursor-grab active:cursor-grabbing"
      style={{ zIndex: isCurrentCard ? 3 : isPrevCard ? 2 : 1 }}
      drag={isCurrentCard ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.7}
      onDragEnd={isCurrentCard ? handleDragEnd : undefined}
      initial={{
        scale: 0.95,
        opacity: 0,
        y: isCurrentCard ? 0 : isPrevCard ? 10 : 20,
        rotate: isCurrentCard ? 0 : isPrevCard ? -3 : -6,
      }}
      animate={{
        scale: isCurrentCard ? 1 : 0.95,
        opacity: isCurrentCard ? 1 : isPrevCard ? 0.5 : 0.2,
        x: isCurrentCard ? exitX : 0,
        y: isCurrentCard ? 0 : isPrevCard ? 10 : 20,
        rotate: isCurrentCard ? exitX / 25 : isPrevCard ? -3 : -6,
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
      }}
    >
      <div className="w-full h-full rounded-2xl border border-white/30 bg-gradient-to-br from-white/95 to-white/80 backdrop-blur-xl shadow-2xl p-6 md:p-8 flex flex-col">
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`w-14 h-14 rounded-full bg-gradient-to-br ${gradientColors[testimonial.exam] || 'from-[#0077b6] to-[#00b4d8]'} flex items-center justify-center flex-shrink-0 shadow-lg`}
          >
            <span className="text-white font-bold text-lg">{initials}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-[#03045e] truncate">{testimonial.name}</h4>
            <p className="text-sm text-[#0077b6]/70">{testimonial.exam}</p>
          </div>
          <div className="flex items-center gap-0.5 flex-shrink-0">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} size={14} className="text-[#00b4d8] fill-[#00b4d8]" />
            ))}
          </div>
        </div>
        <p className="text-[#023e8a]/80 leading-relaxed italic text-center text-[0.9375rem] flex-grow flex items-center justify-center">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        <div className="flex items-center gap-3 w-full pt-5 border-t border-[#0077b6]/10 mt-auto">
          <div className="flex-1 text-center">
            <div className="text-[10px] text-[#0077b6]/50 uppercase tracking-widest mb-1">Before</div>
            <div className="text-2xl font-bold text-[#0077b6]/50">{testimonial.before}</div>
          </div>
          <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#00b4d8]/40 to-transparent" />
          <div className="flex-1 text-center">
            <div className="text-[10px] text-[#0077b6]/50 uppercase tracking-widest mb-1">After</div>
            <div className="text-2xl font-bold text-[#0096c7]">{testimonial.after}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── DESKTOP: CSS Scroll-Driven 3D Card Stack (NO JS — runs on compositor thread) ───
function CSSCardStack() {
  return (
    <div className="hidden lg:block">
      <div 
        className="relative min-h-[300vh]"
        style={{ perspective: '1000px' }}
      >
        {/* Sticky container */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute w-96 h-96 bg-white/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute w-64 h-64 bg-[#00b4d8]/20 rounded-full blur-3xl pointer-events-none -bottom-20" />

          <div className="relative w-full max-w-lg h-[420px]">
            {testimonials.map((testimonial, i) => {
              const initials = testimonial.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase();

              return (
                <div
                  key={testimonial.id}
                  className="testimonial-card absolute left-0 right-0 mx-auto w-full max-w-md px-4"
                  style={{
                    top: `${i * 14}px`,
                    zIndex: (testimonials.length - i) * 14,
                    // CSS animation-timeline for scroll-driven animation
                    animationName: 'cardFlyUp',
                    animationTimeline: 'view()',
                    animationRange: `${(i / (testimonials.length + 1)) * 100}% ${((i + 1) / (testimonials.length + 1)) * 100}%`,
                    animationFillMode: 'both',
                  } as React.CSSProperties}
                >
                  <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-white/30 bg-gradient-to-br from-white/95 to-white/80 p-6 md:p-8 backdrop-blur-xl shadow-2xl">
                    <div className="flex items-center gap-4 w-full">
                      <div
                        className={`w-14 h-14 rounded-full bg-gradient-to-br ${gradientColors[testimonial.exam] || 'from-[#0077b6] to-[#00b4d8]'} flex items-center justify-center flex-shrink-0 shadow-lg`}
                      >
                        <span className="text-white font-bold text-lg">{initials}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-[#03045e] truncate">{testimonial.name}</h4>
                        <p className="text-sm text-[#0077b6]/70">{testimonial.exam}</p>
                      </div>
                      <div className="flex items-center gap-0.5 flex-shrink-0">
                        {[...Array(testimonial.rating)].map((_, idx) => (
                          <Star key={idx} size={14} className="text-[#00b4d8] fill-[#00b4d8]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-[#023e8a]/80 leading-relaxed italic text-center text-[0.9375rem]">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3 w-full pt-5 border-t border-[#0077b6]/10">
                      <div className="flex-1 text-center">
                        <div className="text-[10px] text-[#0077b6]/50 uppercase tracking-widest mb-1">Before</div>
                        <div className="text-2xl font-bold text-[#0077b6]/50">{testimonial.before}</div>
                      </div>
                      <div className="h-10 w-px bg-gradient-to-b from-transparent via-[#00b4d8]/40 to-transparent" />
                      <div className="flex-1 text-center">
                        <div className="text-[10px] text-[#0077b6]/50 uppercase tracking-widest mb-1">After</div>
                        <div className="text-2xl font-bold text-[#0096c7]">{testimonial.after}</div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CSS keyframes for scroll-driven animation */}
      <style>{`
        @keyframes cardFlyUp {
          0% {
            transform: translateZ(0px) translateY(0%) rotate(30deg) scale(0.92);
            opacity: 1;
          }
          100% {
            transform: translateZ(200px) translateY(-160%) rotate(0deg) scale(1);
            opacity: 0;
          }
        }

        /* Fallback for browsers without animation-timeline support */
        @supports not (animation-timeline: view()) {
          .testimonial-card {
            animation: none !important;
            position: relative !important;
            margin-bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
}

export default function TestimonialsSection() {
  // Mobile swipe carousel state
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    setCurrentIndex((prev) =>
      direction === 'left'
        ? (prev + 1) % testimonials.length
        : (prev - 1 + testimonials.length) % testimonials.length
    );
  }, []);

  const goTo = useCallback((index: number) => {
    setCurrentIndex(index);
  }, []);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Blue-to-white gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#03045e] via-[#0077b6] to-white" />

      {/* Section Header */}
      <div className="pt-[clamp(4rem,8vw,7rem)] pb-16 text-center px-4 relative z-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#90e0ef]">
          Success Stories
        </span>
        <h2 className="font-bold text-[clamp(2rem,4vw,3.5rem)] text-white tracking-[-0.02em] mb-4 mt-4">
          Real students, real results
        </h2>
        <p className="text-white/70 leading-relaxed max-w-2xl mx-auto">
          Hear from our students who achieved their target scores and unlocked their dreams.
        </p>
      </div>

      {/* ─── DESKTOP: CSS Scroll-Driven Card Stack (ZERO JS overhead) ─── */}
      <CSSCardStack />

      {/* ─── MOBILE/TABLET: Swipeable Card Stack (Framer Motion) ─── */}
      <div className="lg:hidden flex flex-col items-center justify-center pb-20 relative z-10">
        <div className="relative w-full max-w-sm h-[400px]">
          {testimonials.map((testimonial, i) => (
            <SwipeCard
              key={testimonial.id}
              testimonial={testimonial}
              index={i}
              currentIndex={currentIndex}
              total={testimonials.length}
              onSwipe={handleSwipe}
            />
          ))}
        </div>

        {/* Arrow buttons */}
        <div className="flex items-center gap-4 mt-10">
          <button
            onClick={goPrev}
            className="p-3 rounded-full bg-white/80 border border-[#0077b6]/20 text-[#0077b7] hover:bg-white hover:border-[#00b4d8]/40 transition-all duration-150 shadow-lg"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Dot indicators */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-150 ${
                  i === currentIndex ? 'w-8 bg-[#0077b6]' : 'w-2 bg-[#0077b6]/30 hover:bg-[#0077b6]/50'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="p-3 rounded-full bg-white/80 border border-[#0077b6]/20 text-[#0077b7] hover:bg-white hover:border-[#00b4d8]/40 transition-all duration-150 shadow-lg"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
