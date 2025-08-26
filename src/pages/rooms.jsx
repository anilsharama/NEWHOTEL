import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  
import './room.css';

const RoomCard = ({ title, details, image, isExpanded, onToggle, onLogin }) => {
    return (
        <div className="room-card" id="Room">
            <img src={image} alt={title} className="room-image" />
            <h3>{title}</h3>
            <ul>
                {details.map((detail, index) => (
                    <li key={index}>{detail}</li>
                ))}
            </ul>

            {/* Extra details section */}
            {isExpanded && (
                <div className="extra-details">
                    <p>
                        This {title} offers premium comfort with modern
                        amenities. Perfect for guests looking for
                        relaxation and convenience during their stay.
                    </p>
                </div>
            )}

            {/* Buttons container */}
            <div className="button-group">
                <button className="learn-more" onClick={onToggle}>
                    {isExpanded ? "Show Less" : "Learn More"}
                </button>
                <button className="login-btn" onClick={onLogin}>
                    BOOKING
                </button>
            </div>
        </div>
    );
};

const Room = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);
    const navigate = useNavigate(); 

    const rooms = [
         {
            title: "Standard Room",
            details: [
                "Garden Views",
                "30-35 sqm",
                "Rainshower and bath",
                "Low floor",
                "Queen Bed"
            ],
            image: "/images/Room.jpg"
        }, {
            title: "Standard Room",
            details: [
                "Garden Views",
                "30-35 sqm",
                "Rainshower and bath",
                "Low floor",
                "Queen Bed"
            ],
            image: "/images/Room1.jpg"
        }, {
            title: "Standard Room",
            details: [
                "Garden Views",
                "30-35 sqm",
                "Rainshower and bath",
                "Low floor",
                "Queen Bed"
            ],
            image: "/images/Room2.jpg"
        }, {
            title: "Standard Room",
            details: [
                "Garden Views",
                "30-35 sqm",
                "Rainshower and bath",
                "Low floor",
                "Queen Bed"
            ],
            image: "/images/Room4.jpg"
        
        },
     
    ];

    const handleToggle = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    const handleLogin = () => {
        // ✅ Always go to Login page
        navigate("/login");
    };

    return (
        <div className="app">
            <h1>Rooms & Suites</h1>
            <div className="room-container">
                {rooms.map((room, index) => (
                    <RoomCard
                        key={index}
                        title={room.title}
                        details={room.details}
                        image={room.image}
                        isExpanded={expandedIndex === index}
                        onToggle={() => handleToggle(index)}
                        onLogin={handleLogin}  // ✅ Goes to login
                    />
                ))}
            </div>
        </div>
    );
};

export default Room;
