import { CATEGORIES } from "../App.jsx";

export default function Summary({ expenses, total, filter }) {
  // Derived data: computed from props on each render, never stored in state
  const byCategory = CATEGORIES.map((c) => ({
    name: c,
    sum: expenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0),
  }));
  const grand = byCategory.reduce((s, c) => s + c.sum, 0);

  return (
    <section className="summary">
      <p className="total-label">
        {filter === "All" ? "Total spent" : `Total spent on ${filter}`}
      </p>
      <p className="total">₹{total.toFixed(2)}</p>
      <div className="bars">
        {byCategory.map((c) => (
          <div key={c.name} className="bar-row">
            <span>{c.name}</span>
            <div className="bar">
              <div
                className="fill"
                style={{ width: grand ? `${(c.sum / grand) * 100}%` : "0%" }}
              />
            </div>
            <span>₹{c.sum.toFixed(0)}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
