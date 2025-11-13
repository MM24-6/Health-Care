import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import AdminPanel from '../components/AdminPanel';

export default function AdminPage() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  return (
    <div>
      <div className="bg-light border-bottom py-3 mb-4">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 style={{ color: '#0066cc', marginBottom: '0.25rem' }}>Admin Dashboard</h4>
              <small className="text-muted">Welcome, {user?.name || 'Admin'}</small>
            </div>
            <button
              className="btn btn-danger"
              onClick={() => {
                logout();
                navigate('/');
              }}
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
      <AdminPanel />
    </div>
  );
}
