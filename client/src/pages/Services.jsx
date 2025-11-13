import React from 'react';
import { FaStethoscope, FaDna, FaEye, FaBrain, FaTooth, FaHeartPulse } from 'react-icons/fa6';
import ServiceCard from '../components/ServiceCard';

export default function Services() {
  const services = [
    {
      icon: FaStethoscope,
      title: 'General Checkup',
      description: 'Comprehensive health examination, vital signs monitoring, and consultation with our expert Doctor.',
    },
    {
      icon: FaDna,
      title: 'OPD Consultations',
      description: 'General womens & family health consultations, BP monitoring, medications & follow-up.',
    },
    {
      icon: FaEye,
      title: 'Ultrasound Scans',
      description: 'Obstetric & abdominal ultrasound scans (trained operator) — careful reporting & referrals.',
    },
    {
      icon: FaBrain,
      title: 'Antenatal & Delivery Support',
      description: 'Pregnancy follow-ups, counseling, delivery planning guidance and postnatal checks.',
    },
    {
      icon: FaTooth,
      title: 'Basic Lab Tests',
      description: 'Urine analysis, pregnancy tests,blood tests, basic point-of-care tests .',
    },
    {
      icon: FaHeartPulse,
      title: 'Emergency Care',
      description: 'Round-the-clock emergency medical services and trauma care available 24/7.',
    },
  ];

  return (
    <div className="container py-5">
      <h1 style={{ color: '#0066cc' }} className="text-center mb-5">
        Our Services
      </h1>
      <p className="lead text-center mb-5 text-muted">
        Comprehensive healthcare services tailored to meet your medical needs
      </p>

      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-md-6 col-lg-4" key={index}>
            <ServiceCard
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          </div>
        ))}
      </div>

      <div className="row mt-5 pt-5">
        <div className="col-md-12">
          <div style={{ background: 'linear-gradient(135deg, #0066cc 0%, #00cc99 100%)', padding: '40px', borderRadius: '10px', color: 'white' }}>
            <h3 className="mb-3">Why Choose Our Services?</h3>
            <ul className="mb-0">
              <li>Experienced and qualified LHV ...Dr Samina Anjum </li>
              <li>State-of-the-art medical equipment</li>
              <li>Patient-centered approach</li>
              <li>Affordable pricing with transparent costs</li>
              <li>Clean, modern, and comfortable facilities</li>
              <li>Compassionate and attentive care</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
