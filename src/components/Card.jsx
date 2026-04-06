import React from "react";
import { useSelector } from "react-redux";
import "../styles/card.css";

export default function Card() {
  const totalBuget = useSelector((state) => state.budget.total);
  const data = useSelector((state) => state.expense.list);

  const totalExpense = data.reduce(
    (acc, item) => acc + Number(item.Amount),
    0
  );

  const remainingBudget = Number(totalBuget) - totalExpense;

  return (
    <div className="main-budget-box">
      <div className="inner-Budget-box">
        <h4 className="expense-card-heading">Total Budget</h4>
        <h1 className="expense-card">₹{totalBuget}</h1>
      </div>

      <div className="inner-Budget-box">
        <h4 className="expense-card-heading">Total Expense</h4>
        <h1 className="expense-card">₹{totalExpense}</h1>
      </div>

      <div className="inner-Budget-box">
        <h4 className="expense-card-heading">Remaining Budget</h4>
        <h1 className="expense-card" id="third-expense-card">
          ₹{remainingBudget}
        </h1>
      </div>
    </div>
  );
}
