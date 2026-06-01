import React, { useState } from 'react';
import '../Assets/Css/login.css';
import { Link, useNavigate } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [loginError, setLoginError] = useState('');
  const [success, setSuccess] = useState('');

  const validate = (name, value) => {
    if (name === 'email') return emailRegex.test(value) ? '' : 'Enter a valid email address.';
    if (name === 'password') return passwordRegex.test(value) ? '' : 'Min 8 chars with uppercase, lowercase, number & special character.';
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setLoginError('');
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { email: true, password: true };
    const allErrors = {
      email: validate('email', form.email),
      password: validate('password', form.password),
    };
    setTouched(allTouched);
    setErrors(allErrors);
    if (allErrors.email || allErrors.password) return;

    const users = JSON.parse(localStorage.getItem('grocergo_users') || '[]');
    const user = users.find((u) => u.email === form.email && u.password === form.password);
    if (!user) {
      setLoginError('Invalid email or password. Please try again.');
      return;
    }

    sessionStorage.setItem('grocergo_session', JSON.stringify({ name: user.name, email: user.email }));
    setSuccess(`Welcome back, ${user.name}! Redirecting...`);
    setTimeout(() => navigate('/'), 1500);
  };

  return (
    <div className="login-page d-flex align-items-center justify-content-center min-vh-100">
      <div className="login-card card shadow-lg p-4" style={{ width: '100%', maxWidth: '420px' }}>
        <h3 className="text-center fw-bold text-success mb-1">GrocerGo</h3>
        <p className="text-center text-muted mb-4">Welcome back! Please login.</p>
        {success && <div className="alert alert-success py-2 text-center">{success}</div>}
        {loginError && <div className="alert alert-danger py-2 text-center">{loginError}</div>}
        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label className="form-label fw-semibold">Email Address</label>
            <input
              type="email"
              name="email"
              className={`form-control ${touched.email ? (errors.email ? 'is-invalid' : 'is-valid') : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && <div className="invalid-feedback">{errors.email}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label fw-semibold">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${touched.password ? (errors.password ? 'is-invalid' : 'is-valid') : ''}`}
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
          <div className="d-flex justify-content-between mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" id="remember" />
              <label className="form-check-label small" htmlFor="remember">Remember me</label>
            </div>
            <button type="button" className="btn btn-link small text-success p-0" onClick={() => navigate('/forgot-password')}>Forgot password?</button>
          </div>
          <button type="submit" className="btn btn-success w-100 fw-semibold">Login</button>
        </form>
        <p className="text-center mt-3 small">
          Don't have an account? <Link to="/register" className="text-success fw-semibold">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
