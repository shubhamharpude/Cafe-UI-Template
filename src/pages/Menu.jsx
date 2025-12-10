import React from "react";

export default function Menu() {
  return (
    <div className="py-5 bg-light">
      <div className="container">
        <h2 className="text-center fw-bold mb-4">Our Café Menu</h2>
        <p className="text-center text-muted mb-5">
          Freshly brewed coffee & delicious treats made for you ☕🍩
        </p>

        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 d-flex flex-column">
              <img
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=700&q=80"
                className="card-img-top"
                alt="Latte"
                style={{ height: "260px", objectFit: "cover" }}
              />
              <div className="card-body text-center d-flex flex-column">
                <h5 className="fw-bold">Cafe Latte</h5>
                <p className="text-muted">Smooth & refreshing espresso blend.</p>
                <button className="btn btn-dark w-100 mt-auto">Order Now</button>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 d-flex flex-column">
              <img
                src="https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=700&q=80"
                className="card-img-top"
                alt="Cappuccino"
                style={{ height: "260px", objectFit: "cover" }}
              />
              <div className="card-body text-center d-flex flex-column">
                <h5 className="fw-bold">Cappuccino</h5>
                <p className="text-muted">Classic Italian-style frothy coffee.</p>
                <button className="btn btn-dark w-100 mt-auto">Order Now</button>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-md-4">
            <div className="card shadow-sm border-0 h-100 d-flex flex-column">
              <img
                src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=700&q=80"
                className="card-img-top"
                alt="Pastry"
                style={{ height: "260px", objectFit: "cover" }}
              />
              <div className="card-body text-center d-flex flex-column">
                <h5 className="fw-bold">Chocolate Pastry</h5>
                <p className="text-muted">Freshly baked chocolate delight.</p>
                <button className="btn btn-dark w-100 mt-auto">Order Now</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
