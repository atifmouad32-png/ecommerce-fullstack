import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setFilters } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import CategoryTiles from "../components/CategoryTiles";
import PromoBanner from "../components/PromoBanner";
import Testimonials from "../components/Testimonials";

const CATEGORIES = ["", "Électronique", "Mode", "Maison", "Beauté", "Sport"];

export default function HomePage() {
  const dispatch = useDispatch();
  const { list, status, error, filters } = useSelector((s) => s.products);

  useEffect(() => {
    const t = setTimeout(() => dispatch(fetchProducts(filters)), 300);
    return () => clearTimeout(t);
  }, [dispatch, filters]);

  const pickCategory = (f) => {
    dispatch(setFilters({ search: f.search, category: f.category }));
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main>
      <Hero />

      <section className="section" id="categories">
        <div className="section-head">
          <h2>Shop by Category</h2>
          <a className="section-link" href="#categories">View all categories ›</a>
        </div>
        <CategoryTiles activeFilter={filters} onSelect={pickCategory} />
      </section>

      <section className="section" id="products">
        <div className="section-head">
          <h2>Featured Products</h2>
          <a className="section-link" href="#products">View all products ›</a>
        </div>
        <div className="filters">
          <input type="search" placeholder="Search products…" value={filters.search}
            onChange={(e) => dispatch(setFilters({ search: e.target.value }))} />
          <select value={filters.category} onChange={(e) => dispatch(setFilters({ category: e.target.value }))}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c || "All categories"}</option>)}
          </select>
          <select value={filters.sort} onChange={(e) => dispatch(setFilters({ sort: e.target.value }))}>
            <option value="">Sort by…</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
        {status === "loading" && <p className="info">Loading products…</p>}
        {status === "failed" && <p className="error">Error: {error} — check that the backend is running on port 5000.</p>}
        {status === "succeeded" && list.length === 0 && <p className="info">No product matches your search.</p>}
        <div className="grid">
          {list.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      <PromoBanner />
      <Testimonials />
    </main>
  );
}
