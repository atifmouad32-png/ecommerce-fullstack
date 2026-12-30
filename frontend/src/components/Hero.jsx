import { useState } from "react";
import { useSelector } from "react-redux";
import { SparkleIcon } from "./icons";

// Fallback while the real product list is still loading — the chevrons
// normally cycle through ALL products from the store (12 seed products),
// not just these two. The hero is a SHOP.CO hero: huge headline, subcopy,
// black Shop Now pill, stats with dividers, and ONE large photo. No price,
// no variant dots, no thumbnail — those belong on the product page.
const FEATURED = [
  {
    id: "headphones",
    name: "Casque Audio Sans Fil Pro",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&q=80",
    tagline: "Cutting-edge gadgets designed to power your world — premium sound, all-day comfort and a look that speaks before you do.",
  },
  {
    id: "watch",
    name: "Montre Connectée Fit",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1000&q=80",
    tagline: "Track your day, your sleep and your goals — on your wrist, in style.",
  },
];

// Tech brands carried by the store, as a black brand strip (template style).
const BRANDS = ["Sony", "Samsung", "Apple", "JBL", "Logitech"];

export default function Hero() {
  // Every product in the shop cycles through the hero — the full list from
  // the store (12 products), falling back to the two featured ones only
  // while the list is still loading.
  const products = useSelector((s) => s.products.list);
  const slides = products.length > 0
    ? products.map((p) => ({ id: p._id, name: p.name, image: p.image, tagline: p.description }))
    : FEATURED;

  const [index, setIndex] = useState(0);
  const safeIndex = slides.length ? index % slides.length : 0;
  const product = slides[safeIndex];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <>
      <section className="hero">
        <div className="hero-inner hero-enter">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="hero-sparkle s1" aria-hidden="true"><SparkleIcon size={20} /></span>
              <span className="hero-sparkle s2" aria-hidden="true"><SparkleIcon size={14} /></span>
              <div className="hero-chevrons" aria-label="Change featured product">
                <button type="button" onClick={prev} aria-label="Previous product">‹</button>
                <button type="button" onClick={next} aria-label="Next product">›</button>
                <span className="hero-counter" aria-label={`${safeIndex + 1} of ${slides.length} products`}>{safeIndex + 1} / {slides.length}</span>
              </div>
              <h1>
                Find tech that<br />
                matches<br />
                your style
              </h1>
              <p key={product.id} className="hero-swap">{product.tagline}</p>
              <a href="#products" className="btn btn-primary">Shop Now</a>
              <div className="hero-stats">
                <div className="hero-stat"><b>8</b><span>Categories</span></div>
                <div className="hero-stat"><b>12+</b><span>Quality Products</span></div>
                <div className="hero-stat"><b>Fast</b><span>Delivery</span></div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-visual-frame">
                <img
                  key={product.id}
                  className="hero-kenburns"
                  src={product.image}
                  alt={product.name}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="brand-strip" id="brands" aria-label="Brands we carry">
        {BRANDS.map((b) => (
          <span key={b}>{b}</span>
        ))}
      </div>
    </>
  );
}
