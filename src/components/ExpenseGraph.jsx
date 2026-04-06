import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSelector } from "react-redux";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export default function ExpensePieChart() {
  const expenses = useSelector((state) => state.expense.list);

  // Group by category
  const groupedData = expenses.reduce((acc, curr) => {
    const category = curr.Category;
    const amount = Number(curr.Amount || 0);

    acc[category] = (acc[category] || 0) + amount;

    return acc;
  }, {});

  // Convert into recharts format
  const data = Object.keys(groupedData).map((key) => ({
    name: key,
    value: groupedData[key],
  }));

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2 style={{ textAlign: "center" }}>Expense Breakdown</h2>

      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={130}
            label
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
