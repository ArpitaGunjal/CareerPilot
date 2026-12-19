import { NavLink, useNavigate } from "react-router-dom";

import {
    LayoutDashboard,
    BriefcaseBusiness,
    Code2,
    GraduationCap,
    FileText,
    MessagesSquare,
    ChartNoAxesCombined,
    UserRound,
    LogOut
} from "lucide-react";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();
    const { logout } = useAuth();

    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState("");

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Job Tracker",
            path: "/jobs",
            icon: BriefcaseBusiness
        },
        {
            name: "DSA Tracker",
            path: "/dsa",
            icon: Code2
        },
        {
            name: "Skill Tracker",
            path: "/skills",
            icon: GraduationCap
        },
        {
            name: "Resume Analyzer",
            path: "/resume-analyzer",
            icon: FileText
        },
        {
            name: "Mock Interview",
            path: "/mock-interview",
            icon: MessagesSquare
        },
        {
            name: "Analytics",
            path: "/analytics",
            icon: ChartNoAxesCombined
        },
        {
            name: "Profile",
            path: "/profile",
            icon: UserRound
        }
    ];

    const handleLogout = async () => {

        setError("");
        setLoggingOut(true);

        try {

            await logout();

            navigate("/login", {
                replace: true
            });

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Logout failed. Please try again."
            );

        } finally {

            setLoggingOut(false);
        }
    };

    return (
        <aside className="sidebar">

            <div className="sidebar-logo">
                CareerPilot
            </div>

            <p className="sidebar-label">
                WORKSPACE
            </p>

            <nav className="sidebar-menu">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/dashboard"}
                            className={({ isActive }) =>
                                isActive
                                    ? "sidebar-link active"
                                    : "sidebar-link"
                            }
                        >
                            <Icon size={20} />

                            <span>{item.name}</span>

                        </NavLink>
                    );
                })}

            </nav>

            <div className="sidebar-bottom">

                {error && (
                    <p className="sidebar-error" role="alert">
                        {error}
                    </p>
                )}

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                    disabled={loggingOut}
                >
                    <LogOut size={20} />

                    <span>
                        {loggingOut
                            ? "Logging out..."
                            : "Logout"}
                    </span>

                </button>

            </div>

        </aside>
    );
}

export default Sidebar;