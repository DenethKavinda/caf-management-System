import React, { useState } from "react";
import Navigation from "../Navigation/Navigation";
import { submitFeedback } from "../../api/feedbackApi";
import "./Feedback.css";

function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    rating: 0,
    comments: "",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStarClick = (star) => {
    setFormData({ ...formData, rating: star });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitFeedback(formData);
      setShowPopup(true);
      setFormData({ name: "", email: "", rating: 0, comments: "" });
      setTimeout(() => setShowPopup(false), 3000);
    } catch (err) {
      alert("Error submitting feedback!");
    }
  };

  return (
    <div className="feedback-container">
      <Navigation />

      <div className="feedback-form-container">
        <h1 className="fade-in">📝 Give Your Feedback</h1>
        <form className="feedback-form slide-up" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Rating</label>
          <div className="star-rating">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={star <= formData.rating ? "filled" : ""}
                onClick={() => handleStarClick(star)}
              >
                ⭐
              </span>
            ))}
          </div>

          <label>Comments</label>
          <textarea
            name="comments"
            value={formData.comments}
            onChange={handleChange}
            rows="5"
            required
          />

          <button type="submit">Submit Feedback</button>
        </form>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-content">
            <h2>✅ Thank You!</h2>
            <p>We’ve received your feedback. 🙌</p>
            <p>Your opinion helps us improve. ☕✨</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Feedback;
