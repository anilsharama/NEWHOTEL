import React from "react";
import { useNavigate } from "react-router-dom";
import "./spa2.css";

const servicesList = [
  {
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa1.jpg",
  },
  {
    id: 2,
    title: "Hot Stone Therapy",
    desc: "Soothe your muscles with heated stones.",
    details: "A 75-minute therapy with warm stones placed on key points for deep relaxation. Price: 2000 Rs",
    image: "/images/Spa2.jpg",
  },
  {
    id: 3,
    title: "Swedish Massage",
    desc: "Classic massage for circulation & stress relief.",
    details: "A 60-minute Swedish massage to improve blood flow and reduce tension. Price: 1800 Rs",
    image: "/images/Spa3.jpg",
  },
  {
    id: 4,
    title: "Facial & Skin Care",
    desc: "Glow with our natural facial treatments.",
    details: "45-minute facial with organic products to refresh your skin. Price: 1200 Rs",
    image: "/images/Spa4.jpg",
  },
  {
    id: 5,
    title: "Yoga & Meditation",
    desc: "Balance mind, body, and spirit.",
    details: "1-hour guided yoga & meditation session for inner peace. Price: 1000 Rs",
    image: "/images/Spa5.jpg",
  },
  {
    id: 6,
    title: "Luxury Spa Ritual",
    desc: "Indulge in a full-body luxury spa ritual.",
    details: "2-hour spa ritual including massage, scrub, and aromatherapy. Price: 3500 Rs",
    image: "/images/Spa.jpg",
  },
];

const Spa2 = () => {
  const navigate = useNavigate();

  return (
    <div className="spa-container">
      <header className="spa-header">
        <h1>🌿 Spa & Wellness</h1>
        <p>Hover on a service card to flip and see details</p>
      </header>

      <section className="spa-grid">
        {servicesList.map((service) => (
          <div key={service.id} className="spa-card">
            <div className="spa-card-inner">
              {/* Front */}
              <div className="spa-card-front">
                <div className="spa-image-wrapper">
                  <img src={service.image} alt={service.title} className="spa-image" />
                </div>
                <div className="spa-content">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </div>

              {/* Back */}
              <div className="spa-card-back">
                <h3>{service.title}</h3>
                <p>{service.details}</p>
                <button className="spa-btn" onClick={() => navigate("/Login")}>
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <footer className="spa-footer">
        ✨ Choose your relaxation journey & book instantly!
      </footer>
    </div>
  );
};

export default Spa2;
