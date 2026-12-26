function ExpenseCard({ expenses, totalAmount, onDelete, onEdit }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 mx-8 mt-0">

            <div className="divide-y divide-gray-200">
                {expenses.map((expense) => (
                    <div
                        key={expense.id}
                        className="flex justify-between items-center py-4"
                    >
                        <div>
                            <h3 className="font-semibold text-[#1E293B]">{expense.name}</h3>
                            <p className="text-sm text-[#64748B] mt-1">Paid by {expense.paidBy}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="font-bold text-primary">
                                ₹{Number(expense.amount).toLocaleString("en-IN", {
                                    minimumFractionDigits: 2
                                })}
                            </p>
                            <button
                                onClick={() => onEdit(expense)}
                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(expense.id)}
                                className="text-red-600 hover:text-red-800 text-sm font-medium"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}

            </div>
            <div className="border-t border-gray-300 mt-2 pt-5 flex justify-between items-center">
                <h3 className="font-bold text-[#1E293B]">
                    Total Group Expenses
                </h3>

                <p className="text-xl font-bold text-primary">
                    ₹{Number(totalAmount).toLocaleString("en-IN", {
                        minimumFractionDigits: 2
                    })}
                </p>
            </div>

        </div>
    );
}

export default ExpenseCard;