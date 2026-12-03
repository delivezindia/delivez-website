export default function MovePanel() {
  return (
    <div className="dk-p lt" style={{ background: "linear-gradient(135deg,#FFF6CC 0%,#FFE680 50%,#FFB36B 100%)", color: "#111", top: "calc(118px + 72px)", zIndex: "5" }}>
      <div className="dk-hd">
        <div className="dk-hl">
          <span className="dk-n">5/5</span>
          <span className="dk-lg">
            <img src="img/logo/L19.svg" alt="Delivez Move logo" />
          </span>
          <div className="dk-t">
            <div className="wm">
              DELIVEZ{" "}
              <span>MOVE</span>
            </div>
            <p>{"Moving & relocation · Homes, offices and big items, at a fixed price."}</p>
          </div>
        </div>
        <div className="dk-act">
          <button type="button" className="dk-ar" data-d="0" aria-label="Previous">←</button>
          <button type="button" className="dk-ar" data-d="1" aria-label="Next">→</button>
          <a className="dk-cta" href="/move/">Get a moving quote →</a>
        </div>
      </div>
      <div className="dk-g">
        <div className="dk-c dk-pc">
          <img src="img/v6/P-move.webp" alt="Delivez movers carrying a wrapped sofa from a Delivez truck" loading="lazy" />
        </div>
        <a className="dk-c" href="/packers-movers-home/">
          <div className="dk-v" style={{ background: "#FFF3B0" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="0" y="172" width="300" height="28" fill="#2A2A2A" />
              <line className="dkx-dash" x1="0" y1="186" x2="300" y2="186" stroke="#FFD400" strokeWidth="3" strokeDasharray="16 12" />
              <text className="" x="50" y="110" textAnchor="middle" dominantBaseline="middle" fontSize="56">🏠</text>
              <g transform="translate(170 128)">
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
              <g className="dkx-load" style={{ animationDelay: "0.0s" }}>
                <rect x="40" y="140" width="30" height="24.0" rx="4" fill="#F2B100" />
                <rect x="52.0" y="140" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-load" style={{ animationDelay: "1.2s" }}>
                <rect x="40" y="140" width="30" height="24.0" rx="4" fill="#E8130F" />
                <rect x="52.0" y="140" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
              <g className="dkx-load" style={{ animationDelay: "2.4s" }}>
                <rect x="40" y="140" width="30" height="24.0" rx="4" fill="#FFD400" />
                <rect x="52.0" y="140" width="6" height="24.0" fill="#fff" opacity=".5" />
              </g>
            </svg>
            <span className="ch">Free survey</span>
          </div>
          <div className="dk-b">
            <b>
              Home moving
              <i>↗</i>
            </b>
            <small>Packing, moving and unpacking</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/office-relocation/">
          <div className="dk-v" style={{ background: "#EAF1FF" }}>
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
              <text className="dkx-bob" x="60" y="70" textAnchor="middle" dominantBaseline="middle" fontSize="44">🏢</text>
            </svg>
            <span className="ch">Weekend move</span>
          </div>
          <div className="dk-b">
            <b>
              Office relocation
              <i>↗</i>
            </b>
            <small>Planned moves with zero downtime</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/packers-movers-home/">
          <div className="dk-v" style={{ background: "#FFE9E3" }}>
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
            <span className="ch">Insured transit</span>
          </div>
          <div className="dk-b">
            <b>
              {"Packers & movers"}
              <i>↗</i>
            </b>
            <small>Trained crew, quality packing</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/car-relocation/">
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">🚗</text>
            </svg>
            <span className="ch">Pan-India</span>
          </div>
          <div className="dk-b">
            <b>
              Car transport
              <i>↗</i>
            </b>
            <small>Door-to-door enclosed carriers</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/two-wheeler-relocation/">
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
              <text className="dkx-bob" x="240" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="30">🛵</text>
            </svg>
            <span className="ch">Doorstep pickup</span>
          </div>
          <div className="dk-b">
            <b>
              Bike transport
              <i>↗</i>
            </b>
            <small>Two-wheelers moved safely</small>
            <span>Explore →</span>
          </div>
        </a>
        <a className="dk-c" href="/warehouse-relocation/">
          <div className="dk-v" style={{ background: "#FFF1EC" }}>
            <svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <path id="dkr34" d="M40 150 L110 70 L190 120 L260 50" fill="none" stroke="#E8130F" strokeWidth="3" strokeDasharray="8 7" className="dkx-dash" />
              <circle cx="40" cy="150" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle cx="110" cy="70" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="190" cy="120" r="9" fill="#FFD400" stroke="#fff" strokeWidth="3" />
              <circle cx="260" cy="50" r="9" fill="#111" stroke="#fff" strokeWidth="3" />
              <circle r="7" fill="#E8130F">
                <animateMotion dur="3.6s" repeatCount="indefinite" path="M40 150 L110 70 L190 120 L260 50" />
              </circle>
              <text className="" x="260" y="26" textAnchor="middle" dominantBaseline="middle" fontSize="24">🏭</text>
            </svg>
            <span className="ch">Planned in phases</span>
          </div>
          <div className="dk-b">
            <b>
              Warehouse relocation
              <i>↗</i>
            </b>
            <small>Stock and racks moved on schedule</small>
            <span>Explore →</span>
          </div>
        </a>
      </div>
    </div>
  );
}
