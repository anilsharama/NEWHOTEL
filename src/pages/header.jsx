import React from "react";
import { HashLink } from "react-router-hash-link";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">HOTEL</div>
      <nav className="nav">
        <HashLink smooth to="/#home" className="nav-link">Home</HashLink>
        <HashLink smooth to="/#Room" className="nav-link">Rooms</HashLink>
        <HashLink smooth to="/#Pool" className="nav-link">Pool</HashLink>
        <HashLink smooth to="/Dishs" className="nav-link">Food</HashLink>
        <HashLink smooth to="/Spa2" className="nav-link">Spa</HashLink>
        <HashLink smooth to="/#Servic" className="nav-link">Services</HashLink>
        <HashLink smooth to="/#about" className="nav-link">About</HashLink>
        <HashLink smooth to="/#contact" className="nav-link">Contact</HashLink>
      </nav>
    </header>
  );
}

export default Header;
