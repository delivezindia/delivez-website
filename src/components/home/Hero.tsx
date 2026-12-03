export default function Hero() {
  return (
    <section className="hx-hero">
      <div className="w">
        <div className="hx-hg">
          <div>
            <span className="tg">India's connected logistics network</span>
            <h1>
              Everything that moves your{" "}
              <span className="hx-rot" id="hxRot">business</span>
              , on one network.
            </h1>
            <p className="hx-lede">
              Parcels, meals, medicines, bikes, trucks, warehouses and home moves. Five Delivez services, one account, live tracking and proof of delivery on every order.
            </p>
            <div className="hx-int" id="hxInt" role="tablist">
              <button type="button" className="on" data-p="ship">📦 Send a parcel</button>
              {" "}
              <button type="button" data-p="now">⚡ Order in minutes</button>
              {" "}
              <button type="button" data-p="go">🚚 Book a bike or truck</button>
              {" "}
              <button type="button" data-p="biz">🏢 Business logistics</button>
              {" "}
              <button type="button" data-p="move">🏠 Move home</button>
            </div>
            <div className="hx-qa">
              <div className="p on" data-p="ship">
                <div className="hx-row">
                  <div className="hx-f">
                    <label htmlFor="sF">From pin code</label>
                    <input id="sF" inputMode="numeric" maxLength={6} defaultValue="560034" />
                  </div>
                  <div className="hx-f">
                    <label htmlFor="sT">To pin code</label>
                    <input id="sT" inputMode="numeric" maxLength={6} defaultValue="400001" />
                  </div>
                  <div className="hx-f">
                    <label htmlFor="sW">Weight</label>
                    <select id="sW" defaultValue="1">
                      <option value="0">Up to 500 g</option>
                      <option value="1">Up to 1 kg</option>
                      <option value="2">Up to 2 kg</option>
                      <option value="3">Up to 3 kg</option>
                    </select>
                  </div>
                </div>
                <div className="hx-res">
                  <div className="r">
                    <b id="sP">₹159</b>
                    <span id="sE">2-day delivery · OneRate™, all-inclusive</span>
                  </div>
                  <a className="btn b-red" href="/one/">Book with Delivez One →</a>
                </div>
                <div className="hx-chips" id="sOpt" style={{ marginTop: "10px" }} />
              </div>
              <div className="p" data-p="now">
                <div className="hx-chips" id="nC">
                  <button type="button" className="on" data-t="30–40 min" data-u="/now/food/">🍱 Food</button>
                  {" "}
                  <button type="button" data-t="15–25 min" data-u="/now/grocery/">🛒 Grocery</button>
                  {" "}
                  <button type="button" data-t="20–30 min" data-u="/now/pharmacy/">💊 Pharmacy</button>
                  {" "}
                  <button type="button" data-t="30–60 min" data-u="/now/local-stores/">🏪 Local shops</button>
                  {" "}
                  <button type="button" data-t="10–20 min" data-u="/now/rush-store/">🏃 Rush store</button>
                </div>
                <div className="hx-res">
                  <div className="r">
                    <b id="nT">30–40 min</b>
                    <span>typical delivery time in your area</span>
                  </div>
                  <a className="btn b-red" id="nGo" href="/now/food/">Order on Delivez Now →</a>
                </div>
              </div>
              <div className="p" data-p="go">
                <div className="hx-row">
                  <div className="hx-f">
                    <label htmlFor="gP">Pickup</label>
                    <input id="gP" defaultValue="Koramangala, Bengaluru" />
                  </div>
                  <div className="hx-f">
                    <label htmlFor="gD">Drop</label>
                    <input id="gD" defaultValue="Whitefield, Bengaluru" />
                  </div>
                  <div className="hx-f">
                    <label htmlFor="gV">Vehicle</label>
                    <select id="gV">
                      <option value="0">Bike · up to 20 kg</option>
                      <option value="1">3-Wheeler · up to 500 kg</option>
                      <option value="2">Pickup 8 ft · up to 1.25 t</option>
                      <option value="3">14 ft truck · up to 4 t</option>
                      <option value="4">20 ft truck · up to 7 t</option>
                    </select>
                  </div>
                </div>
                <div className="hx-res">
                  <div className="r">
                    <b id="gB">Bike</b>
                    <span id="gS">Documents, parcels and food. Upfront fare before you book.</span>
                  </div>
                  <a className="btn b-red" href="/go/">Book on Delivez Go →</a>
                </div>
              </div>
              <div className="p" data-p="biz">
                <div className="hx-chips" id="bC">
                  <button type="button" className="on" data-u="/fulfilment-centres/">Fulfilment</button>
                  {" "}
                  <button type="button" data-u="/warehousing/">Warehousing</button>
                  {" "}
                  <button type="button" data-u="/full-truck-load/">{"FTL & line haul"}</button>
                  {" "}
                  <button type="button" data-u="/last-mile/">Last mile</button>
                  {" "}
                  <button type="button" data-u="/returns/">Returns</button>
                  {" "}
                  <button type="button" data-u="/cold-chain-storage/">Cold chain</button>
                  {" "}
                  <button type="button" data-u="/wms/">{"WMS & tech"}</button>
                </div>
                <div className="hx-res">
                  <div className="r">
                    <b id="bN">1 service</b>
                    <span id="bL">Pick everything you need. One plan, one account manager.</span>
                  </div>
                  <a className="btn b-red" href="/cost-benchmark/">Get a business quote →</a>
                </div>
              </div>
              <div className="p" data-p="move">
                <div className="hx-row">
                  <div className="hx-f">
                    <label htmlFor="mF">Moving from</label>
                    <select id="mF">
                      <option>Bengaluru</option>
                      <option>Mumbai</option>
                      <option>Delhi NCR</option>
                      <option>Hyderabad</option>
                      <option>Chennai</option>
                      <option>Pune</option>
                    </select>
                  </div>
                  <div className="hx-f">
                    <label htmlFor="mT">Moving to</label>
                    <select id="mT" defaultValue="Hyderabad">
                      <option>Bengaluru</option>
                      <option>Hyderabad</option>
                      <option>Mumbai</option>
                      <option>Delhi NCR</option>
                      <option>Chennai</option>
                      <option>Pune</option>
                    </select>
                  </div>
                  <div className="hx-f">
                    <label htmlFor="mS">Home size</label>
                    <select id="mS" defaultValue="2">
                      <option value="0">1 RK / studio</option>
                      <option value="1">1 BHK</option>
                      <option value="2">2 BHK</option>
                      <option value="3">3 BHK</option>
                      <option value="4">4 BHK+</option>
                    </select>
                  </div>
                </div>
                <div className="hx-res">
                  <div className="r">
                    <b id="mR">17 ft truck · 3 people</b>
                    <span id="mE">City to city · packing, transit cover and unpacking</span>
                  </div>
                  <a className="btn b-red" href="/move/">Book a free survey →</a>
                </div>
              </div>
              <p className="hx-note" id="hxNote">OneRate™ all-inclusive prices. Shipping-only from ₹55 flat pan-India.</p>
            </div>
          </div>
          <div className="hx-vis" aria-label="Delivez network, live view">
            {" "}
            <img className="hx-ph" src="img/v6/P-hero.webp" alt="The Delivez fleet and team lined up outside a Delivez Fleet hub, from a truck to a two-wheeler" fetchPriority="high" />
            <div className="bar">
              <span>Delivez network</span>
              <span className="hx-live">
                <i />
                Live view
              </span>
            </div>
            <svg id="hxMap" viewBox="0 0 640 600" role="img" aria-label="Map of Delivez hubs connected across India" />
            <div className="hx-fl b">
              <b id="flId">DVZ 4821 · On the way</b>
              <span id="flR">Bengaluru → Mumbai</span>
              <div className="pg">
                <i id="flP" />
              </div>
            </div>
            <div className="hx-fl a">
              <b>Proof of delivery</b>
              <span id="flPod">OTP + photo · Chennai · just now</span>
            </div>
          </div>
        </div>
        <div className="hx-strip">
          <div>
            <span>🗺️</span>
            <div>
              <b>Pan-India network</b>
              <small>Metros to tier 2 and 3</small>
            </div>
          </div>
          <div>
            <span>⏱️</span>
            <div>
              <b>Minutes to 2 days</b>
              <small>Instant, same-day, next-day</small>
            </div>
          </div>
          <div>
            <span>🚛</span>
            <div>
              <b>Bikes to 20 ft trucks</b>
              <small>In-city and intercity</small>
            </div>
          </div>
          <div>
            <span>📍</span>
            <div>
              <b>Live tracking + proof</b>
              <small>On every single order</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
