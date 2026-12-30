import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckIcon } from "./icons";

// Bottom-right confirmation shown whenever a product is added to the cart,
// from a product card or the product page. Listens for the "cart-added"
// event (see ProductCard / ProductPage). No emoji — an SVG check.
export default function CartToast() {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const onAdd = (e) => setToast({ name: e.detail?.name || "Product", quantity: e.detail?.quantity || 1, key: Date.now() });
    window.addEventListener("cart-added", onAdd);
    return () => window.removeEventListener("cart-added", onAdd);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;

  return (
    <div className="cart-toast" role="status" key={toast.key}>
      <span className="toast-check"><CheckIcon size={16} /></span>
      <p><b>Added to cart</b>{toast.name} × {toast.quantity}</p>
      <Link to="/panier">View cart</Link>
      <button type="button" className="toast-close" aria-label="Dismiss" onClick={() => setToast(null)}>×</button>
    </div>
  );
}
