export function createSettlement(from, to, amount) {
    return {
        id: Date.now(),
        from,
        to,
        amount: Number(amount),
        date: new Date().toISOString()
    };
}
export function calculatePendingDebts(debts, settlements) {
    return debts.map((debt) => {
        const settledAmount = settlements
            .filter(
                (settlement) =>
                    settlement.from === debt.from &&
                    settlement.to === debt.to
            )
            .reduce(
                (total, settlement) => total + Number(settlement.amount),
                0
            );

        const remainingAmount = Math.max(
            0,
            Math.round((debt.amount - settledAmount) * 100) / 100
        );

        return {
            ...debt,
            settledAmount,
            remainingAmount
        };
    }).filter((debt) => debt.remainingAmount > 0);
}