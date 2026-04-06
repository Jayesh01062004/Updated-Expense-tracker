import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useSelector } from "react-redux";

export default function ExpensePieChart() {
  const expenses = useSelector((state) => state.expense.list);

  const monthlyTotals = expenses.reduce((acc, curr) => {
    const date = new Date(curr.Date);
    const monthYear = `${date.toLocaleString("default", {
      month: "short",
    })} ${date.getFullYear()}`;

    const amount = Number(curr.Amount || 0);

    acc[monthYear] = (acc[monthYear] || 0) + amount;

    return acc;
  }, {});

  const monthlyData = Object.entries(monthlyTotals).map(
    ([month, total]) => ({
      name: month,   // PieChart expects 'name'
      value: total,  // PieChart expects 'value'
    })
  );

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#0088FE"];

  return (
    <div style={{ width: "100%", height: 400, padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Expense Pie Chart</h2>

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={monthlyData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label
          >
            {monthlyData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}



