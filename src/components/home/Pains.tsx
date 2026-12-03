export default function Pains() {
  return (
    <section className="hz-sec" id="pains">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Why businesses switch to Delivez</span>
            <h2>
              Does this sound like{" "}
              <em>your business?</em>
            </h2>
            <p className="sub">Pick the one that hurts most. Here is how Delivez fixes it.</p>
          </div>
        </div>
        <div className="pn" id="pn">
          <div className="pn-q" role="tablist">
            <button type="button" className="on" data-i="0">
              <span>📈</span>
              <b>“I need a logistics partner that scales with my business.”</b>
              <i />
            </button>
            {" "}
            <button type="button" data-i="1">
              <span>🆘</span>
              <b>“My courier partner disappears when shipments go wrong.”</b>
              <i />
            </button>
            {" "}
            <button type="button" data-i="2">
              <span>🧩</span>
              <b>“I need flexible fulfilment, delivery and returns.”</b>
              <i />
            </button>
            {" "}
            <button type="button" data-i="3">
              <span>🕸️</span>
              <b>“I need one platform for D2C, B2B, hyperlocal and freight.”</b>
              <i />
            </button>
          </div>
          <div className="pn-a" id="pnA" aria-live="polite" />
        </div>
      </div>
    </section>
  );
}
