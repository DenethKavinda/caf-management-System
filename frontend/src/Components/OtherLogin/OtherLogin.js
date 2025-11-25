import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OtherLogin.css";
import HomeImage from "../../assets/Home.jpg";

function OtherLogin() {
  const [selectedSystem, setSelectedSystem] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null); // new state
  const [messageType, setMessageType] = useState("success"); // "success" or "error"
  const navigate = useNavigate();

  const systems = [
    { value: "menu", label: "🍽️ Menu Management" },
    { value: "inventory", label: "📦 Inventory Management" },
    { value: "order", label: "🛒 Order Management" },
    { value: "user", label: "👤 User Management" },
    { value: "table", label: "🍴 Table Reservation" },
    { value: "delivery", label: "🚚 Delivery Management" },
    { value: "inquiry", label: "❓ Inquiry Management" },
    { value: "feedback", label: "💬 Feedback Management" },
    { value: "payment", label: "💳 Online Payment Management" },
  ];

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!selectedSystem) {
      setMessageType("error");
      return setMessage("❌ Please select a system.");
    }

    try {
      const response = await fetch(`http://localhost:5000/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ system: selectedSystem, username, password }),
      });

      const data = await response.json();
      if (data.success) {
        sessionStorage.setItem(`${selectedSystem}Token`, data.token);
        setMessageType("success");
        setMessage("✅ Login Successful!");
        setTimeout(() => {
          setMessage(null); // hide message after 2s
          navigate(`/${selectedSystem}-management`);
        }, 2000);
      } else {
        setMessageType("error");
        setMessage("❌ " + data.message);
        setTimeout(() => setMessage(null), 3000);
      }
    } catch (err) {
      console.error(err);
      setMessageType("error");
      setMessage("⚠️ Something went wrong, please try again.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div
      className="other-login-container"
      style={{ backgroundImage: `url(${HomeImage})` }}
    >
      <div className="overlay"></div>

      <div className="login-popup">
        <h1 className="popup-title">Other Login</h1>
        <p className="popup-subtitle">🔑 Select your management system and log in</p>

        <div className="dropdown-container">
          <label>Select a Management System:</label>
          <select
            value={selectedSystem}
            onChange={(e) => setSelectedSystem(e.target.value)}
          >
            <option value="">-- Select --</option>
            {systems.map((sys) => (
              <option key={sys.value} value={sys.value}>
                {sys.label}
              </option>
            ))}
          </select>
        </div>

        {selectedSystem && (
          <form className="login-form" onSubmit={handleLogin}>
            <h2>{systems.find((sys) => sys.value === selectedSystem)?.label}</h2>
            <p>🔐 Enter your username and password</p>

            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>
        )}

        {/* Message popup */}
        {message && (
          <div className={`login-message ${messageType}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

export default OtherLogin;
