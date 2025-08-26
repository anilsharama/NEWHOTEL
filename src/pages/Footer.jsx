import React from "react";

function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#222",
        color: "white",
        padding: "30px 20px",
        textAlign: "center",
        marginTop: "40px",
      }}
    >
      {/* Company Info */}
      <h2 style={{ marginBottom: "10px" }}>🏨 Hotel Paradise</h2>
      <p style={{ marginBottom: "20px", color: "#ccc" }}>
        Your comfort is our priority. Experience luxury and hospitality like never before.
      </p>

      {/* Links */}
      <div style={{ marginBottom: "20px" }}>
        <a
          href="/#home"
          style={{ margin: "0 15px", color: "white", textDecoration: "none" }}
        >
          Home
        </a>
        <a
          href="#Servic"
          style={{ margin: "0 15px", color: "white", textDecoration: "none" }}
        >
          Services
        </a>
        <a
          href="/#about"
          style={{ margin: "0 15px", color: "white", textDecoration: "none" }}
        >
          About
        </a>
        <a
          href="/#contact"
          style={{ margin: "0 15px", color: "white", textDecoration: "none" }}
        >
          Contact
        </a>
      </div>

      {/* Contact Info */}
      <p>📍 123 Beach Road, City Name</p>
      <p>📞 +91 98765 43210 | 📧 info@hotelparadise.com</p>

      {/* Copyright */}
      <p style={{ marginTop: "20px", color: "#888", fontSize: "14px" }}>
        © {new Date().getFullYear()} Hotel Paradise. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;
