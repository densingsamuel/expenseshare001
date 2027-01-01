import Navbar from "../components/navbar";
import { useState } from "react";
import { useSelector } from "react-redux";
import GroupManagement from "./groupmanagement";
import GroupCard from "../components/groupcard";

function Dashboard() {
    const groups = useSelector((state) => state.groups.groups);
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    return (
        <>
            <Navbar />

            <div className="px-10 py-8">

                {/* Dashboard Header */}
                <header className="flex justify-between items-center mt-6">
                    <div>
                        <h2 className="text-2xl font-bold text-[#1E293B]">
                            My Groups
                        </h2>

                        <p className="text-[#64748B] mt-2">
                            Manage your shared expenses and groups
                        </p>
                    </div>

                    <button
                        onClick={() => setIsPopupOpen(true)}
                        className="bg-primary text-surface font-semibold py-2 px-4 rounded-lg hover:bg-green-700"
                    >
                        + Create Group
                    </button>
                </header>

                <div className="mt-10">
                    {groups.length === 0 ? (
                        <p className="text-center text-[#64748B] mt-20">
                            No groups created yet.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {groups.map((group) => (
                                <GroupCard key={group.id} group={group} />
                            ))}
                        </div>
                    )}
                </div>

            </div>

            {isPopupOpen && (
                <GroupManagement
                    onClose={() => setIsPopupOpen(false)}
                />
            )}
        </>
    );
}

export default Dashboard;
