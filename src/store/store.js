import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "./dashboardSlice";

const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});

export default store;

console.log("Redux store initialized:", store.getState());
