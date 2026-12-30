import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";
import useReveal from "../hooks/useReveal";
import { Stars, CartIcon, CheckIcon } from "./icons";

function discountPct(product) {
  if (!product.oldPrice || product.oldPrice <= product.price) return null;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

export default function ProductCard({ product, index = 0 }) {
  const dispatch = useDispatch();
  const revealRef = useReveal((index % 4) * 90);
  const out = product.stock === 0;
  const pct = discountPct(product);
  const [added, setAdded] = useState(false);
  // How many of this product are already in the cart (kept in Redux +
  // localStorage, so it survives a reload).
  const qtyInCart = useSelector((s) => s.cart.items.find((i) => i.productId === product._id)?.quantity || 0);

  // Add to cart AND show it: the button flips to "Added ×N", the cart badge
  // pops, and a toast appears bottom-right with the product and its quantity.
  // Clicking again increments the quantity by one (capped at stock).
  const add = () => {
    const newQty = Math.min(qtyInCart + 1, product.stock);
    dispatch(addToCart(product));
    window.dispatchEvent(new CustomEvent("cart-added", { detail: { name: product.name, quantity: newQty } }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  return (
    <article ref={revealRef} className="card reveal">
      <div className="card-media">
        <Link to={`/produit/${product._id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {pct && <span className="badge sale">-{pct}%</span>}
        {!pct && product.badge === "Nouveau" && <span className="badge">New</span>}
        {!pct && product.badge === "Top vente" && <span className="badge">Top Seller</span>}
      </div>
      <div className="card-body">
        <span className="category">{product.category}</span>
        <Link to={`/produit/${product._id}`}><h3>{product.name}</h3></Link>
        <p className="rating">
          <Stars value={product.rating || 0} />
          {product.rating}/5
        </p>
        <p className="rating">
          {out ? "Out of stock" : `In stock (${product.stock})`}
        </p>
        <p className="price">
          {formatMAD(product.price)}
          {product.oldPrice && <s>{formatMAD(product.oldPrice)}</s>}
          {pct && <span className="discount">-{pct}%</span>}
        </p>
        <div className="card-actions">
          <button className={added ? "btn btn-primary added" : "btn btn-primary"} disabled={out}
            onClick={add}>
            {added ? (<><CheckIcon size={16} /> Added × {qtyInCart}</>) : (out ? "Out of stock" : "Add to Cart")}
          </button>
          <button className="btn-icon" disabled={out} title="Add to cart" aria-label={`Add ${product.name} to cart`}
            onClick={add}>
            <CartIcon size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}
