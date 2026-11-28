import { combineReducers, configureStore } from "@reduxjs/toolkit";
// import LoginSlice from "./LoginSlice";

const rootReducer = combineReducers({
  // LoginSlice: LoginSlice,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
