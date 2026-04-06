import React, { useState } from 'react';
import '../styles/Categories.css'
import searchicon from './searchicon.png';
import allExpensesIcon from './allExpensesIcon.png'
import foodicon from './food-icon.png'
import groceryicon from './grocery-icon.png'
import travelicon from './travel-icon.png'
import healthicon from './health-icon.png'
import loaddata from '../hooks/loaddata';
import { useDispatch, useSelector } from "react-redux";
import { setCategory } from "../redux/filterSlice";


export default function Categories({ onSelect }) {

  const [data] = loaddata('usersdata');
  // const [currentCategory , setCurrentCategory] = useState(null);
  const dispatch = useDispatch();
  const currentCategory = useSelector(state => state.filters.category);

  const Category = data.map(
    (x) => {
    return  x.Category;
    }
  )

 const clickHandle = (Category) => {
  if (currentCategory === Category) {
    dispatch(setCategory(null));
  } else {
    dispatch(setCategory(Category));
  }
};

  

  return (
     <div>
      <img id='search-img' src={searchicon} alt="failed" />
      <button id='search-button'>Search</button>

      <img className={`Category-img ${currentCategory === "All" ? 'selected' : ''}`} src={allExpensesIcon} alt="failed" />
      <button
        className={`category-buttons ${currentCategory === "All" ? 'selected' : ''}`}
        onClick={() => clickHandle("All")}
      >
        All Expense
      </button>

      <img className={`Category-img ${currentCategory === "Food and drink" ? 'selected' : ''}`} src={foodicon} alt="failed" />
      <button
        className={`category-buttons ${currentCategory === "Food and drink" ? 'selected' : ''}`}
        onClick={() => clickHandle("Food and drink")}
      >
        Food & Drink
      </button>

      <img className={`Category-img ${currentCategory === "Groceries" ? 'selected' : ''}`}src={groceryicon} alt="failed" />
      <button
        className={`category-buttons ${currentCategory === "Groceries" ? 'selected' : ''}`}
        onClick={() => clickHandle("Groceries")}
      >
        Groceries
      </button>

      <img className={`Category-img ${currentCategory === "Travel" ? 'selected' : ''}`} src={travelicon} alt="failed" />
      <button
        className={`category-buttons ${currentCategory === "Travel" ? 'selected' : ''}`}
        onClick={() => clickHandle("Travel")}
      >
        Travel
      </button>

      <img className={`Category-img ${currentCategory === "Health" ? 'selected' : ''}`} src={healthicon} alt="failed" />
      <button
        className={`category-buttons ${currentCategory === "Health" ? 'selected' : ''}`}
        onClick={() => clickHandle("Health")}
      >
        Health
      </button>
    </div>
  );
}