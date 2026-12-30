import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";

function badgeLabel(badge) {
  if (!badge) return null;
  if (badge === "Promo") return "Sale";
  if (badge === "Nouveau") return "New";
  return badge;
}

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const out = product.stock === 0;
  const fullStars = Math.round(product.rating || 0);
  return (
    <article className="card">
      <div className="card-media">
        <Link to={`/produit/${product._id}`}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.badge && <span className="badge">{badgeLabel(product.badge)}</span>}
      </div>
      <div className="card-body">
        <span className="category">{product.category}</span>
        <Link to={`/produit/${product._id}`}><h3>{product.name}</h3></Link>
        <span className="stars" aria-label={`Rated ${product.rating} out of 5`}>
          {"★".repeat(fullStars)}{"☆".repeat(Math.max(0, 5 - fullStars))}
        </span>
        <p className="rating">
          {product.rating} — {out ? "Out of stock" : `In stock (${product.stock})`}
        </p>
        <p className="price">
          {formatMAD(product.price)}
          {product.oldPrice && <s>{formatMAD(product.oldPrice)}</s>}
        </p>
        <div className="card-actions">
          <button className="btn btn-primary" disabled={out}
            onClick={() => dispatch(addToCart(product))}>
            {out ? "Out of stock" : "Add to Cart"}
          </button>
          <button className="btn-icon" disabled={out} title="Add to cart" aria-label={`Add ${product.name} to cart`}
            onClick={() => dispatch(addToCart(product))}>
            🛒
          </button>
        </div>
      </div>
    </article>
  );
}
