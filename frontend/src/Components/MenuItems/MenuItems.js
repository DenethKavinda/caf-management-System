import React, { useState, useEffect } from "react";
import axios from "axios";
import Navigation from "../Navigation/Navigation";
import Order_BG from "../../assets/Order_BG.jpg";
import { getMenuItems } from "../../api/menuApi";
import { useNavigate } from "react-router-dom";
import "./MenuItems.css";

function MenuItems() {
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [openCategory, setOpenCategory] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [showOnlinePayment, setShowOnlinePayment] = useState(false);

  // Address states
  const [showAddressPopup, setShowAddressPopup] = useState(false);
  const [province, setProvince] = useState("");
  const [city, setCity] = useState("");
  const [village, setVillage] = useState("");
  const [fullAddress, setFullAddress] = useState("");

  // Payment states
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [notRobot, setNotRobot] = useState(false);

  const navigate = useNavigate();
  const DELIVERY_CHARGE = 200;

  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const response = await getMenuItems();
        setMenuItems(response.data);
      } catch (err) {
        console.error("Error fetching menu items:", err);
      }
    };
    fetchMenuItems();
  }, []);

  const categories = [...new Set(menuItems.map(item => item.category))];
  const toggleCategory = (index) => setOpenCategory(openCategory === index ? null : index);

  const addItem = (item) => {
    const existing = cartItems.find(i => i._id === item._id);
    if (existing) {
      setCartItems(cartItems.map(i => i._id === item._id ? { ...i, count: i.count + 1 } : i));
    } else {
      setCartItems([...cartItems, { ...item, count: 1 }]);
    }
  };

  const removeItem = (item) => {
    const existing = cartItems.find(i => i._id === item._id);
    if (existing && existing.count > 1) {
      setCartItems(cartItems.map(i => i._id === item._id ? { ...i, count: i.count - 1 } : i));
    } else {
      deleteItem(item);
    }
  };

  const deleteItem = (item) => setCartItems(cartItems.filter(i => i._id !== item._id));

  const totalAmount = cartItems.reduce((acc, item) => acc + item.price * item.count, 0);

  const confirmOrder = () => {
    if (!cartItems.length) {
      setPopupMessage("🛒 Your cart is empty! Add items first.");
      setShowPopup(true);
      return;
    }
    setShowAddressPopup(true);
  };

  const handleAddressOk = () => {
    if (!province || !city || !village || !fullAddress) {
      alert("❌ Please fill in all address fields!");
      return;
    }
    setShowAddressPopup(false);
    setShowPaymentOptions(true);
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 16);
    value = value.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(value);
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (value.length > 2) value = value.slice(0, 2) + "/" + value.slice(2);
    setExpiry(value);
  };

  const handleCvvChange = (e) => {
    let value = e.target.value.replace(/\D/g, "").slice(0, 3);
    setCvv(value);
  };

  function generateOrderNumber() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let orderNumber = "";
    for (let i = 0; i < 6; i++) {
      orderNumber += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    orderNumber += "-" + Date.now();
    return orderNumber;
  }

  const savePayment = async (paymentData) => {
    try {
      const res = await axios.post("http://localhost:5000/api/payments", paymentData);
      return res.data.payment.orderNumber;
    } catch (err) {
      console.error("Failed to save payment:", err);
      alert("❌ Something went wrong with the payment!");
    }
  };

  const isValidCardNumber = (num) => {// Luhn Algorithm
    const digits = num.replace(/\s/g, '').split('').map(Number);// array of digits
    let sum = 0;// sum of processed digits
    for (let i = digits.length - 1; i >= 0; i--) {// right to left
      let digit = digits[i];// current digit
      if ((digits.length - i) % 2 === 0) {// even position
        digit *= 2;// double it
        if (digit > 9) digit -= 9;// subtract 9 if >9
      }// add to sum
      sum += digit;// accumulate sum
    }
    return sum % 10 === 0;// valid if sum mod 10 is 0
  };

  const isValidExpiry = (value) => {
    if (!/^\d{2}\/\d{2}$/.test(value)) return false;
    const [month, year] = value.split("/").map(Number);
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    return month >= 1 && month <= 12 && (year > currentYear || (year === currentYear && month >= currentMonth));
  };

  const handlePaymentSubmit = async () => {
    if (!notRobot) { alert("❌ Please confirm you are not a robot!"); return; }

    const cardDigits = cardNumber.replace(/\s/g, '');
    if (cardDigits.length !== 16 || !isValidCardNumber(cardNumber)) { alert("❌ Invalid card number!"); return; }
    if (!isValidExpiry(expiry)) { alert("❌ Expiry date invalid!"); return; }
    if (cvv.length !== 3) { alert("❌ CVV must be 3 digits!"); return; }

    const orderNumber = generateOrderNumber();
    const paymentData = {
      orderNumber,
      items: cartItems.map(i => ({ name: i.name, count: i.count, price: i.price, subtotal: i.price * i.count })),
      totalAmount,
      paymentMethod: "Online",
      address: { province, city, village, fullAddress },
      deliveryCharge: 0
    };

    const savedOrderNumber = await savePayment(paymentData);
    setPopupMessage("✅ Payment Successful!");
    setShowPopup(true);
    setShowOnlinePayment(false);
    setShowPaymentOptions(false);

    navigate("/online-receipt", {
      state: { orderNumber: savedOrderNumber, cartItems, totalAmount, address: { province, city, village, fullAddress }, deliveryCharge: 0 }
    });

    setCartItems([]); setProvince(""); setCity(""); setVillage(""); setFullAddress("");
  };

  const handleCOD = async () => {
    const orderNumber = generateOrderNumber();
    const totalWithDelivery = totalAmount + DELIVERY_CHARGE;

    const paymentData = {
      orderNumber,
      items: cartItems.map(i => ({ name: i.name, count: i.count, price: i.price, subtotal: i.price * i.count })),
      totalAmount: totalWithDelivery,
      paymentMethod: "COD",
      address: { province, city, village, fullAddress },
      deliveryCharge: DELIVERY_CHARGE
    };

    const savedOrderNumber = await savePayment(paymentData);
    setPopupMessage(`✅ Order Placed! Delivery Charge: Rs. ${DELIVERY_CHARGE}`);
    setShowPopup(true);
    setShowPaymentOptions(false);

    navigate("/online-receipt", {
      state: { orderNumber: savedOrderNumber, cartItems, totalAmount: totalWithDelivery, address: { province, city, village, fullAddress }, deliveryCharge: DELIVERY_CHARGE }
    });

    setCartItems([]); setProvince(""); setCity(""); setVillage(""); setFullAddress("");
  };

  const handlePopupOk = () => setShowPopup(false);

  return (
    <div className="menu-page-container" style={{ backgroundImage: `url(${Order_BG})`, backgroundSize: "cover", minHeight: "100vh" }}>
      <Navigation />
      <div className="menu-content-container">
        <h1 className="menu-title">🍔 Menu</h1>
        <p className="menu-description">Select items to add to your cart and place your order.</p>
        <div className="notice-delivery">⚠️ Delivery charge for COD is Rs. 200</div>

        <div className="menu-categories">
          {categories.map((category, idx) => (
            <div className="menu-category" key={idx}>
              <button className={`menu-category-btn ${openCategory === idx ? "active-category" : ""}`} onClick={() => toggleCategory(idx)}>{category}</button>
              {openCategory === idx && (
                <div className="menu-food-list">
                  {menuItems.filter(item => item.category === category).map(item => (
                    <div className="menu-food-item" key={item._id}>
                      <span className="menu-food-name">{item.name}</span>
                      <span className="menu-food-price">Rs. {item.price}</span>
                      <button className="menu-add-btn" onClick={() => addItem(item)}>Add</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="menu-cart">
          <h2 className="cart-title">🛒 Your Cart</h2>
          <ul className="cart-items-list">
            {cartItems.map((item, index) => (
              <li className="cart-item" key={index}>
                <span className="cart-item-name">{item.name} x {item.count}</span>
                <span className="cart-item-amount">Rs. {item.price * item.count}</span>
                <div className="cart-item-buttons">
                  <button className="cart-add-btn" onClick={() => addItem(item)}>+</button>
                  <button className="cart-remove-btn" onClick={() => removeItem(item)}>-</button>
                  <button className="cart-delete-btn" onClick={() => deleteItem(item)}>x</button>
                </div>
              </li>
            ))}
          </ul>
          <h3 className="cart-total">Total: Rs. {totalAmount}</h3>
          <button className="cart-confirm-btn" onClick={confirmOrder}>Confirm Order</button>
        </div>
      </div>

      {/* Popups */}
      {showAddressPopup && (
        <div className="order-popup-container">
          <div className="order-popup-content">
            <h2>🏠 Enter Delivery Address</h2>
            <input type="text" placeholder="Province" value={province} onChange={e => setProvince(e.target.value)} />
            <input type="text" placeholder="City" value={city} onChange={e => setCity(e.target.value)} />
            <input type="text" placeholder="Village" value={village} onChange={e => setVillage(e.target.value)} />
            <input type="text" placeholder="Full Address" value={fullAddress} onChange={e => setFullAddress(e.target.value)} />
            <button className="popup-ok-btn" onClick={handleAddressOk}>Next</button>
          </div>
        </div>
      )}

      {showPaymentOptions && (
        <div className="order-popup-container">
          <div className="order-popup-content">
            <h2>💳 Select Payment Method</h2>
            <button className="popup-option-btn" onClick={() => { setShowOnlinePayment(true); setShowPaymentOptions(false); }}>Online Payment</button>
            <button className="popup-option-btn" onClick={handleCOD}>Cash on Delivery</button>
          </div>
        </div>
      )}

      {showOnlinePayment && (
        <div className="order-popup-container">
          <div className="order-popup-content">
            <h2>💳 Online Payment</h2>
            <input type="text" placeholder="Card Number" value={cardNumber} onChange={handleCardNumberChange} />
            <input type="text" placeholder="MM/YY" value={expiry} onChange={handleExpiryChange} />
            <input type="text" placeholder="CVV" value={cvv} onChange={handleCvvChange} />
            <div>
              <input type="checkbox" checked={notRobot} onChange={() => setNotRobot(!notRobot)} /> I'm not a robot
            </div>
            <button className="popup-ok-btn" onClick={handlePaymentSubmit}>Pay Rs. {totalAmount}</button>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="order-popup-container">
          <div className="order-popup-content">
            <p>{popupMessage}</p>
            <button className="popup-ok-btn" onClick={handlePopupOk}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MenuItems;
