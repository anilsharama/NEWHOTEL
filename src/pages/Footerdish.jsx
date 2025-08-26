import React from "react";
import "./Footerdish.css";

function Footerdish() {
  return (
    <footer className="food-footer">
      <div className="footer-content">
        {/* About Section */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We serve the finest dishes crafted by our expert chefs. Quality
            and taste are our top priorities.
          </p>
        </div>

        {/* Contact Section */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>Email: info@foodheaven.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Address: 123 Food Street, Culinary City</p>
        </div>

        {/* Social Media Section */}
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#"><img src="/images/facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="/images/instagram.png" alt="Instagram" /></a>
            <a href="#"><img src="/images/twitter.png" alt="Twitter" /></a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>© 2025 Food Heaven. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footerdish;
