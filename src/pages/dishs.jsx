// App.js
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from "react-router-dom";
// import "./Dishs.css";

// Food Data
const dishes = [
  { id: 1, title: "Truffle Mushroom Pasta", desc: "Creamy pasta tossed with wild mushrooms and shaved truffle.", image: "/images/food1.jpg", details: "Served with parmesan, truffle oil drizzle, and handmade pasta. Price:1200 Rs" },
  { id: 2, title: "Charred Salmon Bowl", desc: "Citrus glazed salmon with quinoa and seasonal greens.", image: "/images/food2.jpg", details: "Includes roasted veggies, sesame seeds, and a light lemon dressing.   Price:1800 Rs" },
  { id: 3, title: "Berry Cheesecake", desc: "Silky cheesecake topped with fresh berries and compote.", image: "/images/food3.jpg", details: "Rich cream cheese base with buttery biscuit crust." },
  { id: 4, title: "Classic Margherita Pizza", desc: "Wood-fired pizza with fresh mozzarella, basil, and tomato sauce.", image: "/images/food4.jpg", details: "Baked in a stone oven with organic San Marzano tomatoes.Price:1000 Rs" },
  { id: 5, title: "Caesar Salad", desc: "Crisp romaine lettuce, parmesan, and garlic croutons tossed in Caesar dressing.", image: "/images/food5.jpg", details: "Made with anchovy-garlic dressing and house-made croutons.Price:800 Rs" },
  { id: 6, title: "Chocolate Lava Cake", desc: "Warm chocolate cake with a gooey molten center, served with vanilla ice cream.", image: "/images/food6.jpg", details: "Premium Belgian chocolate used for rich flavor.Price:1200 Rs" },
  { id: 7, title: "Sushi Platter", desc: "Assorted fresh nigiri and sushi rolls with wasabi and pickled ginger.", image: "/images/food7.jpg", details: "Includes salmon, tuna, prawn, and California rolls.Price:1200 Rs" },
  { id: 8, title: "Grilled Chicken Tacos", desc: "Spicy grilled chicken with avocado, lime crema, and cilantro.", image: "/images/food8.jpg", details: "Served on soft corn tortillas with house salsa.Price:1200 Rs" },
  { id: 9, title: "Pancake Stack", desc: "Fluffy pancakes with maple syrup, butter, and seasonal fruits.", image: "/images/Food.jpg", details: "Made with organic flour and free-range eggs.Price:1200 Rs" },
];

function FoodPag() {
    const navigate = useNavigate();

  // State to track which dish is expanded
  const [expandedId, setExpandedId] = useState(null);

  const toggleDetails = (id) => {
    // If clicked again, collapse
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="food-container">
      <div className="food-wrapper">
        <header className="food-header">
          <h1>Our Signature Plates</h1>
          <p>Explore a wide variety of chef specials — expand each card for more info.</p>
        </header>

        <section className="food-grid">
          {dishes.map((dish) => (
            <article key={dish.id} className="food-card">
              <div className="food-card-inner">
                <div className="food-image-wrapper">
                  <img src={dish.image} alt={dish.title} className="food-image" loading="lazy" />
                  <div className="food-image-overlay"></div>
                </div>

                <div className="food-content">
                  <h3>{dish.title}</h3>
                  <p>{dish.desc}</p>

                  {/* Expanded details */}
                  {expandedId === dish.id && (
                    <div className="dish-expanded">
                      <p>{dish.details}</p>
                      <button className="btn-order" onClick={() => navigate('/Login')}>Order Now</button>
                    </div>
                  )}

                  <div className="food-buttons">
                    <button className="btn-details" onClick={() => toggleDetails(dish.id)}>
                      {expandedId === dish.id ? "Hide Details" : "Details"}
                    </button>
                  </div>
                </div>

                <div className="food-glow"></div>
              </div>
            </article>
          ))}
        </section>

        <footer className="food-footer">
          Click "Details" to expand each dish on the same card.
        </footer>
      </div>
    </div>
  );
}

export default FoodPag;
