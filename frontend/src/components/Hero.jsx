const BENEFITS = [
  { icon: "💎", title: "Premium Quality", text: "Genuine products only" },
  { icon: "🚚", title: "Fast & Free Shipping", text: "On orders over 999 MAD" },
  { icon: "↩️", title: "Easy Returns", text: "30-day return policy" },
  { icon: "🎧", title: "24/7 Support", text: "We're here to help" },
];

export default function Hero() {
  return (
    <section className="hero-new">
      <div>
        <h1>
          Upgrade to<br />
          <span className="accent">Next Gen</span>
        </h1>
        <p>Discover cutting-edge gadgets designed to power your world.</p>
        <a href="#products" className="btn btn-primary">Shop Now →</a>
        <div className="hero-dots" aria-hidden="true">
          <span className="on" />
          <span />
          <span />
        </div>
        <div className="benefits">
          {BENEFITS.map((b) => (
            <div className="benefit" key={b.title}>
              <span className="b-icon">{b.icon}</span>
              <div>
                <strong>{b.title}</strong>
                <small>{b.text}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hero-visual">
        <span className="hero-glow" aria-hidden="true" />
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80"
          alt="Wireless headphones — featured product"
        />
      </div>
    </section>
  );
}
