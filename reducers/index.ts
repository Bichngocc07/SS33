import { combineReducers } from "@reduxjs/toolkit";
import productReducer from "./productReducer";
import cartReducer from "./cartReducer";
import notificationReducer from "./notificationReducer";

const rootReducer = combineReducers({
  products: productReducer,
  cart: cartReducer,
  notifications: notificationReducer,
});

export default rootReducer;
