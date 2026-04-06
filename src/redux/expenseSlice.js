import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    list: JSON.parse(localStorage.getItem("usersdata")) || [],
}

const expenseSlice = createSlice({
    name : "expense",
    initialState ,
    reducers : {
       addExpense: (state, action) => {
      state.list.push(action.payload);
      localStorage.setItem("usersdata", JSON.stringify(state.list));
    },
      deleteExpense: (state, action) => {
      state.list = state.list.filter(item => item.id !== action.payload);
      localStorage.setItem("usersdata", JSON.stringify(state.list));
    },

    editExpense: (state, action) => {
      const index = state.list.findIndex(item => item.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
      localStorage.setItem("usersdata", JSON.stringify(state.list));
    },
    }
})


export const { addExpense, deleteExpense, editExpense } = expenseSlice.actions;
export default expenseSlice.reducer;