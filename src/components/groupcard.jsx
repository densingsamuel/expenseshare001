import { ArrowUpRight, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setGroups } from "../context/groupSlice";
import { useNavigate } from "react-router";

function GroupCard({ group }) {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const groups = useSelector((state) => state.groups.groups);

    const totalExpenses = group.expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    const handleDeleteGroup = () => {
        const updatedGroups = groups.filter(
            (g) => g.id !== group.id
        );

        dispatch(setGroups(updatedGroups));
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                <h3>{group.name}</h3>

                <button onClick={() => navigate(`/group/${group.id}`)}>
                    <ArrowUpRight size={20} />
                </button>
            </div>

            <p className="text-sm text-[#64748B] mt-2">
                {group.members.length} Members
            </p>

            <div className="border-t border-dotted border-gray-300 my-4"></div>

            <p className="text-sm text-[#64748B] mt-2">
                Total Expenses: ₹{totalExpenses.toFixed(2)}
            </p>

            <button
                onClick={handleDeleteGroup}
                className="mt-4 text-red-500 hover:text-red-700"
            >
                <Trash2 size={20} />
            </button>
        </div>
    );
}

export default GroupCard;