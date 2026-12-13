import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <h2>CareerPilot</h2>
                    <p>
                        Your AI-powered companion for a
                        smarter career journey.
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>

                    <a href="#home">Home</a>
                    <a href="#features">Features</a>
                    <a href="#about">About</a>
                </div>

                <div className="footer-links">
                    <h3>Platform</h3>

                    <a href="#features">Job Tracker</a>
                    <a href="#features">DSA Tracker</a>
                    <a href="#features">AI Resume Analyzer</a>
                    <a href="#features">AI Mock Interview</a>
                </div>

            </div>

            <div className="footer-bottom">
                <p>
                    © {new Date().getFullYear()} CareerPilot.
                    All rights reserved.
                </p>
            </div>

        </footer>
    );
}

export default Footer;