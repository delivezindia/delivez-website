export default function DedicatedNetwork() {
  return (
    <section className="hz-sec hx-alt" id="dedicated">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Business network solutions</span>
            <h2>
              A network{" "}
              <em>built just for you.</em>
            </h2>
            <p className="sub">Choose the dedicated pieces you need and we'll design your logistics network around them.</p>
          </div>
        </div>
        <img className="hz-ban" src="img/v6/P-dock.webp" alt="A wrapped pallet at a Delivez dock as a Delivez truck heads out" loading="lazy" />
        <div className="nb-t" id="nbT">
          <button type="button" data-w="3">
            <span>🏢</span>
            Dedicated warehouse
          </button>
          <button type="button" data-w="2">
            <span>🏭</span>
            Dedicated hub
          </button>
          <button type="button" className="on" data-w="2">
            <span>🚚</span>
            Dedicated fleet
          </button>
          <button type="button" className="on" data-w="1">
            <span>🛣️</span>
            Dedicated route
          </button>
          <button type="button" className="on" data-w="2">
            <span>🛵</span>
            Dedicated last-mile operation
          </button>
          <button type="button" data-w="2">
            <span>🔁</span>
            Dedicated cross-dock
          </button>
          <button type="button" data-w="1">
            <span>📡</span>
            Dedicated control tower
          </button>
        </div>
        <div className="nb-s">
          <div className="nb-sum">
            <span className="k">Your dedicated network</span>
            <b className="n" id="nbN">3 pieces</b>
            <div className="ch" id="nbC" />
            <div className="bar">
              <i id="nbBar" />
            </div>
            <p style={{ margin: "10px 0 0", fontSize: "13.5px", fontWeight: "700" }} id="nbG">Typical go-live: 3–5 weeks</p>
          </div>
          <form className="hz-card nb-f" id="nbF" data-prevent-submit="">
            <div className="hz-f">
              <label htmlFor="nbCo">Company *</label>
              <input id="nbCo" required />
            </div>
            <div className="hz-f">
              <label htmlFor="nbEm">Work email *</label>
              <input id="nbEm" type="email" required />
            </div>
            <div className="hz-f">
              <label htmlFor="nbRg">Main region</label>
              <select id="nbRg">
                <option>Pan-India</option>
                <option>South India</option>
                <option>West India</option>
                <option>North India</option>
                <option>East India</option>
              </select>
            </div>
            <div className="hz-f" style={{ alignSelf: "end" }}>
              <button className="hz-btn" type="submit">Design my logistics network →</button>
            </div>
            <div className="hz-ok" id="nbOk" aria-live="polite" />
          </form>
        </div>
      </div>
    </section>
  );
}
