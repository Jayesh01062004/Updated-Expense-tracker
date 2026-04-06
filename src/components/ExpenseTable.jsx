import ExpenseRow from "./ExpenseRow";
import "../styles/ExpenseTable.css"


// ExpenseTable.jsx
function ExpenseTable({
  filteredExpenses,
  role,
  setSelectedExpense,
  setDeleteExpenseItem
}) {
  return (
    <table className="output-table">
      <thead>
        <tr>
          <td>SR</td>
          <td>Expense</td>
          <td>Amount</td>
          <td>Edit/Delete</td>
        </tr>
      </thead>

      <tbody>
        {filteredExpenses.map((user, index) => (
          <ExpenseRow
            key={user.id}
            user={user}
            index={index}
            role={role}
            setSelectedExpense={setSelectedExpense}
            setDeleteExpenseItem={setDeleteExpenseItem}
          />
        ))}
      </tbody>
    </table>
  );
}

export default ExpenseTable;