
const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";
const GROUPS_KEY = "groups";

// Get all registered users
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

// Save a new user
function saveUser(user) {
    const users = getUsers();

    users.push(user);

    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Check whether email already exists
function emailExists(email) {
    const users = getUsers();

    return users.some(
        (user) => user.email.toLowerCase() === email.toLowerCase()
    );
}

// Find a user by email
function findUser(email) {
    const users = getUsers();

    return users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase()
    );
}
// Save currently logged-in user
function saveCurrentUser(user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

// Get currently logged-in user
function getCurrentUser() {
    return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
}

// Logout current user
function logoutUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
}
// Get all groups
function getGroups() {
    return JSON.parse(localStorage.getItem(GROUPS_KEY)) || [];
}

// Save all groups
function saveGroups(groups) {
    localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
}


export {getUsers,saveUser,emailExists,findUser,saveCurrentUser,getCurrentUser,logoutUser,getGroups,saveGroups};

