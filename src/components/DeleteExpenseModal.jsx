import React from 'react';
import '../styles/Modals.css';
import { useDispatch } from 'react-redux';
import { deleteExpense } from '../redux/expenseSlice';

export default function DeleteExpenseModal({ isOpen, onClose, expense }) {

  const dispatch = useDispatch();

  const handleDelete = () => {
    if (!expense) return;

    dispatch(deleteExpense(expense.id)); // 🔥 use id
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div>
      <div className="modal-overlay">
        <div className='delete-modal-box'>
          
          <div className='warning-sign'>
            <div className='warning-sign-text'>!</div>
          </div>

          <div className='are-you-sure'>
            <p>Are You Sure</p>
          </div>

          <div className='no-going-back'>
            <p>You wont be able to revert this!</p>
          </div>

          <div>
            <button className='cancel-button' onClick={onClose}>
              cancel
            </button>

            <button className='delete-button' onClick={handleDelete}>
              Delete
            </button>
          </div>

        </div>
      </div>   
    </div>
  );
}
