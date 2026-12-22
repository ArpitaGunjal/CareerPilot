import { Link } from "react-router-dom";

import {
    BriefcaseBusiness,
    Code2,
    GraduationCap,
    MessagesSquare,
    FileSearch,
    ArrowRight,
    ClipboardList,
    Sparkles
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";

import "./Dashboard.css";
import { useState, useEffect } from "react";
import { getJobs } from "../services/jobService";
function Dashboard() {

    const { user } = useAuth();
    const [jobCount, setJobCount] = useState(null);

useEffect(() => {

    let active = true;

    const fetchJobCount = async () => {

        try {

            const data = await getJobs();

            if (active) {
                setJobCount(data.jobs.length);
            }

        } catch (error) {

            console.error(
                "Failed to fetch job count:",
                error.message
            );
        }
    };

    fetchJobCount();

    return () => {
        active = false;
    };

}, []);

    const firstName =
        user?.name?.trim().split(/\s+/)[0] || "User";

    const stats = [
        {
    id: 1,
    title: "Job Applications",
    value: jobCount ?? "—",
    icon: BriefcaseBusiness,
    color: "#635bdb",
    background: "#eeecff",
    description: "Applications tracked"
},
        {
            id: 2,
            title: "DSA Problems",
            value: 0,
            icon: Code2,
            color: "#059669",
            background: "#ecfdf5",
            description: "Problems solved"
        },
        {
            id: 3,
            title: "Skills Learning",
            value: 0,
            icon: GraduationCap,
            color: "#d97706",
            background: "#fffbeb",
            description: "Skills in progress"
        },
        {
            id: 4,
            title: "Mock Interviews",
            value: 0,
            icon: MessagesSquare,
            color: "#2563eb",
            background: "#eff6ff",
            description: "Interviews completed"
        }
    ];

    const quickActions = [
        {
            id: 1,
            title: "Track a Job",
            description: "Manage your job applications",
            icon: BriefcaseBusiness,
            path: "/jobs"
        },
        {
            id: 2,
            title: "Analyze Resume",
            description: "Improve your resume with AI",
            icon: FileSearch,
            path: "/resume-analyzer"
        },
        {
            id: 3,
            title: "Practice DSA",
            description: "Track your coding practice",
            icon: Code2,
            path: "/dsa"
        },
        {
            id: 4,
            title: "Mock Interview",
            description: "Prepare for your next interview",
            icon: MessagesSquare,
            path: "/mock-interview"
        }
    ];

    return (
        <DashboardLayout
            title="Dashboard"
            subtitle="Track your career progress"
        >

            {/* Welcome section */}

            <section className="welcome-banner">

                <div className="welcome-content">

                    <div className="welcome-label">

                        <Sparkles size={16} />

                        YOUR CAREER JOURNEY

                    </div>

                    <h2>
                        Welcome back, {firstName}!
                    </h2>

                    <p>
                        Every step you take today brings you
                        closer to your dream career.
                        Let's make today productive!
                    </p>

                    <Link
                        to="/jobs"
                        className="welcome-btn"
                    >

                        Explore Opportunities

                        <ArrowRight size={17} />

                    </Link>

                </div>

                <div
                    className="welcome-decoration"
                    aria-hidden="true"
                >
                    <Sparkles size={120} />
                </div>

            </section>

            {/* Statistics section */}

            <section className="dashboard-section">

                <div className="section-heading">

                    <h2>Your Overview</h2>

                    <p>
                        A quick look at your career progress.
                    </p>

                </div>

                <div className="stats-grid">

                    {stats.map((stat) => (
                        <StatCard
                            key={stat.id}
                            title={stat.title}
                            value={stat.value}
                            icon={stat.icon}
                            color={stat.color}
                            background={stat.background}
                            description={stat.description}
                        />
                    ))}

                </div>

            </section>

            {/* Quick actions */}

            <section className="dashboard-section">

                <div className="section-heading">

                    <h2>Quick Actions</h2>

                    <p>
                        Continue working towards your goals.
                    </p>

                </div>

                <div className="quick-actions-grid">

                    {quickActions.map((action) => {

                        const Icon = action.icon;

                        return (
                            <Link
                                key={action.id}
                                to={action.path}
                                className="quick-action-card"
                            >

                                <div className="quick-action-icon">

                                    <Icon size={24} />

                                </div>

                                <div className="quick-action-content">

                                    <h3>{action.title}</h3>

                                    <p>{action.description}</p>

                                </div>

                                <ArrowRight
                                    size={19}
                                    className="action-arrow"
                                />

                            </Link>
                        );
                    })}

                </div>

            </section>

            {/* Recent activity */}

            <section className="dashboard-section">

                <div className="section-heading">

                    <h2>Recent Activity</h2>

                    <p>
                        Keep track of your latest activities.
                    </p>

                </div>

                <div className="activity-card">

                    <div className="activity-icon">

                        <ClipboardList size={34} />

                    </div>

                    <h3>No recent activity yet</h3>

                    <p>
                        Start using CareerPilot and your
                        activities will appear here.
                    </p>

                    <Link
                        to="/jobs"
                        className="activity-btn"
                    >
                        Get Started
                    </Link>

                </div>

            </section>

            <footer className="dashboard-footer">

                © {new Date().getFullYear()} CareerPilot.
                Built for your career journey.

            </footer>

        </DashboardLayout>
    );
}

export default Dashboard;