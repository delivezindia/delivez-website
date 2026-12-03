import fs from "node:fs";
import path from "node:path";

/** "From first mile to last mile": an animated network demo. Its full HTML lives in live-network.html and is shown inside an iframe. */
export default function LiveNetwork() {
  const html = fs.readFileSync(path.join(process.cwd(), "src/components/home/LiveNetwork/live-network.html"), "utf8");
  return (
    <section className="dz-embed" id="dz-homelive" aria-label="From first mile to last mile. All in one." style={{ margin: "0", padding: "0" }}>
      <iframe title="From first mile to last mile. All in one." srcDoc={html} style={{ display: "block", width: "100%", height: "900px", border: "0" }} />
    </section>
  );
}
