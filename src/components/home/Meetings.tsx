export default function Meetings() {
  return (
    <section className="hz-sec" id="meet">
      <div className="w">
        <div className="mt">
          <div>
            <span className="tg">Personal 1:1 meetings</span>
            <h2>
              Let's build your{" "}
              <em>strategy together.</em>
            </h2>
            <p className="sub">
              Strong partnerships start with a conversation. Book a one-on-one with our team to explore new ways to work together and take your business further.
            </p>
            <div className="mt-tp" id="mtTp">
              <button type="button" className="on">Warehousing</button>
              <button type="button">Distribution</button>
              <button type="button">E-commerce fulfilment</button>
              <button type="button">B2B supply chain</button>
              <button type="button">Quick commerce</button>
              <button type="button">Something else</button>
            </div>
            <div className="mt-pv">
              <div className="av">
                <span style={{ background: "#FFD400" }}>AK</span>
                <span style={{ background: "#FFB3AD" }}>RS</span>
                <span style={{ background: "#BFE3FF" }}>PM</span>
              </div>
              <div style={{ fontSize: "14px" }}>
                <b style={{ display: "block", color: "var(--text)" }}>Talk to a logistics expert</b>
                <span style={{ color: "var(--hx-mut)" }}>30 minutes · video or phone · free</span>
              </div>
            </div>
          </div>
          <div className="hz-card mt-bx">
            <h5>Pick a day</h5>
            <div className="mt-dy" id="mtD" />
            <h5>Pick a time</h5>
            <div className="mt-tm" id="mtT" />
            <form className="mt-fm" id="mtF" data-prevent-submit="">
              <div className="hz-f">
                <label htmlFor="mtN">Name</label>
                <input id="mtN" required placeholder="Your name" />
              </div>
              <div className="hz-f">
                <label htmlFor="mtC">Company</label>
                <input id="mtC" required placeholder="Company" />
              </div>
              <button className="hz-btn" type="submit" style={{ gridColumn: "1/-1" }}>Book my 1:1 →</button>
            </form>
            <div className="mt-ok" id="mtOk" aria-live="polite" />
          </div>
        </div>
      </div>
    </section>
  );
}
