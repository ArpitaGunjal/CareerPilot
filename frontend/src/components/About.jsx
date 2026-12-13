import "./About.css";

function About() {

    const benefits = [
        "Organize your career journey",
        "Identify and improve your skills",
        "Prepare for interviews with AI",
        "Track your progress in one place"
    ];

    const steps = [
        {
            id: 1,
            icon: "🎯",
            title: "Set your goals",
            description: "Define your career direction"
        },
        {
            id: 2,
            icon: "📚",
            title: "Learn and practice",
            description: "Improve your technical skills"
        },
        {
            id: 3,
            icon: "✨",
            title: "Prepare with AI",
            description: "Build interview confidence"
        },
        {
            id: 4,
            icon: "🏆",
            title: "Achieve your goals",
            description: "Land your dream opportunity"
        }
    ];
    return(
        <section className="about" id="about">
            <div className="about-container">
                <div className="about-content">
                    <span className="about-label">
                        ABOUT CAREERPILOT
                    </span>
                    <h2>Build your future with confidence.</h2>
                    <p>CareerPilot is an AI-powered career
                        preparation platform designed to help
                        students and job seekers stay organized,
                        improve their skills and prepare for
                        opportunities.
                    </p>
                    <ul className="about-benefits">
                        {benefits.map(benefit=>(
                            <li key={benefit}>
                                <span>{benefit}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="about-card">
                    <h3>Your career Journey</h3>
                    {steps.map(step=>(
                        <div className="journey-step" key={step.id}>
                            <div className="step-icon">
                                {step.icon}
                            </div>
                            <div>
                                <h4>{step.title}</h4>
                                <p>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
export default About;