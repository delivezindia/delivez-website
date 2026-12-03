export default function TrackShipment() {
  return (
    <section className="hx-track" id="track">
      <div className="w hx-tr">
        <h3>
          <img className="hx-trimg" src="img/v6/P-scan.webp" alt="A Delivez associate scanning the barcode on a parcel" loading="lazy" />
          Track anything{" "}
          <em>Delivez moves.</em>
        </h3>
        <div>
          <form id="hxTF" data-prevent-submit="">
            <input id="hxTI" placeholder="Tracking ID, order number or phone" aria-label="Tracking ID" />
            <button className="btn b-y" type="submit">Track →</button>
          </form>
          <div className="hx-tl" id="hxTL" />
        </div>
      </div>
    </section>
  );
}
