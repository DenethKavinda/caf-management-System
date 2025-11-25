import React, { useState } from "react";
import Navigation from "../Navigation/Navigation";
import { submitInquiry } from "../../api/inquiryApi"; // ✅ import API

import "./Inquiry.css";

function Inquiry() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitInquiry(formData); // ✅ call API
      setShowPopup(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setShowPopup(false), 3000);
    } catch (err) {
      alert("Server error. Try again later.");
    }
  };

  return (
    <div className="inquiry-container">
      <Navigation />
      <div className="inquiry-form-container">
        <h1 className="fade-in">📝 Submit Your Inquiry</h1>
        <form className="inquiry-form slide-up" onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          <label>Subject</label>
          <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
          <label>Message</label>
          <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required />
          <button type="submit">Submit Inquiry</button>
        </form>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>✅ Thank You!</h2>
            <p>We’ve received your inquiry successfully. 🙌</p>
            <p>We will get back to you shortly. ☕✨</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inquiry;
