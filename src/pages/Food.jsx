import React from "react";
import { useNavigate } from "react-router-dom";
import "./Food.css";

const Food = () => {
const navigate = useNavigate();

    
  return (
    <div className="food-page" id ="Food">
      {/* Page Title */}
      <h1 className="food-title">🍽️ Our Restaurant & Dining</h1>

      {/* Food Section */}
      <div className="food-container">
        <div className="food-image-wrapper">
          <img
            src="/images/Food.jpg"
            alt="Delicious Food"
            className="food-image"
          />
        </div>

        <div className="food-details">
          <h2>Delight in Every Bite</h2>
          <p>
            Experience world-class dining with a variety of cuisines crafted by
            our expert chefs. From authentic local flavors to international
            gourmet dishes, we serve meals that satisfy every palate.
          </p>

          <ul>
            <li>🍛 Indian, Chinese & Continental cuisines</li>
            <li>🥗 Healthy & vegetarian options available</li>
            <li>🍷 Exclusive wine & cocktail collection</li>
            <li>⏰ Open daily: Breakfast, Lunch & Dinner</li>
          </ul>

          <button className="book-btn"
            onClick={() => navigate("/login")}>
            BOOK A TABLE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Food;
