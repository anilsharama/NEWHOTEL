import React, { useState } from "react";
 import axios from 'axios';
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    text: "",
  });

  const [status, setStatus] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/contact", formData);

      setStatus("✅ Message sent successfully!");
      console.log(res.data);
    } catch (err) {
      setStatus("❌ Failed to send message. Try again.");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial, sans-serif" }} id="contact">
      <h1 style={{ textAlign: "center", fontSize: "36px", marginBottom: "10px", color: "#ebe7e7ff" }}>
        Contact Us
      </h1>

      <p style={{ textAlign: "center", marginBottom: "20px", color: "#eae7e7ff" }}>
        We'd love to hear from you! Fill out the form below or reach us directly.
      </p>

      {/* Contact Form */}
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <form
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              fontSize: "16px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              fontSize: "16px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <textarea
            name="text"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              fontSize: "16px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: "#007bff",
              color: "white",
              padding: "12px",
              fontSize: "16px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Send Message
          </button>
        </form>
        {status && <p style={{ marginTop: "10px", color: "yellow" }}>{status}</p>}
      </div>

      {/* Contact Info */}
      <div style={{ marginTop: "20px", textAlign: "center", color: "#ebe7e7ff" }}>
        <p>📍 Address: 123 Business Street, Your City</p>
        <p>📞 Phone: +91 98765 43210</p>
        <p>📧 Email: contact@yourcompany.com</p>
      </div>
    </div>
  );
}

export default Contact;
