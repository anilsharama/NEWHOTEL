import React from "react";
import { useNavigate } from "react-router-dom";
// import "./Spa2.css";

const servicesList = [
  {
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa1.jpg",
  },{
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa2.jpg",
  },{
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa3.jpg",
  },{
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa4.jpg",
  },{
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa5.jpg",
  },{
    id: 1,
    title: "Aromatherapy Massage",
    desc: "Relax and rejuvenate with our signature essential oil massage.",
    details: "A 60-minute massage using essential oils to relax muscles and calm your mind. Price: 1500 Rs",
    image: "/images/Spa.jpg",
  },

];

const Spa2 = () => {
  const navigate = useNavigate();

  return (
    <div className="spa-container">
      <header className="spa-header">
        <h1>🌿 Spa & Wellness</h1>
        <p>Hover on a service to flip the card and see details!</p>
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
                <p>{service.details}</p>
                <button className="spa-btn" onClick={() => navigate("/Login")}>Book Now</button>
              </div>
            </div>
          </div>
        ))}
      </section>

      <footer className="spa-footer">
        Hover over each service card to see full details and booking option.
      </footer>
    </div>
  );
};

export default Spa2;
