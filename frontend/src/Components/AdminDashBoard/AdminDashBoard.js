import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./AdminDashBoard.css";

function AdminDashBoard() {
  const navigate = useNavigate();
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);

  // Check if admin is logged in
  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");
    if (!token) navigate("/Admin-Login"); // redirect if not logged in
  }, [navigate]);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Logout
  const handleLogout = () => {
    sessionStorage.removeItem("adminToken");
    navigate("/Admin-Login");
  };

  return (
    <div className={`dashboard ${darkMode ? "dark" : ""}`}>
      {/* Dark Mode Toggle */}
      <button className="dark-mode-toggle" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Logout Button */}
      <button className="logout-btn" onClick={handleLogout}>
        🔒 Logout
      </button>

      {/* Calendar */}
      <div className="calendar-box-fixed">
        <Calendar onChange={setDate} value={date} />
      </div>

      {/* Dashboard Buttons */}
      <div className="menu-buttons">
        <h1 className="title">Admin Dashboard</h1>
        <div className="buttons-grid">
          <Link to="/menu-management" state={{ viaAdmin: true }} className="btn menu">Menu Management</Link>
          <Link to="/inventory-management" state={{ viaAdmin: true }} className="btn inventory">Inventory Management</Link>
          <Link to="/order-management" state={{ viaAdmin: true }} className="btn order">Order Management</Link>
          <Link to="/user-management" state={{ viaAdmin: true }} className="btn user">User Management</Link>
          <Link to="/table-management" state={{ viaAdmin: true }} className="btn table">Table Reservation</Link>
          <Link to="/delivery-management" state={{ viaAdmin: true }} className="btn delivery">Delivery Management</Link>
          <Link to="/inquiry-management" state={{ viaAdmin: true }} className="btn inquiry">Inquiry Management</Link>
          <Link to="/feedback-management" state={{ viaAdmin: true }} className="btn feedback">Feedback Management</Link>
          {/* <Link to="/payment-management" state={{ viaAdmin: true }} className="btn payment">Online Payment Management</Link> */}
        </div>
      </div>
 
      {/* Time & Date */}
      <div className="time-date-box">
        <p className="time">{time.toLocaleTimeString()}</p>
        <p className="date">
          {time.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
    </div>
  );
}

export default AdminDashBoard;
