/** Top header: logo, main menu (filled in by public/js/layout/menu.js), Book now panel and the mobile menu button. */
import BookOptions from "./BookOptions";
import LogoMark from "./LogoMark";

export default function Header() {
  return (
    <header className="site" id="top">
      <div className="wrap bar">
        <a href="#top" className="logo dz-logo" aria-label="Delivez home">
          <LogoMark />
        </a>
        <nav className="main" aria-label="Primary" id="mainNav" />
        <div className="bar-right">
          <button className="icon-btn search" aria-label="Search">
            <svg className="i" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
          </button>
          <div className="bkp quote" id="bkp">
            <button type="button" className="bkp-btn" id="bkpBtn" aria-expanded="false" aria-controls="bkpPanel">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7" />
              </svg>
              Book Now
              <svg className="bkp-chev" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <div className="bkp-panel" id="bkpPanel" role="region" aria-label="Book a Delivez service">
              <BookOptions trackInputId="bkpTrackH" />
            </div>
          </div>
          <button className="icon-btn burger" id="burger" aria-label="Open menu" aria-expanded="false">
            <svg className="i" viewBox="0 0 24 24">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      <div className="mega" id="mega" role="region" aria-label="Services menu" />
    </header>
  );
}
