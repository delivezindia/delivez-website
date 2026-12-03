/** "Help & Support" button and chat panel (behaviour: public/js/layout/help-widget.js). */
export default function HelpWidget() {
  return (
    <div className="dzh" id="dzh">
      <button type="button" className="dzh-fab" id="dzhFab" aria-expanded="false" aria-controls="dzhPanel">
        <span className="dzh-fi">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            <path d="M8 9h8M8 13h5" />
          </svg>
        </span>
        {" "}
        <span className="dzh-ft">
          <b>{"Help & Support"}</b>
          <small>Instant answers, 24×7</small>
        </span>
      </button>
      <section className="dzh-panel" id="dzhPanel" role="dialog" aria-modal="false" aria-labelledby="dzhTitle">
        <div className="dzh-hd">
          <span className="dzh-mark" aria-hidden="true">
            <svg viewBox="0 0 48 38">
              <path d="M2 6l18 13L2 32z" fill="#D40511" />
              <path d="M12 2l22 17-22 17z" fill="#FFCC00" />
              <path d="M24 4l22 15-22 15z" fill="#111" />
            </svg>
          </span>
          <div className="dzh-ht">
            <b id="dzhTitle">Delivez Help</b>
            <span>
              <i />
              Instant answers · 24×7
            </span>
          </div>
          <button type="button" className="dzh-x" id="dzhClose" aria-label="Close help">
            <svg viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="dzh-log" id="dzhLog" role="log" aria-live="polite" />
        <form className="dzh-in" id="dzhForm" autoComplete="off">
          <label htmlFor="dzhQ" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
            Ask a question
          </label>
          {" "}
          <input id="dzhQ" maxLength={300} placeholder="Ask about tracking, prices, pickups…" />
          {" "}
          <button type="submit" aria-label="Send">
            <svg viewBox="0 0 24 24">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
          </button>
        </form>
        <div className="dzh-foot">
          Automatic answers from Delivez help articles ·{" "}
          <a href="/support/">Help Centre</a>
        </div>
      </section>
    </div>
  );
}
