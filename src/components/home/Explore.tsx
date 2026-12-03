/** "Explore everything Delivez does": searchable list of all services (filled in by public/js/home/explore.js). */
export default function Explore() {
  return (
    <section className="smx" id="explore" aria-labelledby="smxT">
      <div className="wrap">
        <div className="hd">
          <div>
            <h2 id="smxT">
              Explore{" "}
              <span>everything Delivez.</span>
            </h2>
            <p className="sub">Every service, solution and page across Delivez Biz, One, Now, Go and Move, in one place. Search or pick a brand.</p>
          </div>
          <label style={{ display: "grid", gap: "4px", fontWeight: "800", fontSize: "12.5px" }}>
            Search all pages
            <input className="smx-q" id="smxQ" type="search" placeholder="e.g. returns, cold chain, truck" autoComplete="off" />
          </label>
        </div>
        <div className="smx-tabs" id="smxTabs" role="tablist" aria-label="Delivez brands" />
        <div id="smxBody" aria-live="polite" />
        <p className="smx-ct" id="smxCt" />
      </div>
    </section>
  );
}
