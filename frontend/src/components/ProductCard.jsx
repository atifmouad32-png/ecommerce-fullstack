import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { formatMAD } from "../api/client";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <article className="card">
      <Link to={`/produit/${product._id}`}>
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="card-body">
        {product.badge && <span className="badge">{product.badge}</span>}
        <span className="category">{product.category}</span>
        <Link to={`/produit/${product._id}`}><h3>{product.name}</h3></Link>
        <p className="rating">★ {product.rating} — {product.stock > 0 ? `En stock (${product.stock})` : "Rupture de stock"}</p>
        <p className="price">
          {formatMAD(product.price)}
          {product.oldPrice && <s>{formatMAD(product.oldPrice)}</s>}
        </p>
        <button className="btn btn-primary" disabled={product.stock === 0}
          onClick={() => dispatch(addToCart(product))}>
          {product.stock === 0 ? "Indisponible" : "Ajouter au panier"}
        </button>
      </div>
    </article>
  );
}
