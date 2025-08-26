import React, { useState } from "react";
import "./Booking.css";

const Booking = () => {
  const [formData, setFormData] = useState({
    bookingType: "Room",
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 1,
    specialRequest: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Submitted:", formData);
    alert("Booking submitted successfully!");
    // Here you can call an API or backend service
  };

  return (
    <div className="booking-container">
      <h2>📅 Book Your Room or Spa</h2>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Booking Type:
          <select
            name="bookingType"
            value={formData.bookingType}
            onChange={handleChange}
          >
            <option value="Room">Room</option>
            <option value="Spa">Spa</option>
          </select>
        </label>

        <label>
          Full Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
          />
        </label>

        <label>
          Phone Number:
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Your Phone Number"
            required
          />
        </label>

        <label>
          Date:
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Time:
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />
        </label>

        {formData.bookingType === "Room" && (
          <label>
            Number of Guests:
            <input
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              min="1"
              max="10"
              required
            />
          </label>
        )}

        <label>
          Special Requests:
          <textarea
            name="specialRequest"
            value={formData.specialRequest}
            onChange={handleChange}
            placeholder="Any special requests?"
          />
        </label>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default Booking;
