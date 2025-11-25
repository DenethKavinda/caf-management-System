import { Link, useNavigate } from "react-router-dom";
import "./Fogot_Password.css";
import HomeImage from "../../assets/Home.jpg";
import axios from "axios";
import { useState } from "react";

function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // Step 1: verify email+mobile, Step 2: reset password
  const [formData, setFormData] = useState({
    email: "",
    mobile: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Step 1: Verify user
  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/users/verify", {
        email: formData.email,
        mobile: formData.mobile,
      });

      setPopup({ show: true, message: res.data.message, type: "success" });
      setTimeout(() => {
        setPopup({ show: false, message: "", type: "" });
        setStep(2);
      }, 1000);
    } catch (err) {
      setPopup({
        show: true,
        message: err.response?.data?.message || "Wrong email or mobile number",
        type: "error",
      });
      setTimeout(() => setPopup({ show: false, message: "", type: "" }), 2000);
    }
  };

  // Step 2: Reset password
  const handleReset = async (e) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      setPopup({
        show: true,
        message: "Passwords do not match",
        type: "error",
      });
      setTimeout(() => setPopup({ show: false, message: "", type: "" }), 2000);
      return;
    }

    try {
      const res = await axios.put("http://localhost:5000/api/users/reset-password", {
        email: formData.email,
        newPassword: formData.newPassword,
      });

      setPopup({ show: true, message: res.data.message, type: "success" });
      setTimeout(() => {
        setPopup({ show: false, message: "", type: "" });
        navigate("/Login");
      }, 1500);
    } catch (err) {
      setPopup({
        show: true,
        message: err.response?.data?.message || "Error resetting password",
        type: "error",
      });
      setTimeout(() => setPopup({ show: false, message: "", type: "" }), 2000);
    }
  };

  return (
    <div
      className="forgot-password-page"
      style={{ backgroundImage: `url(${HomeImage})` }}
    >
      {popup.show && (
        <div className={`popup-message ${popup.type}`}>
          <p>{popup.message}</p>
        </div>
      )}

      <div className="forgot-password-box">
        <h1>Forgot Password</h1>

        {step === 1 && (
          <form className="forgot-password-form" onSubmit={handleVerify}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={handleChange}
            />

            <label>Mobile Number:</label>
            <input
              type="tel"
              name="mobile"
              placeholder="Enter your mobile number"
              pattern="[0-9]{10}"
              required
              value={formData.mobile}
              onChange={handleChange}
            />

            <button type="submit" className="btn-primary">
              Reset Password
            </button>
          </form>
        )}

        {step === 2 && (
          <form className="forgot-password-form" onSubmit={handleReset}>
            <label>New Password:</label>
            <input
              type="password"
              name="newPassword"
              placeholder="Enter new password"
              required
              value={formData.newPassword}
              onChange={handleChange}
            />

            <label>Confirm Password:</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter new password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
            />

            <button type="submit" className="btn-primary">
              OK
            </button>
          </form>
        )}

        <div className="back-login-link">
          <p>
            Remembered your password? <Link to="/Login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
