import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./user-slice";
import cartSlice from "./cart-slice";
import filterSlice from './filter-slice';

const store = configureStore({
  reducer: {
    currentUser: userSlice.reducer,
    cart: cartSlice.reducer,
    filter: filterSlice.reducer,
  }
});

export default store;
