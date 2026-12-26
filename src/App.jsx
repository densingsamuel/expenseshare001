
import { Routes, Route } from "react-router";
import Register from "./pages/register";
import Login from "./pages/login";
import Dashboard from "./pages/Dashboard";
import GroupManagement from "./pages/groupmanagement";
import { GroupProvider } from "./context/groupcontext";
import GroupDetails from "./pages/groupdetails";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Balances from "./pages/balances";

function App() {
    return (
        <AuthProvider>
            <GroupProvider>
                <Routes>
                    <Route path="/" element={<Register />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}/>
                    <Route path="/group-management" element={<ProtectedRoute><GroupManagement /></ProtectedRoute>} />
                    <Route path="/group/:groupId" element={<ProtectedRoute><GroupDetails /></ProtectedRoute>} />
                    <Route path="/group/:groupId/balances" element={<ProtectedRoute><Balances/></ProtectedRoute>}/>
                </Routes>
            </GroupProvider>
        </AuthProvider>
    );
}
export default App;

