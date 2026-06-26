'use client';

import PricingCard from './PricingCard';
import BillingToggle from './BillingToggle';
import CurrencySwitcher from './CurrencySwitcher';
import { TIER_ORDER } from '../../config/pricing-matrix';
import { useScrollReveal } from '../../hooks/useScrollReveal';

const PRICING_CONTAINER_ID = 'pricing-container';

/**
 * PricingSection — Orchestrates the pricing UI.
 *
 * The containerId is shared between BillingToggle, CurrencySwitcher,
 * and all PricingCards. Custom events dispatched on this DOM element
 * are the sole communication channel — fully isolated from React's
 * reconciliation cycle.
 *
 * SCROLL REVEAL: Section elements animate in via IntersectionObserver + WAAPI.
 */
export default function PricingSection() {
  const sectionRef = useScrollReveal();

  return (
    <section
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="pricing-section"
      id="pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="pricing-section__header">
        <span className="section-eyebrow" data-reveal data-reveal-delay="0">Pricing</span>
        <h2 id="pricing-heading" className="section-title" data-reveal data-reveal-delay="80">
          Simple, transparent pricing
        </h2>
        <p className="section-subtitle" data-reveal data-reveal-delay="160">
          Start free, scale when ready. No hidden fees, no surprises.
        </p>
      </div>

      <div className="pricing-section__controls" data-reveal data-reveal-delay="200">
        <BillingToggle containerId={PRICING_CONTAINER_ID} />
        <CurrencySwitcher containerId={PRICING_CONTAINER_ID} />
      </div>

      <div id={PRICING_CONTAINER_ID} className="pricing-section__grid" data-reveal data-reveal-delay="300">
        {TIER_ORDER.map((tier) => (
          <PricingCard key={tier} tier={tier} containerId={PRICING_CONTAINER_ID} />
        ))}
      </div>
    </section>
  );
}
