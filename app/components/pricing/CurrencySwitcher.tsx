'use client';

import { useRef, useCallback } from 'react';
import { type Currency, AVAILABLE_CURRENCIES } from '../../config/pricing-matrix';
import { PRICING_EVENTS } from './PricingCard';

interface CurrencySwitcherProps {
  containerId: string;
}

/**
 * CurrencySwitcher — Segmented control for INR/USD/EUR.
 *
 * STATE ISOLATION: Same pattern as BillingToggle — useRef for state,
 * CustomEvent for communication, direct DOM manipulation for visual updates.
 * Zero React re-renders on currency change.
 */
export default function CurrencySwitcher({ containerId }: CurrencySwitcherProps) {
  const currentCurrency = useRef<Currency>('USD');
  const buttonRefs = useRef<Map<Currency, HTMLButtonElement>>(new Map());

  const dispatchCurrencyChange = useCallback(
    (currency: Currency) => {
      const container = document.getElementById(containerId);
      if (container) {
        container.dispatchEvent(
          new CustomEvent(PRICING_EVENTS.CURRENCY_CHANGE, { detail: currency })
        );
      }
    },
    [containerId]
  );

  const handleSelect = useCallback(
    (currency: Currency) => {
      if (currentCurrency.current === currency) return;

      // Remove active class from previous button
      const prevBtn = buttonRefs.current.get(currentCurrency.current);
      if (prevBtn) {
        prevBtn.classList.remove('currency-switcher__btn--active');
        prevBtn.setAttribute('aria-checked', 'false');
      }

      // Add active class to new button
      const nextBtn = buttonRefs.current.get(currency);
      if (nextBtn) {
        nextBtn.classList.add('currency-switcher__btn--active');
        nextBtn.setAttribute('aria-checked', 'true');
      }

      currentCurrency.current = currency;
      dispatchCurrencyChange(currency);
    },
    [dispatchCurrencyChange]
  );

  const setButtonRef = useCallback(
    (currency: Currency) => (el: HTMLButtonElement | null) => {
      if (el) {
        buttonRefs.current.set(currency, el);
      }
    },
    []
  );

  return (
    <div className="currency-switcher" role="radiogroup" aria-label="Currency selection">
      {AVAILABLE_CURRENCIES.map(({ code, label, symbol }) => (
        <button
          key={code}
          ref={setButtonRef(code)}
          className={`currency-switcher__btn ${
            code === 'USD' ? 'currency-switcher__btn--active' : ''
          }`}
          role="radio"
          aria-checked={code === 'USD' ? 'true' : 'false'}
          type="button"
          onClick={() => handleSelect(code)}
        >
          <span className="currency-switcher__symbol">{symbol}</span>
          <span className="currency-switcher__label">{label}</span>
        </button>
      ))}
    </div>
  );
}
