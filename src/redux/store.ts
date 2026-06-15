import { combineReducers, configureStore } from "@reduxjs/toolkit";
import bagReducer from "./bagSlice";

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    persistReducer,
    persistStore,
} from "redux-persist";

const rootReducer = combineReducers({
  bag: bagReducer,
});

const persistConfig = {
  key: "root",
  storage: AsyncStorage,
  whitelist: ["bag"],
};

const persistedReducer = persistReducer(
  persistConfig,
  rootReducer
);

export const store = configureStore({
  reducer: persistedReducer,

  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
