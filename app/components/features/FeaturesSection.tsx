'use client';

import { useCallback } from 'react';
import { FEATURES } from '../../config/features-data';
import { useViewportTransition } from '../../hooks/useViewportTransition';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import BentoGrid from './BentoGrid';
import AccordionList from './AccordionList';

/**
 * FeaturesSection — Responsive wrapper with state persistence.
 *
 * Desktop (≥1024px): Renders BentoGrid
 * Mobile (<1024px):  Renders AccordionList
 *
 * CONTEXT LOCK: If user hovers bento card index N on desktop, then
 * resizes to mobile, the accordion auto-opens panel N.
 * This is achieved via useViewportTransition hook.
 *
 * SCROLL REVEAL: Uses IntersectionObserver + WAAPI for staggered
 * entrance animations on scroll.
 */
export default function FeaturesSection() {
  const {
    isMobile,
    setActiveIndex,
    transferredIndex,
  } = useViewportTransition(1024);

  const sectionRef = useScrollReveal();

  const handleHoverIndex = useCallback(
    (index: number | null) => {
      setActiveIndex(index);
    },
    [setActiveIndex]
  );

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="features-section"
      id="features"
      aria-labelledby="features-heading"
    >
      <div className="features-section__header">
        <span className="section-eyebrow" data-reveal data-reveal-delay="0">Features</span>
        <h2 id="features-heading" className="section-title" data-reveal data-reveal-delay="80">
          Everything you need to automate data
        </h2>
        <p className="section-subtitle" data-reveal data-reveal-delay="160">
          Powerful tools that transform how you collect, process, and act on your data.
        </p>
      </div>

      <div className="features-section__content" data-reveal data-reveal-delay="240">
        {isMobile ? (
          <AccordionList
            features={FEATURES}
            initialOpenIndex={transferredIndex}
          />
        ) : (
          <BentoGrid
            features={FEATURES}
            onHoverIndex={handleHoverIndex}
          />
        )}
      </div>
    </section>
  );
}
