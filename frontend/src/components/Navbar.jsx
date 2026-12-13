import React from "react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🌍 TravelTogether
      </div>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="#explore">Explore Trips</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">Sign Up</button>
      </div>
    </nav>
  );
}

export default Navbar;