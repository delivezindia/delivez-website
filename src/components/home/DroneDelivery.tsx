export default function DroneDelivery() {
  return (
    <section className="hz-sec" id="drone">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Hybrid drone delivery</span>
            <h2>
              Drone in the air.{" "}
              <em>Rider at the door.</em>
            </h2>
            <p className="sub">
              For urgent, light shipments, a Delivez drone flies the longest stretch over traffic and a Delivez rider completes the handover at the door. One booking, one tracking link.
            </p>
          </div>
        </div>
        <img className="hz-ban" src="img/v6/P-drone.webp" alt="A Delivez delivery drone flying over the city from a rooftop drone base" loading="lazy" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "14px", marginTop: "18px" }}>
          <div className="hz-card" style={{ padding: "18px" }}>
            <b style={{ display: "block", fontSize: "17px", marginBottom: "6px" }}>🚁 Skips the traffic</b>
            <span style={{ fontSize: "15px", color: "var(--muted)" }}>
              Drones fly between Delivez rooftop bases on set routes, so congested roads don't slow the urgent leg.
            </span>
          </div>
          <div className="hz-card" style={{ padding: "18px" }}>
            <b style={{ display: "block", fontSize: "17px", marginBottom: "6px" }}>🛵 Human handover</b>
            <span style={{ fontSize: "15px", color: "var(--muted)" }}>
              A verified Delivez rider collects from the drone base and delivers to the door with proof of delivery.
            </span>
          </div>
          <div className="hz-card" style={{ padding: "18px" }}>
            <b style={{ display: "block", fontSize: "17px", marginBottom: "6px" }}>💊 Built for urgent items</b>
            <span style={{ fontSize: "15px", color: "var(--muted)" }}>Medicines, lab samples, critical spare parts and documents that can't wait.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
