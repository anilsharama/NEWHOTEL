import React from "react";
import "./about.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <div className="about-text">
          <h2>About Us</h2>
          <p>
            Welcome to <strong>HOTEL</strong>, where luxury meets comfort. 
            We are committed to delivering world-class hospitality, 
            elegant rooms, and unforgettable dining experiences.
          </p>
          <p>
            Our hotel blends modern design with traditional charm, 
            ensuring every guest feels at home. Whether you’re here 
            for business or leisure, we make every stay special.
          </p>
        </div>
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945" 
            alt="Hotel interior"
          />
        </div>
      </div>
    </section>
  );
}

export default About;
