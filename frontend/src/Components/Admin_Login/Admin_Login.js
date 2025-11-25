import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Admin_Login.css";
import HomeImage from "../../assets/Home.jpg";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        // ✅ Store token in sessionStorage for session-based logout
        sessionStorage.setItem("adminToken", data.token);

        setShowPopup(true);

        setTimeout(() => {
          navigate("/admin-dashboard");
        }, 1500);
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error. Try again later.");
    }
  };

  return (
    <div
      className="admin-login-container"
      style={{ backgroundImage: `url(${HomeImage})` }}
    >
      <div className="admin-login-box">
        <h1 className="admin-login-title">Admin Login</h1>
        <form className="admin-login-form" onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-primary">
            Login
          </button>
        </form>

        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-box">
              <h2>✅ Login Successful! Redirecting...</h2>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminLogin;
