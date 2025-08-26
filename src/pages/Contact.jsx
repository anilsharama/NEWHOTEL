import React, { useState } from "react";
import axios from "axios";
import "./contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/contact", formData);
      setStatus("✅ Message sent successfully!");
      console.log(res.data);
      setFormData({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus("❌ Failed to send message. Try again.");
      console.error(err);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you! Fill out the form below or reach us directly.</p>

        <div className="contact-content">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button type="submit">Send Message</button>
            {status && <p className="form-status">{status}</p>}
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <p>📍 Address: 123 Business Street, Your City</p>
            <p>📞 Phone: +91 98765 43210</p>
            <p>📧 Email: contact@yourcompany.com</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
