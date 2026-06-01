import React, { useState } from 'react';
import '../Assets/Css/terms.css';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const sections = [
  {
    id: 1,
    title: '1. Acceptance of Terms',
    content: `By accessing or using GrocerGo's website and services, you confirm that you are at least 18 years of age and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our services. GrocerGo reserves the right to update these terms at any time without prior notice.`,
  },
  {
    id: 2,
    title: '2. Account Registration',
    content: `To place orders, you must create an account with accurate and complete information. You are responsible for maintaining the confidentiality of your account credentials. GrocerGo is not liable for any loss resulting from unauthorized use of your account. You must notify us immediately of any suspected breach of security.`,
  },
  {
    id: 3,
    title: '3. Orders & Payments',
    content: `All orders placed through GrocerGo are subject to availability and confirmation. We accept UPI, credit/debit cards, net banking, and cash on delivery. Prices are listed in Indian Rupees (Rs.) and are inclusive of applicable taxes. GrocerGo reserves the right to cancel any order due to pricing errors or stock unavailability.`,
  },
  {
    id: 4,
    title: '4. Delivery Policy',
    content: `We aim to deliver all orders within 30 minutes of placement. Delivery times may vary based on your location, weather conditions, or high demand periods. Free delivery is available on orders above Rs.499. GrocerGo is not responsible for delays caused by factors beyond our control.`,
  },
  {
    id: 5,
    title: '5. Returns & Refunds',
    content: `If you receive a damaged, expired, or incorrect product, please contact our support team within 24 hours with photographic evidence. Approved refunds will be processed within 5–7 business days to your original payment method. Perishable items are not eligible for return unless they are damaged or incorrect.`,
  },
  {
    id: 6,
    title: '6. Prohibited Activities',
    content: `You agree not to misuse our platform in any way, including but not limited to: placing fraudulent orders, attempting to hack or disrupt our systems, using our platform for any unlawful purpose, or reselling products purchased through GrocerGo without prior written consent.`,
  },
  {
    id: 7,
    title: '7. Intellectual Property',
    content: `All content on GrocerGo including logos, text, graphics, and software is the property of GrocerGo and is protected by applicable intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.`,
  },
  {
    id: 8,
    title: '8. Privacy Policy',
    content: `Your personal data is collected and processed in accordance with our Privacy Policy. We use your information solely to process orders, improve our services, and communicate with you. We do not sell or share your personal data with third parties without your consent, except as required by law.`,
  },
  {
    id: 9,
    title: '9. Limitation of Liability',
    content: `GrocerGo shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability to you for any claim shall not exceed the amount paid by you for the specific order giving rise to the claim.`,
  },
  {
    id: 10,
    title: '10. Governing Law',
    content: `These Terms and Conditions are governed by the laws of India. Any disputes arising from the use of GrocerGo services shall be subject to the exclusive jurisdiction of the courts located in Chennai, Tamil Nadu, India.`,
  },
];

function TermsAndConditions() {
  const [activeSection, setActiveSection] = useState(null);

  return (
    <div>
      <Navbar />

      <div className="terms-hero text-center py-5">
        <div className="terms-hero-icon">📋</div>
        <h2 className="fw-bold text-success mt-2">Terms & Conditions</h2>
        <p className="text-muted">Last updated: January 1, 2025</p>
        <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
          Please read these terms carefully before using GrocerGo. By using our services, you agree to the following terms.
        </p>
      </div>

      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-3 d-none d-lg-block">
            <div className="terms-sidebar card border-0 shadow-sm p-3 sticky-top" style={{ top: '20px' }}>
              <p className="fw-bold text-success mb-3 small">Quick Navigation</p>
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#section-${s.id}`}
                  className="terms-nav-link d-block small py-1 text-decoration-none"
                >
                  {s.title}
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-9">
            <div className="card border-0 shadow-sm p-4">
              <p className="text-muted small mb-4">
                Welcome to GrocerGo. These Terms and Conditions govern your use of our website and services.
                By continuing to use GrocerGo, you accept these terms in full.
              </p>
              {sections.map((s) => (
                <div key={s.id} id={`section-${s.id}`} className="terms-section mb-3">
                  <button
                    className="terms-toggle w-100 text-start d-flex justify-content-between align-items-center"
                    onClick={() => setActiveSection(activeSection === s.id ? null : s.id)}
                  >
                    <span className="fw-bold">{s.title}</span>
                    <span className="terms-chevron">{activeSection === s.id ? '▲' : '▼'}</span>
                  </button>
                  {activeSection === s.id && (
                    <div className="terms-content p-3">
                      <p className="text-muted mb-0" style={{ lineHeight: '1.8' }}>{s.content}</p>
                    </div>
                  )}
                </div>
              ))}

              <div className="terms-footer mt-4 p-3 rounded">
                <p className="mb-1 fw-semibold">Questions about our Terms?</p>
                <p className="text-muted small mb-2">If you have any questions, feel free to reach out to our support team.</p>
                <Link to="/faq" className="btn btn-success btn-sm px-4">Visit FAQ</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-success text-white py-4">
        <div className="container">
          <div className="row text-center text-md-start">
            <div className="col-md-4 mb-3 mb-md-0">
              <h6 className="fw-bold">GrocerGo</h6>
              <p className="small mb-0">Fresh groceries delivered to your doorstep in 30 minutes.</p>
            </div>
            <div className="col-md-4 mb-3 mb-md-0 text-center">
              <h6 className="fw-bold">Quick Links</h6>
              <div className="d-flex flex-column gap-1">
                <Link to="/about" className="text-white small text-decoration-none">About Us</Link>
                <Link to="/faq" className="text-white small text-decoration-none">FAQ</Link>
                <Link to="/terms" className="text-white small text-decoration-none">Terms & Conditions</Link>
                <Link to="/privacy" className="text-white small text-decoration-none">Privacy Policy</Link>
              </div>
            </div>
            <div className="col-md-4 text-md-end">
              <h6 className="fw-bold">Contact</h6>
              <p className="small mb-0">support@grocergo.com</p>
              <p className="small mb-0">+91 98765 43210</p>
            </div>
          </div>
          <hr className="border-light mt-3 mb-2" />
          <p className="text-center small mb-0">© 2025 GrocerGo. All rights reserved.</p>
        </div>
      </footer>
      <Footer />
    </div>
  );
}

export default TermsAndConditions;
