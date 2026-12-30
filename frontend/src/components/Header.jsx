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
    <header className="header">
      <Link to="/" className="logo">🛍️ Boutique Maroc</Link>
      <nav>
        <Link to="/">Accueil</Link>
        <Link to="/commandes">Mes commandes</Link>
        {user?.role === "admin" && <Link to="/admin">Administration</Link>}
        <Link to="/panier" className="cart-link">🛒 Panier ({count})</Link>
        {user ? (
          <>
            <span className="user">Bonjour, {user.name}</span>
            <button className="btn btn-ghost" onClick={() => { dispatch(logout()); navigate("/"); }}>Déconnexion</button>
          </>
        ) : (
          <Link to="/connexion" className="btn">Connexion</Link>
        )}
      </nav>
    </header>
  );
}
