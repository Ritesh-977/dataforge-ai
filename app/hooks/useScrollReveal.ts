'use client';

import { useEffect, useRef, useCallback } from 'react';

/**
 * useScrollReveal — IntersectionObserver-powered scroll-triggered animations.
 *
 * Observes elements with [data-reveal] attribute within a container.
 * When elements enter the viewport, triggers CSS animation via class toggle.
 * Supports staggered delays via data-reveal-delay attribute.
 *
 * Uses IntersectionObserver (not scroll events) for zero main-thread cost.
 */
export function useScrollReveal(options?: {
  threshold?: number;
  rootMargin?: string;
}) {
  const containerRef = useRef<HTMLElement>(null);

  const observe = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const elements = Array.from(container.querySelectorAll('[data-reveal]')) as HTMLElement[];
    if (elements.length === 0) return;

    // Set initial hidden state
    elements.forEach((el) => {
      el.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          (container as any)._hasRevealed = true;
          
          elements.forEach((el) => {
            // Cancel any running animations to prevent flicker
            el.getAnimations().forEach(a => a.cancel());

            const delay = el.dataset.revealDelay || '0';
            const direction = el.dataset.revealDirection || 'up';
            
            let transformStart = 'translateY(24px)';
            if (direction === 'left') transformStart = 'translateX(-100vw)';
            if (direction === 'right') transformStart = 'translateX(100vw)';
            if (direction === 'down') transformStart = 'translateY(-24px)';
            
            const duration = (direction === 'left' || direction === 'right') ? 1200 : 500;
            const easing = (direction === 'left' || direction === 'right') 
              ? 'cubic-bezier(0.22, 1, 0.36, 1)' 
              : 'cubic-bezier(0.16, 1, 0.3, 1)';
            
            // Use WAAPI for hardware-accelerated reveal animation
            el.animate(
              [
                { opacity: 0, transform: transformStart },
                { opacity: 1, transform: 'translate(0, 0)' },
              ],
              {
                duration,
                easing,
                delay: parseInt(delay),
                fill: 'forwards',
              }
            );
          });
        } else {
          if (!(container as any)._hasRevealed) return;
          
          elements.forEach((el) => {
            el.getAnimations().forEach(a => a.cancel());

            const direction = el.dataset.revealDirection || 'up';
            
            let transformStart = 'translateY(24px)';
            if (direction === 'left') transformStart = 'translateX(-100vw)';
            if (direction === 'right') transformStart = 'translateX(100vw)';
            if (direction === 'down') transformStart = 'translateY(-24px)';

            const duration = (direction === 'left' || direction === 'right') ? 800 : 400;
            const easing = (direction === 'left' || direction === 'right') 
              ? 'cubic-bezier(0.55, 0.085, 0.68, 0.53)' 
              : 'ease-in';

            el.animate(
              [
                { opacity: 1, transform: 'translate(0, 0)' },
                { opacity: 0, transform: transformStart },
              ],
              {
                duration,
                easing,
                fill: 'forwards',
              }
            );
          });
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? '0px 0px -60px 0px',
      }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [options?.threshold, options?.rootMargin]);

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const raf = requestAnimationFrame(() => {
      observe();
    });
    return () => cancelAnimationFrame(raf);
  }, [observe]);

  return containerRef;
}
