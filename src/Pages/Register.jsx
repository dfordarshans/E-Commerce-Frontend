import React, { useState } from 'react';
import '../Assets/Css/register.css';
import { Link, useNavigate } from 'react-router-dom';

const rules = {
  name: /^[A-Za-z\s]{3,50}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^[6-9]\d{9}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

const messages = {
  name: 'Name must be 3–50 letters only.',
  email: 'Enter a valid email address.',
  phone: 'Enter a valid 10-digit Indian mobile number.',
  password: 'Min 8 chars with uppercase, lowercase, number & special character.',
  confirm: 'Passwords do not match.',
};

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState('');

  const validate = (field, value) => {
    if (field === 'confirm') return value === form.password ? '' : messages.confirm;
    return rules[field]?.test(value) ? '' : messages[field];
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(form).map((k) => [k, true]));
    const allErrors = Object.fromEntries(Object.keys(form).map((k) => [k, validate(k, form[k])]));
    setTouched(allTouched);
    setErrors(allErrors);
    if (Object.values(allErrors).some(Boolean)) return;

    const users = JSON.parse(localStorage.getItem('grocergo_users') || '[]');
    if (users.find((u) => u.email === form.email)) {
      setErrors((prev) => ({ ...prev, email: 'An account with this email already exists.' }));
      return;
    }
    users.push({ name: form.name, email: form.email, phone: form.phone, password: form.password });
    localStorage.setItem('grocergo_users', JSON.stringify(users));
    setSuccess('Account created successfully! Redirecting to login...');
    setTimeout(() => navigate('/login'), 1500);
  };

  const field = (name, type, placeholder, label) => (
    <div className="mb-3">
      <label className="form-label fw-semibold">{label}</label>
      <input
        type={type}
        name={name}
        className={`form-control ${touched[name] ? (errors[name] ? 'is-invalid' : 'is-valid') : ''}`}
        placeholder={placeholder}
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="register-page d-flex align-items-center justify-content-center min-vh-100 py-5">
      <div className="register-card card shadow-lg p-4" style={{ width: '100%', maxWidth: '480px' }}>
        <h3 className="text-center fw-bold text-success mb-1">GrocerGo</h3>
        <p className="text-center text-muted mb-4">Create your account to get started.</p>
        {success && <div className="alert alert-success py-2 text-center">{success}</div>}
        <form onSubmit={handleSubmit} noValidate>
          {field('name', 'text', 'John Doe', 'Full Name')}
          {field('email', 'email', 'you@example.com', 'Email Address')}
          {field('phone', 'tel', '9XXXXXXXXX', 'Phone Number')}
          {field('password', 'password', 'Create a strong password', 'Password')}
          {field('confirm', 'password', 'Repeat your password', 'Confirm Password')}
          <button type="submit" className="btn btn-success w-100 fw-semibold mt-2">Create Account</button>
        </form>
        <p className="text-center mt-3 small">
          Already have an account? <Link to="/login" className="text-success fw-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
