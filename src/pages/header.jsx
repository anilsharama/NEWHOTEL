import React from "react";
import "./header.css";

function Header() {
  return (
    <header className="header">
      <div className="logo">HOTEL</div>
      <nav className="nav">
        <a href="/#home">Home</a>
        <a href="/#Room">Rooms</a>
         <a href="/#Pool">Pool</a>
         <a href="/Dishs">Food</a>
         <a href="/Spa2">Spa</a>
        <a href="/#Servic">Services</a>
        <a href="/#about">About</a>
        <a href="/#contact">Contact</a>
       
      </nav>
    </header>
  );
}

export default Header;
