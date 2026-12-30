import { useState } from "react";
import { Link } from "react-router-dom";
import useReveal from "../hooks/useReveal";
import { CheckIcon, InstagramIcon } from "./icons";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const revealRef = useReveal();
  return (
    <>
      <div className="container">
        <section className="newsletter-banner" aria-label="Newsletter">
          <h2>Stay up to date about our latest offers</h2>
          {subscribed ? (
            <p className="success"><CheckIcon size={18} /> Thanks for subscribing!</p>
          ) : (
            <form
              className="newsletter"
              onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}
            >
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email address"
              />
              <button className="btn" type="submit">Subscribe to Newsletter</button>
            </form>
          )}
        </section>
      </div>
      <footer className="site-footer" id="contact">
        <div ref={revealRef} className="foot-grid reveal">
          <div>
            <Link to="/" className="logo">
              <span className="logo-mark">M</span>
              Mouad Store
            </Link>
            <p style={{ marginTop: "1rem" }}>
              Your go-to store for cutting-edge gadgets and tech, delivered across Morocco.
            </p>
            <div className="social-row" aria-label="Follow us">
              <a href="https://github.com/atifmouad32-png" target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub" className="social-text">GitHub</a>
              <a href="https://www.linkedin.com/in/mouad-atif-759387439/" target="_blank" rel="noreferrer" title="LinkedIn" aria-label="LinkedIn" className="social-text">LinkedIn</a>
              <a href="https://www.instagram.com/a.mouad.f/" target="_blank" rel="noreferrer" title="Instagram" aria-label="Instagram"><InstagramIcon /></a>
            </div>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#contact">About</a></li>
              <li><a href="#contact">Features</a></li>
              <li><a href="#contact">Works</a></li>
              <li><a href="#contact">Career</a></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a href="#contact">Customer Support</a></li>
              <li><a href="#contact">Delivery Details</a></li>
              <li><a href="#contact">Terms &amp; Conditions</a></li>
              <li><a href="#contact">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4>FAQ</h4>
            <ul>
              <li><a href="#contact">Account</a></li>
              <li><a href="#contact">Manage Deliveries</a></li>
              <li><Link to="/commandes">Orders</Link></li>
              <li><a href="#contact">Payments</a></li>
            </ul>
          </div>
          <div>
            <h4>Resources</h4>
            <ul>
              <li><a href="#contact">How to — Blog</a></li>
              <li><a href="#contact">Delivery Guide</a></li>
              <li><a href="#contact">Warranty Information</a></li>
              <li><a href="#contact">Returns &amp; Refunds</a></li>
            </ul>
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
    </>
  );
}
