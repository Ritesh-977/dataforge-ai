'use client';

import { useRef, useEffect, useCallback } from 'react';
import {
  type Tier,
  type Currency,
  type BillingCycle,
  PRICING_MATRIX,
  getFormattedPrice,
  getAnnualSavings,
} from '../../config/pricing-matrix';

// ─── Custom Event Types ────────────────────────────────────────────────
// Communication between toggle/switcher and pricing cards bypasses React
// entirely. We use CustomEvent on a shared container element.

export const PRICING_EVENTS = {
  BILLING_CHANGE: 'pricing:billing-change',
  CURRENCY_CHANGE: 'pricing:currency-change',
} as const;

interface PricingCardProps {
  tier: Tier;
  containerId: string;
}

/**
 * PricingCard — Performance-isolated pricing tile.
 *
 * STATE GUARDRAIL: This component uses useRef + direct DOM manipulation
 * to update price text nodes. Changing currency or billing cycle does NOT
 * trigger a React re-render or layout reflow.
 *
 * ANIMATION: Uses the Web Animations API (WAAPI) for hardware-accelerated
 * price crossfade transitions — superior to CSS class toggling because
 * animations are compositor-managed and cancellable.
 *
 * Communication: Listens for CustomEvents dispatched on the pricing
 * container element (identified by containerId).
 */
export default function PricingCard({ tier, containerId }: PricingCardProps) {
  // ─── Refs for DOM-only updates (no setState anywhere) ───────────
  const priceRef = useRef<HTMLSpanElement>(null);
  const periodRef = useRef<HTMLSpanElement>(null);
  const savingsRef = useRef<HTMLSpanElement>(null);
  const savingsContainerRef = useRef<HTMLDivElement>(null);
  const currentCurrency = useRef<Currency>('USD');
  const currentCycle = useRef<BillingCycle>('monthly');
  // Track running WAAPI animation for cancellation
  const priceAnimation = useRef<Animation | null>(null);

  const config = PRICING_MATRIX.tiers[tier];

  // ─── WAAPI-Powered Price Update (replaces CSS class toggle) ────
  const updatePriceDisplay = useCallback(() => {
    const currency = currentCurrency.current;
    const cycle = currentCycle.current;

    if (priceRef.current) {
      // Cancel any in-flight animation to prevent glitches
      if (priceAnimation.current) {
        priceAnimation.current.cancel();
      }

      const el = priceRef.current;
      const newPrice = getFormattedPrice(tier, currency, cycle);

      // Phase 1: Fade out + slide down (150ms, ease-out)
      const fadeOut = el.animate(
        [
          { opacity: 1, transform: 'translateY(0)' },
          { opacity: 0, transform: 'translateY(8px)' },
        ],
        { duration: 150, easing: 'ease-out', fill: 'forwards' }
      );

      priceAnimation.current = fadeOut;

      fadeOut.onfinish = () => {
        // Mutate the text node directly — zero React involvement
        el.textContent = newPrice;

        // Phase 2: Fade in + slide up (200ms, ease-out)
        const fadeIn = el.animate(
          [
            { opacity: 0, transform: 'translateY(-6px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 200, easing: 'ease-out', fill: 'forwards' }
        );

        priceAnimation.current = fadeIn;
      };
    }

    if (periodRef.current) {
      periodRef.current.textContent = cycle === 'monthly' ? '/mo' : '/mo, billed annually';
    }

    // Update savings badge visibility and content via WAAPI
    if (savingsRef.current && savingsContainerRef.current) {
      const container = savingsContainerRef.current;
      if (cycle === 'annual') {
        savingsRef.current.textContent = `Save ${getAnnualSavings(tier, currency)}/yr`;
        container.animate(
          [
            { opacity: 0, transform: 'translateY(-4px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 200, easing: 'ease-out', fill: 'forwards' }
        );
      } else {
        container.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-4px)' },
          ],
          { duration: 150, easing: 'ease-out', fill: 'forwards' }
        );
      }
    }
  }, [tier]);

  // ─── Event Listeners for CustomEvents ──────────────────────────
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;

    function handleBillingChange(e: Event) {
      const cycle = (e as CustomEvent<BillingCycle>).detail;
      currentCycle.current = cycle;
      updatePriceDisplay();
    }

    function handleCurrencyChange(e: Event) {
      const currency = (e as CustomEvent<Currency>).detail;
      currentCurrency.current = currency;
      updatePriceDisplay();
    }

    container.addEventListener(PRICING_EVENTS.BILLING_CHANGE, handleBillingChange);
    container.addEventListener(PRICING_EVENTS.CURRENCY_CHANGE, handleCurrencyChange);

    return () => {
      container.removeEventListener(PRICING_EVENTS.BILLING_CHANGE, handleBillingChange);
      container.removeEventListener(PRICING_EVENTS.CURRENCY_CHANGE, handleCurrencyChange);
    };
  }, [containerId, updatePriceDisplay]);

  // ─── Initial price render via ref ──────────────────────────────
  useEffect(() => {
    if (priceRef.current) {
      priceRef.current.textContent = getFormattedPrice(tier, 'USD', 'monthly');
    }
  }, [tier]);

  return (
    <article
      className={`pricing-card ${config.highlighted ? 'pricing-card--highlighted' : ''}`}
      aria-label={`${config.name} pricing plan`}
    >
      {config.highlighted && (
        <span className="pricing-card__badge" aria-label="Most popular plan">Most Popular</span>
      )}

      <header className="pricing-card__header">
        <h3 className="pricing-card__tier-name">{config.name}</h3>
        <p className="pricing-card__description">{config.description}</p>
      </header>

      <div className="pricing-card__price-block" aria-live="polite" aria-atomic="true">
        <span
          ref={priceRef}
          className="pricing-card__price"
          role="text"
          aria-label={`Price: ${getFormattedPrice(tier, 'USD', 'monthly')}`}
        >
          {getFormattedPrice(tier, 'USD', 'monthly')}
        </span>
        <span ref={periodRef} className="pricing-card__period">/mo</span>
      </div>

      <div
        ref={savingsContainerRef}
        className="pricing-card__savings"
        style={{ opacity: 0 }}
        aria-live="polite"
      >
        <span ref={savingsRef} className="pricing-card__savings-text" />
      </div>

      <button className="pricing-card__cta" type="button" aria-label={`${config.cta} for ${config.name} plan`}>
        {config.cta}
      </button>

      <ul className="pricing-card__features" role="list" aria-label={`${config.name} plan features`}>
        {config.features.map((feature) => (
          <li key={feature} className="pricing-card__feature">
            <svg
              className="pricing-card__check-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4.5 12.75l6 6 9-13.5" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
