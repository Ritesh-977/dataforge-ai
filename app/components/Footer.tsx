/**
 * Footer — Simple, semantic footer with product links.
 */
export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="footer__logo-icon"
              aria-hidden="true"
            >
              <path d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
            </svg>
            DataForge AI
          </span>
          <p className="footer__tagline">
            Intelligent data automation for modern teams.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer navigation">
          <div className="footer__nav-group">
            <h3 className="footer__nav-title">Product</h3>
            <ul className="footer__nav-list">
              <li><a href="#features" className="footer__link">Features</a></li>
              <li><a href="#pricing" className="footer__link">Pricing</a></li>
              <li><a href="#" className="footer__link">Integrations</a></li>
              <li><a href="#" className="footer__link">Changelog</a></li>
            </ul>
          </div>
          <div className="footer__nav-group">
            <h3 className="footer__nav-title">Company</h3>
            <ul className="footer__nav-list">
              <li><a href="#" className="footer__link">About</a></li>
              <li><a href="#" className="footer__link">Blog</a></li>
              <li><a href="#" className="footer__link">Careers</a></li>
              <li><a href="#" className="footer__link">Contact</a></li>
            </ul>
          </div>
          <div className="footer__nav-group">
            <h3 className="footer__nav-title">Legal</h3>
            <ul className="footer__nav-list">
              <li><a href="#" className="footer__link">Privacy</a></li>
              <li><a href="#" className="footer__link">Terms</a></li>
              <li><a href="#" className="footer__link">Security</a></li>
            </ul>
          </div>
        </nav>

        <div className="footer__bottom">
          <p className="footer__copyright">
            &copy; {new Date().getFullYear()} DataForge AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
