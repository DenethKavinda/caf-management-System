import React, { useState, useEffect } from "react";
import Navigation from "../Navigation/Navigation";
import "./Menu.css";
import axios from "axios";
import backgroundImage from "../../assets/Home.jpg"; // ✅ import background image

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/menu");
        setMenuItems(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMenuItems();
  }, []);

  // Get unique categories
  const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

  // Filter and sort items
  const filteredItems = menuItems
    .filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter((item) =>
      selectedCategory === "All" ? true : item.category === selectedCategory
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "priceAsc") return a.price - b.price;
      if (sortBy === "priceDesc") return b.price - a.price;
      return 0;
    });

  // Group items by category
  const groupedItems = {};
  filteredItems.forEach((item) => {
    if (!groupedItems[item.category]) groupedItems[item.category] = [];
    groupedItems[item.category].push(item);
  });

  return (
    <div
      className="menu-container"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <Navigation />

      {/* Toolbox */}
      <div className="menu-toolbox">
        <input
          type="text"
          placeholder="🔍 Search menu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, idx) => (
            <option key={idx} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort by Name</option>
          <option value="priceAsc">Price: Low to High</option>
          <option value="priceDesc">Price: High to Low</option>
        </select>
      </div>

      <div className="menu-content">
        <h1>Our Menu</h1>
        {Object.keys(groupedItems).map((category, idx) => (
          <div key={idx} className="menu-category">
            <h2>{category}</h2>
            <div className="menu-items">
              {groupedItems[category].map((item) => (
                <div key={item._id} className="menu-item-card">
                  {item.image && (
                    <img
                      src={`http://localhost:5000${item.image}`}
                      alt={item.name}
                    />
                  )}
                  <h3>{item.name}</h3>
                  <p>Rs. {item.price}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
