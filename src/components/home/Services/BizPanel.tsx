export default function BizPanel() {
  return (
    <div className="dk-p lt" style={{ background: "linear-gradient(135deg,#FFE680 0%,#FFD400 45%,#F2B100 100%)", color: "#111", top: "calc(118px + 0px)", zIndex: "1" }}>
      <div className="dk-hd">
        <div className="dk-hl">
          <span className="dk-n">1/5</span>
          <span className="dk-lg">
            <img src="img/logo/L19.svg" alt="Delivez Biz logo" />
          </span>
          <div className="dk-t">
            <div className="wm">
              DELIVEZ{" "}
              <span>BIZ</span>
            </div>
            <p>Business logistics · End-to-end logistics for a bigger tomorrow.</p>
          </div>
        </div>
        <div className="dk-act">
          <button type="button" className="dk-ar" data-d="0" aria-label="Previous">←</button>
          <button type="button" className="dk-ar" data-d="1" aria-label="Next">→</button>
          <a className="dk-cta" href="/cost-benchmark/">Talk to sales →</a>
        </div>
      </div>
      <div className="dk-g">
        <div className="dk-c dk-pc">
          <img src="img/v6/P-biz.webp" alt="A Delivez supervisor with a tablet walking a warehouse aisle" loading="lazy" />
        </div>
        <a className="dk-c" href="/full-truck-load/">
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
            <span className="ch">BLR → MUM · on time</span>
          </div>
          <div className="dk-b">
            <b>
              {"FTL & line haul"}
              <i>↗</i>
            </b>
            <small>Full truck loads across India, on time</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/ecommerce-delivery/">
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
              <text className="" x="240" y="60" textAnchor="middle" dominantBaseline="middle" fontSize="30">🛍️</text>
            </svg>
            <span className="ch">Out for delivery</span>
          </div>
          <div className="dk-b">
            <b>
              E-commerce delivery
              <i>↗</i>
            </b>
            <small>Doorstep delivery for online orders, COD included</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/b2b-cargo-shipping/">
          <div className="dk-v" style={{ background: "#E8F7EE" }}>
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
              <text className="dkx-bob" x="60" y="70" textAnchor="middle" dominantBaseline="middle" fontSize="44">🏭</text>
            </svg>
            <span className="ch">Pallets loaded</span>
          </div>
          <div className="dk-b">
            <b>
              B2B cargo shipping
              <i>↗</i>
            </b>
            <small>Pallets and bulk cargo between businesses</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/hybrid-drone-delivery/">
          <div className="dk-v" style={{ background: "#EEF6FF" }}>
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
              <g className="dkx-dr">
                <rect x="-34" y="-6" width="68" height="12" rx="6" fill="#111" />
                <line x1="-30" y1="-6" x2="-30" y2="-14" stroke="#111" strokeWidth="3" />
                <line x1="30" y1="-6" x2="30" y2="-14" stroke="#111" strokeWidth="3" />
                <ellipse className="dkx-prop" cx="-30" cy="-15" rx="18" ry="3" fill="#E8130F" />
                <ellipse className="dkx-prop" cx="30" cy="-15" rx="18" ry="3" fill="#E8130F" />
                <line x1="0" y1="6" x2="0" y2="22" stroke="#111" strokeWidth="2" />
                <g className="">
                  <rect x="-14" y="22" width="28" height="22.4" rx="4" fill="#F2B100" />
                  <rect x="-3.0" y="22" width="6" height="22.4" fill="#fff" opacity=".5" />
                </g>
              </g>
              <text className="" x="250" y="150" textAnchor="middle" dominantBaseline="middle" fontSize="26">🏠</text>
            </svg>
            <span className="ch">Drone en route</span>
          </div>
          <div className="dk-b">
            <b>
              Hybrid drone delivery
              <i>↗</i>
            </b>
            <small>Drones plus riders for hard-to-reach drops</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/hyperlocal-delivery-business/">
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">🏪</text>
            </svg>
            <span className="ch">30 min–2 hrs</span>
          </div>
          <div className="dk-b">
            <b>
              Hyperlocal business
              <i>↗</i>
            </b>
            <small>Any local shop, delivered in 30 min–2 hrs</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/fulfilment-centres/">
          <div className="dk-v" style={{ background: "#FFF3B0" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <text className="dkx-bob" x="150" y="70" textAnchor="middle" dominantBaseline="middle" fontSize="58">📦</text>
              <rect x="10" y="150" width="280" height="14" rx="7" fill="#111" />
              <circle cx="22" cy="157" r="3" fill="#555" />
              <circle cx="46" cy="157" r="3" fill="#555" />
              <circle cx="70" cy="157" r="3" fill="#555" />
              <circle cx="94" cy="157" r="3" fill="#555" />
              <circle cx="118" cy="157" r="3" fill="#555" />
              <circle cx="142" cy="157" r="3" fill="#555" />
              <circle cx="166" cy="157" r="3" fill="#555" />
              <circle cx="190" cy="157" r="3" fill="#555" />
              <circle cx="214" cy="157" r="3" fill="#555" />
              <circle cx="238" cy="157" r="3" fill="#555" />
              <circle cx="262" cy="157" r="3" fill="#555" />
              <circle cx="286" cy="157" r="3" fill="#555" />
              <g className="dkx-belt" style={{ animationDelay: "0.0s" }}>
                <rect x="0" y="124" width="30" height="24.0" rx="4" fill="#F2B100" />
                <rect x="12.0" y="124" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-belt" style={{ animationDelay: "1.1s" }}>
                <rect x="0" y="124" width="30" height="24.0" rx="4" fill="#E8130F" />
                <rect x="12.0" y="124" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-belt" style={{ animationDelay: "2.2s" }}>
                <rect x="0" y="124" width="30" height="24.0" rx="4" fill="#FFD400" />
                <rect x="12.0" y="124" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-belt" style={{ animationDelay: "3.3s" }}>
                <rect x="0" y="124" width="30" height="24.0" rx="4" fill="#F2B100" />
                <rect x="12.0" y="124" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
            </svg>
            <span className="ch">Orders packed today</span>
          </div>
          <div className="dk-b">
            <b>
              Fulfilment
              <i>↗</i>
            </b>
            <small>Store, pick, pack and ship every order</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/warehousing/">
          <div className="dk-v" style={{ background: "#FFE9E3" }}>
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
              <text className="dkx-bob" x="60" y="70" textAnchor="middle" dominantBaseline="middle" fontSize="44">📦</text>
            </svg>
            <span className="ch">Live stock levels</span>
          </div>
          <div className="dk-b">
            <b>
              Warehousing
              <i>↗</i>
            </b>
            <small>Multi-city warehouses with live inventory</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/last-mile/">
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">📦</text>
            </svg>
            <span className="ch">OTP delivered</span>
          </div>
          <div className="dk-b">
            <b>
              Last mile
              <i>↗</i>
            </b>
            <small>Same-day and next-day doorstep delivery</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/returns/">
          <div className="dk-v" style={{ background: "#F3EDFC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <g className="dkx-spin">
                <circle cx="150" cy="100" r="66" fill="none" stroke="#E8130F" strokeWidth="6" strokeDasharray="26 12" strokeLinecap="round" />
              </g>
              <text className="dkx-pulse" x="150" y="100" textAnchor="middle" dominantBaseline="middle" fontSize="56">🔁</text>
            </svg>
            <span className="ch">Return QC passed</span>
          </div>
          <div className="dk-b">
            <b>
              {"Returns & RTO"}
              <i>↗</i>
            </b>
            <small>Pickups, QC and restock in one flow</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/control-tower/">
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
            <span className="ch">SLA on track</span>
          </div>
          <div className="dk-b">
            <b>
              {"WMS & control tower"}
              <i>↗</i>
            </b>
            <small>See every order, hub and vehicle live</small>
            <span>Explore →</span>
          </div>
        </a>
      </div>
    </div>
  );
}
