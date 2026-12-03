export default function GoPanel() {
  return (
    <div className="dk-p dk2" style={{ background: "linear-gradient(135deg,#1A1A1A 0%,#3A0A0A 50%,#E8130F 120%)", color: "#fff", top: "calc(118px + 54px)", zIndex: "4" }}>
      <div className="dk-hd">
        <div className="dk-hl">
          <span className="dk-n">4/5</span>
          <span className="dk-lg">
            <img src="img/logo/L18.svg" alt="Delivez Go logo" />
          </span>
          <div className="dk-t">
            <div className="wm">
              DELIVEZ{" "}
              <span>GO</span>
            </div>
            <p>{"Bikes & trucks · Bikes to 20 ft trucks, on demand."}</p>
          </div>
        </div>
        <div className="dk-act">
          <button type="button" className="dk-ar" data-d="0" aria-label="Previous">←</button>
          <button type="button" className="dk-ar" data-d="1" aria-label="Next">→</button>
          <a className="dk-cta" href="/go/">Book a vehicle →</a>
        </div>
      </div>
      <div className="dk-g">
        <div className="dk-c dk-pc">
          <img src="img/v6/P-go.webp" alt="A Delivez driver giving a thumbs-up from his truck window" loading="lazy" />
        </div>
        <a className="dk-c" href="/go/bike-delivery/instant/">
          <div className="dk-v" style={{ background: "#FFF3B0" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g opacity=".14">
                <rect x="8" y="112" width="24" height="60" rx="3" fill="#111" />
                <rect x="36" y="82" width="20" height="90" rx="3" fill="#111" />
                <rect x="60" y="122" width="30" height="50" rx="3" fill="#111" />
                <rect x="96" y="92" width="22" height="80" rx="3" fill="#111" />
                <rect x="122" y="108" width="34" height="64" rx="3" fill="#111" />
                <rect x="162" y="68" width="20" height="104" rx="3" fill="#111" />
                <rect x="186" y="116" width="30" height="56" rx="3" fill="#111" />
                <rect x="222" y="86" width="24" height="86" rx="3" fill="#111" />
                <rect x="250" y="106" width="34" height="66" rx="3" fill="#111" />
                <rect x="288" y="124" width="16" height="48" rx="3" fill="#111" />
              </g>
              <rect x="0" y="172" width="300" height="28" fill="#2A2A2A" />
              <line className="dkx-dash" x1="0" y1="186" x2="300" y2="186" stroke="#FFD400" strokeWidth="3" strokeDasharray="16 12" />
              <g className="dkx-ride">
                <g transform="translate(0 91)">
                  <g transform="scale(1.4)">
                    <circle cx="16" cy="48" r="10" fill="#111" />
                    <circle cx="16" cy="48" r="4" fill="#ddd" />
                    <circle cx="70" cy="48" r="10" fill="#111" />
                    <circle cx="70" cy="48" r="4" fill="#ddd" />
                    <rect x="2" y="8" width="24" height="20" rx="3" fill="#FFD400" stroke="#111" strokeWidth="1.6" />
                    <text x="14" y="22" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontSize="7" fill="#111">DLZ</text>
                    <path d="M6 44 Q8 30 26 30 H50 L58 14 H64 L58 34 Q70 38 76 46 H56 Q50 36 40 36 H28 Q20 38 18 44 Z" fill="#E8130F" />
                    <rect x="26" y="25" width="22" height="6" rx="3" fill="#111" />
                    <path d="M58 14 L62 4 M58 4 H68" stroke="#111" strokeWidth="3" strokeLinecap="round" />
                    <path d="M38 26 L46 8" stroke="#1E5BB8" strokeWidth="7" strokeLinecap="round" />
                    <path d="M46 10 L60 6" stroke="#1E5BB8" strokeWidth="4" strokeLinecap="round" />
                    <path d="M40 26 L52 30 L54 42" stroke="#333" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <circle cx="49" cy="0" r="7" fill="#E8130F" />
                    <rect x="50" y="-3" width="6" height="4" rx="1" fill="#9FD3FF" />
                  </g>
                </g>
              </g>
            </svg>
            <span className="ch">Pickup in 10 min</span>
          </div>
          <div className="dk-b">
            <b>
              Instant bike
              <i>↗</i>
            </b>
            <small>Small parcels across the city</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/go/truck-booking/3-wheeler/">
          <div className="dk-v" style={{ background: "#E8F7EE" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g opacity=".14">
                <rect x="8" y="112" width="24" height="60" rx="3" fill="#111" />
                <rect x="36" y="82" width="20" height="90" rx="3" fill="#111" />
                <rect x="60" y="122" width="30" height="50" rx="3" fill="#111" />
                <rect x="96" y="92" width="22" height="80" rx="3" fill="#111" />
                <rect x="122" y="108" width="34" height="64" rx="3" fill="#111" />
                <rect x="162" y="68" width="20" height="104" rx="3" fill="#111" />
                <rect x="186" y="116" width="30" height="56" rx="3" fill="#111" />
                <rect x="222" y="86" width="24" height="86" rx="3" fill="#111" />
                <rect x="250" y="106" width="34" height="66" rx="3" fill="#111" />
                <rect x="288" y="124" width="16" height="48" rx="3" fill="#111" />
              </g>
              <rect x="0" y="172" width="300" height="28" fill="#2A2A2A" />
              <line className="dkx-dash" x1="0" y1="186" x2="300" y2="186" stroke="#FFD400" strokeWidth="3" strokeDasharray="16 12" />
              <g className="dkx-drive3">
                <g transform="scale(1.1)">
                  <rect x="0" y="0" width="66" height="40" rx="5" fill="#E8130F" />
                  <rect x="0" y="0" width="66" height="9" rx="4" fill="#FFD400" />
                  <text x="33" y="28" textAnchor="middle" fontFamily="Arial" fontWeight="900" fontStyle="italic" fontSize="11" fill="#fff">DELIVEZ</text>
                  <path d="M66 6 H84 Q98 8 100 30 V44 H66 Z" fill="#FFD400" stroke="#111" strokeWidth="2" />
                  <path d="M72 10 H84 Q92 12 94 24 H72 Z" fill="#9FD3FF" />
                  <rect x="66" y="40" width="34" height="5" fill="#111" />
                  <circle cx="18" cy="48" r="8" fill="#111" />
                  <circle cx="18" cy="48" r="3" fill="#ddd" />
                  <circle cx="90" cy="48" r="8" fill="#111" />
                  <circle cx="90" cy="48" r="3" fill="#ddd" />
                </g>
              </g>
            </svg>
            <span className="ch">Up to 500 kg</span>
          </div>
          <div className="dk-b">
            <b>
              3-wheeler
              <i>↗</i>
            </b>
            <small>Delivez cargo 3-wheeler for cartons and restocks</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/go/truck-booking/mini-truck-7ft/">
          <div className="dk-v" style={{ background: "#FFE9E3" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g opacity=".14">
                <rect x="8" y="112" width="24" height="60" rx="3" fill="#111" />
                <rect x="36" y="82" width="20" height="90" rx="3" fill="#111" />
                <rect x="60" y="122" width="30" height="50" rx="3" fill="#111" />
                <rect x="96" y="92" width="22" height="80" rx="3" fill="#111" />
                <rect x="122" y="108" width="34" height="64" rx="3" fill="#111" />
                <rect x="162" y="68" width="20" height="104" rx="3" fill="#111" />
                <rect x="186" y="116" width="30" height="56" rx="3" fill="#111" />
                <rect x="222" y="86" width="24" height="86" rx="3" fill="#111" />
                <rect x="250" y="106" width="34" height="66" rx="3" fill="#111" />
                <rect x="288" y="124" width="16" height="48" rx="3" fill="#111" />
              </g>
              <rect x="0" y="172" width="300" height="28" fill="#2A2A2A" />
              <line className="dkx-dash" x1="0" y1="186" x2="300" y2="186" stroke="#FFD400" strokeWidth="3" strokeDasharray="16 12" />
              <g className="dkx-drive">
                <g transform="scale(1)">
                  <rect x="0" y="0" width="74" height="38" rx="5" fill="#E8130F" />
                  <text x="8" y="25" fontFamily="Arial" fontWeight="900" fontStyle="italic" fontSize="11" fill="#fff">DELIVEZ</text>
                  <path d="M74 9h20l12 14v15H74z" fill="#111" />
                  <rect x="79" y="13" width="13" height="9" rx="2" fill="#9FD3FF" />
                  <circle cx="20" cy="41" r="8" fill="#111" />
                  <circle cx="20" cy="41" r="3" fill="#ddd" />
                  <circle cx="90" cy="41" r="8" fill="#111" />
                  <circle cx="90" cy="41" r="3" fill="#ddd" />
                </g>
              </g>
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">📦</text>
            </svg>
            <span className="ch">Up to 1.25 t</span>
          </div>
          <div className="dk-b">
            <b>
              Mini truck
              <i>↗</i>
            </b>
            <small>7–8 ft for furniture and stock runs</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/go/truck-booking/14ft/">
          <div className="dk-v" style={{ background: "#EAF1FF" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g opacity=".14">
                <rect x="8" y="112" width="24" height="60" rx="3" fill="#111" />
                <rect x="36" y="82" width="20" height="90" rx="3" fill="#111" />
                <rect x="60" y="122" width="30" height="50" rx="3" fill="#111" />
                <rect x="96" y="92" width="22" height="80" rx="3" fill="#111" />
                <rect x="122" y="108" width="34" height="64" rx="3" fill="#111" />
                <rect x="162" y="68" width="20" height="104" rx="3" fill="#111" />
                <rect x="186" y="116" width="30" height="56" rx="3" fill="#111" />
                <rect x="222" y="86" width="24" height="86" rx="3" fill="#111" />
                <rect x="250" y="106" width="34" height="66" rx="3" fill="#111" />
                <rect x="288" y="124" width="16" height="48" rx="3" fill="#111" />
              </g>
              <rect x="0" y="172" width="300" height="28" fill="#2A2A2A" />
              <line className="dkx-dash" x1="0" y1="186" x2="300" y2="186" stroke="#FFD400" strokeWidth="3" strokeDasharray="16 12" />
              <g className="dkx-drive">
                <g transform="scale(1)">
                  <rect x="0" y="0" width="74" height="38" rx="5" fill="#E8130F" />
                  <text x="8" y="25" fontFamily="Arial" fontWeight="900" fontStyle="italic" fontSize="11" fill="#fff">DELIVEZ</text>
                  <path d="M74 9h20l12 14v15H74z" fill="#111" />
                  <rect x="79" y="13" width="13" height="9" rx="2" fill="#9FD3FF" />
                  <circle cx="20" cy="41" r="8" fill="#111" />
                  <circle cx="20" cy="41" r="3" fill="#ddd" />
                  <circle cx="90" cy="41" r="8" fill="#111" />
                  <circle cx="90" cy="41" r="3" fill="#ddd" />
                </g>
              </g>
            </svg>
            <span className="ch">Upfront fare</span>
          </div>
          <div className="dk-b">
            <b>
              14–20 ft trucks
              <i>↗</i>
            </b>
            <small>Big loads, in-city and intercity</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/go/intercity/14ft/">
          <div className="dk-v" style={{ background: "#F3EDFC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path id="dkr27" d="M40 150 L110 70 L190 120 L260 50" fill="none" stroke="#E8130F" strokeWidth="3" strokeDasharray="8 7" className="dkx-dash" />
              <circle cx="40" cy="150" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle cx="110" cy="70" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="190" cy="120" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="260" cy="50" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle r="7" fill="#E8130F">
                <animateMotion dur="3.6s" repeatCount="indefinite" path="M40 150 L110 70 L190 120 L260 50" />
              </circle>
              <text className="" x="260" y="26" textAnchor="middle" dominantBaseline="middle" fontSize="24">🛣️</text>
            </svg>
            <span className="ch">Live GPS</span>
          </div>
          <div className="dk-b">
            <b>
              Intercity
              <i>↗</i>
            </b>
            <small>Scheduled city-to-city trips</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/go/business-account/">
          <div className="dk-v" style={{ background: "#FFF1EC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="24" y="22" width="252" height="160" rx="16" fill="#fff" stroke="#E4E4E0" strokeWidth="2" />
              <rect className="dkx-bar" style={{ animationDelay: "0.0s" }} x="40" y="120" width="24" height="50" rx="5" fill="#E8130F" />
              <rect className="dkx-bar" style={{ animationDelay: "0.15s" }} x="78" y="80" width="24" height="90" rx="5" fill="#FFD400" />
              <rect className="dkx-bar" style={{ animationDelay: "0.3s" }} x="116" y="100" width="24" height="70" rx="5" fill="#111" />
              <rect className="dkx-bar" style={{ animationDelay: "0.4s" }} x="154" y="50" width="24" height="120" rx="5" fill="#F2B100" />
              <rect className="dkx-bar" style={{ animationDelay: "0.6s" }} x="192" y="90" width="24" height="80" rx="5" fill="#E8130F" />
              <rect className="dkx-bar" style={{ animationDelay: "0.75s" }} x="230" y="40" width="24" height="130" rx="5" fill="#FFD400" />
              <path className="dkx-draw" d="M40 70 L90 56 L140 64 L190 38 L250 46" fill="none" stroke="#E8130F" strokeWidth="3.5" strokeLinecap="round" />
            </svg>
            <span className="ch">GST invoice</span>
          </div>
          <div className="dk-b">
            <b>
              Go for Business
              <i>↗</i>
            </b>
            <small>Dedicated vehicles and monthly billing</small>
            <span>Explore →</span>
          </div>
        </a>
      </div>
    </div>
  );
}
