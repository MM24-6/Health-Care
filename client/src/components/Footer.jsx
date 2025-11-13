import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer bg-light text-center text-muted py-4 mt-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-4 mb-3">
            <h5>MM Health Care</h5>
            <p>Professional healthcare services for you and your family.</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Contact Info</h5>
            <p>Email: madihamanzoor4444@gmail.com</p>
            <p>Phone: +92 3113917925</p>
          </div>
          <div className="col-md-4 mb-3">
            <h5>Hours</h5>
            <p>Mon - Fri: 9 AM - 5 PM</p>
            <p>Sat - Sun: 10 AM - 5 PM</p>
          </div>
        </div>
        <hr />
        <p>&copy; 2025 MM Health Care. Designed by Madiha Manzoor.</p>
      </div>
    </footer>
  );
}
