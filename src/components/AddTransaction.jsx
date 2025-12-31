import { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");

  const submit = (e) => {
    e.preventDefault();

    if (!text || !amount) return;

    addTransaction({
      id: Date.now(),           // better unique id
      text,
      amount: +amount,
      category,                 // NEW
      createdAt: new Date()     // NEW (future charts)
    });

    setText("");
    setAmount("");
    setCategory("General");
  };

  return (
    <>
      <h3>Add Transaction</h3>

      <form onSubmit={submit} className="add-form">
        <input
          type="text"
          placeholder="Transaction name"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Amount (+ income / - expense)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>General</option>
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Bills</option>
          <option>Entertainment</option>
        </select>

        <button type="submit" className="auth-btn">
          Add Transaction
        </button>
      </form>
    </>
  );
}

export default AddTransaction;
