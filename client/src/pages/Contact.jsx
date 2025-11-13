import React from 'react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  return (
    <div className="container py-5">
      <h1 style={{ color: '#0066cc' }} className="text-center mb-5">
        Contact Us
      </h1>

      <div className="row mb-5">
        <div className="col-md-8 mx-auto">
          <ContactForm />
        </div>
      </div>

      <div className="row mt-5 pt-5">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title" style={{ color: '#0066cc' }}>📍 Location</h5>
              <p className="card-text">
                 Ward no # 01,Khoski<br />
                District Badin<br />
                Pakistan
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title" style={{ color: '#00cc99' }}>📞 Phone</h5>
              <p className="card-text">
               +92 3113917925<br />
                <br />
                Emergency: +92 3113917925
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body text-center">
              <h5 className="card-title" style={{ color: '#0066cc' }}>✉️ Email</h5>
              <p className="card-text">
                madihamanzoor@gmail.com<br />
                
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-5">
        <div className="col-md-12">
          <h3 className="mb-4" style={{ color: '#0066cc' }}>Business Hours</h3>
          <table className="table">
            <tbody>
              <tr>
                <td>Monday - Friday</td>
                <td><strong>9:00 AM - 5:00 PM</strong></td>
              </tr>
              <tr>
                <td>Saturday</td>
                <td><strong>10:00 AM - 5:00 PM</strong></td>
              </tr>
              <tr>
                <td>Sunday</td>
                <td><strong>10:00 AM - 5:00 PM</strong></td>
              </tr>
              <tr>
                <td>Emergency</td>
                <td><strong>24/7 Available</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
