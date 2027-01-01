export function calculateDebts(members, expenses) {
    const debts = [];

    expenses.forEach((expense) => {
        const amount = Math.round(Number(expense.amount) * 100);

        const payer = members.find(
            (member) => member.name === expense.paidBy
        );

        if (!payer) return;

        const participants = expense.participants || [];

        if (participants.length === 0) return;

        participants.forEach((memberId, index) => {
            let share;

            if (expense.splitType === "percentage") {
                share = Math.round(
                    amount *
                    Number((expense.percentages || {})[memberId] || 0) / 100
                );
            } else if (expense.splitType === "exact") {
                share = Math.round(
                    Number((expense.exactAmounts || {})[memberId] || 0) * 100
                );
            } else {
                share = Math.floor(amount / participants.length);

                if (index < amount % participants.length) {
                    share += 1;
                }
            }

            // A member does not owe themselves.
            if (memberId === payer.id) return;

            const debtor = members.find(
                (member) => member.id === memberId
            );

            if (!debtor || share === 0) return;

            debts.push({
                from: debtor.name,
                to: payer.name,
                amount: share / 100
            });
        });
    });

    return debts;
}