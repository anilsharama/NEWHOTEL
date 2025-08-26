import React, { useState } from "react";
import { HashLink } from "react-router-hash-link";
import "./header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="header">
      <div className="logo">HOTEL</div>

      {/* Hamburger for mobile */}
      <div className={`hamburger ${menuOpen ? "open" : ""}`} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <HashLink smooth to="/#home" className="nav-link" onClick={() => setMenuOpen(false)}>Home</HashLink>
        <HashLink smooth to="/#Room" className="nav-link" onClick={() => setMenuOpen(false)}>Rooms</HashLink>
        <HashLink smooth to="/#Pool" className="nav-link" onClick={() => setMenuOpen(false)}>Pool</HashLink>
        <HashLink smooth to="/Dishs" className="nav-link" onClick={() => setMenuOpen(false)}>Food</HashLink>
        <HashLink smooth to="/Spa2" className="nav-link" onClick={() => setMenuOpen(false)}>Spa</HashLink>
        <HashLink smooth to="/#servic" className="nav-link" onClick={() => setMenuOpen(false)}>Services</HashLink>
        <HashLink smooth to="/#about" className="nav-link" onClick={() => setMenuOpen(false)}>About</HashLink>
        <HashLink smooth to="/#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</HashLink>
      </nav>
    </header>
  );
}

export default Header;
