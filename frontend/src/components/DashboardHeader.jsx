import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function DashboardHeader({
    title = "Dashboard",
    subtitle = "Track your career progress",
    onMenuClick
}) {

    const { user } = useAuth();

    const initial = user?.name
        ?.charAt(0)
        .toUpperCase() || "U";

    return (
        <header className="dashboard-header">

            <div className="dashboard-header-left">

                <button
                    type="button"
                    className="mobile-menu-btn"
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
                >
                    <Menu size={24} />
                </button>

                <div className="dashboard-heading">

                    <h1>{title}</h1>

                    <p>{subtitle}</p>

                </div>

            </div>

            <div className="header-actions">

                <Link
                    to="/profile"
                    className="header-profile"
                >

                    <div className="profile-avatar">
                        {initial}
                    </div>

                    <div className="profile-details">

                        <h4>{user?.name || "User"}</h4>

                        <p>{user?.email}</p>

                    </div>

                </Link>

            </div>

        </header>
    );
}

export default DashboardHeader;