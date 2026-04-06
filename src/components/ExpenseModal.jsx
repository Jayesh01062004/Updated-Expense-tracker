import React, { useState } from 'react';
import '../styles/Modals.css';
import { useDispatch } from 'react-redux';
import { addExpense } from '../redux/expenseSlice';

export default function ExpenseModal({ isOpen, onClose }) {
  const [expenseName, setExpenseName] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const dispatch = useDispatch();

  const storedExpenses = () => {
    if (!expenseName || !date || !category || !amount) {
      alert("please make sure all fields are filled");
      return;
    }

    const newExpense = {
         id: Date.now(),
      ExpenseName: expenseName,
        Date: date,
      Category: category,
       Amount: Number(amount)
    };

    dispatch(addExpense(newExpense));

    setExpenseName("");
      setDate("");
    setCategory("");
    setAmount("");

    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className='modal-box'>

        <div className='add-buget-heading'>
          <p className='add-budget-text '>Add Expense</p>
          <button className='cancel' onClick={onClose}>X</button>
        </div>
        <hr className='add-budget-hr '/>

        <p className='Amount-text'>Expense Name <span className='astrix'>*</span></p>
        <div className='add-budget-user-input-container'>
          <input
            className='add-budget-user-input'
            type="text"
            value={expenseName}
            placeholder='Expense Name'
            onChange={(e) => setExpenseName(e.target.value)}
          />
        </div>

        <p className='Amount-text'>Date<span className='astrix'>*</span></p>
        <div className='add-budget-user-input-container'>
          <input
            className='add-budget-user-input'
            type="datetime-local"
            value={date}
            onChange={(e) => setDate(e.target.value)}
             />
        </div>

        <p className='Amount-text'>Category <span className='astrix'>*</span></p>
              <div className='add-budget-user-input-container'>
          <select
              className='category-user-input'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="" disabled>Select a category</option>
            <option value="Food and drink">Food and drink</option>
            <option value="Travel">Travel</option>
            <option value="Groceries">Groceries</option>
            <option value="Health">Health</option>
          </select>
        </div>

        <p className='Amount-text'>Amount<span className='astrix'>*</span></p>
        <div className='add-budget-user-input-container'>
          <input
            className='add-budget-user-input'
            type="text"
            value={amount}
              placeholder='Enter Amount'
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

          <button className='add-exp-button' onClick={storedExpenses}>
            + Add Expense
          </button>

      </div>
    </div>
  );
}
