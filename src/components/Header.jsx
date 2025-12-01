import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../images/logo.png";  // <-- your logo

export default function Header() {
  return (
    <header className="header">
      <div className="logo-section">
        <img src={logo} alt="ThinkSphere Logo" className="logo-img" />
        <span className="logo-text">ThinkSphere</span>
      </div>

      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/portfolio">Portfolio</Link>
        <Link to="/about">About</Link>
        <Link to="/blogs">Blogs</Link>
        <Link to="/contact" className="contact-btn">Contact</Link>
      </nav>
    </header>
  );
}
