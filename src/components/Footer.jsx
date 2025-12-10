import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row">

          {/* Brand */}
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold">Café Aroma ☕</h3>
            <p className="text-muted">
              Freshly brewed coffee & delicious treats — made with love.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-white text-decoration-none">Home</a></li>
              <li><a href="/menu" className="text-white text-decoration-none">Menu</a></li>
              <li><a href="/about" className="text-white text-decoration-none">About Us</a></li>
              <li><a href="/contact" className="text-white text-decoration-none">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Contact Us</h5>
            <p><i className="bi bi-geo-alt-fill me-2"></i> Mumbai, India</p>
            <p><i className="bi bi-telephone-fill me-2"></i> +91 98765 43210</p>
            <p><i className="bi bi-envelope-fill me-2"></i> cafe.aroma@mail.com</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} <strong>Café Aroma</strong>. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
