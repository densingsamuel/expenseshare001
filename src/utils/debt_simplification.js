export function simplifyDebts(debts) {
    const balances = {};

    debts.forEach((debt) => {
        balances[debt.from] =
            (balances[debt.from] || 0) - Math.round(debt.amount * 100);

        balances[debt.to] =
            (balances[debt.to] || 0) + Math.round(debt.amount * 100);
    });

    const debtors = Object.entries(balances)
        .filter(([, balance]) => balance < 0)
        .map(([name, balance]) => ({
            name,
            amount: Math.abs(balance)
        }));

    const creditors = Object.entries(balances)
        .filter(([, balance]) => balance > 0)
        .map(([name, balance]) => ({
            name,
            amount: balance
        }));

    const simplifiedDebts = [];

    let i = 0;
    let j = 0;

    while (i < debtors.length && j < creditors.length) {
        const amount = Math.min(
            debtors[i].amount,
            creditors[j].amount
        );

        simplifiedDebts.push({
            from: debtors[i].name,
            to: creditors[j].name,
            amount: amount / 100
        });

        debtors[i].amount -= amount;
        creditors[j].amount -= amount;

        if (debtors[i].amount === 0) i++;
        if (creditors[j].amount === 0) j++;
    }

    return simplifiedDebts;
}