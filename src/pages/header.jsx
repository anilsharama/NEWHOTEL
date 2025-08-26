import React from "react";
import "./header.css";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">HOTEL</div>
      <nav className="nav">
        <NavLink to="/#home" className="nav-link">Home</NavLink>
        <NavLink to="/#Room" className="nav-link">Rooms</NavLink>
        <NavLink to="/#Pool" className="nav-link">Pool</NavLink>
        <NavLink to="/Dishs" className="nav-link">Food</NavLink>
        <NavLink to="/Spa2" className="nav-link">Spa</NavLink>
        <NavLink to="/#Servic" className="nav-link">Services</NavLink>
        <NavLink to="/#about" className="nav-link">About</NavLink>
        <NavLink to="/#contact" className="nav-link">Contact</NavLink>
      </nav>
    </header>
  );
}

export default Header;
