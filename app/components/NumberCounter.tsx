'use client';

import { useEffect, useRef, useState } from 'react';

interface NumberCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

/**
 * NumberCounter — IntersectionObserver-triggered animated number counter.
 * Uses requestAnimationFrame for smooth 60fps easing.
 */
export default function NumberCounter({
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0,
}: NumberCounterProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let startTime: number;
          const startValue = 0;

          const tick = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            // easeOutExpo for dramatic slowdown at the end
            const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentVal = startValue + easeOut * (end - startValue);
            
            setValue(currentVal);

            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(end);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [end, duration]);

  const formattedValue = value.toFixed(decimals);

  return (
    <span ref={ref}>
      {prefix}{formattedValue}{suffix}
    </span>
  );
}
