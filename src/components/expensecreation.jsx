
import { useState } from "react";
import { X } from "lucide-react";

function ExpenseCreation({ members, onClose, onSave, existingExpense }) {

    const [expenseName, setExpenseName] = useState(existingExpense?.name || "");
    const [amount, setAmount] = useState(existingExpense?.amount || "");
    const [paidBy, setPaidBy] = useState(existingExpense?.paidBy || "");
    const [selectedParticipants, setSelectedParticipants] = useState(existingExpense?.participants || []);
    const [splitType, setSplitType] = useState(existingExpense?.splitType || "equal");
    const [percentages, setPercentages] = useState(existingExpense?.percentages || {});
    const [exactAmounts, setExactAmounts] = useState(existingExpense?.exactAmounts || {});
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    // Select or unselect participants
    const handleParticipantChange = (memberId) => {
        setSelectedParticipants((previous) => {
            const alreadySelected = previous.includes(memberId);

            if (alreadySelected) {
                setPercentages((previousPercentages) => {
                    const updated = { ...previousPercentages };
                    delete updated[memberId];
                    return updated;
                });

                return previous.filter((id) => id !== memberId);
            }

            return [...previous, memberId];
        });
    };

    // Save expense
    const handleSave = (e) => {
        e.preventDefault();

        if (!expenseName.trim()) {
            setError("Please enter expense name");
            return;
        }

        if (
            !amount ||
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0
        ) {
            setError("Please enter a valid amount");
            return;
        }

        if (!paidBy) {
            setError("Please select who paid");
            return;
        }

        if (selectedParticipants.length === 0) {
            setError("Please select at least one participant");
            return;
        }
        if (splitType === "percentage") {
            const totalPercentage = selectedParticipants.reduce(
                (total, memberId) => total + Number(percentages[memberId] || 0),
                0
            );

            if (Math.abs(totalPercentage - 100) > 0.01) {
                setError("Percentages must add up to 100%");
                return;
            }
        }
        if (splitType === "exact") {
            const totalExactAmount = selectedParticipants.reduce(
                (total, memberId) =>
                    total + Math.round(Number(exactAmounts[memberId] || 0) * 100),
                0
            );

            const expenseAmount = Math.round(Number(amount) * 100);

            if (selectedParticipants.some(
                (memberId) =>
                    exactAmounts[memberId] === "" ||
                    exactAmounts[memberId] === undefined ||
                    Number(exactAmounts[memberId]) < 0
            )) {
                setError("Please enter a valid amount for every participant");
                return;
            }

            if (totalExactAmount !== expenseAmount) {
                setError("Exact amounts must add up to the expense amount");
                return;
            }
        }

        const newExpense = {
            id: existingExpense ? existingExpense.id : Date.now(),
            name: expenseName.trim(),
            amount: Number(amount),
            paidBy: paidBy,
            participants: selectedParticipants,
            splitType: splitType,
            percentages: splitType === "percentage" ? percentages : {},
            exactAmounts: splitType === "exact" ? exactAmounts : {}
        };

        try {
            setIsSaving(true);
            onSave(newExpense);
            onClose();
        } catch (error) {
            console.error("Error saving expense:", error);
            setError("Something went wrong while saving the expense.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

            <div className="bg-white w-full max-w-lg h-[85vh] rounded-2xl p-6 shadow-xl flex flex-col overflow-hidden">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-[#1E293B]">
                        Add Expense
                    </h2>

                    <button
                        type="button"
                        onClick={onClose}
                        className="text-gray-500 hover:text-red-500"
                    >
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSave} className="flex flex-col flex-1 min-h-0">
                    <div className="flex-1 min-h-0 overflow-y-auto pr-2">
                        {/* Expense Name */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-[#1E293B] mb-2">
                                Expense Name
                            </label>

                            <input
                                type="text"
                                value={expenseName}
                                onChange={(e) => {
                                    setExpenseName(e.target.value);
                                    setError("");
                                }}
                                placeholder="Enter expense name"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-primary"
                            />
                        </div>

                        {/* Amount */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-[#1E293B] mb-2">
                                Amount (₹)
                            </label>

                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                value={amount}
                                onChange={(e) => {
                                    setAmount(e.target.value);
                                    setError("");
                                }}
                                placeholder="Enter amount"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-primary"
                            />
                        </div>

                        {/* Paid By */}
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-[#1E293B] mb-2">
                                Paid By
                            </label>

                            <select
                                value={paidBy}
                                onChange={(e) => {
                                    setPaidBy(e.target.value);
                                    setError("");
                                }}
                                className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-primary"
                            >
                                <option value="">Select a member</option>

                                {members.map((member) => (
                                    <option key={member.id} value={member.name}>
                                        {member.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Participants */}
                        <div className="mb-5">
                            <label className="block text-sm font-medium text-[#1E293B] mb-3">
                                Select Participants
                            </label>

                            <div className="border border-gray-200 rounded-lg p-3 space-y-3">
                                {members.map((member) => (
                                    <label
                                        key={member.id}
                                        className="flex items-center gap-3 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={selectedParticipants.includes(member.id)}
                                            onChange={() => handleParticipantChange(member.id)}
                                            className="w-4 h-4 accent-primary"
                                        />

                                        <span className="text-sm text-[#1E293B]">
                                            {member.name}
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        {/* Split Type */}
                        <div className="mb-5">

                            <label className="block text-sm font-medium text-[#1E293B] mb-3">
                                Split Type
                            </label>

                            <div className="grid grid-cols-3 gap-2">

                                <button
                                    type="button"
                                    onClick={() => setSplitType("equal")}
                                    className={`py-3 rounded-lg border text-sm font-medium ${splitType === "equal"
                                        ? "border-primary bg-green-50 text-primary"
                                        : "border-gray-300 text-[#627188]"
                                        }`}
                                >
                                    Equal
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSplitType("percentage")}
                                    className={`py-3 rounded-lg border text-sm font-medium ${splitType === "percentage"
                                        ? "border-primary bg-green-50 text-primary"
                                        : "border-gray-300 text-[#627188]"
                                        }`}
                                >
                                    Percentage
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSplitType("exact")}
                                    className={`py-3 rounded-lg border text-sm font-medium ${splitType === "exact"
                                        ? "border-primary bg-green-50 text-primary"
                                        : "border-gray-300 text-[#627188]"
                                        }`}
                                >
                                    Exact Amount
                                </button>

                            </div>
                            {splitType === "percentage" && (
                                <div className="mt-4 space-y-3">

                                    {selectedParticipants.map((memberId) => {
                                        const member = members.find(
                                            (item) => item.id === memberId
                                        );

                                        return (
                                            <div key={memberId}>
                                                <label className="block text-sm font-medium text-[#1E293B] mb-2">
                                                    {member.name} Percentage
                                                </label>

                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="100"
                                                    step="0.01"
                                                    value={percentages[memberId] || ""}
                                                    onChange={(e) =>
                                                        setPercentages((previous) => ({
                                                            ...previous,
                                                            [memberId]: e.target.value
                                                        }))
                                                    }
                                                    placeholder="Enter percentage"
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-primary"
                                                />
                                            </div>
                                        );
                                    })}

                                </div>
                            )}
                            {splitType === "exact" && (
                                <div className="mt-4 space-y-3">
                                    {selectedParticipants.map((memberId) => {
                                        const member = members.find(
                                            (item) => item.id === memberId
                                        );

                                        return (
                                            <div key={memberId}>
                                                <label className="block text-sm font-medium text-[#1E293B] mb-2">
                                                    {member.name} Amount (₹)
                                                </label>

                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={exactAmounts[memberId] || ""}
                                                    onChange={(e) =>
                                                        setExactAmounts((previous) => ({
                                                            ...previous,
                                                            [memberId]: e.target.value
                                                        }))
                                                    }
                                                    placeholder="Enter exact amount"
                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:border-primary"
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>


                        {error && (
                            <div className="flex items-start gap-2 p-3 mb-4 bg-red-50 border border-red-200 rounded-lg">
                                <X size={18} className="text-red-600 shrink-0 mt-0.5" />

                                <p className="text-sm text-red-700">
                                    {error}
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="flex justify-end gap-3 pt-4 shrink-0">
                        {/* Buttons */}
                        <div className="flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={onClose}
                                className="px-5 py-2.5 border border-gray-300 rounded-lg text-[#627188] hover:bg-gray-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={isSaving}
                                className="px-5 py-2.5 bg-primary text-white rounded-lg hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSaving ? "Saving..." : "Save Expense"}
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default ExpenseCreation;
