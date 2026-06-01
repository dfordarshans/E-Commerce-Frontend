import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar({ cartCount = 0, onCartClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const session = JSON.parse(sessionStorage.getItem('grocergo_session') || 'null');

  const handleLogout = () => {
    sessionStorage.removeItem('grocergo_session');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success px-4">
      <Link className="navbar-brand fw-bold fs-4" to="/">GrocerGo</Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse" id="mainNav">
        <ul className="navbar-nav ms-auto gap-1 align-items-center">
          <li className="nav-item"><Link className={isActive('/')} to="/">Home</Link></li>
          <li className="nav-item"><Link className={isActive('/products')} to="/products">Products</Link></li>
          <li className="nav-item"><Link className={isActive('/offers')} to="/offers">Offers</Link></li>
          <li className="nav-item"><Link className={isActive('/about')} to="/about">About Us</Link></li>
          <li className="nav-item">
            <button className="btn btn-light btn-sm px-3 position-relative" onClick={onCartClick}>
              🛒 Cart
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                </span>
              )}
            </button>
          </li>

          <li className="nav-item dropdown">
            <button
              className="btn btn-link nav-link dropdown-toggle text-white"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              More
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li><Link className="dropdown-item" to="/faq">❓ FAQ</Link></li>
              <li><Link className="dropdown-item" to="/terms">📋 Terms & Conditions</Link></li>
              <li><Link className="dropdown-item" to="/privacy">🔐 Privacy Policy</Link></li>
            </ul>
          </li>

          {session ? (
            <>
              <li className="nav-item ms-2">
                <span className="btn btn-outline-light btn-sm px-3">Hi, {session.name.split(' ')[0]}</span>
              </li>
              <li className="nav-item">
                <button className="btn btn-warning btn-sm px-3" onClick={handleLogout}>Logout</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item ms-2">
                <Link className="btn btn-outline-light btn-sm px-3" to="/login">Login</Link>
              </li>
              <li className="nav-item">
                <Link className="btn btn-warning btn-sm px-3 text-white" to="/register">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
