import { useState } from "react";
import { CATEGORIES } from "../App.jsx";

export default function ExpenseForm({ onAdd }) {
  // Controlled inputs: React state is the single source of truth
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const value = parseFloat(amount);
    if (!title.trim() || !(value > 0)) {
      setError("Enter a title and an amount greater than 0.");
      return;
    }
    onAdd({
      title: title.trim(),
      amount: value,
      category,
      date: new Date().toISOString().slice(0, 10),
    });
    setTitle("");
    setAmount("");
    setError("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        placeholder="What did you spend on?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Title"
      />
      <input
        type="number"
        min="0"
        step="0.01"
        placeholder="Amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        aria-label="Amount"
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        aria-label="Category"
      >
        {CATEGORIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <button type="submit">Add expense</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}
