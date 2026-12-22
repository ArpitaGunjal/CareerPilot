import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ComingSoon from "./pages/ComingSoon";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Jobs from "./pages/Jobs";

function App() {

    return (
        <BrowserRouter>

            <AuthProvider>

                <Routes>

                    {/* Public routes */}

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/signup"
                        element={<Signup />}
                    />


                    {/* Protected dashboard */}

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected job tracker */}

                    <Route
                        path="/jobs"
                        element={
                            <ProtectedRoute>
                                 <Jobs />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected DSA tracker */}

                    <Route
                        path="/dsa"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="DSA Tracker" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected skill tracker */}

                    <Route
                        path="/skills"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="Skill Tracker" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected resume analyzer */}

                    <Route
                        path="/resume-analyzer"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="Resume Analyzer" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected mock interview */}

                    <Route
                        path="/mock-interview"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="Mock Interview" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected analytics */}

                    <Route
                        path="/analytics"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="Analytics" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Protected profile */}

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute>
                                <ComingSoon title="Profile" />
                            </ProtectedRoute>
                        }
                    />


                    {/* Invalid routes */}

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>

            </AuthProvider>

        </BrowserRouter>
    );
}

export default App;