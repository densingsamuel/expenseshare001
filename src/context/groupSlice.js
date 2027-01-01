import { createSlice } from "@reduxjs/toolkit";
import { getGroups } from "../services/local_storage.js";

const initialState = {
    groups: getGroups()
};

const groupSlice = createSlice({
    name: "groups",
    initialState,

    reducers: {
        setGroups: (state, action) => {
            state.groups = action.payload;
        },

        addExpenseToGroup: (state, action) => {
            const { groupId, newExpense } = action.payload;

            const group = state.groups.find(
                (group) => Number(group.id) === Number(groupId)
            );

            if (group) {
                group.expenses = group.expenses || [];
                group.expenses.push(newExpense);
            }
        },

        updateExpenseInGroup: (state, action) => {
            const { groupId, updatedExpense } = action.payload;

            const group = state.groups.find(
                (group) => Number(group.id) === Number(groupId)
            );

            if (group) {
                group.expenses = (group.expenses || []).map((expense) =>
                    expense.id === updatedExpense.id
                        ? updatedExpense
                        : expense
                );
            }
        },

        deleteExpenseFromGroup: (state, action) => {
            const { groupId, expenseId } = action.payload;

            const group = state.groups.find(
                (group) => Number(group.id) === Number(groupId)
            );

            if (group) {
                group.expenses = (group.expenses || []).filter(
                    (expense) => expense.id !== expenseId
                );
            }
        },

        addSettlementToGroup: (state, action) => {
            const { groupId, newSettlement } = action.payload;

            const group = state.groups.find(
                (group) => Number(group.id) === Number(groupId)
            );

            if (group) {
                group.settlements = group.settlements || [];
                group.settlements.push(newSettlement);
            }
        }
    }
});

export const {
    setGroups,
    addExpenseToGroup,
    updateExpenseInGroup,
    deleteExpenseFromGroup,
    addSettlementToGroup
} = groupSlice.actions;

export default groupSlice.reducer;