'use client';

import { useRef, useEffect, useCallback } from 'react';
import type { FeatureItem } from '../../config/features-data';

interface AccordionListProps {
  features: FeatureItem[];
  initialOpenIndex: number | null;
  onOpenIndexChange?: (index: number | null) => void;
}

/**
 * AccordionList — Mobile-optimized feature accordion.
 *
 * Uses max-height transition for smooth expand/collapse — 350ms ease-in-out.
 * Receives initialOpenIndex from viewport transfer logic.
 * All state is managed via refs + DOM manipulation for consistency
 * with the performance-first architecture.
 */
export default function AccordionList({
  features,
  initialOpenIndex,
  onOpenIndexChange,
}: AccordionListProps) {
  const openIndex = useRef<number | null>(initialOpenIndex);
  const panelRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const buttonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const contentRefs = useRef<Map<number, HTMLDivElement>>(new Map());

  const setPanelRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      if (el) panelRefs.current.set(index, el);
    },
    []
  );

  const setButtonRef = useCallback(
    (index: number) => (el: HTMLButtonElement | null) => {
      if (el) buttonRefs.current.set(index, el);
    },
    []
  );

  const setContentRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      if (el) contentRefs.current.set(index, el);
    },
    []
  );

  // ─── Open/close a panel via DOM manipulation ───────────────────
  const openPanel = useCallback((index: number) => {
    const content = contentRefs.current.get(index);
    const button = buttonRefs.current.get(index);
    const panel = panelRefs.current.get(index);

    if (content && button && panel) {
      // Set max-height to scrollHeight for smooth CSS transition
      content.style.maxHeight = `${content.scrollHeight}px`;
      button.setAttribute('aria-expanded', 'true');
      panel.classList.add('accordion-item--open');
    }
  }, []);

  const closePanel = useCallback((index: number) => {
    const content = contentRefs.current.get(index);
    const button = buttonRefs.current.get(index);
    const panel = panelRefs.current.get(index);

    if (content && button && panel) {
      content.style.maxHeight = '0px';
      button.setAttribute('aria-expanded', 'false');
      panel.classList.remove('accordion-item--open');
    }
  }, []);

  const handleToggle = useCallback(
    (index: number) => {
      const wasOpen = openIndex.current === index;

      // Close current panel
      if (openIndex.current !== null) {
        closePanel(openIndex.current);
      }

      if (wasOpen) {
        openIndex.current = null;
        onOpenIndexChange?.(null);
      } else {
        openPanel(index);
        openIndex.current = index;
        onOpenIndexChange?.(index);
      }
    },
    [closePanel, openPanel, onOpenIndexChange]
  );

  // ─── Handle initial open index (viewport transfer) ─────────────
  useEffect(() => {
    if (initialOpenIndex !== null && initialOpenIndex >= 0 && initialOpenIndex < features.length) {
      // Small delay to ensure DOM is ready and animate smoothly
      requestAnimationFrame(() => {
        openPanel(initialOpenIndex);
        openIndex.current = initialOpenIndex;
      });
    }
  }, [initialOpenIndex, features.length, openPanel]);

  return (
    <div className="accordion-list" role="list">
      {features.map((feature, index) => (
        <div
          key={feature.id}
          ref={setPanelRef(index)}
          className="accordion-item"
          role="listitem"
          data-reveal
          data-reveal-direction={feature.revealDirection || 'left'}
        >
          <button
            ref={setButtonRef(index)}
            className="accordion-item__trigger"
            type="button"
            aria-expanded="false"
            aria-controls={`accordion-panel-${feature.id}`}
            onClick={() => handleToggle(index)}
          >
            <div className="accordion-item__trigger-content">
              <svg
                className="accordion-item__icon"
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
              <span className="accordion-item__title">{feature.title}</span>
            </div>
            <svg
              className="accordion-item__chevron"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <div
            ref={setContentRef(index)}
            id={`accordion-panel-${feature.id}`}
            className="accordion-item__content"
            role="region"
            aria-labelledby={`accordion-trigger-${feature.id}`}
          >
            <p className="accordion-item__description">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
