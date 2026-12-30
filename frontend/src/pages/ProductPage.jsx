import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProduct } from "../features/products/productsSlice";
import { addToCart } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";
import { Stars, CheckIcon } from "../components/icons";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current: p, error } = useSelector((s) => s.products);
  const [added, setAdded] = useState(false);
  const qtyInCart = useSelector((s) => s.cart.items.find((i) => i.productId === id)?.quantity || 0);
  useEffect(() => { dispatch(fetchProduct(id)); setAdded(false); }, [dispatch, id]);
  if (error) return <p className="error">{error}</p>;
  if (!p || p._id !== id) return <p className="info">Chargement du produit…</p>;
  return (
    <main className="detail">
      <Link to="/">← Retour à la boutique</Link>
      <div className="detail-grid">
        <img src={p.image} alt={p.name} />
        <div>
          {p.badge && <span className="badge">{p.badge}</span>}
          <span className="category">{p.category}</span>
          <h1>{p.name}</h1>
          <p className="rating"><Stars value={p.rating || 0} /> {p.rating} / 5</p>
          <p className="price big">{formatMAD(p.price)}{p.oldPrice && <s>{formatMAD(p.oldPrice)}</s>}</p>
          <p>{p.description}</p>
          <p>{p.stock > 0 ? `En stock : ${p.stock} exemplaire(s)` : "Rupture de stock"}</p>
          <button className="btn btn-primary" disabled={p.stock === 0}
            onClick={() => { const newQty = Math.min(qtyInCart + 1, p.stock); dispatch(addToCart(p)); setAdded(true); window.dispatchEvent(new CustomEvent("cart-added", { detail: { name: p.name, quantity: newQty } })); }}>
            Ajouter au panier
          </button>
          {added && <p className="success"><CheckIcon size={18} /> Produit ajouté au panier ! Quantité : {qtyInCart} <Link to="/panier">Voir le panier</Link></p>}
        </div>
      </div>
    </main>
  );
}
