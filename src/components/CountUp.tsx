import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  end: number;
  suffix?: string;
  className?: string;
  duration?: number;
  decimals?: number;
}

const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);

const formatValue = (value: number, decimals: number) => {
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  }).format(value);
};

export default function CountUp({
  end,
  suffix = '',
  className = '',
  duration = 2500,
  decimals = 0,
}: CountUpProps) {
  const [current, setCurrent] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const changeHandler = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    mediaQuery.addEventListener?.('change', changeHandler);
    return () => mediaQuery.removeEventListener?.('change', changeHandler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCurrent(end);
      setHasStarted(true);
      return;
    }

    if (hasStarted) {
      return;
    }

    const node = elementRef.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [end, hasStarted, prefersReducedMotion]);

  useEffect(() => {
    if (!hasStarted) {
      return;
    }

    if (prefersReducedMotion) {
      setCurrent(end);
      return;
    }

    const startTime = performance.now();

    const step = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutQuad(progress);
      const nextValue = end * eased;

      setCurrent(
        decimals > 0 ? Number(nextValue.toFixed(decimals)) : Math.round(nextValue)
      );

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(step);
      } else {
        setCurrent(end);
      }
    };

    animationRef.current = requestAnimationFrame(step);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [decimals, end, duration, hasStarted, prefersReducedMotion]);

  return (
    <div ref={elementRef} className={className}>
      {formatValue(current, decimals)}{suffix}
    </div>
  );
}
