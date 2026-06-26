'use client';

import { useRef, useEffect, useCallback } from 'react';

/**
 * Navbar — Glassmorphism navigation with scroll-aware styling.
 *
 * Uses useRef + direct DOM manipulation for scroll state changes
 * to avoid re-renders on every scroll event. The navbar gains a
 * backdrop-blur background after scrolling past 80px.
 */
export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const isMenuOpen = useRef(false);

  // ─── Scroll-aware background via DOM manipulation ──────────────
  useEffect(() => {
    let ticking = false;

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          if (navRef.current) {
            if (window.scrollY > 80) {
              navRef.current.classList.add('navbar--scrolled');
            } else {
              navRef.current.classList.remove('navbar--scrolled');
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    isMenuOpen.current = !isMenuOpen.current;
    if (mobileMenuRef.current && hamburgerRef.current) {
      if (isMenuOpen.current) {
        mobileMenuRef.current.classList.add('navbar__mobile-menu--open');
        hamburgerRef.current.classList.add('navbar__hamburger--open');
        hamburgerRef.current.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenuRef.current.classList.remove('navbar__mobile-menu--open');
        hamburgerRef.current.classList.remove('navbar__hamburger--open');
        hamburgerRef.current.setAttribute('aria-expanded', 'false');
      }
    }
  }, []);

  const closeMobileMenu = useCallback(() => {
    isMenuOpen.current = false;
    if (mobileMenuRef.current && hamburgerRef.current) {
      mobileMenuRef.current.classList.remove('navbar__mobile-menu--open');
      hamburgerRef.current.classList.remove('navbar__hamburger--open');
      hamburgerRef.current.setAttribute('aria-expanded', 'false');
    }
  }, []);

  return (
    <nav ref={navRef} className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar__inner">
        <a href="#" className="navbar__brand" aria-label="DataForge AI home">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="navbar__brand-icon"
            aria-hidden="true"
          >
            <path d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
          </svg>
          <span className="navbar__brand-text">DataForge AI</span>
        </a>

        <ul className="navbar__links" role="list">
          <li><a href="#features" className="navbar__link">Features</a></li>
          <li><a href="#pricing" className="navbar__link">Pricing</a></li>
          <li><a href="#" className="navbar__link">Docs</a></li>
        </ul>

        <div className="navbar__actions">
          <a href="#pricing" className="navbar__cta">Get Started</a>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={hamburgerRef}
          className="navbar__hamburger"
          type="button"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          onClick={toggleMobileMenu}
        >
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
          <span className="navbar__hamburger-line" />
        </button>
      </div>

      {/* Mobile dropdown */}
      <div ref={mobileMenuRef} id="mobile-menu" className="navbar__mobile-menu" role="menu">
        <a href="#features" className="navbar__mobile-link" role="menuitem" onClick={closeMobileMenu}>Features</a>
        <a href="#pricing" className="navbar__mobile-link" role="menuitem" onClick={closeMobileMenu}>Pricing</a>
        <a href="#" className="navbar__mobile-link" role="menuitem" onClick={closeMobileMenu}>Docs</a>
        <a href="#pricing" className="navbar__mobile-cta" role="menuitem" onClick={closeMobileMenu}>Get Started</a>
      </div>
    </nav>
  );
}
