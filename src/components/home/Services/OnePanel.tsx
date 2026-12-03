export default function OnePanel() {
  return (
    <div className="dk-p dk2" style={{ background: "linear-gradient(135deg,#0E0E0E 0%,#232323 55%,#4A3B00 100%)", color: "#fff", top: "calc(118px + 18px)", zIndex: "2" }}>
      <div className="dk-hd">
        <div className="dk-hl">
          <span className="dk-n">2/5</span>
          <span className="dk-lg">
            <img src="img/logo/L09.svg" alt="Delivez One logo" />
          </span>
          <div className="dk-t">
            <div className="wm">
              DELIVEZ{" "}
              <span>ONE</span>
            </div>
            <p>Personal courier · Anything you need moved, done for you.</p>
          </div>
        </div>
        <div className="dk-act">
          <button type="button" className="dk-ar" data-d="0" aria-label="Previous">←</button>
          <button type="button" className="dk-ar" data-d="1" aria-label="Next">→</button>
          <a className="dk-cta" href="/one/">Book with Delivez One →</a>
        </div>
      </div>
      <div className="dk-g">
        <div className="dk-c dk-pc">
          <img src="img/v6/P-one.webp" alt="A Delivez associate handing a parcel to a grandmother at her door" loading="lazy" />
        </div>
        <a className="dk-c" href="/one/">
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">✉️</text>
            </svg>
            <span className="ch">Pickup in 30 min</span>
            <span className="dk-cl">
              <img src="img/logo/L08.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Courier
              <i>↗</i>
            </b>
            <small>Documents and parcels across India</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/one/">
          <div className="dk-v" style={{ background: "#EAF1FF" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="dkx-cloud" style={{ animationDelay: "0s" }}>
                <ellipse cx="60" cy="50" rx="36" ry="13" fill="#fff" />
                <ellipse cx="80" cy="44" rx="24" ry="12" fill="#fff" />
              </g>
              <g className="dkx-cloud" style={{ animationDelay: "-3s" }}>
                <ellipse cx="170" cy="140" rx="36" ry="13" fill="#fff" />
                <ellipse cx="190" cy="134" rx="24" ry="12" fill="#fff" />
              </g>
              <g className="dkx-cloud" style={{ animationDelay: "-6s" }}>
                <ellipse cx="280" cy="50" rx="36" ry="13" fill="#fff" />
                <ellipse cx="300" cy="44" rx="24" ry="12" fill="#fff" />
              </g>
              <g className="dkx-fly" transform="translate(60 70)">
                <g>
                  <path d="M10 40 L150 30 Q172 29 178 36 Q172 43 150 42 L10 50 Z" fill="#fff" stroke="#111" strokeWidth="2.5" />
                  <path d="M80 36 L58 6 L74 6 L112 35 Z" fill="#E8130F" />
                  <path d="M80 44 L58 74 L74 74 L112 45 Z" fill="#E8130F" />
                  <path d="M16 41 L4 20 L18 20 L32 40 Z" fill="#111" />
                </g>
              </g>
              <text className="" x="250" y="160" textAnchor="middle" dominantBaseline="middle" fontSize="28">🧳</text>
            </svg>
            <span className="ch">Home → Airport</span>
            <span className="dk-cl">
              <img src="img/logo/L13.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Airport luggage
              <i>↗</i>
            </b>
            <small>Home, hotel and airport bags</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/one/">
          <div className="dk-v" style={{ background: "#FFE9E3" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path id="dkr13" d="M40 150 L110 70 L190 120 L260 50" fill="none" stroke="#E8130F" strokeWidth="3" strokeDasharray="8 7" className="dkx-dash" />
              <circle cx="40" cy="150" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle cx="110" cy="70" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="190" cy="120" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="260" cy="50" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle r="7" fill="#E8130F">
                <animateMotion dur="3.6s" repeatCount="indefinite" path="M40 150 L110 70 L190 120 L260 50" />
              </circle>
              <text className="" x="260" y="26" textAnchor="middle" dominantBaseline="middle" fontSize="24">🔑</text>
            </svg>
            <span className="ch">Keys · on the way</span>
            <span className="dk-cl">
              <img src="img/logo/L16.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Fetch
              <i>↗</i>
            </b>
            <small>We pick up what you left behind</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/one/">
          <div className="dk-v" style={{ background: "#E8F7EE" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <ellipse className="dkx-sh" cx="150" cy="172" rx="56" ry="9" fill="rgba(0,0,0,.12)" />
              <text className="dkx-bob" x="150" y="96" textAnchor="middle" dominantBaseline="middle" fontSize="82">🎒</text>
            </svg>
            <span className="ch">Rider assigned</span>
            <span className="dk-cl">
              <img src="img/logo/L16.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Forgot something
              <i>↗</i>
            </b>
            <small>Your item, brought to you</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/one/">
          <div className="dk-v" style={{ background: "#F3EDFC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="dkx-spin">
                <circle cx="150" cy="100" r="66" fill="none" stroke="#E8130F" strokeWidth="6" strokeDasharray="26 12" strokeLinecap="round" />
              </g>
              <text className="dkx-pulse" x="150" y="100" textAnchor="middle" dominantBaseline="middle" fontSize="56">📦</text>
            </svg>
            <span className="ch">Pickup booked</span>
            <span className="dk-cl">
              <img src="img/logo/L14.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Return pickup
              <i>↗</i>
            </b>
            <small>Returns without the hassle</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/one/">
          <div className="dk-v" style={{ background: "#FFF1EC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <circle className="dkx-ring" style={{ animationDelay: "0.0s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <circle className="dkx-ring" style={{ animationDelay: "0.8s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <circle className="dkx-ring" style={{ animationDelay: "1.6s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <text className="dkx-pulse" x="150" y="100" textAnchor="middle" dominantBaseline="middle" fontSize="60">🔒</text>
            </svg>
            <span className="ch">OTP handover</span>
            <span className="dk-cl">
              <img src="img/logo/L17.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Vault
              <i>↗</i>
            </b>
            <small>Sealed, verified confidential delivery</small>
            <span>Explore →</span>
          </div>
        </a>
      </div>
    </div>
  );
}
