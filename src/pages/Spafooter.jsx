import React from "react";
import "./Spafooter.css"; // External CSS for styling

const SpaFooter = () => {
  return (
    <footer className="spa-footer-container">
      <div className="spa-footer-content">
        {/* Logo */}
        <div className="spa-logo">
          <h2>🌿 Serenity Spa</h2>
        </div>

        {/* Footer Links */}
        <div className="spa-footer-links">
          <div className="spa-footer-column">
            <h4>Services</h4>
            <ul>
              <li>Aromatherapy Massage</li>
              <li>Hot Stone Therapy</li>
              <li>Facial Treatments</li>
              <li>Hydrotherapy</li>
            </ul>
          </div>
          <div className="spa-footer-column">
            <h4>Contact</h4>
            <ul>
              <li>📞 +91 98765 43210</li>
              <li>📧 info@serenityspa.com</li>
              <li>📍 123 Wellness Street, Mumbai, India</li>
            </ul>
          </div>
          <div className="spa-footer-column">
            <h4>Follow Us</h4>
            <ul>
              <li>Instagram</li>
              <li>Facebook</li>
              <li>Twitter</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="spa-footer-bottom">
          <p>© 2025 Serenity Spa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default SpaFooter;
