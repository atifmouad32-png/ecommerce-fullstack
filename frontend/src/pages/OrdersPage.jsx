import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchOrders } from "../features/orders/ordersSlice";
import { formatMAD } from "../api/client";

export default function OrdersPage() {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);
  const { list, error } = useSelector((s) => s.orders);
  useEffect(() => { if (user) dispatch(fetchOrders()); }, [dispatch, user]);
  if (!user) return <main><h1>Mes commandes</h1><p className="info">Connectez-vous pour voir vos commandes.</p><Link className="btn btn-primary" to="/connexion">Se connecter</Link></main>;
  return (
    <main>
      <h1>{user.role === "admin" ? "Toutes les commandes" : "Mes commandes"}</h1>
      {error && <p className="error">{error}</p>}
      {list.length === 0 && <p className="info">Aucune commande pour le moment.</p>}
      <ul className="orders">
        {list.map((o) => (
          <li key={o._id} className="order">
            <p><strong>Commande #{o._id}</strong> — {new Date(o.createdAt).toLocaleDateString("fr-FR")} — <span className="badge">{o.status}</span></p>
            <p>{o.customerName} — {o.address} — {o.phone}</p>
            <ul>{o.items.map((i, k) => <li key={k}>{i.name} × {i.quantity} — {formatMAD(i.price * i.quantity)}</li>)}</ul>
            <p>Total : <strong>{formatMAD(o.total)}</strong></p>
          </li>
        ))}
      </ul>
    </main>
  );
}
