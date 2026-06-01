import React, { useState } from 'react';
import '../Assets/Css/offers.css';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const deals = [
  { id: 1, title: '20% Off on Fruits & Veggies', code: 'FRESH20', desc: 'Get 20% off on all fresh fruits and vegetables. Limited time only!', bg: 'offer-green', expiry: '2025-12-31' },
  { id: 2, title: 'Buy 2 Get 1 Free on Dairy', code: 'DAIRY3', desc: 'Purchase any 2 dairy products and get the third one absolutely free.', bg: 'offer-blue', expiry: '2025-11-30' },
  { id: 3, title: 'Flat Rs.50 Off on Orders Above Rs.499', code: 'SAVE50', desc: 'Shop for Rs.499 or more and save Rs.50 instantly at checkout.', bg: 'offer-yellow', expiry: '2025-10-31' },
  { id: 4, title: 'Free Delivery on First Order', code: 'FIRSTFREE', desc: 'New to GrocerGo? Enjoy free delivery on your very first order.', bg: 'offer-orange', expiry: '2025-12-31' },
  { id: 5, title: '15% Off on Snacks & Beverages', code: 'SNACK15', desc: 'Craving something? Save 15% on all snacks and beverages today.', bg: 'offer-purple', expiry: '2025-09-30' },
  { id: 6, title: 'Weekend Special: 10% Off Sitewide', code: 'WEEKEND10', desc: 'Every weekend, enjoy 10% off on everything in the store.', bg: 'offer-red', expiry: '2025-12-31' },
];

function getDaysLeft(dateStr) {
  const diff = new Date(dateStr) - new Date();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function Offers() {
  const [copied, setCopied] = useState(null);
  const [search, setSearch] = useState('');

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  };

  const filtered = deals.filter(
    (d) =>
      d.title.toLowerCase().includes(search.toLowerCase()) ||
      d.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Navbar />

      <div className="offers-hero text-center py-5">
        <h2 className="fw-bold text-success">Exclusive Deals & Offers</h2>
        <p className="text-muted">Copy a coupon code and use it at checkout to save big!</p>
        <input
          type="text"
          className="form-control mx-auto mt-3"
          style={{ maxWidth: '360px' }}
          placeholder="Search offers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="container pb-5">
        {filtered.length === 0 && (
          <p className="text-center text-muted">No offers match your search.</p>
        )}
        <div className="row g-4">
          {filtered.map((deal) => {
            const daysLeft = getDaysLeft(deal.expiry);
            return (
              <div className="col-sm-6 col-lg-4" key={deal.id}>
                <div className={`offer-card card border-0 shadow-sm h-100 ${deal.bg}`}>
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="fw-bold mb-0">{deal.title}</h5>
                      <span className={`badge ms-2 ${daysLeft <= 7 ? 'bg-danger' : 'bg-secondary'}`}>
                        {daysLeft === 0 ? 'Expired' : `${daysLeft}d left`}
                      </span>
                    </div>
                    <p className="small mb-3">{deal.desc}</p>
                    <div className="coupon-box d-flex align-items-center justify-content-between px-3 py-2 rounded">
                      <span className="fw-bold">{deal.code}</span>
                      <button
                        className={`btn btn-sm ${copied === deal.code ? 'btn-success' : 'btn-dark'}`}
                        onClick={() => handleCopy(deal.code)}
                        disabled={daysLeft === 0}
                      >
                        {copied === deal.code ? '✓ Copied!' : 'Copy'}
                      </button>
                    </div>
                    <p className="small mt-2 mb-0 text-muted">Valid until: {deal.expiry}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Offers;
