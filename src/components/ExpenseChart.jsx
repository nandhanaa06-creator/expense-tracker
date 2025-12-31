import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

function ExpenseChart({ transactions }) {
  // Group by month
  const chartData = {};

  transactions.forEach((t) => {
    const date = new Date(t.createdAt);
    const month = date.toLocaleString("default", { month: "short" });

    if (!chartData[month]) {
      chartData[month] = { month, income: 0, expense: 0 };
    }

    if (t.amount > 0) {
      chartData[month].income += t.amount;
    } else {
      chartData[month].expense += Math.abs(t.amount);
    }
  });

  const data = Object.values(chartData);

  return (
    <div style={{ width: "100%", height: 300 }}>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
        Monthly Income vs Expense
      </h3>

      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="income" stroke="#22c55e" />
          <Line type="monotone" dataKey="expense" stroke="#ef4444" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ExpenseChart;
