import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../context/authSlice";
import groupReducer from "../context/groupSlice";
import { saveGroups } from "../services/local_storage.js";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        groups: groupReducer
    }
});

// Save groups whenever Redux state changes
store.subscribe(() => {
    saveGroups(store.getState().groups.groups);
});