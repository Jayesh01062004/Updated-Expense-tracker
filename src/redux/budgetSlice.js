import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    total :  Number(localStorage.getItem("usersTotalBudget")) || 0,
}

const budgetSlice = createSlice({
  name: "budget",
  initialState ,
  reducers : {
    setBudget : (state , action) => {
        state.total = action.payload;
         localStorage.setItem("usersTotalBudget", action.payload);
    }
  }
});

export const { setBudget } = budgetSlice.actions;
export default budgetSlice.reducer;