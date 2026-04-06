import Categories from "./Categories";
import AddBudgetModal from "./AddBudgetModal"
import ExpenseModal from "./ExpenseModal"
import "../styles/ActionsBar.css"

// ActionsBar.jsx
function ActionsBar({
  role,
  setisModalOpen,
  setisBudgetModalOpen,
  isModalOpen,
  isBudgetModalOpen
}) {
  return (
    <div className="Category">
      <Categories />

      <button
        disabled={role !== "admin"}
        onClick={() => setisBudgetModalOpen(true)}
      >
        + Add Budget
      </button>

      {/* {role === "admin" && (
        <AddBudgetModal
          isOpen={isBudgetModalOpen}
          onClose={() => setisBudgetModalOpen(false)}
        />
      )} */}

      <button
        disabled={role !== "admin"}
        onClick={() => setisModalOpen(true)}
      >
        + Add Expense
      </button>
{/* 
      {role === "admin" && (
        <ExpenseModal
          isOpen={isModalOpen}
          onClose={() => setisModalOpen(false)}
        />
      )} */}
    </div>
  );
}

export default ActionsBar;
