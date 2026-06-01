import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-success text-white py-4 mt-auto">
      <div className="container">
        <div className="row text-center text-md-start">
          <div className="col-md-3 mb-3 mb-md-0">
            <h6 className="fw-bold">GrocerGo</h6>
            <p className="small mb-0">Fresh groceries delivered to your doorstep in 30 minutes.</p>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h6 className="fw-bold">Shop</h6>
            <div className="d-flex flex-column gap-1">
              <Link to="/products" className="text-white small text-decoration-none">Products</Link>
              <Link to="/offers" className="text-white small text-decoration-none">Offers</Link>
            </div>
          </div>
          <div className="col-md-3 mb-3 mb-md-0">
            <h6 className="fw-bold">Company</h6>
            <div className="d-flex flex-column gap-1">
              <Link to="/about" className="text-white small text-decoration-none">About Us</Link>
              <Link to="/faq" className="text-white small text-decoration-none">FAQ</Link>
              <Link to="/terms" className="text-white small text-decoration-none">Terms & Conditions</Link>
              <Link to="/privacy" className="text-white small text-decoration-none">Privacy Policy</Link>
            </div>
          </div>
          <div className="col-md-3 text-md-end">
            <h6 className="fw-bold">Contact</h6>
            <p className="small mb-1">support@grocergo.com</p>
            <p className="small mb-1">+91 98765 43210</p>
            <div className="d-flex gap-2 justify-content-center justify-content-md-end mt-2">
              <Link to="/login" className="text-white small text-decoration-none">Login</Link>
              <span className="text-white small">|</span>
              <Link to="/register" className="text-white small text-decoration-none">Register</Link>
            </div>
          </div>
        </div>
        <hr className="border-light mt-3 mb-2" />
        <p className="text-center small mb-0">© 2025 GrocerGo. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
