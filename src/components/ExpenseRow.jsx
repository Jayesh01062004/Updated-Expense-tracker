import "../styles/ExpenseRow.css"

function ExpenseRow({
  user,
  index,
  role,
  setSelectedExpense,
  setDeleteExpenseItem
}) {
  return (
    <>
      <tr>
        <td>{index + 1}</td>
        <td>Expense on {user.ExpenseName}</td>
        <td>{user.Amount}</td>

        <td>
          <button
          className="edit-button"
            disabled={role !== "admin"}
            onClick={() => setSelectedExpense(user)}
          >
            Edit
          </button>

          <button
          className="delete-button"
            disabled={role !== "admin"}
            onClick={() => setDeleteExpenseItem(user)}
          >
            Delete
          </button>
        </td>
      </tr>
    </>
  );
}

export default ExpenseRow;