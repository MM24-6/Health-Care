import React from 'react';
import AppointmentForm from '../components/AppointmentForm';

export default function Appointment() {
  return (
    <div className="container py-5">
      <h1 style={{ color: '#0066cc' }} className="text-center mb-5">
        Schedule Your Appointment
      </h1>

      <div className="row">
        <div className="col-md-8 mx-auto">
          <AppointmentForm />
        </div>
      </div>

      <div className="row mt-5 pt-5">
        <div className="col-md-4 text-center mb-4">
          <h5 style={{ color: '#0066cc' }}>Easy Booking</h5>
          <p className="text-muted">Book your appointment in just a few clicks</p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <h5 style={{ color: '#00cc99' }}>Flexible Times</h5>
          <p className="text-muted">Choose a time that works best for you</p>
        </div>
        <div className="col-md-4 text-center mb-4">
          <h5 style={{ color: '#0066cc' }}>Confirmation</h5>
          <p className="text-muted">Receive booking confirmation via email</p>
        </div>
      </div>
    </div>
  );
}
