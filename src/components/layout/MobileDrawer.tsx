/** Slide-in menu for phones. Its links are filled in by public/js/layout/menu.js. */
import BookOptions from "./BookOptions";
import LogoMark from "./LogoMark";

export default function MobileDrawer() {
  return (
    <>
      <div className="scrim" id="scrim" />
      <aside className="drawer" id="drawer" aria-label="Menu">
        <div className="drawer-head">
          <span className="logo dz-logo">
            <LogoMark />
          </span>
          {" "}
          <button className="icon-btn" id="drawerClose" aria-label="Close menu">
            <svg className="i" viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="drawer-body" id="drawerBody" />
        <div className="drawer-foot">
          <a href="#track" className="btn btn-k">Track a shipment</a>
          <details className="bkp bkp-d">
            <summary>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7" />
              </svg>
              Book Now
              <svg className="bkp-chev" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </summary>
            <div className="bkp-dbody">
              <BookOptions trackInputId="bkpTrackD" />
            </div>
          </details>
        </div>
      </aside>
    </>
  );
}
