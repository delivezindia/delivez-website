export default function HowItWorks() {
  return (
    <section id="how" className="hz-sec">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">How Delivez works</span>
            <h2>
              From booking to doorstep,{" "}
              <em>one record.</em>
            </h2>
            <p className="sub">Every handover is scanned, so you and your customer always know where things stand.</p>
          </div>
        </div>
        <img className="hz-ban" src="img/v6/P-family.webp" alt="A Delivez associate handing a parcel to a customer at her door" loading="lazy" />
        <div className="hw" id="hw">
          <div className="hw-trk">
            <svg viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
              <rect x="0" y="58" width="1000" height="22" rx="11" fill="#2A2A2A" />
              <line className="hw-dash" x1="10" y1="69" x2="990" y2="69" stroke="#FFD400" strokeWidth="3" strokeDasharray="18 14" />
              <rect id="hwFill" x="0" y="58" width="0" height="22" rx="11" fill="url(#hwG)" opacity=".35" />
              <defs>
                <linearGradient id="hwG">
                  <stop offset="0" stopColor="#E8130F" />
                  <stop offset="1" stopColor="#FFD400" />
                </linearGradient>
              </defs>
            </svg>
            <svg className="hw-veh" id="hwV" viewBox="0 0 110 52" width="96" height="46" aria-hidden="true">
              <g>
                <rect x="0" y="0" width="74" height="38" rx="5" fill="#E8130F" />
                <text x="8" y="25" fontFamily="Arial" fontWeight="900" fontStyle="italic" fontSize="11" fill="#fff">DELIVEZ</text>
                <path d="M74 9h20l12 14v15H74z" fill="#FFD400" />
                <rect x="79" y="13" width="13" height="9" rx="2" fill="#9FD3FF" />
                <circle cx="20" cy="42" r="8" fill="#111" />
                <circle cx="20" cy="42" r="3" fill="#ddd" />
                <circle cx="90" cy="42" r="8" fill="#111" />
                <circle cx="90" cy="42" r="3" fill="#ddd" />
              </g>
            </svg>
            <span className="hw-pin" style={{ left: "6%" }}>
              <i>📲</i>
            </span>
            <span className="hw-pin" style={{ left: "28%" }}>
              <i>🛵</i>
            </span>
            <span className="hw-pin" style={{ left: "50%" }}>
              <i>🏬</i>
            </span>
            <span className="hw-pin" style={{ left: "72%" }}>
              <i>🛣️</i>
            </span>
            <span className="hw-pin" style={{ left: "94%" }}>
              <i>✅</i>
            </span>
          </div>
          <div className="hw-g">
            <button type="button" className="hw-c" data-i="0">
              <span className="n">01</span>
              <span className="e">📲</span>
              <b>Book</b>
              <small>App, website, API or your store</small>
              <span className="bar">
                <i />
              </span>
            </button>
            <button type="button" className="hw-c" data-i="1">
              <span className="n">02</span>
              <span className="e">🛵</span>
              <b>Pick up</b>
              <small>Rider or truck at your door</small>
              <span className="bar">
                <i />
              </span>
            </button>
            <button type="button" className="hw-c" data-i="2">
              <span className="n">03</span>
              <span className="e">🏬</span>
              <b>{"Hub & sort"}</b>
              <small>Scanned, weighed, routed</small>
              <span className="bar">
                <i />
              </span>
            </button>
            <button type="button" className="hw-c" data-i="3">
              <span className="n">04</span>
              <span className="e">🛣️</span>
              <b>Line haul</b>
              <small>Corridor trucks, live GPS</small>
              <span className="bar">
                <i />
              </span>
            </button>
            <button type="button" className="hw-c" data-i="4">
              <span className="n">05</span>
              <span className="e">✅</span>
              <b>Delivered</b>
              <small>OTP, photo or signature</small>
              <span className="bar">
                <i />
              </span>
            </button>
          </div>
          <div className="hw-log">
            <span className="lv">
              <i />
              Live scan log · sample
            </span>
            <div id="hwL" />
          </div>
        </div>
      </div>
    </section>
  );
}
