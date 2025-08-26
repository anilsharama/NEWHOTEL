import React from "react";
import { useNavigate } from "react-router-dom";
import "./Spa.css";

const SpaAbout = () => {
  const navigate = useNavigate();

  return (
    <section className="spa-about-section">
      {/* Left Side Text */}
      <div className="spa-about-text">
        <h2>💆‍♀️ About Our Spa</h2>
        <p>
          Welcome to <strong>Serenity Spa</strong> — your sanctuary for relaxation and
          rejuvenation. Our expert therapists combine traditional techniques with
          modern therapies to provide a truly holistic experience.
        </p>

        <ul>
          <li>🌿 Full-body massages & aromatherapy</li>
          <li>💧 Sauna & steam rooms</li>
          <li>🌸 Facials & skin treatments</li>
          <li>🧘‍♀️ Yoga & meditation sessions</li>
          <li>⏰ Open daily: 9 AM – 9 PM</li>
        </ul>

        <button className="spa-about-btn" onClick={() => navigate("/login")}>
          Book a Session
        </button>
      </div>

      {/* Right Side Image */}
      <div className="spa-about-image">
        <img src="/images/Spa.jpg" alt="Luxury Spa" />
      </div>
    </section>
  );
};

export default SpaAbout;
