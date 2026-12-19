import { useState } from "react";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";

import "../pages/Dashboard.css";

function DashboardLayout({
    children,
    title,
    subtitle
}) {

    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="dashboard-layout">

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            {sidebarOpen && (
                <button
                    type="button"
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                    aria-label="Close navigation menu"
                />
            )}

            <main className="dashboard-main">

                <DashboardHeader
                    title={title}
                    subtitle={subtitle}
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <div className="dashboard-content">

                    {children}

                </div>

            </main>

        </div>
    );
}

export default DashboardLayout;