import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3">
      <div className="container">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-3" to="/">
          <i className="bi bi-cup-hot-fill me-2"></i> Café Aroma
        </Link>

        {/* Hamburger Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Links */}
        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link fs-5" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fs-5" to="/menu">Menu</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fs-5" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fs-5" to="/contact">Contact</Link>
            </li>

            {/* Café Cart Icon */}
            <li className="nav-item ms-3">
              <button className="btn btn-warning rounded-pill px-3">
                <i className="bi bi-bag-fill me-1"></i> Order Now
              </button>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}
