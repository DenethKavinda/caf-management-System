import Navigation from "../Navigation/Navigation";
import "./ContactUs.css";
import { Link } from "react-router-dom";

// Icons
import { FaWhatsapp, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaRegEnvelope, FaBookOpen, FaPenFancy } from "react-icons/fa";

function ContactUs() {
  return (
    <div className="contact-container">
      <Navigation />

      <div className="contact-hero">
        <h1 className="fade-in">📞 Contact Us</h1>
        <p className="slide-up">
          We’d love to hear from you! Reach out for any inquiries, feedback, or reservations.
        </p>
      </div>

      <div className="contact-details">
        <h2>Our Café</h2>
        <p>123 Café Street, Colombo, Sri Lanka</p>
        <p>Email: contact@ourcafe.com</p>
        <p>Phone: +94 77 123 4567</p>
      </div>

      <div className="social-links">
        <h3>Connect with us</h3>
        <div className="icons">
          <a href="https://wa.me/94771234567" target="_blank" rel="noopener noreferrer" className="icon whatsapp">
            <FaWhatsapp />
          </a>
          <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="icon facebook">
            <FaFacebook />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="icon instagram">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer" className="icon linkedin">
            <FaLinkedin />
          </a>
        </div>
      </div>

      {/* New Action Icons with React Router Links */}
      <div className="action-links">
        <h3>Quick Actions</h3>
        <div className="action-icons">
          <Link to="/Reservations" className="action-icon reservation">
            <FaBookOpen />
            <span>Reservation</span>
          </Link>
          <Link to="/inquiry" className="action-icon inquiry">
            <FaRegEnvelope />
            <span>Inquiry</span>
          </Link>
          <Link to="/feedback" className="action-icon feedback">
            <FaPenFancy />
            <span>Feedback</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ContactUs;
