import "./Hero.css";
import {Link} from "react-router-dom";
function Hero(){
    return(
        <section id="home" className="hero">
            <span className="hero-badge"> Your AI-powered career companion</span>
            <h1 className="hero-title">
                Your career journey.
                <span className="highlight">Smarter with AI.</span>
            </h1>
                <p className="hero-description">Track job applications, improve your skills and prepare for your dream job - all in one place</p>
                <div className="hero-buttons">
                    <Link to="/signup" className="get-started-btn">Get Started</Link>
                    <a href="#features" className="explore-btn">Explore Features</a>
                </div>
            
        </section>
    );
}
export default Hero;