export default function Guarantees() {
  return (
    <section className="hz-sec hx-alt" id="guarantees">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">The Delivez guarantees</span>
            <h2>
              Four guarantees,{" "}
              <em>put in writing.</em>
            </h2>
            <p className="sub">
              We take full ownership of your shipments. When we miss, you are credited automatically: no claim forms, no long follow-ups. Hover or tap a card to see the credit.
            </p>
          </div>
        </div>
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <defs>
            <linearGradient id="guG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E8130F" />
              <stop offset="1" stopColor="#FFD400" />
            </linearGradient>
          </defs>
        </svg>
        <div className="gu" id="gu">
          <div className="gu-c" tabIndex={0}>
            <div className="gu-in">
              <div className="gu-f">
                <div className="gu-ring">
                  <svg viewBox="0 0 86 86">
                    <circle className="t" cx="43" cy="43" r="36" />
                    <circle className="p" cx="43" cy="43" r="36" />
                  </svg>
                  <b data-n="100">0%</b>
                </div>
                <h4>🎯 Shipment accuracy</h4>
                <p>Every shipment reaches the right location, person and condition.</p>
                <small>If we miss →</small>
              </div>
              <div className="gu-b">
                <span className="k">If we miss</span>
                <b>Full shipment value credited + free re-shipment</b>
                <p>Credited to your Delivez wallet automatically.</p>
              </div>
            </div>
          </div>
          <div className="gu-c" tabIndex={0}>
            <div className="gu-in">
              <div className="gu-f">
                <div className="gu-ring">
                  <svg viewBox="0 0 86 86">
                    <circle className="t" cx="43" cy="43" r="36" />
                    <circle className="p" cx="43" cy="43" r="36" />
                  </svg>
                  <b data-n="100">0%</b>
                </div>
                <h4>🚚 On-time delivery</h4>
                <p>Committed timelines across India for every service type.</p>
                <small>If we miss →</small>
              </div>
              <div className="gu-b">
                <span className="k">If we miss</span>
                <b>₹100 per shipment, per day of delay</b>
                <p>Calculated from your committed delivery date.</p>
              </div>
            </div>
          </div>
          <div className="gu-c" tabIndex={0}>
            <div className="gu-in">
              <div className="gu-f">
                <div className="gu-ring">
                  <svg viewBox="0 0 86 86">
                    <circle className="t" cx="43" cy="43" r="36" />
                    <circle className="p" cx="43" cy="43" r="36" />
                  </svg>
                  <b data-n="100">0%</b>
                </div>
                <h4>🧾 Billing accuracy</h4>
                <p>Billed only for what you ship. No hidden fees.</p>
                <small>If we miss →</small>
              </div>
              <div className="gu-b">
                <span className="k">If we miss</span>
                <b>2× the incorrect amount credited</b>
                <p>Every invoice line is open to audit.</p>
              </div>
            </div>
          </div>
          <div className="gu-c" tabIndex={0}>
            <div className="gu-in">
              <div className="gu-f">
                <div className="gu-ring">
                  <svg viewBox="0 0 86 86">
                    <circle className="t" cx="43" cy="43" r="36" />
                    <circle className="p" cx="43" cy="43" r="36" />
                  </svg>
                  <b data-n="100">0%</b>
                </div>
                <h4>{"📦 Inventory & asset safety"}</h4>
                <p>Stock, materials and assets handled with care across our network.</p>
                <small>If we miss →</small>
              </div>
              <div className="gu-b">
                <span className="k">If we miss</span>
                <b>Full item value credited</b>
                <p>Backed by cycle counts and CCTV at every hub.</p>
              </div>
            </div>
          </div>
        </div>
        <p className="hz-note">
          Sample guarantee terms for illustration. Final guarantees, eligibility and credit amounts are set out in your service agreement.
        </p>
      </div>
    </section>
  );
}
