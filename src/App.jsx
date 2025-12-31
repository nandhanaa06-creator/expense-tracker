import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Balance from "./components/Balance";
import IncomeExpense from "./components/IncomeExpense";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";

import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PrivateRoute from "./components/PrivateRoute";
import ExpenseChart from "./components/ExpenseChart";


function App() {
  const [darkMode, setDarkMode] = useState(
  localStorage.getItem("darkMode") === "true"
);

  // 🔐 Get logged-in user
  const user = JSON.parse(localStorage.getItem("user"));
  const userEmail = user?.email;

  // 💾 Load transactions PER USER
  const [transactions, setTransactions] = useState(() => {
    if (!userEmail) return [];
    const saved = localStorage.getItem(`transactions_${userEmail}`);
    return saved ? JSON.parse(saved) : [];
  });

  // 💾 Save transactions automatically (per user)
  useEffect(() => {
  localStorage.setItem("darkMode", darkMode);
  document.body.className = darkMode ? "dark" : "";
}, [darkMode]);

  useEffect(() => {
    
    if (userEmail) {
      localStorage.setItem(
        `transactions_${userEmail}`,
        JSON.stringify(transactions)
      );
    }
  }, [transactions, userEmail]);

  // ➕ Add transaction
  const addTransaction = (transaction) => {
    setTransactions((prev) => [transaction, ...prev]);
  };
  const deleteTransaction = (id) => {
  setTransactions(prev =>
    prev.filter(t => t.id !== id)
  );
};

const editTransaction = (id, newText, newAmount) => {
  setTransactions(prev =>
    prev.map(t =>
      t.id === id ? { ...t, text: newText, amount: newAmount } : t
    )
  );
};


  return (
    <>
      {/* ✅ Fixed Navbar */}
<Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* ✅ Routes */}
      <Routes>
        {/* AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* DASHBOARD */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <div className="container">
                <Header />
                <Balance transactions={transactions} />
                <IncomeExpense transactions={transactions} />
                <ExpenseChart transactions={transactions} />

<TransactionList
  transactions={transactions}
  deleteTransaction={deleteTransaction}
  editTransaction={editTransaction}
/>
                <AddTransaction addTransaction={addTransaction} />
              </div>
            </PrivateRoute>
          }
        />

        {/* TRANSACTIONS PAGE */}
        <Route
          path="/transactions"
          element={
            <PrivateRoute>
              <div className="container">
                <Transactions transactions={transactions} />
              </div>
            </PrivateRoute>
          }
        />

        {/* PROFILE PAGE */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <div className="container">
                <Profile transactions={transactions} />
              </div>
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
