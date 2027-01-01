
import Navbar from "../components/navbar";
import { useNavigate, useParams } from "react-router";
import { calculateMemberBalances } from "../utils/expense_balance_logic";
import { calculateDebts } from "../utils/debt_logic";
import { simplifyDebts } from "../utils/debt_simplification";
import { createSettlement, calculatePendingDebts } from "../utils/settlement_logic";
import {
    ArrowLeft,
    ArrowRight,
    ArrowRightLeft,
    Wallet,
    Users,
    CheckCircle2
} from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addSettlementToGroup } from "../context/groupSlice";

function Balances() {
    const navigate = useNavigate();
    const { groupId } = useParams();

    const dispatch = useDispatch();
    const groups = useSelector((state) => state.groups.groups);

    const [isSimplified, setIsSimplified] = useState(false);
    const [simplifiedDebts, setSimplifiedDebts] = useState([]);

    const group = groups.find(
        (group) => group.id === Number(groupId)
    );

    if (!group) {
        return <p>Group not found!</p>;
    }

    const expenses = group.expenses || [];

    const memberBalances = calculateMemberBalances(
        group.members,
        expenses
    );

    const debts = calculateDebts(group.members, expenses);

    const displayedDebts = isSimplified
        ? simplifiedDebts
        : debts;

    const handleSimplifyDebts = () => {
        const result = simplifyDebts(debts);

        setSimplifiedDebts(result);
        setIsSimplified(true);
    };

    const settlements = group.settlements || [];

    const pendingDebts = calculatePendingDebts(
        debts,
        settlements
    );

    const handleSettlePayment = (debt) => {
        const amount = Number(
            window.prompt(
                `Enter settlement amount (Maximum: ₹${debt.remainingAmount})`,
                debt.remainingAmount
            )
        );

        if (!amount || amount <= 0) return;

        if (amount > debt.remainingAmount) {
            alert("Amount cannot be greater than the remaining amount.");
            return;
        }

        const newSettlement = createSettlement(
            debt.from,
            debt.to,
            amount
        );

        dispatch(
            addSettlementToGroup({
                groupId: Number(groupId),
                newSettlement
            })
        );
    };

    const totalAmount = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    const formatAmount = (amount) =>
        Number(amount).toLocaleString("en-IN", {
            minimumFractionDigits: 2
        });

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-background p-6">

                {/* Back Navigation */}
                <button
                    onClick={() => navigate(`/group/${groupId}`)}
                    className="flex items-center gap-2 text-[#627188] hover:text-green-800 mb-6 ml-10"
                >
                    <ArrowLeft size={18} />
                    Back to Group Details
                </button>

                <div className="mx-8">

                    {/* Page Heading */}
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-[#1E293B]">
                            Who Owes Whom
                        </h1>

                        <p className="text-sm text-[#64748B] mt-2">
                            {group.name} · {group.members.length} Members
                        </p>
                    </div>

                    {/* Total Group Expenses */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="bg-green-50 p-3 rounded-lg">
                                <Wallet className="text-primary" size={24} />
                            </div>

                            <div>
                                <p className="text-sm text-[#64748B]">
                                    Total Group Expenses
                                </p>

                                <h2 className="text-3xl font-bold text-primary mt-1">
                                    ₹{formatAmount(totalAmount)}
                                </h2>
                            </div>
                        </div>

                        <p className="text-xs text-[#64748B] mt-3">
                            Total money spent by all group members.
                        </p>
                    </div>

                    {/* Member Balances */}
                    <section className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                            <Users size={20} className="text-primary" />

                            <h2 className="text-xl font-bold text-[#1E293B]">
                                Member Balances
                            </h2>
                        </div>

                        <p className="text-sm text-[#64748B] mb-4">
                            See how much each member needs to pay or receive.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {memberBalances.map((member) => (
                                <div
                                    key={member.id}
                                    className="bg-white border border-gray-200 rounded-xl p-5"
                                >
                                    <div className="flex justify-between items-center">
                                        <h3 className="font-semibold text-[#1E293B]">
                                            {member.name}
                                        </h3>

                                        <span className={`text-xs px-3 py-1 rounded-full ${
                                            member.balance > 0
                                                ? "bg-green-100 text-green-700"
                                                : member.balance < 0
                                                    ? "bg-red-100 text-red-700"
                                                    : "bg-gray-100 text-gray-600"
                                        }`}>
                                            {member.balance > 0
                                                ? "Receive"
                                                : member.balance < 0
                                                    ? "Pay"
                                                    : "Settled"}
                                        </span>
                                    </div>

                                    <p className="text-2xl font-bold text-[#64748B] mt-3">
                                        ₹{formatAmount(Math.abs(member.balance))}
                                    </p>

                                    <p className="text-xs text-[#64748B] mt-1">
                                        {member.balance > 0
                                            ? "You should receive this amount."
                                            : member.balance < 0
                                                ? "You need to pay this amount."
                                                : "No pending balance."}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Who Owes Whom */}
                    <section className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                            <ArrowRightLeft size={20} className="text-primary" />

                            <h2 className="text-xl font-bold text-[#1E293B]">
                                Who Should Pay Whom?
                            </h2>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            {displayedDebts.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {displayedDebts.map((debt, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col sm:flex-row justify-between items-center gap-3 py-4"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="font-semibold text-[#1E293B]">
                                                    {debt.from}
                                                </span>

                                                <ArrowRight size={18} className="text-primary" />

                                                <span className="font-semibold text-[#1E293B]">
                                                    {debt.to}
                                                </span>
                                            </div>

                                            <p className="font-bold text-red-600">
                                                ₹{formatAmount(debt.amount)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-4">
                                    <ArrowRightLeft
                                        size={32}
                                        className="mx-auto text-gray-400 mb-3"
                                    />

                                    <h3 className="font-semibold text-[#1E293B]">
                                        No pending payments
                                    </h3>

                                    <p className="text-sm text-[#64748B] mt-2">
                                        Everyone is settled up.
                                    </p>
                                </div>
                            )}
                        </div>
                    </section>

                    {/* Settlement */}
                    <section className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                            <CheckCircle2 size={20} className="text-primary" />

                            <h2 className="text-xl font-bold text-[#1E293B]">
                                Settle Payments
                            </h2>
                        </div>

                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            {pendingDebts.length > 0 ? (
                                <div className="divide-y divide-gray-200">
                                    {pendingDebts.map((debt, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col sm:flex-row justify-between items-center gap-4 py-4"
                                        >
                                            <div>
                                                <p className="font-semibold text-[#1E293B]">
                                                    {debt.from} → {debt.to}
                                                </p>

                                                <p className="text-sm text-[#64748B] mt-1">
                                                    Remaining: ₹{formatAmount(debt.remainingAmount)}
                                                </p>
                                            </div>

                                            <button
                                                onClick={() => handleSettlePayment(debt)}
                                                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-green-800"
                                            >
                                                Settle
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-[#64748B] text-center py-4">
                                    No pending settlements.
                                </p>
                            )}
                        </div>
                    </section>

                    {/* Simplify Debts */}
                    <div className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div>
                            <h3 className="font-semibold text-[#1E293B]">
                                Simplify Group Debts
                            </h3>

                            <p className="text-sm text-[#64748B] mt-1">
                                Reduce the number of payments between members.
                            </p>
                        </div>

                        <button
                            onClick={handleSimplifyDebts}
                            className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:bg-green-800"
                        >
                            Simplify Debts
                            <ArrowRight size={18} />
                        </button>
                    </div>

                </div>
            </div>
        </>
    );
}

export default Balances;

