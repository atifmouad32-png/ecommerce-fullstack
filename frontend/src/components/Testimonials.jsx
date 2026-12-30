// Demo reviews (as shown in the design mockup).
const REVIEWS = [
  {
    name: "Alex M.",
    initials: "AM",
    text: "Amazing quality and super fast delivery! Mouad Store is my go-to store for all things tech.",
  },
  {
    name: "Jessica R.",
    initials: "JR",
    text: "The products are genuine and the customer support is outstanding. Highly recommended!",
  },
  {
    name: "David L.",
    initials: "DL",
    text: "Great deals and a wide range of gadgets. I always find something new and exciting here.",
  },
];

export default function Testimonials() {
  return (
    <section className="section" id="reviews">
      <div className="section-head">
        <h2>What Our Customers Say</h2>
        <a className="section-link" href="#reviews">View all reviews ›</a>
      </div>
      <div className="reviews">
        {REVIEWS.map((r) => (
          <article className="review-card" key={r.name}>
            <span className="quote" aria-hidden="true">&ldquo;</span>
            <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
            <p>{r.text}</p>
            <div className="review-who">
              <span className="avatar" aria-hidden="true">{r.initials}</span>
              <div>
                <strong>{r.name}</strong>
                <small>Verified Buyer</small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
