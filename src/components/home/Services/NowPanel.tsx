export default function NowPanel() {
  return (
    <div className="dk-p dk2" style={{ background: "linear-gradient(135deg,#B8030F 0%,#E8130F 55%,#FF6A2B 100%)", color: "#fff", top: "calc(118px + 36px)", zIndex: "3" }}>
      <div className="dk-hd">
        <div className="dk-hl">
          <span className="dk-n">3/5</span>
          <span className="dk-lg">
            <img src="img/logo/L20.svg" alt="Delivez Now logo" />
          </span>
          <div className="dk-t">
            <div className="wm">
              DELIVEZ{" "}
              <span>NOW</span>
            </div>
            <p>Instant commerce · Everything around you, delivered in minutes.</p>
          </div>
        </div>
        <div className="dk-act">
          <button type="button" className="dk-ar" data-d="0" aria-label="Previous">←</button>
          <button type="button" className="dk-ar" data-d="1" aria-label="Next">→</button>
          <a className="dk-cta" href="/now/">Start an order →</a>
        </div>
      </div>
      <div className="dk-g">
        <div className="dk-c dk-pc">
          <img src="img/v6/P-now.webp" alt="A Delivez bag packed with biryani, vegetables, milk and medicine" loading="lazy" />
        </div>
        <a className="dk-c" href="/now/food/">
          <div className="dk-v" style={{ background: "#FFF1EC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <ellipse className="dkx-sh" cx="150" cy="172" rx="56" ry="9" fill="rgba(0,0,0,.12)" />
              <text className="dkx-bob" x="150" y="96" textAnchor="middle" dominantBaseline="middle" fontSize="82">🍔</text>
            </svg>
            <span className="ch">30–40 min</span>
            <span className="dk-cl">
              <img src="img/logo/L10.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Food
              <i>↗</i>
            </b>
            <small>Restaurants and cloud kitchens near you</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/now/grocery/">
          <div className="dk-v" style={{ background: "#EAF7EE" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="dkx-drop" style={{ animationDelay: "0.0s" }}>
                <rect x="105" y="150" width="42" height="33.6" rx="4" fill="#F2B100" />
                <rect x="123.0" y="150" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-drop" style={{ animationDelay: "0.5s" }}>
                <rect x="151" y="150" width="42" height="33.6" rx="4" fill="#E8130F" />
                <rect x="169.0" y="150" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-drop" style={{ animationDelay: "1.0s" }}>
                <rect x="105" y="114" width="42" height="33.6" rx="4" fill="#FFD400" />
                <rect x="123.0" y="114" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-drop" style={{ animationDelay: "1.5s" }}>
                <rect x="151" y="114" width="42" height="33.6" rx="4" fill="#F2B100" />
                <rect x="169.0" y="114" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-drop" style={{ animationDelay: "2.0s" }}>
                <rect x="105" y="78" width="42" height="33.6" rx="4" fill="#FFD400" />
                <rect x="123.0" y="78" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-drop" style={{ animationDelay: "2.5s" }}>
                <rect x="151" y="78" width="42" height="33.6" rx="4" fill="#E8130F" />
                <rect x="169.0" y="78" width="6" height="33.6" fill="#fff" opacity=".5" />
              </g>
              <text className="dkx-bob" x="60" y="70" textAnchor="middle" dominantBaseline="middle" fontSize="44">🛒</text>
            </svg>
            <span className="ch">15–25 min</span>
            <span className="dk-cl">
              <img src="img/logo/L05.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Grocery
              <i>↗</i>
            </b>
            <small>Fresh produce and daily staples</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/now/pharmacy/">
          <div className="dk-v" style={{ background: "#EAF1FF" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <circle className="dkx-ring" style={{ animationDelay: "0.0s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <circle className="dkx-ring" style={{ animationDelay: "0.8s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <circle className="dkx-ring" style={{ animationDelay: "1.6s" }} cx="150" cy="100" r="40" fill="none" stroke="#E8130F" strokeWidth="3" />
              <text className="dkx-pulse" x="150" y="100" textAnchor="middle" dominantBaseline="middle" fontSize="60">💊</text>
            </svg>
            <span className="ch">20–30 min</span>
            <span className="dk-cl">
              <img src="img/logo/L11.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Pharmacy
              <i>↗</i>
            </b>
            <small>Medicines and healthcare essentials</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/now/rush-store/">
          <div className="dk-v" style={{ background: "#F3EDFC" }}>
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">⚡</text>
            </svg>
            <span className="ch">10–20 min</span>
            <span className="dk-cl">
              <img src="img/logo/L02.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Rush Store
              <i>↗</i>
            </b>
            <small>Essentials from nearby dark stores</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/now/local-stores/">
          <div className="dk-v" style={{ background: "#FFF3B0" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="dkx-bob">
                <rect x="110" y="18" width="80" height="164" rx="16" fill="#111" />
                <rect x="117" y="30" width="66" height="140" rx="10" fill="#F4F1EA" />
                <path d="M128 150 C 140 110, 160 130, 172 60" fill="none" stroke="#E8130F" strokeWidth="3" strokeDasharray="6 6" />
                <circle r="6" fill="#E8130F">
                  <animateMotion dur="3s" repeatCount="indefinite" path="M128 150 C 140 110, 160 130, 172 60" />
                </circle>
                <circle cx="172" cy="58" r="7" fill="#FFD400" stroke="#111" strokeWidth="2" />
              </g>
              <text className="" x="240" y="60" textAnchor="middle" dominantBaseline="middle" fontSize="30">🏪</text>
            </svg>
            <span className="ch">30–60 min</span>
            <span className="dk-cl">
              <img src="img/logo/L01.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Local shops
              <i>↗</i>
            </b>
            <small>Every neighbourhood store, online</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/now/sell/">
          <div className="dk-v" style={{ background: "#FFE9E3" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <ellipse className="dkx-sh" cx="150" cy="172" rx="56" ry="9" fill="rgba(0,0,0,.12)" />
              <text className="dkx-bob" x="150" y="96" textAnchor="middle" dominantBaseline="middle" fontSize="82">🛻</text>
            </svg>
            <span className="ch">20–40 min</span>
            <span className="dk-cl">
              <img src="img/logo/L06.svg" alt="" />
            </span>
          </div>
          <div className="dk-b">
            <b>
              Street cart
              <i>↗</i>
            </b>
            <small>Street vendors and carts near you</small>
            <span>Explore →</span>
          </div>
        </a>
      </div>
    </div>
  );
}
