import { createContext, useState, useEffect } from "react";
import { getGroups, saveGroups } from "../services/local_storage.js";

// eslint-disable-next-line react-refresh/only-export-components
export const GroupContext = createContext();

export const GroupProvider = ({ children }) => {

    // Load saved groups
    const [groups, setGroups] = useState(() => getGroups());

    // Save groups whenever they change
    useEffect(() => {
        saveGroups(groups);
    }, [groups]);
    const updateExpenseInGroup = (groupId, updatedExpense) => {
        setGroups((currentGroups) =>
            currentGroups.map((group) =>
                Number(group.id) === Number(groupId)
                    ? {
                        ...group,
                        expenses: group.expenses.map((expense) =>
                            expense.id === updatedExpense.id
                                ? updatedExpense
                                : expense
                        )
                    }
                    : group
            )
        );
    };
    const deleteExpenseFromGroup = (groupId, expenseId) => {
        setGroups((currentGroups) =>
            currentGroups.map((group) =>
                Number(group.id) === Number(groupId)
                    ? {
                        ...group,
                        expenses: group.expenses.filter(
                            (expense) => expense.id !== expenseId
                        )
                    }
                    : group
            )
        );
    };

    // Add expense to a particular group
    const addExpenseToGroup = (groupId, newExpense) => {
        setGroups((currentGroups) =>
            currentGroups.map((group) =>
                Number(group.id) === Number(groupId)
                    ? {
                        ...group,
                        expenses: [...(group.expenses || []), newExpense]
                    }
                    : group
            )
        );
    };
    const addSettlementToGroup = (groupId, newSettlement) => {
        setGroups((currentGroups) =>
            currentGroups.map((group) =>
                Number(group.id) === Number(groupId)
                    ? {
                        ...group,
                        settlements: [
                            ...(group.settlements || []),
                            newSettlement
                        ]
                    }
                    : group
            )
        );
    };

    return (
        <GroupContext.Provider
            value={{
                groups,
                setGroups,
                addExpenseToGroup,
                deleteExpenseFromGroup,
                updateExpenseInGroup,
                addSettlementToGroup
            }}
        >
            {children}
        </GroupContext.Provider>
    );
};


