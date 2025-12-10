import React from "react";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="position-relative">
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80"
          className="img-fluid w-100"
          alt="Cafe Banner"
          style={{ height: "80vh", objectFit: "cover", filter: "brightness(60%)" }}
        />

        <div className="position-absolute top-50 start-50 translate-middle text-center text-white">
          <h1 className="display-3 fw-bold">Welcome to Café Aroma ☕</h1>
          <p className="lead mt-3">Fresh Coffee • Delicious Pastries • Relaxing Vibes</p>
          <a href="/menu" className="btn btn-warning btn-lg mt-3 px-4">
            Explore Menu
          </a>
        </div>
      </section>

      {/* FEATURED MENU */}
      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Our Specialties</h2>
          <p className="text-center text-muted mb-5">
            Handcrafted beverages & freshly baked delights.
          </p>

          <div className="row g-4">

            {/* CARD 1 */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 d-flex flex-column">
                <img
                  src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=600&q=80"
                  className="card-img-top"
                  alt="Cappuccino"
                  style={{ height: "260px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column text-center">
                  <h5 className="fw-bold">Cappuccino</h5>
                  <p className="text-muted">
                    Creamy & smooth Italian-style coffee.
                  </p>
                  <button className="btn btn-dark w-100 mt-auto">Order Now</button>
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 d-flex flex-column">
                <img
                  src="https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=600&q=80"
                  className="card-img-top"
                  alt="Mocha"
                  style={{ height: "260px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column text-center">
                  <h5 className="fw-bold">Chocolate Mocha</h5>
                  <p className="text-muted">
                    Perfect blend of chocolate & espresso.
                  </p>
                  <button className="btn btn-dark w-100 mt-auto">Order Now</button>
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100 d-flex flex-column">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80"
                  className="card-img-top"
                  alt="Cafe Latte"
                  style={{ height: "260px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column text-center">
                  <h5 className="fw-bold">Cafe Latte</h5>
                  <p className="text-muted">
                    Smooth & creamy latte made with freshly brewed espresso.
                  </p>
                  <button className="btn btn-dark w-100 mt-auto">Order Now</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Why Choose Us?</h2>

          <div className="row text-center">
            <div className="col-md-4 mb-4">
              <i className="bi bi-cup-hot-fill display-4 text-warning"></i>
              <h5 className="mt-3 fw-bold">Quality Coffee</h5>
              <p className="text-muted">Premium beans roasted perfectly.</p>
            </div>

            <div className="col-md-4 mb-4">
              <i className="bi bi-shop display-4 text-warning"></i>
              <h5 className="mt-3 fw-bold">Cozy Ambience</h5>
              <p className="text-muted">Relaxing vibes for work or chill.</p>
            </div>

            <div className="col-md-4 mb-4">
              <i className="bi bi-heart-fill display-4 text-warning"></i>
              <h5 className="mt-3 fw-bold">Loved by Customers</h5>
              <p className="text-muted">High ratings & loyal customers.</p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
