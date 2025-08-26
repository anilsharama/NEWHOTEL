import React from "react";
import {
  BedDouble,
  Utensils,
  Waves,
  Dumbbell,
  Sparkles,
  Wifi,
} from "lucide-react";
import "./services.css";

const services = [
  {
    title: "Luxury Rooms",
    desc: "Spacious, elegant rooms with modern amenities and city or sea views.",
    icon: BedDouble,
    image: "/images/Room.jpg",
  },
  {
    title: "Fine Dining",
    desc: "Multi-cuisine restaurant with world-class chefs serving fresh delicacies.",
    icon: Utensils,
    image: "/images/Food.jpg",
  },
  {
    title: "Swimming Pool",
    desc: "Infinity pool with relaxing lounges and poolside service.",
    icon: Waves,
    image: "/images/pool.jpg",
  },
  {
    title: "Fitness Center",
    desc: "State-of-the-art gym with trainers and 24/7 access.",
    icon: Dumbbell,
    image: "/images/Gym.jpg",
  },
  {
    title: "Spa & Wellness",
    desc: "Rejuvenating spa therapies and wellness treatments for relaxation.",
    icon: Sparkles,
    image: "/images/Spa.jpg",
  },
  {
    title: "Free Wi-Fi",
    desc: "High-speed internet available throughout the hotel.",
    icon: Wifi,
    image: "/images/Wifi.jpg",
  },
];

function Services() {
  return (
    <div className="services-container" id="Servic">
      <h1 className="services-title">Our Services</h1>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-image-wrapper">
              <img
                src={service.image}
                alt={service.title}
                className="service-image"
              />
            </div>
            <div className="service-content">
              <service.icon className="service-icon" />
              <h2>{service.title}</h2>
              <p>{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
