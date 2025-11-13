import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../utils/AuthContext';
import { toast } from 'react-toastify';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { login, loading, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await login(email, password);
      toast.success('✅ Login successful! Redirecting to dashboard...');
      setTimeout(() => {
        navigate('/admin');
      }, 1500);
    } catch (err) {
      toast.error(`❌ ${err.message}`);
      setPassword('');
    }
  };

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className="card shadow-lg">
            <div className="card-body p-5">
              <h2 className="text-center mb-1" style={{ color: '#0066cc', fontWeight: 'bold' }}>
                Admin Login
              </h2>
              <p className="text-center text-muted mb-4 small">
                Secure access to hospital management dashboard
              </p>

              <form onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="mb-3">
                  <label className="form-label fw-bold">Email Address</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    placeholder="Enter your email"
                    disabled={loading}
                  />
                  {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
                </div>

                {/* Password Field */}
                <div className="mb-4">
                  <label className="form-label fw-bold">Password</label>
                  <input
                    type="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: '' });
                    }}
                    placeholder="Enter your password"
                    disabled={loading}
                  />
                  {errors.password && <div className="invalid-feedback d-block">{errors.password}</div>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 fw-bold"
                  disabled={loading}
                  style={{ backgroundColor: '#0066cc', borderColor: '#0066cc' }}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm me-2"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Logging in...
                    </>
                  ) : (
                    'Login'
                  )}
                </button>
              </form>

              {/* Sign Up Link */}
              <div className="mt-4 text-center">
                <p className="text-muted">
                  Don't have an account?{' '}
                  <Link to="/signup" style={{ color: '#0066cc', fontWeight: 'bold' }}>
                    Create one here
                  </Link>
                </p>
              </div>

              {/* Demo Credentials */}
              <div className="alert alert-success mt-4 small">
                <strong>👤 Demo Credentials:</strong>
                <br />
                Email: <code>madihamanzoor4444@gmail.com</code>
                <br />
                Password: <code>madiha1234</code>
              </div>

              {/* Features Info */}
              <div className="alert alert-info mt-3 small">
                <strong>🔒 Security Note:</strong> Your password is encrypted with bcrypt. Never share your
                credentials with anyone.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
