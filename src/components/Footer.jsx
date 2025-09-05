import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      <nav className="footer-nav">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/register">Register</Link>
        <Link to="/login">Login</Link>
        <Link to="/protected">Protected</Link>
      </nav>
      <p>&copy; {new Date().getFullYear()} My React App</p>
    </footer>
  );
};

export default Footer;
