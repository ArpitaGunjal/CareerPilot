import "./Navbar.css";
import {Link} from "react-router-dom";
function Navbar(){
    return(
        <nav className="navbar">
            <h2 className="logo">CareerPilot</h2>
            <ul className="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
                
            </ul>
            <div className="nav-buttons">
                <Link to="/login" className="login-btn">Login</Link>
                <Link to="/signup" className="signup-btn">Signup</Link>

            </div>
            
        </nav>
    );
}
export default Navbar;