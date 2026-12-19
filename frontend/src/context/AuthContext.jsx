import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import api from "../services/api";

// Create authentication context
const AuthContext = createContext(null);

// Authentication provider
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether user is already logged in
    useEffect(() => {

        const checkAuth = async () => {
            try {
                const response = await api.get("/auth/me");

                setUser(response.data.user);

            } catch (error) {
                setUser(null);

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, []);

    // Signup function
    const signup = async (formData) => {

        const response = await api.post(
            "/auth/signup",
            formData
        );

        return response.data;
    };

    // Login function
    const login = async (email, password) => {

        const response = await api.post("/auth/login", {
            email,
            password
        });

        setUser(response.data.user);

        return response.data;
    };

    // Logout function
    const logout = async () => {

        await api.post("/auth/logout");

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                signup,
                login,
                logout,
                isAuthenticated: Boolean(user)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom authentication hook
export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used within AuthProvider"
        );
    }

    return context;
};