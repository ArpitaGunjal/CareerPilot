import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {

    const { isAuthenticated, loading } = useAuth();

    // Wait until authentication is checked
    if (loading) {
        return (
            <div className="auth-loading">
                <div className="loading-spinner"></div>
                <p>Loading CareerPilot...</p>
            </div>
        );
    }

    // Redirect unauthenticated users
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Display protected page
    return children;
}

export default ProtectedRoute;