import React, { useState } from "react";
import "./Assets/Css/homepage.css";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function Homepage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <div>
      <Navbar />

      <section className="hero-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <span className="badge bg-warning text-dark mb-3 px-3 py-2">
                Free delivery on orders above Rs.499
              </span>
              <h1 className="display-5 fw-bold text-success">
                Fresh Groceries<br />At Your Doorstep
              </h1>
              <p className="text-muted mt-3 fs-5">
                Shop vegetables, fruits, dairy, snacks and household essentials
                delivered fresh and fast, right to your home.
              </p>
              <form className="input-group mt-4 mb-3" style={{ maxWidth: "420px" }} onSubmit={handleSearch}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search for groceries..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <button className="btn btn-success" type="submit">Search</button>
              </form>
              <Link to="/products" className="btn btn-success me-2 px-4">Start Shopping</Link>
              <Link to="/offers" className="btn btn-outline-warning px-4">View Offers</Link>
            </div>
            <div className="col-lg-6 text-center">
              <div className="hero-emoji">🛒🥦🍎🥛</div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-success text-white py-3">
        <div className="container">
          <div className="row text-center">
            <div className="col-4">
              <h4 className="fw-bold mb-0">10,000+</h4>
              <small>Happy Customers</small>
            </div>
            <div className="col-4">
              <h4 className="fw-bold mb-0">500+</h4>
              <small>Products Available</small>
            </div>
            <div className="col-4">
              <h4 className="fw-bold mb-0">30 Min</h4>
              <small>Average Delivery</small>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 bg-light" id="categories">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Shop by Category</h2>
          <div className="row g-3 text-center">
            {["Vegetables", "Fruits", "Dairy", "Snacks", "Personal Care", "Household"].map((cat) => (
              <div className="col-6 col-md-4 col-lg-2" key={cat}>
                <Link to={`/products?search=${cat}`} className="text-decoration-none">
                  <div className="card h-100 border-0 shadow-sm py-3 category-card">
                    <div className="card-body">
                      <p className="mt-2 mb-0 fw-semibold text-dark">{cat}</p>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5" id="products">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Popular Products</h2>
          <div className="row g-4">
            {[
              { emoji: "🍓", name: "Fresh Strawberry", qty: "1 Kg", price: "Rs.500" },
              { emoji: "🥜", name: "Organic Peanuts", qty: "1 Kg", price: "Rs.200" },
              { emoji: "🥕", name: "Fresh Carrots", qty: "500 g", price: "Rs.60" },
              { emoji: "🥛", name: "Full Cream Milk", qty: "1 Litre", price: "Rs.65" },
            ].map((product) => (
              <div className="col-sm-6 col-md-4 col-lg-3" key={product.name}>
                <div className="card h-100 shadow-sm border-0">
                  <div className="product-emoji">{product.emoji}</div>
                  <div className="card-body text-center">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="text-muted small mb-1">Quantity: {product.qty}</p>
                    <p className="text-success fw-bold fs-5">{product.price}</p>
                    <Link to="/products" className="btn btn-success w-100">Add to Cart</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-4 bg-warning" id="offers">
        <div className="container text-center">
          <h3 className="fw-bold">Today's Special Offer</h3>
          <p className="mb-2">
            Get <strong>20% off</strong> on all fruits and vegetables. Use code{" "}
            <strong>FRESH20</strong> at checkout.
          </p>
          <Link to="/offers" className="btn btn-dark px-4">Grab the Deal</Link>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-4">Why Customers Choose Us</h2>
          <div className="row g-4 text-center">
            {[
              { title: "Fast Delivery", desc: "Get your order delivered in under 30 minutes." },
              { title: "Quality Checked", desc: "Every product is freshness-checked before dispatch." },
              { title: "Best Prices", desc: "We offer the most competitive prices in the market." },
              { title: "24/7 Support", desc: "Our support team is always here to help you." },
            ].map((item) => (
              <div className="col-sm-6 col-md-3" key={item.title}>
                <div className="card border-0 shadow-sm h-100 py-3">
                  <div className="card-body">
                    <h6 className="fw-bold mt-2">{item.title}</h6>
                    <p className="text-muted small">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Homepage;
