import { Navigate } from "react-router";
import { useSelector } from "react-redux";

function ProtectedRoute({ children }) {

    const { currentUser } = useSelector((state) => state.auth);

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

export default ProtectedRoute;