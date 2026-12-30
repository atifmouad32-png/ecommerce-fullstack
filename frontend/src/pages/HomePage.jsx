import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setFilters } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";

const CATEGORIES = ["", "Électronique", "Mode", "Maison", "Beauté", "Sport"];

export default function HomePage() {
  const dispatch = useDispatch();
  const { list, status, error, filters } = useSelector((s) => s.products);

  useEffect(() => {
    const t = setTimeout(() => dispatch(fetchProducts(filters)), 300); // recherche avec léger délai
    return () => clearTimeout(t);
  }, [dispatch, filters]);

  return (
    <main>
      <section className="hero">
        <h1>Bienvenue sur Boutique Maroc</h1>
        <p>Électronique, mode, maison et beauté — livraison partout au Maroc.</p>
      </section>
      <section className="filters">
        <input type="search" placeholder="Rechercher un produit…" value={filters.search}
          onChange={(e) => dispatch(setFilters({ search: e.target.value }))} />
        <select value={filters.category} onChange={(e) => dispatch(setFilters({ category: e.target.value }))}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c || "Toutes les catégories"}</option>)}
        </select>
        <select value={filters.sort} onChange={(e) => dispatch(setFilters({ sort: e.target.value }))}>
          <option value="">Trier par…</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="rating">Meilleures notes</option>
        </select>
      </section>
      {status === "loading" && <p className="info">Chargement des produits…</p>}
      {status === "failed" && <p className="error">Erreur : {error} — vérifiez que le backend tourne sur le port 5000.</p>}
      {status === "succeeded" && list.length === 0 && <p className="info">Aucun produit ne correspond à votre recherche.</p>}
      <div className="grid">
        {list.map((p) => <ProductCard key={p._id} product={p} />)}
      </div>
    </main>
  );
}
