import { Link } from "react-router-dom";
import "./SignUp.css";
import HomeImage from "../../assets/Home.jpg";
import axios from "axios";
import { useState } from "react";

function SignUp() {
  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    password: "",
  });

  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/signup", formData);
      setPopupMessage(res.data.message || "Sign up successful!");
      setShowPopup(true);
      setFormData({ email: "", mobile: "", password: "" });

      // Hide popup after 3 seconds
      setTimeout(() => setShowPopup(false), 3000);
    } catch (err) {
      setPopupMessage(err.response?.data?.message || "Signup failed");
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
    }
  };

  return (
    <div
      className="signup-container"
      style={{ backgroundImage: `url(${HomeImage})` }}
    >
      <div className="signup-box">
        <h1 className="signup-title">Create Account</h1>
        <form className="signup-form" onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label>Mobile Number</label>
          <input
            type="tel"
            name="mobile"
            placeholder="Enter your mobile number"
            pattern="[0-9]{10}"
            required
            value={formData.mobile}
            onChange={handleChange}
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit" className="btn-primary">
            Sign Up
          </button>
        </form>

        <div className="signup-links">
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>

        <div className="admin-login">
          <Link to="/admin-login">
            <button className="btn-admin">Admin Login</button>
          </Link>
        </div>

        <div className="other-login">
          <Link to="/other-login">
            <button className="btn-other">Other Login</button>
          </Link>
        </div>
      </div>

      {/* ✅ Popup Message */}
      {showPopup && (
        <div className="popup-overlay">
          <div className={`popup-box ${popupMessage.includes("failed") ? "error" : "success"}`}>
            <p>{popupMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default SignUp;
