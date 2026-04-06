import { useSelector } from "react-redux";
import { useState } from "react";

import Card from "./Card";
import ActionsBar from "./ActionsBar";
import GraphSection from "./GraphSection";
import ExpenseTable from "./ExpenseTable";

import AddBudgetModal from "./AddBudgetModal";
import ExpenseModal from "./ExpenseModal";
import EditExpenseModal from "./EditExpenseModal";
import DeleteExpenseModal from "./DeleteExpenseModal";

import "../styles/Dashboard.css";

function Dashboard() {
  const role = useSelector((state) => state.role);
  const expenses = useSelector((state) => state.expense.list);
  const category = useSelector((state) => state.filters.category);

  const [isModalOpen, setisModalOpen] = useState(false);
  const [isBudgetModalOpen, setisBudgetModalOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [deleteExpenseItem, setDeleteExpenseItem] = useState(null);

  const filteredExpenses = expenses.filter((item) => {
    if (!category || category === "All") return true;
    return item.Category === category;
  });

  return (
    <div className="main-div">
      <h1>Hello, User</h1>

      <Card />

      <ActionsBar
        role={role}
        setisModalOpen={setisModalOpen}
        setisBudgetModalOpen={setisBudgetModalOpen}
      />

      <GraphSection />

      <ExpenseTable
        filteredExpenses={filteredExpenses}
        role={role}
        setSelectedExpense={setSelectedExpense}
        setDeleteExpenseItem={setDeleteExpenseItem}
      />

      <AddBudgetModal
        isOpen={isBudgetModalOpen}
        onClose={() => setisBudgetModalOpen(false)}
      />

 
      <ExpenseModal
        isOpen={isModalOpen}
        onClose={() => setisModalOpen(false)}
      />


      {selectedExpense && (
        <EditExpenseModal
          isOpen={!!selectedExpense}
          expense={selectedExpense}
          onClose={() => setSelectedExpense(null)}
        />
      )}

      {deleteExpenseItem && (
        <DeleteExpenseModal
          isOpen={!!deleteExpenseItem}
          expense={deleteExpenseItem}
          onClose={() => setDeleteExpenseItem(null)}
        />
      )}
    </div>
  );
}

export default Dashboard;
