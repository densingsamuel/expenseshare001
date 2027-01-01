
import Navbar from "../components/navbar";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Plus, ArrowRightLeft } from "lucide-react";
import ExpenseCard from "../components/expensecard";
import { useState } from "react";
import ExpenseCreation from "../components/expensecreation";
import { useDispatch, useSelector } from "react-redux";
import {
    addExpenseToGroup,
    deleteExpenseFromGroup,
    updateExpenseInGroup
} from "../context/groupSlice";

function GroupDetails() {
    const navigate = useNavigate();

    const [isExpensePopupOpen, setIsExpensePopupOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    const { groupId } = useParams();

    const dispatch = useDispatch();
    const groups = useSelector((state) => state.groups.groups);

    const group = groups.find(
        (group) => group.id === Number(groupId)
    );

    if (!group) {
        return <p>Group not found!</p>;
    }

    const expenses = group.expenses || [];

    const totalAmount = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-background p-6">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center gap-2 text-[#627188] hover:text-green-800 mb-6 ml-10"
                >
                    <ArrowLeft size={18} />
                    <span>Back to Home</span>
                </button>

                <div className="bg-white border border-gray-200 rounded-2xl p-6 mx-8">
                    <div className="flex justify-between items-start gap-6">
                        <div>
                            <h1 className="text-2xl font-bold text-[#1E293B]">
                                {group.name}
                            </h1>

                            <p className="text-sm text-[#64748B] mt-2">
                                {group.members.length} Members
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {group.members.map((member) => (
                                    <div
                                        key={member.id}
                                        className="bg-background border border-gray-200 rounded-lg px-3 py-2 text-sm text-[#1E293B]"
                                    >
                                        {member.name}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 mt-8">
                            <button
                                onClick={() => setIsExpensePopupOpen(true)}
                                className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg hover:bg-green-800"
                            >
                                <Plus size={18} />
                                Add Expenses
                            </button>

                            <button
                                onClick={() => navigate(`/group/${groupId}/balances`)}
                                className="flex items-center justify-center gap-2 border border-primary text-primary px-4 py-2.5 rounded-lg hover:bg-green-50"
                            >
                                <ArrowRightLeft size={18} />
                                Who Owes Whom
                            </button>
                        </div>
                    </div>
                </div>

                {/* Expenses Section */}
                <div className="mt-6 mx-2">
                    <h2 className="text-xl font-bold text-[#1E293B] mb-3 ml-9">
                        Expenses
                    </h2>

                    <ExpenseCard
                        expenses={expenses}
                        totalAmount={totalAmount}
                        onUpdate={(updatedExpense) =>
                            dispatch(
                                updateExpenseInGroup({
                                    groupId: Number(groupId),
                                    updatedExpense
                                })
                            )
                        }
                        onDelete={(expenseId) =>
                            dispatch(
                                deleteExpenseFromGroup({
                                    groupId: Number(groupId),
                                    expenseId
                                })
                            )
                        }
                        onEdit={(expense) => {
                            setEditingExpense(expense);
                            setIsExpensePopupOpen(true);
                        }}
                    />
                </div>
            </div>

            {isExpensePopupOpen && (
                <ExpenseCreation
                    members={group.members}
                    existingExpense={editingExpense}
                    onClose={() => {
                        setIsExpensePopupOpen(false);
                        setEditingExpense(null);
                    }}
                    onSave={(newExpense) => {
                        if (editingExpense) {
                            dispatch(
                                updateExpenseInGroup({
                                    groupId: Number(groupId),
                                    updatedExpense: newExpense
                                })
                            );
                        } else {
                            dispatch(
                                addExpenseToGroup({
                                    groupId: Number(groupId),
                                    newExpense
                                })
                            );
                        }
                    }}
                />
            )}
        </>
    );
}

export default GroupDetails;

