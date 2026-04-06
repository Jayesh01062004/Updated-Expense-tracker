import { configureStore } from "@reduxjs/toolkit";
import roleReducer from "./roleSlice";
import budgetReducer from "./budgetSlice";
import expenseReducer from "./expenseSlice"
import filterReducer from "./filterSlice"

export const store = configureStore({
    reducer : {
        role : roleReducer,
        budget: budgetReducer,
        expense : expenseReducer,
        filters : filterReducer
    }
})