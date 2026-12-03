/** "Book now" options: For Business, For Individuals and the tracking box. Shown in the header panel and in the mobile menu. */
export default function BookOptions({ trackInputId }: { trackInputId: string }) {
  return (
    <>
      <div className="bkp-cols">
        <section className="bkp-col biz">
          <div className="bkp-colh">
            <h3>For Business</h3>
            <p>Sellers, brands, shops and enterprises</p>
          </div>
          <ul>
            <li>
              <a className="bkp-i" href="/ecommerce-delivery/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 4h2l2.4 11h10.2L20 7H6.2M9 20a1 1 0 100-2 1 1 0 000 2zM17 20a1 1 0 100-2 1 1 0 000 2z" />
                  </svg>
                </span>
                <span>
                  <b>E-commerce Shipping</b>
                  <small>Pan-India delivery for online orders, with COD</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/fulfilment-centres/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 21V9l9-5 9 5v12M7 21v-8h10v8M7 17h10" />
                  </svg>
                </span>
                <span>
                  <b>{"Warehousing & Fulfilment"}</b>
                  <small>Store, pack and ship from Delivez warehouses</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/full-truck-load/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M1 6h13v10H1zM14 9h4l4 4v3h-8zM3.5 18a2 2 0 104 0 2 2 0 00-4 0M15.5 18a2 2 0 104 0 2 2 0 00-4 0" />
                  </svg>
                </span>
                <span>
                  <b>{"B2B & Full Truck Loads"}</b>
                  <small>Bulk cargo, pallets and intercity FTL</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/hyperlocal-delivery-business/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 10l1.5-6h13L20 10M4 10v10h16V10M4 10h16M9 20v-5h6v5" />
                  </svg>
                </span>
                <span>
                  <b>Hyperlocal for Shops</b>
                  <small>Your shop to your customers in 30 min–2 hrs</small>
                </span>
              </a>
            </li>
          </ul>
          <a className="bkp-card bkp-biz" href="/biz/account/">
            <span className="bkp-ic">
              <svg viewBox="0 0 24 24">
                <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-5h6v5M9 11h.01M12 11h.01M15 11h.01" />
              </svg>
            </span>
            <span>
              <b>Shipping every week?</b>
              <small>Open a Delivez Biz account to book, ship and track every order in one place.</small>
              <span className="bkp-go">
                Open a business account{" "}
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </a>
        </section>
        <section className="bkp-col ind">
          <div className="bkp-colh">
            <h3>For Individuals</h3>
            <p>Send, move or order for yourself</p>
          </div>
          <ul>
            <li>
              <a className="bkp-i" href="/one-ship-anything/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8" />
                  </svg>
                </span>
                <span>
                  <b>Send a Parcel</b>
                  <small>Door-to-door, anywhere in India</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/go/bike-delivery/instant/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 17h6l-3-7H8M14 6h3l3 8M5 10h5M3 17a3 3 0 106 0 3 3 0 00-6 0M15 17a3 3 0 106 0 3 3 0 00-6 0" />
                  </svg>
                </span>
                <span>
                  <b>Bike Delivery in Your City</b>
                  <small>Same-city pickup and drop with Delivez Go</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/go/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6" />
                  </svg>
                </span>
                <span>
                  <b>Book a Truck</b>
                  <small>Shift home or move goods, in-city or intercity</small>
                </span>
              </a>
            </li>
            <li>
              <a className="bkp-i" href="/now/">
                <span className="bkp-ic">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" />
                  </svg>
                </span>
                <span>
                  <b>Order with Delivez Now</b>
                  <small>Food, grocery and pharmacy in minutes</small>
                </span>
              </a>
            </li>
          </ul>
          <a className="bkp-card bkp-send" href="/one-ship-anything/">
            <span className="t">Send a parcel</span>
            <span className="big">Anywhere in India</span>
            <span className="n">Pickup from your door, tracked to delivery</span>
            <span className="bkp-go">
              Get a price{" "}
              <svg viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </a>
        </section>
      </div>
      <form className="bkp-track" data-bkp-track="">
        <label htmlFor={trackInputId}>Already shipped?</label>
        <div className="bkp-tf">
          <input id={trackInputId} placeholder="Enter AWB or order ID" autoComplete="off" />
          <button type="submit">Track</button>
        </div>
      </form>
    </>
  );
}
