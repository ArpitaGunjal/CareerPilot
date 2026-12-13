import "./Navbar.css";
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
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>
            
        </nav>
    );
}
export default Navbar;