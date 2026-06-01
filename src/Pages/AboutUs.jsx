import React from 'react';
import '../Assets/Css/aboutus.css';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const team = [
  { name: 'Arjun Sharma', role: 'Founder & CEO', emoji: '👨‍💼' },
  { name: 'Priya Nair', role: 'Head of Operations', emoji: '👩‍💼' },
  { name: 'Rahul Verma', role: 'Lead Developer', emoji: '👨‍💻' },
  { name: 'Sneha Iyer', role: 'Marketing Manager', emoji: '👩‍🎨' },
];

const milestones = [
  { year: '2021', event: 'GrocerGo was founded in Chennai with a vision to make grocery shopping effortless.' },
  { year: '2022', event: 'Expanded to 5 cities and crossed 1,000 daily orders within the first year.' },
  { year: '2023', event: 'Launched our mobile app and introduced 30-minute express delivery.' },
  { year: '2024', event: 'Reached 10,000+ happy customers and partnered with 200+ local farmers.' },
  { year: '2025', event: 'Expanding pan-India with a goal to serve 50 cities by end of year.' },
];

const values = [
  { emoji: '🌿', title: 'Freshness First', desc: 'Every product is sourced daily and freshness-checked before dispatch.' },
  { emoji: '🤝', title: 'Community Driven', desc: 'We partner with local farmers and suppliers to support the community.' },
  { emoji: '⚡', title: 'Speed & Reliability', desc: 'We promise 30-minute delivery because your time matters.' },
  { emoji: '💚', title: 'Sustainability', desc: 'We use eco-friendly packaging and minimize food waste at every step.' },
];

function AboutUs() {
  return (
    <div>
      <Navbar />

      <div className="about-hero text-center py-5">
        <div className="about-hero-icon">🛒</div>
        <h2 className="fw-bold text-success mt-2">About GrocerGo</h2>
        <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
          We're on a mission to make fresh, quality groceries accessible to every household — delivered fast, priced fairly, and sourced responsibly.
        </p>
      </div>

      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h3 className="fw-bold text-success mb-3">Our Story</h3>
              <p className="text-muted" style={{ lineHeight: '1.9' }}>
                GrocerGo was born out of a simple frustration — why should buying fresh groceries be complicated? Our founders, tired of long queues and stale produce, set out to build a platform that connects customers directly with local farms and trusted suppliers.
              </p>
              <p className="text-muted" style={{ lineHeight: '1.9' }}>
                Starting from a small warehouse in Chennai in 2021, we've grown into a platform trusted by over 10,000 families. Every order we deliver carries our promise: fresh produce, honest prices, and a smile at your doorstep.
              </p>
              <Link to="/products" className="btn btn-success px-4 mt-2">Shop Now</Link>
            </div>
            <div className="col-lg-6">
              <div className="about-story-visual text-center p-4 rounded">
                <div style={{ fontSize: '5rem', letterSpacing: '10px' }}>🥦🍅🥛🍌</div>
                <p className="text-muted mt-3 mb-0 small">Sourced fresh. Delivered fast. Every single day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h3 className="fw-bold text-center mb-5">Our Core Values</h3>
          <div className="row g-4">
            {values.map((v) => (
              <div className="col-sm-6 col-lg-3" key={v.title}>
                <div className="value-card card border-0 shadow-sm h-100 text-center py-4">
                  <div className="card-body">
                    <div className="value-emoji mb-3">{v.emoji}</div>
                    <h6 className="fw-bold">{v.title}</h6>
                    <p className="text-muted small mb-0">{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-white">
        <div className="container">
          <h3 className="fw-bold text-center mb-5">Our Journey</h3>
          <div className="timeline mx-auto" style={{ maxWidth: '700px' }}>
            {milestones.map((m, i) => (
              <div className={`timeline-item d-flex gap-4 mb-4 ${i % 2 === 0 ? '' : 'flex-row-reverse text-end'}`} key={m.year}>
                <div className="timeline-year fw-bold text-success">{m.year}</div>
                <div className="timeline-dot"></div>
                <div className="timeline-content flex-grow-1">
                  <p className="text-muted small mb-0" style={{ lineHeight: '1.8' }}>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h3 className="fw-bold text-center mb-5">Meet the Team</h3>
          <div className="row g-4 justify-content-center">
            {team.map((member) => (
              <div className="col-6 col-md-3" key={member.name}>
                <div className="team-card card border-0 shadow-sm text-center py-4 h-100">
                  <div className="team-emoji mb-2">{member.emoji}</div>
                  <h6 className="fw-bold mb-1">{member.name}</h6>
                  <p className="text-muted small mb-0">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta py-5 text-center text-white">
        <div className="container">
          <h3 className="fw-bold mb-2">Ready to experience GrocerGo?</h3>
          <p className="mb-4">Join thousands of happy customers and get fresh groceries delivered in 30 minutes.</p>
          <Link to="/register" className="btn btn-warning px-5 fw-semibold me-2">Get Started</Link>
          <Link to="/faq" className="btn btn-outline-light px-4">Learn More</Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;
