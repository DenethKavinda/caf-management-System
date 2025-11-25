import React, { useState, useEffect } from 'react';
import Navigation from '../Navigation/Navigation';
import './Home.css';
import HomeImage from '../../assets/Home.jpg';

// Optional small icons for features
import CoffeeIcon from '../../assets/icons/coffee1.jpg';
import DessertIcon from '../../assets/icons/dessert.jpg';
import AmbianceIcon from '../../assets/icons/ambiance.jpg';

function Home() {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer); // cleanup
  }, []);

  // Format date and time
  const formattedDate = dateTime.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const formattedTime = dateTime.toLocaleTimeString('en-GB');

  return (
    <div className="home-container" style={{ backgroundImage: `url(${HomeImage})` }}>
      <Navigation />
      
      {/* Hero Section */}
      <div className="home-hero">
        <h1 className="fade-in">Welcome to Our Café</h1>
        <p className="slide-up">Delicious food, fresh drinks, and cozy atmosphere.</p>
        
        {/* Real-time Date and Time */}
        <p className="date-time">{formattedDate} | {formattedTime}</p>

        <div className="home-buttons">
          <a href="/Menu" className="cta-button">View Menu</a>
          <a href="/Reservations" className="cta-button">Book a Table</a>
        </div>
      </div>

      {/* Features Section */}
      <div className="home-features">
        <div className="feature-card fade-up" style={{ animationDelay: "0.5s" }}>
          <img src={CoffeeIcon} alt="Fresh Coffee" />
          <h3>Fresh Coffee</h3>
          <p>Premium coffee brewed fresh daily.</p>
        </div>
        <div className="feature-card fade-up" style={{ animationDelay: "1s" }}>
          <img src={DessertIcon} alt="Delicious Desserts" />
          <h3>Delicious Desserts</h3>
          <p>Sweet treats to delight your taste buds.</p>
        </div>
        <div className="feature-card fade-up" style={{ animationDelay: "1.5s" }}>
          <img src={AmbianceIcon} alt="Cozy Ambiance" />
          <h3>Cozy Ambiance</h3>
          <p>Relax and enjoy in a warm, welcoming space.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
