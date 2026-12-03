export default function Conversation() {
  return (
    <section className="hz-sec" id="conversation">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Support that follows your shipment</span>
            <h2>
              One shipment.{" "}
              <em>One conversation.</em>
            </h2>
            <p className="sub">
              Watch a real-looking shipment travel from Bengaluru to Mumbai. Support passes from team to team with the full history attached. Jump in anytime: send a message, flag handling or request a change.
            </p>
          </div>
        </div>
        <img className="hz-ban" src="img/v6/P-tablet.webp" alt="A Delivez team planning routes on a map of India" loading="lazy" />
        <div className="cx" id="cx">
          <div className="cx-top">
            <div className="cx-id">
              <span className="lv">
                <i />
                LIVE DEMO
              </span>
              <b>DVZ784521903</b>
              <span>Bengaluru → Mumbai · SC-DVZ784521903</span>
            </div>
            <div className="cx-bt">
              <button type="button" id="cxP" aria-pressed="true">⏸ Pause</button>
              <button type="button" id="cxB">← Back</button>
              <button type="button" className="y" id="cxN">Move shipment →</button>
            </div>
          </div>
          <div className="cx-route" aria-hidden="true">
            <svg viewBox="0 0 1000 70" preserveAspectRatio="none">
              <path d="M20 40 C 250 0, 420 70, 600 30 S 900 20, 980 40" fill="none" stroke="#2C2C2C" strokeWidth="6" strokeLinecap="round" />
              <path id="cxRP" d="M20 40 C 250 0, 420 70, 600 30 S 900 20, 980 40" fill="none" stroke="url(#cxG)" strokeWidth="6" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="100" />
              <defs>
                <linearGradient id="cxG">
                  <stop offset="0" stopColor="#17B26A" />
                  <stop offset="1" stopColor="#FFD400" />
                </linearGradient>
              </defs>
            </svg>
            <span className="cx-truck" id="cxTr" />
            <span className="cx-c a">Bengaluru</span>
            <span className="cx-c b">Mumbai</span>
          </div>
          <div className="cx-st" id="cxSt" />
          <div className="cx-g">
            <div className="cx-l">
              <div className="cx-p cx-h">
                <h5>
                  <span>Need help with this shipment?</span>
                  <span className="ok">● Live</span>
                </h5>
                <div className="cx-who">
                  <span className="av" id="cxAv">🎧</span>
                  <div>
                    <small>Currently handled by</small>
                    <b id="cxT">Delivez Customer Support</b>
                  </div>
                </div>
                <div className="r">
                  <span>Status</span>
                  <b id="cxS">Order confirmed</b>
                </div>
                <div className="r">
                  <span>Next milestone</span>
                  <b id="cxM">First-mile pickup</b>
                </div>
                <div className="r">
                  <span>ETA</span>
                  <b id="cxE">Thu, 6:00 PM</b>
                </div>
                <div className="cx-ac">
                  <button type="button" className="y" id="cxChat">💬 Chat with team</button>
                  <a href="tel:+918000000000">📞 Call Delivez</a>
                  <button type="button" id="cxReq">✏️ Request a change</button>
                </div>
              </div>
              <div className="cx-p" id="cxRqW">
                <h5>
                  <span>Request a change</span>
                  <span id="cxAt">At: Order confirmed</span>
                </h5>
                <div className="cx-rq" id="cxRq" />
              </div>
            </div>
            <div className="cx-p cx-r">
              <h5>
                <span>Shipment conversation</span>
                <span>Follows the shipment</span>
              </h5>
              <div className="cx-tags" id="cxTg">
                <button type="button">📦 Fragile</button>
                <button type="button">⬆️ Keep upright</button>
                <button type="button">🚫 Do not stack</button>
              </div>
              <div className="cx-chat" id="cxC" aria-live="polite" />
              <form className="cx-in" id="cxF" data-prevent-submit="">
                <input id="cxI" placeholder="Type a message to the team handling your shipment" aria-label="Message" />
                <button type="submit">Send</button>
              </form>
              <div className="cx-qk" id="cxQ">
                <button type="button">Please deliver before 4 PM</button>
                <button type="button">Where is my shipment now?</button>
                <button type="button">Leave it at reception</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
