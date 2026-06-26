'use client';

import { useRef, useState, useEffect, useCallback } from 'react';

/**
 * useViewportTransition — Cross-viewport state persistence hook.
 *
 * Monitors viewport width via matchMedia (not resize events) and enables
 * transferring an active interaction index (e.g., hovered bento card)
 * from desktop to mobile when the viewport crosses the breakpoint.
 *
 * Context Lock Logic:
 * 1. Desktop: user hovers bento card at index N → activeIndex.current = N
 * 2. Resize crosses breakpoint → handler reads activeIndex ref
 * 3. transferredIndex state is set → accordion auto-opens panel N
 */
export function useViewportTransition(breakpoint: number = 1024) {
  const activeIndex = useRef<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [transferredIndex, setTransferredIndex] = useState<number | null>(null);

  const setActiveIndex = useCallback((index: number | null) => {
    activeIndex.current = index;
  }, []);

  const clearTransferredIndex = useCallback(() => {
    setTransferredIndex(null);
  }, []);

  useEffect(() => {
    // Use matchMedia for clean, debounce-free breakpoint detection
    const mql = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);

    function handleChange(e: MediaQueryListEvent | MediaQueryList) {
      const nowMobile = 'matches' in e ? e.matches : (e as MediaQueryListEvent).matches;

      if (nowMobile && activeIndex.current !== null) {
        // Transfer the active desktop index to mobile accordion state
        setTransferredIndex(activeIndex.current);
      }

      if (!nowMobile) {
        // Switching back to desktop — clear the transferred index
        setTransferredIndex(null);
      }

      setIsMobile(nowMobile);
    }

    // Initial check on mount
    handleChange(mql);

    // Listen for viewport changes
    mql.addEventListener('change', handleChange);

    return () => {
      mql.removeEventListener('change', handleChange);
    };
  }, [breakpoint]);

  return {
    isMobile,
    activeIndex,
    setActiveIndex,
    transferredIndex,
    clearTransferredIndex,
  };
}
