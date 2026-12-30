import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { selectCartCount } from "../features/cart/cartSlice";

export default function Header() {
  const count = useSelector(selectCartCount);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  return (
    <>
      <div className="topbar">
        <span>🚚 Free shipping on orders over 999 MAD</span>
        <span className="support">🎧 Need help? <b>1-800-555-0199</b> &nbsp;·&nbsp; 24/7 Support</span>
      </div>
      <header className="header">
        <Link to="/" className="logo">
          <span className="logo-mark">M</span>
          Mouad <em>Store</em>
        </Link>
        <nav className="main-nav">
          <Link to="/" className="active">Home</Link>
          <a href="/#products">Shop</a>
          <a href="/#categories">Categories</a>
          <a href="/#deals">Deals</a>
          <a href="/#products">New Arrivals</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <Link to="/" className="icon-btn" title="Search" aria-label="Search">🔍</Link>
          {user ? (
            <span className="user-links">
              <span className="user">Hi, {user.name}</span>
              <Link to="/commandes">My orders</Link>
              {user?.role === "admin" && <Link to="/admin">Admin</Link>}
              <button className="btn btn-ghost btn-small" onClick={() => { dispatch(logout()); navigate("/"); }}>Logout</button>
            </span>
          ) : (
            <Link to="/connexion" className="icon-btn" title="Account" aria-label="Account">👤</Link>
          )}
          <Link to="/panier" className="icon-btn" title="Cart" aria-label="Cart">
            🛒
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
        </div>
      </header>
    </>
  );
}
