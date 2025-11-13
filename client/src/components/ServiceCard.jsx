import React from 'react';

export default function ServiceCard({ icon: Icon, title, description }) {
  return (
    <div className="card h-100 shadow-sm service-card">
      <div className="card-body text-center">
        <div style={{ fontSize: '3rem', color: '#0066cc', marginBottom: '1rem' }}>
          <Icon />
        </div>
        <h5 className="card-title">{title}</h5>
        <p className="card-text text-muted">{description}</p>
      </div>
    </div>
  );
}
