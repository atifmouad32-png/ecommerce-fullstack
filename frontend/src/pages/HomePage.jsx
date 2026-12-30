import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts, setFilters } from "../features/products/productsSlice";
import ProductCard from "../components/ProductCard";
import Hero from "../components/Hero";
import CategoryTiles from "../components/CategoryTiles";
import PromoBanner from "../components/PromoBanner";
import Testimonials from "../components/Testimonials";
import useReveal from "../hooks/useReveal";

const CATEGORIES = ["", "Électronique", "Mode", "Maison", "Beauté", "Sport"];

export default function HomePage() {
  const dispatch = useDispatch();
  const { list, status, error, filters } = useSelector((s) => s.products);
  const catRef = useReveal();
  const newRef = useReveal();
  const topRef = useReveal();
  const prodRef = useReveal();

  useEffect(() => {
    const t = setTimeout(() => dispatch(fetchProducts(filters)), 300);
    return () => clearTimeout(t);
  }, [dispatch, filters]);

  const pickCategory = (f) => {
    dispatch(setFilters({ search: f.search, category: f.category }));
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  // SHOP.CO sections, derived from the live product list (never invented data).
  const newArrivals = useMemo(() => {
    const fresh = list.filter((p) => p.badge === "Nouveau");
    const rest = list.filter((p) => p.badge !== "Nouveau");
    return [...fresh, ...rest].slice(0, 4);
  }, [list]);
  const topSelling = useMemo(
    () => [...list].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 4),
    [list]
  );

  return (
    <main>
      <Hero />

      <section className="section reveal" id="new-arrivals" ref={newRef}>
        <div className="section-head">
          <h2>New Arrivals</h2>
          <a className="section-link" href="#products">View All ›</a>
        </div>
        {status === "loading" && <p className="info">Loading products…</p>}
        <div className="grid grid-4">
          {newArrivals.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      </section>

      <section className="section reveal" id="top-selling" ref={topRef}>
        <div className="section-head">
          <h2>Top Selling</h2>
          <a className="section-link" href="#products">View All ›</a>
        </div>
        {status === "loading" && <p className="info">Loading products…</p>}
        <div className="grid grid-4">
          {topSelling.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      </section>

      <section className="section reveal" id="categories" ref={catRef}>
        <div className="section-head">
          <h2>Browse by Category</h2>
          <a className="section-link" href="#categories">View all categories ›</a>
        </div>
        <CategoryTiles activeFilter={filters} onSelect={pickCategory} />
      </section>

      <section className="section reveal" id="products" ref={prodRef}>
        <div className="section-head">
          <h2>All Products</h2>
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
          {list.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
        </div>
      </section>

      <PromoBanner />
      <Testimonials />
    </main>
  );
}
