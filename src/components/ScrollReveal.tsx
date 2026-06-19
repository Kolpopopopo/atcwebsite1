import { Children, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  duration?: number;
  once?: boolean;
  stagger?: number;
}

const directionOffset = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { y: 0, x: 40 },
  right: { y: 0, x: -40 },
};

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.8,
  once = true,
  stagger = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const motionHandler = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener?.('change', motionHandler);

    return () => mediaQuery.removeEventListener?.('change', motionHandler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.disconnect();
          }
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, prefersReducedMotion]);

  const offset = directionOffset[direction];
  const items = useMemo(() => Children.toArray(children), [children]);

  return (
    <div ref={ref} className={className}>
      {items.map((child, index) => (
        <motion.div
          key={`scroll-reveal-${index}`}
          initial={prefersReducedMotion ? false : { opacity: 0, x: offset.x, y: offset.y }}
          animate={isVisible ? { opacity: 1, x: 0, y: 0 } : undefined}
          transition={{
            duration,
            delay: (delay + index * stagger) / 1000,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          style={{ willChange: 'transform, opacity' }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
