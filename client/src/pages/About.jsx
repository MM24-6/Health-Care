import React from 'react';

export default function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <h1 style={{ color: '#0066cc' }} className="mb-4">About MM Health Care</h1>
          <p className="lead mb-3">
            MM Health Care is a modern healthcare facility dedicated to providing exceptional medical services with a personal touch.
          </p>
          <p className="mb-3">
            Founded by Dr. Samina Anjum, our clinic combines cutting-edge technology with compassionate care to ensure the best health outcomes for our patients.
          </p>
          <p className="mb-3">
            We believe in preventive care, continuous learning, and putting the patient at the center of everything we do. Our team of qualified healthcare professionals is committed to your wellbeing.
          </p>
        </div>
        <div className="col-md-6">
          <div style={{ background: 'linear-gradient(135deg, #0066cc 0%, #00cc99 100%)', padding: '40px', borderRadius: '10px', color: 'white', textAlign: 'center' }}>
            <h3>Dr Samina Anjum</h3>
            <p className="mt-3">
              Visionary founder with 30+ years of healthcare experience, dedicated to excellence in medical practice and patient care.
            </p>
          </div>
        </div>
      </div>

      <div className="row mt-5 pt-5">
        <div className="col-md-3 text-center mb-4">
          <h3 style={{ color: '#0066cc' }}>100+</h3>
          <p>Successful Treatments</p>
        </div>
        <div className="col-md-3 text-center mb-4">
          <h3 style={{ color: '#00cc99' }}>50+</h3>
          <p>Satisfied Patients</p>
        </div>
        <div className="col-md-3 text-center mb-4">
          <h3 style={{ color: '#0066cc' }}>15</h3>
          <p>Medical Check-up</p>
        </div>
        <div className="col-md-3 text-center mb-4">
          <h3 style={{ color: '#00cc99' }}>24/7</h3>
          <p>Emergency Services</p>
        </div>
      </div>

      <div className="row mt-5 pt-5">
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title" style={{ color: '#0066cc' }}>Our Mission</h5>
              <p className="card-text">
                To provide accessible, affordable, and high-quality healthcare services to all members of our community.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title" style={{ color: '#00cc99' }}>Our Vision</h5>
              <p className="card-text">
                To be the most trusted healthcare provider in the region, known for excellence and compassionate care.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title" style={{ color: '#0066cc' }}>Our Values</h5>
              <p className="card-text">
                Integrity, compassion, excellence, and patient-centered care guide every decision we make.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
