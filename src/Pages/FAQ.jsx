import React, { useState } from 'react';
import '../Assets/Css/faq.css';
import { Link } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const faqs = [
  { id: 1, category: 'Orders', q: 'How do I place an order?', a: 'Browse our products, add items to your cart, and click "Place Order". You will receive a confirmation once your order is accepted.' },
  { id: 2, category: 'Orders', q: 'Can I modify my order after placing it?', a: 'Yes, you can modify or cancel your order within 5 minutes of placing it. After that, the order enters processing and cannot be changed.' },
  { id: 3, category: 'Orders', q: 'Is there a minimum order value?', a: 'There is no minimum order value. However, orders above Rs.499 qualify for free delivery.' },
  { id: 4, category: 'Orders', q: 'How do I track my order?', a: 'Once your order is dispatched, you will receive a tracking link via email. You can also check your order status from your account dashboard.' },
  { id: 5, category: 'Delivery', q: 'How long does delivery take?', a: 'We deliver within 30 minutes for most locations. Delivery time may vary based on your area, weather, or high demand periods.' },
  { id: 6, category: 'Delivery', q: 'Do you deliver on weekends and holidays?', a: 'Yes! GrocerGo delivers 7 days a week including weekends and public holidays, from 7 AM to 10 PM.' },
  { id: 7, category: 'Delivery', q: 'What areas do you deliver to?', a: 'We currently deliver within a 10 km radius of our partner stores. Enter your pincode on the homepage to check availability in your area.' },
  { id: 8, category: 'Delivery', q: 'Is free delivery available?', a: 'Yes! Orders above Rs.499 get free delivery. For orders below Rs.499, a delivery fee of Rs.30 is applicable.' },
  { id: 9, category: 'Payments', q: 'What payment methods are accepted?', a: 'We accept UPI, credit/debit cards, net banking, and cash on delivery. All online payments are secured with 256-bit encryption.' },
  { id: 10, category: 'Payments', q: 'Is it safe to pay online on GrocerGo?', a: 'Absolutely. We use industry-standard SSL encryption and do not store your card details on our servers.' },
  { id: 11, category: 'Payments', q: 'How do I apply a coupon code?', a: 'Enter your coupon code in the "Apply Coupon" field on the checkout page before placing your order. Only one coupon can be applied per order.' },
  { id: 12, category: 'Payments', q: 'When will I receive my refund?', a: 'Approved refunds are processed within 5–7 business days to your original payment method. UPI refunds are usually faster.' },
  { id: 13, category: 'Products', q: 'Are your products fresh?', a: 'Yes! All our products are sourced daily from trusted local farms and suppliers. Every item is freshness-checked before dispatch.' },
  { id: 14, category: 'Products', q: 'What if I receive a damaged or wrong product?', a: 'Contact our support team within 24 hours with a photo of the product. We will arrange a replacement or full refund immediately.' },
  { id: 15, category: 'Products', q: 'Do you sell organic products?', a: 'Yes, we have a dedicated organic range. Look for the "Organic" label on product cards or filter by the Organic category.' },
  { id: 16, category: 'Account', q: 'How do I create an account?', a: 'Click "Register" on the top navigation bar, fill in your details, and submit. Your account will be created instantly.' },
  { id: 17, category: 'Account', q: 'I forgot my password. What should I do?', a: 'Click "Forgot Password" on the login page and enter your registered email. You will receive a reset link within a few minutes.' },
  { id: 18, category: 'Account', q: 'How do I delete my account?', a: 'To delete your account, please contact our support team at support@grocergo.com. Account deletion is permanent and cannot be undone.' },
];

const categories = ['All', 'Orders', 'Delivery', 'Payments', 'Products', 'Account'];

function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState(null);

  const filtered = faqs.filter((f) => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory;
    const matchSearch =
      f.q.toLowerCase().includes(search.toLowerCase()) ||
      f.a.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <Navbar />

      <div className="faq-hero text-center py-5">
        <div className="faq-hero-icon">❓</div>
        <h2 className="fw-bold text-success mt-2">Frequently Asked Questions</h2>
        <p className="text-muted">Find answers to the most common questions about GrocerGo.</p>
        <input
          type="text"
          className="form-control mx-auto mt-3"
          style={{ maxWidth: '460px' }}
          placeholder="Search questions..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setOpenId(null); }}
        />
      </div>

      <div className="container pb-5">
        <div className="d-flex gap-2 flex-wrap justify-content-center mb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${activeCategory === cat ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => { setActiveCategory(cat); setOpenId(null); }}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '3rem' }}>🔍</div>
            <p className="text-muted mt-2">No questions found. Try a different search.</p>
          <Link to="/support" className="btn btn-success btn-sm px-4 mt-2">Ask Us Directly</Link>
          </div>
        ) : (
          <div className="faq-list mx-auto" style={{ maxWidth: '780px' }}>
            {filtered.map((faq) => (
              <div key={faq.id} className="faq-item mb-3">
                <button
                  className="faq-question w-100 text-start d-flex justify-content-between align-items-center"
                  onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                >
                  <div className="d-flex align-items-center gap-2">
                    <span className={`faq-cat-badge badge`} data-cat={faq.category}>{faq.category}</span>
                    <span className="fw-semibold">{faq.q}</span>
                  </div>
                  <span className="faq-chevron ms-3">{openId === faq.id ? '▲' : '▼'}</span>
                </button>
                {openId === faq.id && (
                  <div className="faq-answer p-3">
                    <p className="text-muted mb-0" style={{ lineHeight: '1.8' }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="faq-cta text-center mt-5 py-4 rounded">
          <h5 className="fw-bold">Still have questions?</h5>
          <p className="text-muted mb-3">Our support team is available 24/7 to help you out.</p>
          <Link to="/faq" className="btn btn-success px-5 me-2">Visit FAQ</Link>
          <Link to="/terms" className="btn btn-outline-success px-4">Terms & Conditions</Link>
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

export default FAQ;
