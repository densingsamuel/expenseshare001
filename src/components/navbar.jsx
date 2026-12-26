import { useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { logoutUser } from "../services/local_storage.js";
function Navbar(){
    const navigate = useNavigate();
    const { setCurrentUser } = useContext(AuthContext);
    const  handleLogout=()=>{
        logoutUser();
        setCurrentUser(null);
        navigate("/login");
    }
    return(
        <nav className="w-full h-15 border-b-gray-700 bg-surface shadow-lg flex justify-between items-center px-6 py-4 ">
            <p className="font-sans text-primary font-bold ml-10">EXPENSE SHARE</p>
            <button onClick={handleLogout} className="text-primary font-semibold hover:underline mr-10">
                Log Out
            </button>

        </nav>
    )
};
export default Navbar;