import { useEffect, useMemo, useState } from "react";

// Live countdown starting at 02 days / 14 hrs / 36 mins / 48 secs,
// ticking down every second.
function useCountdown() {
  const target = useMemo(
    () => Date.now() + (2 * 24 * 3600 + 14 * 3600 + 36 * 60 + 48) * 1000,
    []
  );
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const pad = (n) => String(n).padStart(2, "0");
  return [
    { value: pad(Math.floor(diff / 86400000)), label: "Days" },
    { value: pad(Math.floor((diff % 86400000) / 3600000)), label: "Hrs" },
    { value: pad(Math.floor((diff % 3600000) / 60000)), label: "Mins" },
    { value: pad(Math.floor((diff % 60000) / 1000)), label: "Secs" },
  ];
}

export default function PromoBanner() {
  const parts = useCountdown();
  return (
    <section className="promo" id="deals">
      <div>
        <span className="promo-kicker">Limited Time Offer</span>
        <h2>
          Save up to <span className="accent">30%</span>
        </h2>
        <p>Big savings on top tech picks.</p>
        <a href="#products" className="btn btn-primary">Shop Deals →</a>
      </div>
      <div className="countdown">
        {parts.map((p) => (
          <div className="count-box" key={p.label}>
            <b>{p.value}</b>
            <span>{p.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
