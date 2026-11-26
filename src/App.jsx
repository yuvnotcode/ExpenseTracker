import { useEffect, useState } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import Summary from "./components/Summary.jsx";

export const CATEGORIES = ["Food", "Travel", "Bills", "Shopping", "Other"];
const STORAGE_KEY = "expenses";

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export default function App() {
  // Lazy initial state: read localStorage only once, on first render
  const [expenses, setExpenses] = useState(loadExpenses);
  const [filter, setFilter] = useState("All");

  // Persist whenever the expenses array changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(expense) {
    setExpenses((prev) => [{ id: crypto.randomUUID(), ...expense }, ...prev]);
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const visible =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);
  const total = visible.reduce((sum, e) => sum + e.amount, 0);

  return (
    <main className="app">
      <h1>Expense Tracker</h1>
      <Summary expenses={expenses} total={total} filter={filter} />
      <ExpenseForm onAdd={addExpense} />
      <div className="filter">
        <label htmlFor="filter">Show</label>
        <select
          id="filter"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <ExpenseList expenses={visible} onDelete={deleteExpense} />
    </main>
  );
}
