import { authApi } from "../services/auth";
import { configureStore } from "@reduxjs/toolkit";
import { persistStore } from "redux-persist";
import { rootReducer } from "../slices";

const store = configureStore({
  reducer: rootReducer, // Use the rootReducer that includes the persisted reducer
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware), // Add middleware for authApi
});

export const persistor = persistStore(store); // Initialize persistor

export default store;
