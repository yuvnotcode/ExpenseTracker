export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="empty">No expenses yet. Add your first one above.</p>;
  }

  return (
    <ul className="list">
      {expenses.map((e) => (
        <li key={e.id}>
          <div>
            <strong>{e.title}</strong>
            <span className="meta">
              {e.category} · {e.date}
            </span>
          </div>
          <div className="right">
            <span className="amount">₹{e.amount.toFixed(2)}</span>
            <button
              className="delete"
              onClick={() => onDelete(e.id)}
              aria-label={`Delete ${e.title}`}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
