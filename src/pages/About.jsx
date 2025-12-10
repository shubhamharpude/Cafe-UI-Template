import React from "react";

export default function About() {
  return (
    <div className="py-5 container">

      <h2 className="text-center fw-bold mb-4">About Café Aroma</h2>

      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
            className="img-fluid rounded shadow"
            style={{ height: "350px", width: "100%", objectFit: "cover" }}
            alt="Cafe interior"
          />
        </div>

        <div className="col-md-6">
          <h3 className="fw-bold">Our Story</h3>
          <p className="text-muted">
            Café Aroma was founded with a passion for rich flavors and warm experiences.
            We bring the finest coffee beans, perfect roasts, and cozy ambience to make
            every sip memorable.
          </p>
          <p className="text-muted">
            Join us for handcrafted beverages, delightful pastries, and a relaxing place
            to unwind or work comfortably.
          </p>
        </div>
      </div>

      {/* TEAM SECTION */}
      <h3 className="text-center fw-bold mb-4">Meet Our Team</h3>

      <div className="row g-4">

        {/* Member 1 */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center h-100">
            <img
              src="https://randomuser.me/api/portraits/women/65.jpg"
              className="card-img-top"
              style={{ height: "260px", objectFit: "cover" }}
              alt="Team member"
            />
            <div className="card-body">
              <h5 className="fw-bold">Lisa Smith</h5>
              <p className="text-muted">Head Barista</p>
            </div>
          </div>
        </div>

        {/* Member 2 */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center h-100">
            <img
              src="https://randomuser.me/api/portraits/men/75.jpg"
              className="card-img-top"
              style={{ height: "260px", objectFit: "cover" }}
              alt="Team member"
            />
            <div className="card-body">
              <h5 className="fw-bold">John Parker</h5>
              <p className="text-muted">Chef & Pastry Expert</p>
            </div>
          </div>
        </div>

        {/* Member 3 */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm text-center h-100">
            <img
              src="https://randomuser.me/api/portraits/men/44.jpg"
              className="card-img-top"
              style={{ height: "260px", objectFit: "cover" }}
              alt="Team member"
            />
            <div className="card-body">
              <h5 className="fw-bold">Mike Johnson</h5>
              <p className="text-muted">Cafe Manager</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
