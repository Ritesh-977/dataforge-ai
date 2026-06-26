'use client';

import { useRef, useCallback } from 'react';
import type { BillingCycle } from '../../config/pricing-matrix';
import { PRICING_EVENTS } from './PricingCard';

interface BillingToggleProps {
  containerId: string;
}

/**
 * BillingToggle — Monthly/Annual switch with sliding indicator.
 *
 * STATE ISOLATION: Uses useRef to track the current billing cycle.
 * Dispatches a CustomEvent to notify PricingCards — no React state,
 * no prop drilling, no context providers. Pure DOM communication.
 */
export default function BillingToggle({ containerId }: BillingToggleProps) {
  const currentCycle = useRef<BillingCycle>('monthly');
  const toggleRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const monthlyBtnRef = useRef<HTMLButtonElement>(null);
  const annualBtnRef = useRef<HTMLButtonElement>(null);

  const dispatchBillingChange = useCallback(
    (cycle: BillingCycle) => {
      const container = document.getElementById(containerId);
      if (container) {
        container.dispatchEvent(
          new CustomEvent(PRICING_EVENTS.BILLING_CHANGE, { detail: cycle })
        );
      }
    },
    [containerId]
  );

  const handleToggle = useCallback(
    (cycle: BillingCycle) => {
      if (currentCycle.current === cycle) return;
      currentCycle.current = cycle;

      // Direct DOM manipulation for slider position
      if (sliderRef.current) {
        if (cycle === 'annual') {
          sliderRef.current.style.transform = 'translateX(100%)';
        } else {
          sliderRef.current.style.transform = 'translateX(0%)';
        }
      }

      // Update active state styling via DOM
      if (monthlyBtnRef.current && annualBtnRef.current) {
        if (cycle === 'monthly') {
          monthlyBtnRef.current.classList.add('billing-toggle__btn--active');
          annualBtnRef.current.classList.remove('billing-toggle__btn--active');
        } else {
          annualBtnRef.current.classList.add('billing-toggle__btn--active');
          monthlyBtnRef.current.classList.remove('billing-toggle__btn--active');
        }
      }

      dispatchBillingChange(cycle);
    },
    [dispatchBillingChange]
  );

  return (
    <div ref={toggleRef} className="billing-toggle" role="radiogroup" aria-label="Billing cycle">
      <div ref={sliderRef} className="billing-toggle__slider" />
      <button
        ref={monthlyBtnRef}
        className="billing-toggle__btn billing-toggle__btn--active"
        role="radio"
        aria-checked="true"
        type="button"
        onClick={() => handleToggle('monthly')}
      >
        Monthly
      </button>
      <button
        ref={annualBtnRef}
        className="billing-toggle__btn"
        role="radio"
        aria-checked="false"
        type="button"
        onClick={() => handleToggle('annual')}
      >
        Annual
        <span className="billing-toggle__discount-badge">-20%</span>
      </button>
    </div>
  );
}
