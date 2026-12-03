export default function Platform() {
  return (
    <section id="platform">
      <div className="w">
        <img className="hz-ban" src="img/v6/P-tower.webp" alt="The Delivez Operations Control Center beside a hub, with a live map of India" loading="lazy" />
      </div>
      <div className="w hx-pl">
        <div>
          <span className="tg">The Delivez platform</span>
          <h2>
            See every order, hub and vehicle{" "}
            <em>in one place.</em>
          </h2>
          <div className="hx-fe">
            <div>
              <span>🗼</span>
              <div>
                <b>Control tower</b>
                <small>Live exceptions, SLA risk and recovery actions.</small>
              </div>
            </div>
            <div>
              <span>🧠</span>
              <div>
                <b>Delivez Intelligence</b>
                <small>Route optimisation, RTO prediction and address checks.</small>
              </div>
            </div>
            <div>
              <span>🏭</span>
              <div>
                <b>{"WMS & order management"}</b>
                <small>Inventory, picking and multi-hub routing.</small>
              </div>
            </div>
            <div>
              <span>🔌</span>
              <div>
                <b>Connects to your stack</b>
                <small>Shopify, Amazon, Flipkart, WooCommerce and APIs.</small>
              </div>
            </div>
          </div>
          <a className="btn b-dark" href="/platform/">Explore the platform →</a>
        </div>
        <div className="hx-db" aria-live="off">
          <div className="bar" style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: "800", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: "12px" }}>
            <span>Control tower · sample data</span>
            <span style={{ color: "#5FE0A0" }}>● Live</span>
          </div>
          <div className="hx-kp">
            <div>
              <span>Orders today</span>
              <b id="k1">12,480</b>
            </div>
            <div>
              <span>On time</span>
              <b id="k2" style={{ color: "#5FE0A0" }}>97.6%</b>
            </div>
            <div>
              <span>In transit</span>
              <b id="k3">3,214</b>
            </div>
            <div>
              <span>Exceptions</span>
              <b id="k4" style={{ color: "#FFD400" }}>18</b>
            </div>
          </div>
          <div className="hx-ev" id="hxEv" />
        </div>
      </div>
    </section>
  );
}
