import BizPanel from "./BizPanel";
import GoPanel from "./GoPanel";
import MovePanel from "./MovePanel";
import NowPanel from "./NowPanel";
import OnePanel from "./OnePanel";

export default function Services() {
  return (
    <section id="services" className="hx-svc" style={{ overflow: "visible" }}>
      <div className="w">
        <div className="hd">
          <div>
            <span className="tg">Five services · one network</span>
            <h2>
              One Delivez.{" "}
              <em>Five ways to move.</em>
            </h2>
            <p className="sub">Pick the service that fits. Everything runs on the same tracking, the same people and the same account.</p>
          </div>
        </div>
        <div className="dk" id="dk">
          <BizPanel />
          <OnePanel />
          <NowPanel />
          <GoPanel />
          <MovePanel />
        </div>
      </div>
    </section>
  );
}
