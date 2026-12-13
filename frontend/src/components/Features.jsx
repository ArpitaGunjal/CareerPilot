import "./Features.css";
import FeatureCard from "./FeatureCard";
function Features(){
    const features = [
        {
            id: 1,
            icon: "💼",
            title: "Job Tracker",
            description: "Manage and track all your job applications."
        },
        {
            id: 2,
            icon: "💻",
            title: "DSA Tracker",
            description: "Monitor your coding practice and progress."
        },
        {
            id: 3,
            icon: "📄",
            title: "AI Resume Analyzer",
            description: "Improve your resume with AI-powered feedback."
        },
        {
            id: 4,
            icon: "🎤",
            title: "AI Mock Interview",
            description: "Practice interviews and improve your answers."
        },
        {
            id: 5,
            icon: "🎯",
            title: "Skill Tracker",
            description: "Set learning goals and track your skills."
        },
        {
            id: 6,
            icon: "📊",
            title: "Progress Analytics",
            description: "Visualize your career preparation journey."
        }
    ];
    return(
        <section className="features" id="features">
            <div className="features-header">
                <span>POWERFUL FEATURES</span>
                <h2>Everything you need to succeed</h2>
                <p>
                    Your complete career preparation toolkit,
                    all in one place.
                </p>
            </div>
            <div className="features-grid">
                {features.map(feature=>(
                    <FeatureCard
                        key={feature.id}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                        />
                ))

                }
            </div>
        </section>
    );
}
export default Features;