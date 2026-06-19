import { useRef, useState, useEffect } from 'react';

interface CardItem {
  title: string;
  description: string;
  label: string;
  image: string;
  color: string;
  textColor: string;
}

const cardData: CardItem[] = [
  {
    title: 'Focused Test Preparation',
    label: 'Exam Skills',
    description: 'Targeted practice plans, timed mock exams, and strategy coaching for exam success.',
    image: '/images/facility-lecture-hall.jpg',
    color: '#0077b6',
    textColor: '#ffffff',
  },
  {
    title: 'Premium Lecture Labs',
    label: 'Learning Space',
    description: 'Comfortable study zones with expert tutors, live review sessions, and exam drills.',
    image: '/images/facility-computer-lab.jpg',
    color: '#023e8a',
    textColor: '#ffffff',
  },
  {
    title: 'Report & Score Review',
    label: 'Student Support',
    description: 'Detailed score breakdowns, exam feedback, and a clear next-step success plan.',
    image: '/images/facility-conference.jpg',
    color: '#03045e',
    textColor: '#ffffff',
  },
  {
    title: 'Secure Exam Rooms',
    label: 'Testing Facility',
    description: 'Quiet, monitored environments built for concentration and authentic test conditions.',
    image: '/images/facility-exam-room.jpg',
    color: '#0096c7',
    textColor: '#ffffff',
  },
  {
    title: 'One-on-One Coaching',
    label: 'Faculty',
    description: 'Personalized mentoring from experienced instructors who understand your goals.',
    image: '/images/about-interior.jpg',
    color: '#00b4d8',
    textColor: '#03045e',
  },
];

interface CardProps extends CardItem {
  index: number;
  total: number;
}

function Card({ title, description, label, image, color, textColor, index }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      { threshold: 0.3 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="sticky-card-wrapper"
      style={{ zIndex: index + 1 }}
    >
      <div
        className={`sticky top-0 h-screen w-full flex items-center justify-center px-4 md:px-0 transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="relative w-full max-w-[700px] md:max-w-[600px] h-[300px] md:h-[400px] 
                     flex flex-col items-center justify-center overflow-hidden shadow-2xl
                     transition-transform duration-200 ease-out"
          style={{
            backgroundColor: color,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.98)',
            willChange: 'transform, opacity',
          }}
        >
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            {/* Overlay for text readability */}
            <div
              className="absolute inset-0"
              style={{ backgroundColor: `${color}cc` }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center text-center px-6 md:px-10">
            <span
              className="text-xs uppercase tracking-[0.3em] font-medium mb-3"
              style={{ color: textColor, opacity: 0.8 }}
            >
              {label}
            </span>

            <h2
              className="text-4xl md:text-6xl font-black tracking-tight mb-4"
              style={{ color: textColor, lineHeight: 1.1 }}
            >
              {title}
            </h2>

            <p
              className="text-base md:text-xl font-medium max-w-[480px] lowercase tracking-wide"
              style={{ color: textColor, lineHeight: 1.5, opacity: 0.9 }}
            >
              {description}
            </p>
          </div>

          {/* Index number */}
          <div
            className="absolute bottom-4 right-6 font-mono text-sm"
            style={{ color: textColor, opacity: 0.4 }}
          >
            0{index + 1}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CardsParallax() {
  return (
    <section className="relative bg-[#03045e]">
      {/* Section header */}
      <div className="text-center py-16 md:py-20 px-4">
        <p className="text-xs uppercase tracking-[0.25em] text-[#00b4d8] font-medium mb-3">
          Programs & Courses
        </p>
        <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-white tracking-[-0.02em]">
          Explore our signature academy experiences
        </h2>
      </div>

      {/* Sticky card stack */}
      <div className="relative">
        {cardData.map((item, i) => (
          <Card
            key={item.title}
            {...item}
            index={i}
            total={cardData.length}
          />
        ))}
      </div>

      {/* Spacer to allow last card to scroll out */}
      <div className="h-[50vh]" />

      {/* CSS for sticky stacking */}
      <style>{`
        .sticky-card-wrapper {
          height: 100vh;
          position: relative;
        }
        .sticky-card-wrapper:last-child {
          height: 150vh;
        }
      `}</style>
    </section>
  );
}