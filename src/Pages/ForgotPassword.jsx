import React, { useState } from 'react';
import '../Assets/Css/forgotpassword.css';
import { Link, useNavigate } from 'react-router-dom';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);

  const [form, setForm] = useState({ password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [success, setSuccess] = useState('');

  const validateEmail = (val) => emailRegex.test(val) ? '' : 'Enter a valid email address.';
  const validatePassword = (val) => passwordRegex.test(val) ? '' : 'Min 8 chars with uppercase, lowercase, number & special character.';
  const validateConfirm = (val) => val === form.password ? '' : 'Passwords do not match.';

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    setEmailTouched(true);
    const err = validateEmail(email);
    setEmailError(err);
    if (err) return;

    const users = JSON.parse(localStorage.getItem('grocergo_users') || '[]');
    const exists = users.find((u) => u.email === email);
    if (!exists) {
      setEmailError('No account found with this email address.');
      return;
    }
    setStep(2);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: name === 'password' ? validatePassword(value) : validateConfirm(value),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: name === 'password' ? validatePassword(value) : validateConfirm(value),
    }));
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    const allErrors = {
      password: validatePassword(form.password),
      confirm: validateConfirm(form.confirm),
    };
    setTouched({ password: true, confirm: true });
    setErrors(allErrors);
    if (allErrors.password || allErrors.confirm) return;

    const users = JSON.parse(localStorage.getItem('grocergo_users') || '[]');
    const updated = users.map((u) =>
      u.email === email ? { ...u, password: form.password } : u
    );
    localStorage.setItem('grocergo_users', JSON.stringify(updated));
    setSuccess('Password reset successfully! Redirecting to login...');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div className="forgot-page d-flex align-items-center justify-content-center min-vh-100">
      <div className="forgot-card card shadow-lg p-4" style={{ width: '100%', maxWidth: '440px' }}>
        <Link to="/login" className="forgot-back small text-success text-decoration-none mb-3 d-inline-block">
          ← Back to Login
        </Link>

        <div className="text-center mb-4">
          <div className="forgot-icon">🔑</div>
          <h4 className="fw-bold text-success mt-2">Forgot Password?</h4>
          <p className="text-muted small">
            {step === 1
              ? "Enter your registered email and we'll verify your account."
              : 'Set a new password for your account.'}
          </p>
        </div>

        <div className="forgot-steps d-flex justify-content-center gap-2 mb-4">
          <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>1</div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 3 ? 'active' : ''}`}>3</div>
        </div>

        {success && <div className="alert alert-success text-center py-2">{success}</div>}

        {step === 1 && (
          <form onSubmit={handleEmailSubmit} noValidate>
            <div className="mb-4">
              <label className="form-label fw-semibold">Registered Email Address</label>
              <input
                type="email"
                className={`form-control ${emailTouched ? (emailError ? 'is-invalid' : 'is-valid') : ''}`}
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailTouched) setEmailError(validateEmail(e.target.value));
                }}
                onBlur={() => { setEmailTouched(true); setEmailError(validateEmail(email)); }}
              />
              {emailError && <div className="invalid-feedback">{emailError}</div>}
            </div>
            <button type="submit" className="btn btn-success w-100 fw-semibold">Verify Email</button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetSubmit} noValidate>
            <div className="alert alert-success py-2 small text-center mb-3">
              ✅ Account verified for <strong>{email}</strong>
            </div>
            <div className="mb-3">
              <label className="form-label fw-semibold">New Password</label>
              <input
                type="password"
                name="password"
                className={`form-control ${touched.password ? (errors.password ? 'is-invalid' : 'is-valid') : ''}`}
                placeholder="Create a strong password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.password && <div className="invalid-feedback">{errors.password}</div>}
            </div>
            <div className="mb-4">
              <label className="form-label fw-semibold">Confirm New Password</label>
              <input
                type="password"
                name="confirm"
                className={`form-control ${touched.confirm ? (errors.confirm ? 'is-invalid' : 'is-valid') : ''}`}
                placeholder="Repeat your new password"
                value={form.confirm}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
            </div>
            <button type="submit" className="btn btn-success w-100 fw-semibold">Reset Password</button>
          </form>
        )}

        <p className="text-center mt-3 small">
          Remember your password? <Link to="/login" className="text-success fw-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
