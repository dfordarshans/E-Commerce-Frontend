import React, { useState } from 'react';
import '../Assets/Css/support.css';
import { Link } from 'react-router-dom';

const faqs = [
  { q: 'How long does delivery take?', a: 'We deliver within 30 minutes for most locations. Delivery time may vary based on your area.' },
  { q: 'Can I cancel or modify my order?', a: 'Yes, you can cancel or modify your order within 5 minutes of placing it through the app or website.' },
  { q: 'What payment methods are accepted?', a: 'We accept UPI, credit/debit cards, net banking, and cash on delivery.' },
  { q: 'How do I apply a coupon code?', a: 'Enter your coupon code in the "Apply Coupon" field on the checkout page before placing your order.' },
  { q: 'What if I receive a damaged product?', a: 'Please contact our support team within 24 hours with a photo and we will arrange a replacement or refund.' },
];

const nameRegex = /^[A-Za-z\s]{3,50}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const messageRegex = /^.{20,500}$/;

function Support() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [open, setOpen] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const validate = (name, value) => {
    if (name === 'name') return nameRegex.test(value) ? '' : 'Name must be 3–50 letters only.';
    if (name === 'email') return emailRegex.test(value) ? '' : 'Enter a valid email address.';
    if (name === 'message') return messageRegex.test(value) ? '' : 'Message must be between 20 and 500 characters.';
    return '';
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
    const allTouched = { name: true, email: true, message: true };
    const allErrors = {
      name: validate('name', form.name),
      email: validate('email', form.email),
      message: validate('message', form.message),
    };
    setTouched(allTouched);
    setErrors(allErrors);
    if (Object.values(allErrors).some(Boolean)) return;

    const tickets = JSON.parse(localStorage.getItem('grocergo_tickets') || '[]');
    tickets.push({ ...form, date: new Date().toISOString() });
    localStorage.setItem('grocergo_tickets', JSON.stringify(tickets));

    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTouched({});
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success px-4">
        <Link className="navbar-brand fw-bold fs-4" to="/">GrocerGo</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/products">Products</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/offers">Offers</Link></li>
            <li className="nav-item"><Link className="nav-link active" to="/support">Support</Link></li>
            <li className="nav-item"><Link className="btn btn-outline-light btn-sm px-3" to="/login">Login</Link></li>
            <li className="nav-item"><Link className="btn btn-warning btn-sm px-3 text-white" to="/register">Register</Link></li>
          </ul>
        </div>
      </nav>

      <div className="support-hero text-center py-5">
        <h2 className="fw-bold text-success">How Can We Help?</h2>
        <p className="text-muted">We're here for you 24/7. Reach out anytime.</p>
      </div>

      <div className="container pb-5">
        <div className="row g-4 mb-5 text-center">
          {[
            { icon: '📞', label: 'Call Us', value: '+91 98765 43210' },
            { icon: '📧', label: 'Email Us', value: 'darshan@grocergo.com' },
            { icon: '💬', label: 'Live Chat', value: 'Available 24/7' },
          ].map((c) => (
            <div className="col-md-4" key={c.label}>
              <div className="contact-card card border-0 shadow-sm py-4 h-100">
                <div className="card-body">
                  <div className="contact-icon mb-2">{c.icon}</div>
                  <h6 className="fw-bold">{c.label}</h6>
                  <p className="text-muted small mb-0">{c.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-5">
          <div className="col-lg-6">
            <h4 className="fw-bold mb-4">Frequently Asked Questions</h4>
            {faqs.map((faq, i) => (
              <div className="faq-item mb-3" key={i}>
                <button
                  className="faq-question w-100 text-start d-flex justify-content-between align-items-center"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="fw-semibold">{faq.q}</span>
                  <span>{open === i ? '▲' : '▼'}</span>
                </button>
                {open === i && <div className="faq-answer text-muted small p-3">{faq.a}</div>}
              </div>
            ))}
          </div>

          <div className="col-lg-6">
            <h4 className="fw-bold mb-4">Send Us a Message</h4>
            {submitted && (
              <div className="alert alert-success">
                ✅ Your message has been submitted! We'll get back to you within 24 hours.
              </div>
            )}
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label fw-semibold">Your Name</label>
                <input
                  type="text"
                  name="name"
                  className={`form-control ${touched.name ? (errors.name ? 'is-invalid' : 'is-valid') : ''}`}
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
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
              <div className="mb-4">
                <label className="form-label fw-semibold">Message</label>
                <textarea
                  name="message"
                  className={`form-control ${touched.message ? (errors.message ? 'is-invalid' : 'is-valid') : ''}`}
                  rows="5"
                  placeholder="Describe your issue (min 20 characters)..."
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                <div className="text-end small text-muted mt-1">{form.message.length}/500</div>
              </div>
              <button type="submit" className="btn btn-success w-100 fw-semibold">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Support;
