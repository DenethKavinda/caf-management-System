import { Link, useNavigate } from "react-router-dom";
import "./Login.css";
import HomeImage from "../../assets/Home.jpg";
import axios from "axios";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/login", formData);
      setPopup({ show: true, message: res.data.message || "Login Successful!", type: "success" });

      setTimeout(() => {
        setPopup({ show: false, message: "", type: "" });
        navigate("/Home");
      }, 1500);
    } catch (err) {
      setPopup({
        show: true,
        message: err.response?.data?.message || "Invalid email or password!",
        type: "error",
      });

      setTimeout(() => {
        setPopup({ show: false, message: "", type: "" });
      }, 2000);
    }
  };

  return (
    <div className="login-page-bg" style={{ backgroundImage: `url(${HomeImage})` }}>
      {popup.show && (
        <div className={`popup-message ${popup.type}`}>
          <p>{popup.message}</p>
        </div>
      )}

      <div className="login-card">
        <h1 className="login-title">User Login</h1>
        <form className="login-form-fields" onSubmit={handleSubmit}>
          <label className="login-label">Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="login-input"
            value={formData.email}
            onChange={handleChange}
          />

          <label className="login-label">Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            required
            className="login-input"
            value={formData.password}
            onChange={handleChange}
          />

          <button type="submit" className="login-btn">Login</button>
        </form>

        <div className="login-links">
          <Link to="/forgot-password" className="login-forgot">Forgot Password?</Link>
          <p>
            Don’t have an account?{" "}
            <Link to="/Sign_Up" className="login-signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
