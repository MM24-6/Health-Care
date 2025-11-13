import React, { useState, useEffect } from 'react';
import { getAppointments, getMessages } from '../utils/api';

export default function AdminPanel() {
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('appointments');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [apptRes, msgRes] = await Promise.all([
        getAppointments(),
        getMessages(),
      ]);
      setAppointments(apptRes.data);
      setMessages(msgRes.data);
    } catch (err) {
      setError('Error loading data. Please login again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="alert alert-info">Loading...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="container mt-5">
      <h2 style={{ color: '#0066cc' }} className="mb-4">Admin Panel</h2>

      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            Appointments ({appointments.length})
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'messages' ? 'active' : ''}`}
            onClick={() => setActiveTab('messages')}
          >
            Messages ({messages.length})
          </button>
        </li>
      </ul>

      {activeTab === 'appointments' && (
        <div>
          {appointments.length === 0 ? (
            <p className="text-muted">No appointments yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Patient Name</th>
                    <th>Email</th>
                    <th>Service</th>
                    <th>Date & Time</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt._id}>
                      <td>{apt.patientName}</td>
                      <td>{apt.email}</td>
                      <td>{apt.service}</td>
                      <td>{new Date(apt.date).toLocaleString()}</td>
                      <td>{apt.message || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'messages' && (
        <div>
          {messages.length === 0 ? (
            <p className="text-muted">No messages yet.</p>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subject</th>
                    <th>Message</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg) => (
                    <tr key={msg._id}>
                      <td>{msg.name}</td>
                      <td>{msg.email}</td>
                      <td>{msg.subject || '—'}</td>
                      <td>{msg.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
