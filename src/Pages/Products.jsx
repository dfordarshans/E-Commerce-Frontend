import React, { useState, useEffect } from 'react';
import '../Assets/Css/products.css';
import { useLocation } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const allProducts = [
  { id: 1, name: 'Fresh Strawberry', category: 'Fruits', qty: '1 Kg', price: 500, emoji: '🍓' },
  { id: 2, name: 'Organic Peanuts', category: 'Snacks', qty: '1 Kg', price: 200, emoji: '🥜' },
  { id: 3, name: 'Fresh Carrots', category: 'Vegetables', qty: '500 g', price: 60, emoji: '🥕' },
  { id: 4, name: 'Full Cream Milk', category: 'Dairy', qty: '1 Litre', price: 65, emoji: '🥛' },
  { id: 5, name: 'Ripe Bananas', category: 'Fruits', qty: '1 Dozen', price: 80, emoji: '🍌' },
  { id: 6, name: 'Cheddar Cheese', category: 'Dairy', qty: '200 g', price: 180, emoji: '🧀' },
  { id: 7, name: 'Potato Chips', category: 'Snacks', qty: '100 g', price: 40, emoji: '🍟' },
  { id: 8, name: 'Spinach Bunch', category: 'Vegetables', qty: '250 g', price: 30, emoji: '🥬' },
];

const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'Snacks'];

function Products() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialSearch = params.get('search') || '';
  const [active, setActive] = useState('All');
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('search') || '';
    setSearch(q);
  }, [location.search]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const filtered = allProducts.filter((p) => {
    const matchCat = active === 'All' || p.category === active;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) return prev.map((i) => i.id === product.id ? { ...i, count: i.count + 1 } : i);
      return [...prev, { ...product, count: 1 }];
    });
  };

  const updateCount = (id, delta) => {
    setCart((prev) =>
      prev.map((i) => i.id === id ? { ...i, count: Math.max(1, i.count + delta) } : i)
    );
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const total = cart.reduce((sum, i) => sum + i.price * i.count, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.count, 0);

  const placeOrder = () => {
    setCart([]);
    setOrderPlaced(true);
    setShowCart(false);
    setTimeout(() => setOrderPlaced(false), 3000);
  };

  return (
    <div>
      <Navbar cartCount={cartCount} onCartClick={() => setShowCart(true)} />

      {orderPlaced && (
        <div className="alert alert-success text-center mb-0 rounded-0 fw-semibold">
          🎉 Order placed successfully! Your groceries are on the way.
        </div>
      )}

      <div className="products-hero py-4 text-center">
        <h2 className="fw-bold text-success">Our Products</h2>
        <p className="text-muted">Fresh, quality groceries delivered to your door</p>
        <input
          type="text"
          className="form-control mx-auto"
          style={{ maxWidth: '400px' }}
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="container py-4">
        <div className="d-flex gap-2 flex-wrap mb-4 justify-content-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-sm ${active === cat ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filtered.length === 0 ? (
            <p className="text-center text-muted">No products found.</p>
          ) : (
            filtered.map((p) => {
              const inCart = cart.find((i) => i.id === p.id);
              return (
                <div className="col-sm-6 col-md-4 col-lg-3" key={p.id}>
                  <div className="card h-100 shadow-sm border-0 product-card">
                    <div className="product-emoji">{p.emoji}</div>
                    <div className="card-body text-center">
                      <span className="badge bg-light text-success border border-success mb-2">{p.category}</span>
                      <h5 className="card-title">{p.name}</h5>
                      <p className="text-muted small mb-1">Quantity: {p.qty}</p>
                      <p className="text-success fw-bold fs-5">Rs.{p.price}</p>
                      {inCart ? (
                        <div className="d-flex align-items-center justify-content-center gap-2">
                          <button className="btn btn-outline-success btn-sm" onClick={() => updateCount(p.id, -1)}>−</button>
                          <span className="fw-bold">{inCart.count}</span>
                          <button className="btn btn-outline-success btn-sm" onClick={() => updateCount(p.id, 1)}>+</button>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(p.id)}>🗑</button>
                        </div>
                      ) : (
                        <button className="btn btn-success w-100" onClick={() => addToCart(p)}>Add to Cart</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Your Cart</h5>
              <button className="btn-close" onClick={() => setShowCart(false)} />
            </div>
            {cart.length === 0 ? (
              <p className="text-muted text-center mt-5">Your cart is empty.</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={item.id} className="cart-item d-flex align-items-center gap-3 mb-3">
                    <div className="cart-emoji">{item.emoji}</div>
                    <div className="flex-grow-1">
                      <p className="mb-0 fw-semibold small">{item.name}</p>
                      <p className="mb-0 text-muted small">Rs.{item.price} × {item.count}</p>
                    </div>
                    <div className="d-flex align-items-center gap-1">
                      <button className="btn btn-outline-secondary btn-xs" onClick={() => updateCount(item.id, -1)}>−</button>
                      <span className="small fw-bold">{item.count}</span>
                      <button className="btn btn-outline-secondary btn-xs" onClick={() => updateCount(item.id, 1)}>+</button>
                    </div>
                    <button className="btn btn-outline-danger btn-xs" onClick={() => removeFromCart(item.id)}>✕</button>
                  </div>
                ))}
                <hr />
                <div className="d-flex justify-content-between fw-bold mb-3">
                  <span>Total</span>
                  <span className="text-success">Rs.{total}</span>
                </div>
                {total >= 499 && (
                  <div className="alert alert-success py-1 small text-center mb-3">🎉 Free delivery applied!</div>
                )}
                <button className="btn btn-success w-100 fw-semibold" onClick={placeOrder}>
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default Products;
