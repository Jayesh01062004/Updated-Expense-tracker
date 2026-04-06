import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setBudget } from "../redux/budgetSlice";
import "../styles/Modals.css"

export default function AddBudgetModal({ isOpen, onClose }) {
  const [totalBudget, setTotalBudget] = useState("");
  const dispatch = useDispatch();

  const storeTotalBudget = () => {
    if (!Number(totalBudget) || Number(totalBudget) < 0) {
      alert("please enter a valid budget amount");
      return;
    }

    dispatch(setBudget(Number(totalBudget)));

    setTotalBudget("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="budget-modal-box">
        <div className="add-buget-heading">
          <p className="add-budget-text">Add Budget</p>
          <button className="cancel" onClick={onClose}>X</button>
        </div>

        <hr className="add-budget-hr" />

        <p className="Amount-text">
          Amount<span className="astrix">*</span>
        </p>

        <div className="add-budget-user-input-container">
          <input
            className="add-budget-user-input"
            type="number"
            value={totalBudget}
            placeholder="Enter Amount"
            onChange={(e) => setTotalBudget(e.target.value)}
          />
        </div>

        <button className="add-exp-button" onClick={storeTotalBudget}>
          + Add Budget
        </button>
      </div>
    </div>
  );
}

