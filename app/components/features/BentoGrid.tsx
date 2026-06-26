'use client';

import type { FeatureItem } from '../../config/features-data';

interface BentoGridProps {
  features: FeatureItem[];
  onHoverIndex: (index: number | null) => void;
}

/**
 * BentoGrid — Desktop feature showcase with varied card sizes.
 *
 * Uses CSS Grid with span hints from feature data for visual hierarchy.
 * Tracks hover index via callback (stored in parent's ref for viewport transfer).
 * All hover animations are pure CSS — 200ms ease-out per spec.
 */
export default function BentoGrid({ features, onHoverIndex }: BentoGridProps) {
  return (
    <div className="bento-grid" role="list">
      {features.map((feature, index) => (
        <article
          key={feature.id}
          className={`bento-card bento-card--${feature.span || 'normal'}`}
          role="listitem"
          style={{ '--card-gradient': feature.gradient } as React.CSSProperties}
          onMouseEnter={() => onHoverIndex(index)}
          onMouseLeave={() => onHoverIndex(null)}
          data-reveal
          data-reveal-direction={feature.revealDirection || 'left'}
        >
          <div className="bento-card__accent" />
          <div className="bento-card__content">
            <div className="bento-card__icon-wrapper">
              <svg
                className="bento-card__icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={feature.icon} />
              </svg>
            </div>
            <h3 className="bento-card__title">{feature.title}</h3>
            <p className="bento-card__description">{feature.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
