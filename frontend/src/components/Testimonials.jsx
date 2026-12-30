// Demo reviews (as shown in the design mockup).
import useReveal from "../hooks/useReveal";
import { Stars, VerifiedIcon } from "./icons";

const REVIEWS = [
  {
    name: "Mouad Atif",
    initials: "MA",
    text: "Amazing quality and super fast delivery! Mouad Store is my go-to store for all things tech.",
  },
  {
    name: "Ahmed Atif",
    initials: "AA",
    text: "The products are genuine and the customer support is outstanding. Highly recommended!",
  },
  {
    name: "Abdullah Filali",
    initials: "AF",
    text: "Great deals and a wide range of gadgets. I always find something new and exciting here.",
  },
];

function ReviewCard({ r, index }) {
  const ref = useReveal(index * 120);
  return (
    <article ref={ref} className="review-card reveal">
      <Stars value={5} />
      <p>{r.text}</p>
      <div className="review-who">
        <span className="avatar" aria-hidden="true">{r.initials}</span>
        <div>
          <strong>{r.name}</strong>
          <small><VerifiedIcon size={14} /> Verified Buyer</small>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const revealRef = useReveal();
  return (
    <section ref={revealRef} className="section reveal" id="reviews">
      <div className="section-head">
        <h2>Our Happy Customers</h2>
        <a className="section-link" href="#reviews">View all reviews ›</a>
      </div>
      <div className="reviews">
        {REVIEWS.map((r, i) => (
          <ReviewCard key={r.name} r={r} index={i} />
        ))}
      </div>
    </section>
  );
}
