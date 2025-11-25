import { Link } from "react-router-dom";
import "./Navigation.css";

function Navigation() {
  return (
    <nav className="navigation">
      <ul className="nav-list">
        <li className="nav-item"><Link to="/Home">🏠 Home</Link></li>
        <li className="nav-item"><Link to="/Menu">📋 Menu</Link></li>
        <li className="nav-item"><Link to="/menu-items">🛒 Take Out</Link></li>
        <li className="nav-item"><Link to="/Reservations">📅 Reservations</Link></li>
        <li className="nav-item"><Link to="/Delivery">🚚 Delivery</Link></li>
        <li className="nav-item"><Link to="/Contact_Us">☎ Contact Us</Link></li>
      </ul>
    </nav>
  );
}

export default Navigation;
