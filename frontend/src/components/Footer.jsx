import { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="site-footer" id="contact">
      <div className="foot-grid">
        <div>
          <Link to="/" className="logo">
            <span className="logo-mark">M</span>
            Mouad <em>Store</em>
          </Link>
          <p style={{ marginTop: "1rem" }}>
            Your go-to store for cutting-edge gadgets and tech, delivered across Morocco.
          </p>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><Link to="/">All Products</Link></li>
            <li><a href="#products">New Arrivals</a></li>
            <li><a href="#deals">Best Sellers</a></li>
          </ul>
        </div>
        <div>
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#contact">Help Center</a></li>
            <li><a href="#contact">Shipping &amp; Delivery</a></li>
            <li><a href="#contact">Returns &amp; Refunds</a></li>
            <li><Link to="/commandes">Track Your Order</Link></li>
            <li><a href="#contact">Warranty Information</a></li>
          </ul>
          <h4 style={{ marginTop: "1.5rem" }}>Company</h4>
          <ul>
            <li><a href="#contact">About Us</a></li>
            <li><a href="#contact">Careers</a></li>
            <li><a href="#contact">Blog</a></li>
            <li><a href="#contact">Privacy Policy</a></li>
            <li><a href="#contact">Terms &amp; Conditions</a></li>
          </ul>
        </div>
        <div>
          <h4>Stay Connected</h4>
          <p>Subscribe to get the latest updates, exclusive offers, and new arrivals.</p>
          {subscribed ? (
            <p className="success">Thanks for subscribing!</p>
          ) : (
            <form
              className="newsletter"
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}
            >
              <input
                type="email"
                required
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button className="btn btn-primary" type="submit" aria-label="Subscribe">→</button>
            </form>
          )}
        </div>
      </div>
      <div className="foot-bottom">
        <div className="foot-bottom-inner">
          <span>© 2025 Mouad Store. All rights reserved.</span>
          <span className="payments">
            Secure Payments:
            <span>Visa</span><span>Mastercard</span><span>PayPal</span><span>Apple Pay</span><span>Google Pay</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
