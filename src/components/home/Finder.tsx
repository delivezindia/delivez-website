export default function Finder() {
  return (
    <section className="hx-alt" id="finder">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Not sure where to start?</span>
            <h2>
              Find your{" "}
              <em>Delivez</em>
              {" "}in three taps.
            </h2>
          </div>
        </div>
        <div className="hx-fd">
          <div className="hx-q">
            <h4>1. Who is it for?</h4>
            <div className="hx-chips" data-q="0">
              <button type="button" className="on" data-v="biz">My business</button>
              <button type="button" data-v="me">Me personally</button>
            </div>
            <h4>2. What do you need?</h4>
            <div className="hx-chips" data-q="1">
              <button type="button" className="on" data-v="parcel">Send parcels or documents</button>
              <button type="button" data-v="instant">Groceries, meals or medicines</button>
              <button type="button" data-v="vehicle">A bike or truck</button>
              <button type="button" data-v="store">Store and ship my stock</button>
              <button type="button" data-v="move">Move home or office</button>
            </div>
            <h4>3. How soon?</h4>
            <div className="hx-chips" data-q="2">
              <button type="button" data-v="min">In minutes</button>
              <button type="button" className="on" data-v="today">Today</button>
              <button type="button" data-v="week">This week</button>
            </div>
          </div>
          <div className="hx-rec" aria-live="polite">
            <span className="tg" style={{ color: "#FFD400" }}>We recommend</span>
            <div className="wm" id="fdW">
              DELIVEZ{" "}
              <span>BIZ</span>
            </div>
            <p id="fdP">Business shipping on OneRate™ pricing with same-day pickups, live tracking and COD.</p>
            <a className="btn b-y" id="fdA" href="#">Go to Delivez Biz →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
