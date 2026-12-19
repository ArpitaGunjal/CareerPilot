import { Link } from "react-router-dom";
import { Construction } from "lucide-react";

import DashboardLayout from "../components/DashboardLayout";

function ComingSoon({ title }) {

    return (
        <DashboardLayout
            title={title}
            subtitle="Your career development workspace"
        >

            <div className="coming-soon-card">

                <div className="coming-soon-icon">

                    <Construction size={42} />

                </div>

                <h2>{title} — Coming Soon</h2>

                <p>
                    We are building this feature to help
                    you manage your career journey more
                    effectively. Stay tuned!
                </p>

                <Link
                    to="/dashboard"
                    className="activity-btn"
                >
                    Back to Dashboard
                </Link>

            </div>

        </DashboardLayout>
    );
}

export default ComingSoon;