export default function Industries() {
  return (
    <section className="hz-sec hx-alt" id="industries">
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Built for your industry</span>
            <h2>
              Specialists for{" "}
              <em>what you sell.</em>
            </h2>
          </div>
          <a className="btn b-line" href="/industry-specialists/">All industries →</a>
        </div>
        <div className="in" id="in">
          <div className="in-f" id="inF" aria-live="polite" />
          <div className="in-g">
            <button type="button" className="in-t" data-i="0" style={{ "--t": "#FFE9F1", "--a": "#D6336C" }}>
              <img className="in-im" src="img/v5/H-17.webp" alt="Clothes packed in a Delivez box" loading="lazy" />
              <span>👗</span>
              <b>{"Fashion & apparel"}</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="1" style={{ "--t": "#FFF0E6", "--a": "#E8590C" }}>
              <img className="in-im" src="img/v5/H-18.webp" alt="Skincare products packed in a Delivez box" loading="lazy" />
              <span>💄</span>
              <b>{"Beauty & cosmetics"}</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="2" style={{ "--t": "#E8F4FF", "--a": "#1C7ED6" }}>
              <img className="in-im" src="img/v5/H-19.webp" alt="Medicines and an ice pack in a Delivez box" loading="lazy" />
              <span>🩺</span>
              <b>Healthcare</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="3" style={{ "--t": "#EEF0FF", "--a": "#4C5BD4" }}>
              <img className="in-im" src="img/v5/H-20.webp" alt="A smartphone and earbuds in a Delivez box" loading="lazy" />
              <span>💻</span>
              <b>Electronics</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="4" style={{ "--t": "#EAF7EE", "--a": "#2B8A3E" }}>
              <img className="in-im" src="img/v5/H-21.webp" alt="Snacks and juice packed in a Delivez box" loading="lazy" />
              <span>🧃</span>
              <b>FMCG</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="5" style={{ "--t": "#F3EDFC", "--a": "#7048E8" }}>
              <img className="in-im" src="img/v5/H-22.webp" alt="Car spare parts in a Delivez box" loading="lazy" />
              <span>🚗</span>
              <b>Automotive</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="6" style={{ "--t": "#FFF9DB", "--a": "#E67700" }}>
              <img className="in-im" src="img/v5/H-23.webp" alt="Baby products in a Delivez box" loading="lazy" />
              <span>🍼</span>
              <b>Baby products</b>
              <i />
            </button>
            <button type="button" className="in-t" data-i="7" style={{ "--t": "#F1F3F5", "--a": "#495057" }}>
              <img className="in-im" src="img/v5/H-24.webp" alt="Books and headphones in a Delivez box" loading="lazy" />
              <span>📚</span>
              <b>{"Books & media"}</b>
              <i />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
