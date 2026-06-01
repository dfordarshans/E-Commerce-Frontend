import React, { useState } from 'react';
import '../Assets/Css/privacy.css';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const sections = [
  {
    id: 1,
    icon: '📥',
    title: 'Information We Collect',
    content: `When you register or place an order on GrocerGo, we collect personal information such as your name, email address, phone number, and delivery address. We also collect usage data such as pages visited, products viewed, and search queries to improve your experience. Payment information is processed securely through third-party payment gateways and is never stored on our servers.`,
  },
  {
    id: 2,
    icon: '🔍',
    title: 'How We Use Your Information',
    content: `We use your information to process and deliver your orders, send order confirmations and delivery updates, personalize your shopping experience, send promotional offers and newsletters (only with your consent), improve our platform and services, and comply with legal obligations. We do not use your data for any purpose beyond what is described in this policy.`,
  },
  {
    id: 3,
    icon: '🔒',
    title: 'Data Security',
    content: `GrocerGo uses industry-standard SSL (256-bit) encryption to protect all data transmitted between your browser and our servers. We implement strict access controls, regular security audits, and data minimization practices. While we take every precaution, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    id: 4,
    icon: '🤝',
    title: 'Sharing Your Information',
    content: `We do not sell, rent, or trade your personal information to third parties. We may share your data with trusted delivery partners to fulfill your orders, payment processors to handle transactions, and analytics providers to improve our services. All third parties are contractually obligated to keep your data confidential and use it only for the specified purpose.`,
  },
  {
    id: 5,
    icon: '🍪',
    title: 'Cookies & Tracking',
    content: `GrocerGo uses cookies to remember your preferences, keep you logged in, and analyze site traffic. You can control cookie settings through your browser. Disabling cookies may affect some features of our website. We also use analytics tools like Google Analytics to understand how users interact with our platform — all data collected is anonymized.`,
  },
  {
    id: 6,
    icon: '👤',
    title: 'Your Rights',
    content: `You have the right to access the personal data we hold about you, request corrections to inaccurate data, request deletion of your account and associated data, opt out of marketing communications at any time, and lodge a complaint with the relevant data protection authority. To exercise any of these rights, contact us at privacy@grocergo.com.`,
  },
  {
    id: 7,
    icon: '🧒',
    title: "Children's Privacy",
    content: `GrocerGo is not intended for use by individuals under the age of 18. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal data, we will delete it immediately. Parents or guardians who believe their child has submitted information to us should contact us promptly.`,
  },
  {
    id: 8,
    icon: '🔄',
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. When we make significant changes, we will notify you via email or a prominent notice on our website. The date of the latest revision is always displayed at the top of this page. Continued use of GrocerGo after changes constitutes acceptance of the updated policy.`,
  },
];

function PrivacyPolicy() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div>
      <Navbar />

      <div className="privacy-hero text-center py-5">
        <div className="privacy-hero-icon">🔐</div>
        <h2 className="fw-bold text-success mt-2">Privacy Policy</h2>
        <p className="text-muted">Last updated: January 1, 2025</p>
        <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
          Your privacy matters to us. This policy explains what data we collect, how we use it, and how we keep it safe.
        </p>
      </div>

      <div className="container pb-5">
        <div className="row g-4">
          <div className="col-lg-3 d-none d-lg-block">
            <div className="privacy-sidebar card border-0 shadow-sm p-3 sticky-top" style={{ top: '20px' }}>
              <p className="fw-bold text-success mb-3 small">Contents</p>
              {sections.map((s) => (
                <a key={s.id} href={`#privacy-${s.id}`} className="privacy-nav-link d-block small py-1 text-decoration-none">
                  {s.icon} {s.title}
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-9">
            <div className="card border-0 shadow-sm p-4">
              <p className="text-muted small mb-4">
                At GrocerGo, we are committed to protecting your personal information and your right to privacy.
                Please read this policy carefully to understand our practices.
              </p>

              {sections.map((s) => (
                <div key={s.id} id={`privacy-${s.id}`} className="privacy-section mb-3">
                  <button
                    className="privacy-toggle w-100 text-start d-flex justify-content-between align-items-center"
                    onClick={() => setActiveId(activeId === s.id ? null : s.id)}
                  >
                    <span className="fw-bold">{s.icon} {s.title}</span>
                    <span className="privacy-chevron">{activeId === s.id ? '▲' : '▼'}</span>
                  </button>
                  {activeId === s.id && (
                    <div className="privacy-content p-3">
                      <p className="text-muted mb-0" style={{ lineHeight: '1.9' }}>{s.content}</p>
                    </div>
                  )}
                </div>
              ))}

              <div className="privacy-contact mt-4 p-3 rounded">
                <p className="fw-semibold mb-1">📬 Contact Our Privacy Team</p>
                <p className="text-muted small mb-2">
                  For any privacy-related questions or requests, reach out to us at{' '}
                  <strong>privacy@grocergo.com</strong> or write to us at our registered address.
                </p>
                <div className="d-flex gap-2 flex-wrap">
                  <Link to="/terms" className="btn btn-outline-success btn-sm px-4">Terms & Conditions</Link>
                  <Link to="/faq" className="btn btn-success btn-sm px-4">Visit FAQ</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default PrivacyPolicy;
