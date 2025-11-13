import React, { useState } from 'react';
import { bookAppointment } from '../utils/api';

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    patientName: '',
    email: '',
    service: 'General Checkup',
    date: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      await bookAppointment({
        ...formData,
        date: new Date(formData.date),
      });
      setSuccess(true);
      setFormData({
        patientName: '',
        email: '',
        service: 'General Checkup',
        date: '',
        message: '',
      });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error booking appointment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="shadow p-4 rounded bg-white">
      <h3 className="mb-4" style={{ color: '#0066cc' }}>Book an Appointment</h3>

      {success && (
        <div className="alert alert-success" role="alert">
          Appointment booked successfully!
        </div>
      )}
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label className="form-label">Your Name</label>
        <input
          type="text"
          className="form-control"
          name="patientName"
          value={formData.patientName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          className="form-control"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Service</label>
        <select
          className="form-select"
          name="service"
          value={formData.service}
          onChange={handleChange}
        >
          <option>General Checkup</option>
          <option>OPD Consultations</option>
          <option>Ultrasound Scans</option>
          <option>Antenatal & Delivery Support</option>
          <option>Basic Lab Tests</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Preferred Date & Time</label>
        <input
          type="datetime-local"
          className="form-control"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Message (Optional)</label>
        <textarea
          className="form-control"
          name="message"
          rows="3"
          value={formData.message}
          onChange={handleChange}
        ></textarea>
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={loading}
        style={{ backgroundColor: '#0066cc', borderColor: '#0066cc' }}
      >
        {loading ? 'Booking...' : 'Book Appointment'}
      </button>
    </form>
  );
}
