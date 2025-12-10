import React from "react";

export default function Contact() {
  return (
    <div className="container py-5">
      <h2 className="text-center fw-bold mb-4">Contact Us</h2>

      <div className="row g-4">

        {/* FORM */}
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm bg-light">
            <h5 className="fw-bold mb-3">Send a Message</h5>
            <form>
              <input type="text" className="form-control mb-3" placeholder="Your Name" />
              <input type="email" className="form-control mb-3" placeholder="Email" />
              <textarea className="form-control mb-3" rows="5" placeholder="Message"></textarea>
              <button className="btn btn-dark w-100">Submit</button>
            </form>
          </div>
        </div>

        {/* MAP */}
        <div className="col-md-6">
          <iframe
            title="Cafe Map"
            src="https://maps.google.com/maps?q=cafe&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0, borderRadius: "10px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </div>
  );
}
