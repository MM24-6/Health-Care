import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartPulse, FaDna, FaStethoscope, FaTooth, FaEye, FaBrain } from 'react-icons/fa6';
import ServiceCard from '../components/ServiceCard';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section style={{ background: 'linear-gradient(135deg, #0066cc 0%, #00cc99 100%)', color: 'white', padding: '80px 0' }}>
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold mb-4">MM Health Care</h1>
              <p className="lead mb-4">
                Providing professional healthcare services with compassion and excellence. Your health is our priority.
              </p>
              <Link to="/appointment" className="btn btn-light btn-lg me-3">
                Book Appointment
              </Link>
              <Link to="/about" className="btn btn-outline-light btn-lg">
                Learn More
              </Link>
            </div>
            <div className="col-md-6 text-center">
              <div style={{ fontSize: '10rem', opacity: 0.9 }}>
                <FaHeartPulse />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
          <h2 className="text-center mb-5" style={{ color: '#0066cc' }}>
            Our Services
          </h2>
          <div className="row g-4">
            <div className="col-md-4">
              <ServiceCard
                icon={FaStethoscope}
                title="General Checkup"
                description="Comprehensive health examination and consultation"
              />
            </div>
            <div className="col-md-4">
              <ServiceCard
                icon={FaDna}
                title="OPD Consultations"
                description="General women's & family health consultations, BP monitoring, medications & follow-up."
              />
            </div>
            <div className="col-md-4">
              <ServiceCard
                icon={FaEye}
                title="Ultrasound Scans"
                description="Obstetric & abdominal ultrasound scans (trained operator) — careful reporting & referrals."
              />
            </div>
            <div className="col-md-4">
              <ServiceCard
                icon={FaBrain}
                title="Antenatal & Delivery Support"
                description="Pregnancy follow-ups, counseling, delivery planning guidance and postnatal checks."
              />
            </div>
            <div className="col-md-4">
              <ServiceCard
                icon={FaTooth}
                title="Basic Lab Tests"
                description="Urine analysis, pregnancy tests,blood tests, basic point-of-care tests."
              />
            </div>
            <div className="col-md-4">
              <ServiceCard
                icon={FaHeartPulse}
                title="Emergency Care"
                description="24/7 emergency medical services"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5" style={{ backgroundColor: '#e8f4f8' }}>
        <div className="container text-center">
          <h2 style={{ color: '#0066cc' }} className="mb-4">Need an Appointment?</h2>
          <p className="lead mb-4">Schedule a visit with our qualified healthcare professionals today.</p>
          <Link to="/appointment" className="btn btn-primary btn-lg" style={{ backgroundColor: '#0066cc', borderColor: '#0066cc' }}>
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
}
