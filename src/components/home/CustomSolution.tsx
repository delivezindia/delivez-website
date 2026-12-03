export default function CustomSolution() {
  return (
    <section>
      <div className="w">
        <div className="hx-cta">
          <div>
            <span className="tg" style={{ color: "#FFD400" }}>Get started</span>
            <h2>Need a customised solution?</h2>
            <p>Talk to a Delivez logistics expert and get a plan within 24 hours. Or download the app and send your first parcel today.</p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "18px", position: "relative", zIndex: "1" }}>
              <a className="btn b-y" href="/cost-benchmark/">Get a quote →</a>
              <a className="btn b-line" style={{ color: "#fff", boxShadow: "inset 0 0 0 1.5px #444" }} href="/create-account/">Create an account</a>
              <a className="btn b-line" style={{ color: "#fff", boxShadow: "inset 0 0 0 1.5px #444" }} href="/apps/">Get the apps</a>
            </div>
          </div>
          <div className="hx-faq" style={{ position: "relative", zIndex: "1" }}>
            <details>
              <summary>Which Delivez service should I use?</summary>
              <p>
                Businesses start with Delivez Biz, personal parcels with Delivez One, minute deliveries with Delivez Now, bikes and trucks with Delivez Go, and home or office moves with Delivez Move.
              </p>
            </details>
            <details>
              <summary>Do you deliver across India?</summary>
              <p>Yes. Delivez covers metros and tier 2 and 3 cities, with same-day and next-day options in major cities.</p>
            </details>
            <details>
              <summary>Can I use one account for everything?</summary>
              <p>Yes. One Delivez account works across all five services, with one wallet and one set of invoices.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
