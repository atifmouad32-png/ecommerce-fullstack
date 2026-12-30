import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateQuantity, removeFromCart } from "../features/cart/cartSlice";
import { selectCartTotal, selectCartCount } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);
  if (items.length === 0)
    return <main><h1>Votre panier</h1><p className="info">Votre panier est vide.</p><Link className="btn btn-primary" to="/">Découvrir les produits</Link></main>;
  return (
    <main>
      <h1>Votre panier ({count} article{count > 1 ? "s" : ""})</h1>
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.productId} className="cart-item">
            <img src={i.image} alt={i.name} />
            <div><Link to={`/produit/${i.productId}`}><strong>{i.name}</strong></Link><p>{formatMAD(i.price)}</p></div>
            <div className="qty">
              <button onClick={() => dispatch(updateQuantity({ productId: i.productId, quantity: i.quantity - 1 }))}>−</button>
              <span>{i.quantity}</span>
              <button onClick={() => dispatch(updateQuantity({ productId: i.productId, quantity: i.quantity + 1 }))}>+</button>
            </div>
            <strong>{formatMAD(i.price * i.quantity)}</strong>
            <button className="btn btn-ghost" onClick={() => dispatch(removeFromCart(i.productId))}>Retirer</button>
          </li>
        ))}
      </ul>
      <div className="cart-total">
        <p>Livraison : <strong>Offerte</strong> (commande de plus de 200 MAD)</p>
        <p>Total : <strong>{formatMAD(total)}</strong></p>
        <Link className="btn btn-primary" to="/commande">Passer commande →</Link>
      </div>
    </main>
  );
}
