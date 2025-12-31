import { useState } from "react";
import "./TransactionList.css";

function TransactionList({ transactions, deleteTransaction, editTransaction }) {
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const startEdit = (t) => {
    setEditId(t.id);
    setEditText(t.text);
    setEditAmount(t.amount);
  };

  const saveEdit = (id) => {
    editTransaction(id, editText, +editAmount);
    setEditId(null);
  };

  return (
    <>
      <h3>History</h3>
      <ul className="list">
        {transactions.map((t) => (
          <li
            key={t.id}
            className={t.amount < 0 ? "minus" : "plus"}
          >
            {editId === t.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <input
                  type="number"
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                />
                <button onClick={() => saveEdit(t.id)}>✔</button>
              </>
            ) : (
              <>
                <span>{t.text}</span>
                <span>
                  {t.amount < 0 ? "-" : "+"}₹{Math.abs(t.amount)}
                </span>
                <button onClick={() => startEdit(t)}>✏</button>
                <button onClick={() => deleteTransaction(t.id)}>❌</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export default TransactionList;
