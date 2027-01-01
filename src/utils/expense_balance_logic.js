export function calculateMemberBalances(members, expenses) {
    const balances = {};

    members.forEach((member) => {
        balances[member.id] = {
            memberId: member.id,
            name: member.name,
            paid: 0,
            share: 0,
            balance: 0
        };
    });

    expenses.forEach((expense) => {
        const amountInPaise = Math.round(Number(expense.amount) * 100);

        // Find who paid
        const payer = members.find(
            (member) => member.name === expense.paidBy
        );

        if (payer) {
            balances[payer.id].paid += amountInPaise;
        }

        const participants = expense.participants || [];
        if (participants.length === 0) return;

        participants.forEach((memberId, index) => {
            let share;

            if (expense.splitType === "percentage") {
                share = Math.round(
                    amountInPaise *
                    Number(expense.percentages?.[memberId] || 0) / 100
                );
            } else if (expense.splitType === "exact") {
                share = Math.round(
                    Number(expense.exactAmounts?.[memberId] || 0) * 100
                );
            } else {
                share = Math.floor(amountInPaise / participants.length);

                if (index < amountInPaise % participants.length) {
                    share += 1;
                }
            }

            if (balances[memberId]) {
                balances[memberId].share += share;
            }
        });
    });

    return Object.values(balances).map((member) => ({
        ...member,
        paid: member.paid / 100,
        share: member.share / 100,
        balance: (member.paid - member.share) / 100
    }));
}