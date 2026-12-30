import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { selectCartCount } from "../features/cart/cartSlice";
import { setFilters } from "../features/products/productsSlice";
import { SearchIcon, UserIcon, CartIcon } from "./icons";

export default function Header() {
  const count = useSelector(selectCartCount);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [showBar, setShowBar] = useState(true);
  const [query, setQuery] = useState("");

  // Which menu item wears the black pill. It follows the section the
  // visitor actually went to — it is no longer stuck on Home.
  const [active, setActive] = useState("home");

  // On any other page (cart, product, checkout...) no menu item is active.
  useEffect(() => {
    if (location.pathname !== "/") setActive(null);
  }, [location.pathname]);

  const scrollToSection = (id) => {
    if (!id) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // Go to a home section and move the black pill onto the clicked item.
  const goTo = (key, id) => (e) => {
    e.preventDefault();
    setActive(key);
    if (location.pathname !== "/") {
      navigate("/");
      // Let the home page mount first, then scroll to the section.
      setTimeout(() => scrollToSection(id), 250);
    } else {
      scrollToSection(id);
    }
  };

  const submitSearch = (e) => {
    e.preventDefault();
    dispatch(setFilters({ search: query }));
    setActive("shop");
    navigate("/");
    setTimeout(() => scrollToSection("products"), 250);
  };

  return (
    <>
      {showBar && (
        <div className="announce">
          Sign up and get 20% off your first order. <Link to="/connexion">Sign Up Now</Link>
          <button type="button" className="announce-close" aria-label="Close announcement" onClick={() => setShowBar(false)}>×</button>
        </div>
      )}
      <header className="header">
        <Link to="/" className="logo" onClick={() => setActive("home")}>
          <span className="logo-mark">M</span>
          Mouad Store
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="/" onClick={goTo("home", null)} className={active === "home" ? "active" : ""}>Home</a>
          <a href="/#products" onClick={goTo("shop", "products")} className={active === "shop" ? "active" : ""}>Shop</a>
          <a href="/#deals" onClick={goTo("sale", "deals")} className={active === "sale" ? "active" : ""}>On Sale</a>
          <a href="/#new-arrivals" onClick={goTo("new", "new-arrivals")} className={active === "new" ? "active" : ""}>New Arrivals</a>
          <a href="/#brands" onClick={goTo("brands", "brands")} className={active === "brands" ? "active" : ""}>Brands</a>
        </nav>
        <form className="header-search" onSubmit={submitSearch} role="search">
          <SearchIcon size={18} />
          <input
            type="search"
            placeholder="Search for products..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search for products"
          />
        </form>
        <div className="header-actions">
          {user ? (
            <span className="user-links">
              <span className="user">Hi, {user.name}</span>
              <Link to="/commandes">My orders</Link>
              {user?.role === "admin" && <Link to="/admin">Admin</Link>}
              <button className="btn btn-ghost btn-small" onClick={() => { dispatch(logout()); navigate("/"); }}>Logout</button>
            </span>
          ) : (
            <Link to="/connexion" className="icon-btn" title="Account" aria-label="Account"><UserIcon /></Link>
          )}
          <Link to="/panier" className="icon-btn" title="Cart" aria-label="Cart">
            <CartIcon />
            {count > 0 && <span className="cart-badge" key={count}>{count}</span>}
          </Link>
        </div>
      </header>
    </>
  );
}
