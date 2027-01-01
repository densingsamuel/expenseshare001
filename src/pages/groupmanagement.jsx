
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setGroups } from "../context/groupSlice";

function GroupManagement({ onClose }) {
    const mockUsers = [
        { id: 1, name: "Arun", email: "arun@gmail.com" },
        { id: 2, name: "Rahul", email: "rahul@gmail.com" },
        { id: 3, name: "Kumar", email: "kumar@gmail.com" },
        { id: 4, name: "Priya", email: "priya@gmail.com" },
        { id: 5, name: "Anjali", email: "anjali@gmail.com" },
        { id: 6, name: "Ravi", email: "ravi@gmail.com" }
    ];

    // Group creation popup states
    const [groupName, setGroupName] = useState("");
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [searchUser, setSearchUser] = useState("");

    const dispatch = useDispatch();
    const groups = useSelector((state) => state.groups.groups);

    const [nameError, setNameError] = useState("");
    const [memberError, setMemberError] = useState("");

    // Search users
    const filteredUsers = mockUsers.filter((user) =>
        user.name.toLowerCase().includes(searchUser.toLowerCase()) ||
        user.email.toLowerCase().includes(searchUser.toLowerCase())
    );

    // Select member
    const handleSelectMember = (user) => {
        setSelectedMembers((previousMembers) => {
            const alreadySelected = previousMembers.some(
                (member) => member.id === user.id
            );

            if (alreadySelected) {
                return previousMembers;
            }

            setMemberError("");
            return [...previousMembers, user];
        });
    };

    // Remove member
    const handleRemoveMember = (memberId) => {
        setSelectedMembers((previousMembers) =>
            previousMembers.filter((member) => member.id !== memberId)
        );
    };

    // Create group
    const handleCreateGroup = (e) => {
        e.preventDefault();

        setNameError("");
        setMemberError("");

        const trimmedName = groupName.trim();

        // Check empty group name
        if (trimmedName === "") {
            setNameError("Please enter a group name");
            return;
        }

        // Check duplicate group name
        const alreadyExists = groups.some(
            (group) =>
                group.name.toLowerCase() === trimmedName.toLowerCase()
        );

        if (alreadyExists) {
            setNameError("This group name already exists");
            return;
        }

        // Check members
        if (selectedMembers.length === 0) {
            setMemberError("Please select at least one member");
            return;
        }

        // Create group
        const newGroup = {
            id: Date.now(),
            name: trimmedName,
            members: selectedMembers,
            expenses: []
        };

        // Update Redux state
        dispatch(setGroups([...groups, newGroup]));

        setGroupName("");
        setSelectedMembers([]);
        setSearchUser("");

        onClose();
    };

    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center bg-[#8D939D]/25 backdrop-blur-sm">
                <div className="bg-surface p-6 rounded-lg shadow-lg w-full max-w-md max-h-[90vh] flex flex-col">

                    <h3 className="text-lg font-semibold text-center mb-1">
                        Create Group
                    </h3>

                    <p className="text-center text-[#64748B] pb-3 text-sm">
                        Create a new group to manage shared expenses
                    </p>

                    <form onSubmit={handleCreateGroup}>
                        <div className="mb-4">

                            <label className="block text-sm font-medium mb-2">
                                Group Name
                            </label>

                            <input
                                type="text"
                                value={groupName}
                                onChange={(e) => {
                                    setGroupName(e.target.value);
                                    setNameError("");
                                }}
                                className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-800"
                                placeholder="Enter group name"
                            />

                            {nameError && (
                                <p className="text-red-500 text-sm mt-1">
                                    {nameError}
                                </p>
                            )}

                            <label className="block text-sm font-medium mb-2 mt-4">
                                Members
                            </label>

                            <input
                                type="text"
                                value={searchUser}
                                onChange={(e) => setSearchUser(e.target.value)}
                                placeholder="Search users by name or email"
                                className="w-full border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-800"
                            />

                            {memberError && (
                                <p className="text-red-500 text-sm mt-1">
                                    {memberError}
                                </p>
                            )}

                            {searchUser.trim() !== "" && (
                                <div className="max-h-40 overflow-y-auto">
                                    {filteredUsers.map((user) => (
                                        <div
                                            key={user.id}
                                            onClick={() => handleSelectMember(user)}
                                            className="p-2 border-b cursor-pointer hover:bg-gray-100"
                                        >
                                            <p>{user.name}</p>
                                            <p className="text-sm text-gray-500">
                                                {user.email}
                                            </p>
                                        </div>
                                    ))}

                                    {filteredUsers.length === 0 && (
                                        <p className="text-sm text-gray-500 p-2">
                                            No users found
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="mt-4">
                                <p className="text-sm font-semibold mb-2">
                                    Added Members ({selectedMembers.length})
                                </p>

                                {selectedMembers.map((member) => (
                                    <div
                                        key={member.id}
                                        className="p-2 border-b"
                                    >
                                        <p>{member.name}</p>
                                        <p className="text-sm text-gray-500">
                                            {member.email}
                                        </p>

                                        <button
                                            type="button"
                                            className="text-red-600 hover:text-red-800"
                                            onClick={() => handleRemoveMember(member.id)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-end mt-4">
                                <button
                                    type="button"
                                    className="bg-red-600 text-surface font-semibold py-2 px-4 rounded-lg hover:bg-gray-400 mt-4 mr-2"
                                    onClick={onClose}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-primary text-surface font-semibold py-2 px-4 rounded-lg hover:bg-green-700 mt-4 mr-2"
                                >
                                    Create
                                </button>
                            </div>

                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default GroupManagement;

