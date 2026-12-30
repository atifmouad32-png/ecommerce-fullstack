// Shop-by-category tiles. Each tile filters the product list:
// tiles that match a real product use a search keyword, the others fall
// back to the closest real category (Électronique) so the list is never empty.
const TILES = [
  { label: "Headphones", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80", filter: { search: "Casque", category: "" } },
  { label: "Smart Watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80", filter: { search: "Montre", category: "" } },
  { label: "Smartphones", image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=200&q=80", filter: { search: "", category: "Électronique" } },
  { label: "Laptops", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&q=80", filter: { search: "", category: "Électronique" } },
  { label: "Cameras", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=200&q=80", filter: { search: "", category: "Électronique" } },
  { label: "Speakers", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=200&q=80", filter: { search: "", category: "Électronique" } },
  { label: "Gaming", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=200&q=80", filter: { search: "Clavier", category: "" } },
  { label: "Drones", image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=200&q=80", filter: { search: "", category: "Électronique" } },
];

export default function CategoryTiles({ activeFilter, onSelect }) {
  return (
    <div className="cat-grid">
      {TILES.map((t) => {
        const active =
          activeFilter.search === t.filter.search &&
          activeFilter.category === t.filter.category &&
          (t.filter.search !== "" || t.filter.category !== "");
        return (
          <button
            key={t.label}
            type="button"
            className={`cat-tile${active ? " selected" : ""}`}
            onClick={() => onSelect(t.filter)}
          >
            <img src={t.image} alt={t.label} loading="lazy" />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
