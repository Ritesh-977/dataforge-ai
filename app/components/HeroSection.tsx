'use client';

import NumberCounter from './NumberCounter';

/**
 * HeroSection — Landing page hero with gradient text, animated background,
 * and staggered entrance animation.
 *
 * Entry animation: fade-in-up, 400ms ease-out, staggered children.
 * All animations via CSS keyframes — no JS animation libraries.
 */
export default function HeroSection() {
  return (
    <header className="hero" role="banner">
      {/* Animated background grid pattern */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid-pattern" />
        <div className="hero__gradient-orb hero__gradient-orb--1" />
        <div className="hero__gradient-orb hero__gradient-orb--2" />
        <div className="hero__gradient-orb hero__gradient-orb--3" />
      </div>

      <div className="hero__content">


        <h1 className="hero__title animate-fade-in-up" style={{ animationDelay: '80ms' }}>
          Transform raw data into
          <span className="hero__title-gradient"> intelligent action</span>
        </h1>

        <p className="hero__subtitle animate-fade-in-up" style={{ animationDelay: '160ms' }}>
          DataForge AI automates your entire data pipeline — from ingestion to insight.
          Build, monitor, and scale with zero manual intervention.
        </p>

        <div className="hero__actions animate-fade-in-up" style={{ animationDelay: '240ms' }}>
          <a href="#pricing" className="hero__cta hero__cta--primary">
            Start Free Trial
            <svg
              className="hero__cta-arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a href="#features" className="hero__cta hero__cta--secondary">
            See how it works
          </a>
        </div>

        <div className="hero__stats animate-fade-in-up" style={{ animationDelay: '320ms' }}>
          <div className="hero__stat">
            <span className="hero__stat-value"><NumberCounter end={10} suffix="B+" duration={2500} /></span>
            <span className="hero__stat-label">Records processed</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value"><NumberCounter end={99.99} decimals={2} suffix="%" duration={2000} /></span>
            <span className="hero__stat-label">Uptime SLA</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value"><NumberCounter end={500} suffix="+" duration={2200} /></span>
            <span className="hero__stat-label">Enterprise teams</span>
          </div>
        </div>
      </div>
    </header>
  );
}
