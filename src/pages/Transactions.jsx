import { useState } from "react";
import "./Transactions.css";

function Transactions({ transactions }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "General",
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Entertainment",
  ];

  const filteredTransactions =
    selectedCategory === "All"
      ? transactions
      : transactions.filter(
          (t) => t.category === selectedCategory
        );

  return (
    <div className="transactions-wrapper">
      <h2 className="transactions-title">Transactions</h2>

      {/* 🔽 Category Filter */}
      <select
        className="category-filter"
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {filteredTransactions.length === 0 ? (
        <p className="empty-text">No transactions found</p>
      ) : (
        <ul className="transactions-list">
          {filteredTransactions.map((t) => (
            <li
              key={t.id}
              className={`transaction-item ${
                t.amount > 0 ? "plus" : "minus"
              }`}
            >
              <div>
                <strong>{t.text}</strong>
                <span className="category-badge">{t.category}</span>
              </div>

              <span className="amount">
                {t.amount > 0 ? "+" : "-"}₹{Math.abs(t.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Transactions;
