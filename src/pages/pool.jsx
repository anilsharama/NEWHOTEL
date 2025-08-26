import React from "react";
import { useNavigate } from "react-router-dom";
import "./Pool.css";

const Pool = () => {
  const navigate = useNavigate();

  return (
    <div className="pool-page" id="Pool">
      {/* Page Title */}
      <h1 className="pool-title">🏊‍♀️ Swimming Pool</h1>

      {/* Pool Section */}
      <div className="pool-container">
        {/* Image Section */}
        <div className="pool-image-wrapper">
          <img
            src="/images/pool.jpg"
            alt="Luxury Swimming Pool"
            className="pool-image"
          />
        </div>

        {/* Details Section */}
        <div className="pool-details">
          <h2>Relax & Refresh</h2>
          <p>
            Dive into our luxurious swimming pool with crystal clear water,
            comfortable sunbeds, and relaxing poolside service. Whether you’re
            looking for a morning swim or an evening dip under the stars, our
            pool is the perfect retreat for guests.
          </p>

          <ul>
            <li>🌞 Open daily from 6 AM to 10 PM</li>
            <li>🍹 Poolside bar & refreshments</li>
            <li>🛟 Lifeguard on duty</li>
            <li>🛏️ Loungers & shaded cabanas</li>
          </ul>

          <button
            className="book-btn"
            onClick={() => navigate("/login")}
          >
            BOOK POOL ACCESS
          </button>
        </div>
      </div>
    </div>
  );
};

export default Pool;
