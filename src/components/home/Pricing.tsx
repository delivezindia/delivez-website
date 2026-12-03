export default function Pricing() {
  return (
    <section className="hx-alt" id="pricing">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Simple, upfront pricing</span>
            <h2>
              Two plans.{" "}
              <em>No surprise charges.</em>
            </h2>
            <p className="sub">Let Delivez run your whole fulfilment, or just ship with us. Flat prices, anywhere in India.</p>
          </div>
        </div>
        <div className="pz-g">
          <div className="pz a">
            <div className="tp">
              <div>
                <span className="k">Delivez OneRate™ · All-inclusive</span>
                <h3>
                  Full fulfilment,
                  <br />
                  one price per order
                </h3>
              </div>
              <div className="fr">
                <small>from</small>
                <b>₹139</b>
              </div>
            </div>
            <div className="inc">
              <span>Storage</span>
              <span>{"Fulfilment (pick & pack)"}</span>
              <span>Packaging</span>
              <span>Quality check</span>
              <span>Returns handling</span>
              <span>Pan-India shipping</span>
              <span>COD</span>
              <span>Live tracking</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Weight</th>
                  <th>2-Day</th>
                  <th>Next-Day</th>
                  <th>Same-Day</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Up to 500 g</td>
                  <td>
                    <b>₹139</b>
                  </td>
                  <td>₹169</td>
                  <td>₹199</td>
                </tr>
                <tr>
                  <td>Up to 1 kg</td>
                  <td>
                    <b>₹159</b>
                  </td>
                  <td>₹189</td>
                  <td>₹219</td>
                </tr>
                <tr>
                  <td>Up to 2 kg</td>
                  <td>
                    <b>₹199</b>
                  </td>
                  <td>₹229</td>
                  <td>₹269</td>
                </tr>
                <tr>
                  <td>Up to 3 kg</td>
                  <td>
                    <b>₹249</b>
                  </td>
                  <td>₹279</td>
                  <td>₹329</td>
                </tr>
              </tbody>
            </table>
            <p className="nt">Per order, everything from shelf to doorstep. Same-day for orders before 4 PM.</p>
            <a className="cta" href="/onerate-500g/">See OneRate™ plans →</a>
          </div>
          <div className="pz b">
            <div className="tp">
              <div>
                <span className="k">Shipping only</span>
                {" "}
                <span className="flat">FLAT PAN-INDIA</span>
                <h3>
                  You pack,
                  <br />
                  we ship anywhere
                </h3>
              </div>
              <div className="fr">
                <small>from</small>
                <b>₹55</b>
              </div>
            </div>
            <div className="inc">
              <span>Pickup</span>
              <span>Pan-India delivery</span>
              <span>COD</span>
              <span>RTO</span>
              <span>Exchange</span>
              <span>Live tracking</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Weight</th>
                  <th>Flat price · anywhere in India</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Up to 500 g</td>
                  <td>
                    <b>₹55</b>
                  </td>
                </tr>
                <tr>
                  <td>Up to 1 kg</td>
                  <td>
                    <b>₹65</b>
                  </td>
                </tr>
                <tr>
                  <td>Up to 2 kg</td>
                  <td>
                    <b>₹85</b>
                  </td>
                </tr>
                <tr>
                  <td>Up to 3 kg</td>
                  <td>
                    <b>₹105</b>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="nt">One flat price per shipment. COD, RTO and exchange included, with no zone or distance charges.</p>
            <a className="cta" href="/biz-signup/">Start shipping →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
