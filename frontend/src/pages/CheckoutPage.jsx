import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { createOrder, resetLastOrder } from "../features/orders/ordersSlice";
import { clearCart, selectCartTotal } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";
import { CheckIcon } from "../components/icons";

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((s) => s.cart.items);
  const total = useSelector(selectCartTotal);
  const { user } = useSelector((s) => s.auth);
  const { status, error, lastOrder } = useSelector((s) => s.orders);
  const [form, setForm] = useState({ customerName: user?.name || "", address: "", phone: "" });

  useEffect(() => { dispatch(resetLastOrder()); }, [dispatch]);
  useEffect(() => { if (lastOrder) { dispatch(clearCart()); } }, [lastOrder, dispatch]);
  if (!user) return <main><h1>Commande</h1><p className="info">Connectez-vous pour passer commande.</p><Link className="btn btn-primary" to="/connexion">Se connecter</Link></main>;
  if (items.length === 0 && !lastOrder) return <main><h1>Commande</h1><p className="info">Votre panier est vide.</p><Link className="btn btn-primary" to="/">Retour à la boutique</Link></main>;
  if (lastOrder) return (
    <main>
      <h1><span style={{ display: "inline-flex", verticalAlign: "-4px", marginRight: ".4rem", color: "#166534" }}><CheckIcon size={28} /></span>Commande confirmée !</h1>
      <p>Merci {lastOrder.customerName}. Votre commande <strong>#{lastOrder._id}</strong> est en préparation.</p>
      <p>Total payé à la livraison : <strong>{formatMAD(lastOrder.total)}</strong></p>
      <p>Livraison à : {lastOrder.address} — Tél : {lastOrder.phone}</p>
      <Link className="btn btn-primary" to="/commandes">Suivre mes commandes</Link>
    </main>
  );
  return (
    <main>
      <h1>Finaliser la commande</h1>
      <p>Total à payer à la livraison : <strong>{formatMAD(total)}</strong> ({items.length} article(s))</p>
      {error && <p className="error">{error}</p>}
      <form className="form" onSubmit={(e) => { e.preventDefault(); dispatch(createOrder({ ...form, items })); }}>
        <label>Nom complet<input required value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} /></label>
        <label>Adresse de livraison<input required placeholder="Rue, ville, code postal" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
        <label>Téléphone<input required type="tel" placeholder="06 XX XX XX XX" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <label>Paiement<select disabled><option>Paiement à la livraison (espèces)</option></select></label>
        <button className="btn btn-primary" disabled={status === "loading"}>
          {status === "loading" ? "Envoi…" : `Confirmer la commande — ${formatMAD(total)}`}
        </button>
      </form>
    </main>
  );
}
