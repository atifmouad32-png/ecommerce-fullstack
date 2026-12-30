// Browse by category — SHOP.CO "Browse by Dress Style": 4 large photographic
// tiles in an asymmetric layout, the category name overlaid on the photo.
// Each tile filters the product list. The other categories stay reachable
// through the filter in All Products.
import useReveal from "../hooks/useReveal";
const TILES = [
  { label: "Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80", filter: { search: "Casque", category: "" } },
  { label: "Smart Watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80", filter: { search: "Montre", category: "" } },
  { label: "Smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80", filter: { search: "", category: "Électronique" } },
  { label: "Laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80", filter: { search: "", category: "Électronique" } },
];

function Tile({ t, index, active, onSelect }) {
  const ref = useReveal(index * 70);
  return (
    <button
      ref={ref}
      type="button"
      className={`cat-tile reveal${active ? " selected" : ""}`}
      onClick={() => onSelect(t.filter)}
    >
      <img src={t.image} alt={t.label} loading="lazy" />
      <span>{t.label}</span>
    </button>
  );
}

export default function CategoryTiles({ activeFilter, onSelect }) {
  return (
    <div className="browse-panel">
      <div className="cat-grid">
        {TILES.map((t, i) => {
          const active =
            activeFilter.search === t.filter.search &&
            activeFilter.category === t.filter.category &&
            (t.filter.search !== "" || t.filter.category !== "");
          return <Tile key={t.label} t={t} index={i} active={active} onSelect={onSelect} />;
        })}
      </div>
    </div>
  );
}
