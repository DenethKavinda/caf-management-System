import React, { useState, useEffect } from "react";
import Navigation from "../Navigation/Navigation";
import axios from "axios";
import { jsPDF } from "jspdf";
import Reservation_BG from "../../assets/table.jpg";
import "./Reservation.css";

const packages = [
  { id: "single", name: "Single Person", price: 2000, guests: 1 },
  { id: "two", name: "Two Person", price: 3500, guests: 2 },
  { id: "family4", name: "Family (4 Members)", price: 7000, guests: 4 },
  { id: "family6", name: "Family (6 Members)", price: 10500, guests: 6 },
  { id: "vip2", name: "VIP (2 Members)", price: 7000, guests: 2 },
  { id: "vip4", name: "VIP (4 Members)", price: 13000, guests: 4 },
  { id: "vip6", name: "VIP (6 Members)", price: 19500, guests: 6 },
];

const initialTableCounts = {
  single: 10,
  two: 10,
  family4: 10,
  family6: 10,
  vip2: 10,
  vip4: 10,
  vip6: 10,
};

function Reservation() {
  const [selectedPackage, setSelectedPackage] = useState("");
  const [guests, setGuests] = useState(1);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [availability, setAvailability] = useState({});
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [paymentWarning, setPaymentWarning] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [reservations, setReservations] = useState([]);
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Fetch reservations once
  useEffect(() => {
    fetchReservations();
  }, []);

  // Update guests when package changes
  useEffect(() => {
    const pkg = packages.find((p) => p.id === selectedPackage);
    if (pkg) setGuests(pkg.guests);
  }, [selectedPackage]);

  // Sri Lanka Time
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const sriLankaTime = new Date(utc + 5.5 * 60 * 60000);
  const minDate = sriLankaTime.toISOString().split("T")[0];
  const maxDate = new Date(sriLankaTime.getTime() + 5 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  // Fetch availability for selected date
  const fetchAvailability = async (selectedDate) => {
    if (!selectedDate) return;
    try {
      const response = await axios.get(
        `http://localhost:5000/api/reservations/availability?date=${selectedDate}`
      );
      setAvailability(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchReservations = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/reservations");
      setReservations(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Card formatting
  const handleCardChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    value = value.match(/.{1,4}/g)?.join(" ") || "";
    setCardNumber(value);
  };

  // Expiry formatting
  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 2) value = value.slice(0, 2) + "/" + value.slice(2, 4);
    setExpiry(value);
  };

  // Validate payment fields
  const validatePayment = () => {
    setPaymentWarning("");
    const cardDigits = cardNumber.replace(/\s/g, "");
    if (cardDigits.length !== 16) {
      setPaymentWarning("Card number must be 16 digits.");
      return false;
    }
    if (!expiry.match(/^\d{2}\/\d{2}$/)) {
      setPaymentWarning("Expiry must be in MM/DD format.");
      return false;
    }
    const [month, day] = expiry.split("/").map(Number);
    if (month < 1 || month > 12) {
      setPaymentWarning("Invalid month in expiry.");
      return false;
    }
    const maxDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (day < 1 || day > maxDays[month - 1]) {
      setPaymentWarning(`Invalid day for month ${month}.`);
      return false;
    }
    if (!cvv.match(/^\d{3}$/)) {
      setPaymentWarning("CVV must be 3 digits.");
      return false;
    }
    return true;
  };

  // Validate time input
  const validateTime = (timeStr) => {
    if (!timeStr) return false;
    const [h, m] = timeStr.split(":").map(Number);
    const totalMinutes = h * 60 + m;
    const minMinutes = 9 * 60;
    const maxMinutes = 23 * 60 + 30;
    if (totalMinutes < minMinutes || totalMinutes > maxMinutes) return false;

    // Prevent booking past times today
    const selectedDateTime = new Date(date + "T" + time + ":00");
    if (date === sriLankaTime.toISOString().split("T")[0]) {
      if (selectedDateTime < sriLankaTime) return false;
    }

    return true;
  };

  // Handle reservation
  const handleReservation = async () => {
    if (!selectedPackage || !date || !time) {
      setPopupMessage("❌ Please fill all reservation details.");
      setShowPopup(true);
      return;
    }
    if (!validateTime(time)) {
      setPopupMessage(
        "❌ Invalid time. Must be between 09:00 and 23:30, and cannot be in the past."
      );
      setShowPopup(true);
      return;
    }
    if (!validatePayment()) return;

    try {
      await axios.post("http://localhost:5000/api/reservations", {
        packageType: selectedPackage,
        guests,
        date,
        time,
        cardDetails: { cardNumber, expiry, cvv },
      });

      setPopupMessage("✅ Payment and reservation successful!");
      setShowPopup(true);
      setSelectedPackage("");
      setGuests(1);
      setDate("");
      setTime("");
      setCardNumber("");
      setExpiry("");
      setCvv("");
      setAvailability({});
      fetchReservations();
    } catch (err) {
      setPopupMessage(err.response?.data?.message || "❌ Reservation failed.");
      setShowPopup(true);
    }
  };

  // Delete reservation
  const handleDeleteClick = (reservationId) => {
    setDeleteId(reservationId);
    setShowDeletePopup(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/reservations/${deleteId}`);
      setShowDeletePopup(false);
      setDeleteId(null);
      fetchReservations();
    } catch (err) {
      console.error(err);
    }
  };

  const cancelDelete = () => {
    setShowDeletePopup(false);
    setDeleteId(null);
  };

  // Download receipt
  const downloadReceipt = (reservation) => {
    const pkg = packages.find((p) => p.id === reservation.packageType);
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("SmartCafe Reservation Receipt", 20, 20);
    doc.setFontSize(14);
    doc.text(`Reservation ID: ${reservation._id}`, 20, 40);
    doc.text(`Package: ${pkg ? pkg.name : reservation.packageType}`, 20, 50);
    doc.text(`Guests: ${reservation.guests}`, 20, 60);
    doc.text(`Date: ${reservation.date}`, 20, 70);
    doc.text(`Time: ${reservation.time}`, 20, 80);
    doc.text(`Total Price: Rs ${pkg ? pkg.price : "N/A"}`, 20, 90);
    doc.save(`Receipt_${reservation._id}.pdf`);
  };

  return (
    <div
      className="reservation-page-container"
      style={{ backgroundImage: `url(${Reservation_BG})` }}
    >
      <Navigation />
      <div className="reservation-content-container">
        <h1>📅 Table Reservation</h1>
        <div className="reservation-notice">
          <h2 className="notice-title">📌 Important Notice</h2>
          <p>
            Reservation is only for tables; meals are not included. You can
            cancel your reservation, but payments cannot be refunded.
          </p>
          <p>
            💡 If you have already completed your payment and wish to change
            your reservation plan or make any modifications, please contact our
            support team via email or the contact number listed on our Contact
            Us page.
          </p>
        </div>

        {/* Reservation form */}
        <div className="reservation-form">
          <label>
            Select Package:
            <select
              value={selectedPackage}
              onChange={(e) => setSelectedPackage(e.target.value)}
            >
              <option value="">--Choose Package--</option>
              {packages.map((pkg) => {
                const availableTables =
                  date && availability[pkg.id] !== undefined
                    ? availability[pkg.id]
                    : initialTableCounts[pkg.id];
                return (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} - Rs {pkg.price} | Guests: {pkg.guests} |
                    Available: {date ? availableTables : "Select Date"}
                  </option>
                );
              })}
            </select>
          </label>

          {selectedPackage && (
            <>
              <p>Number of Guests: {guests}</p>
              <label>
                Date:
                <input
                  type="date"
                  value={date}
                  min={minDate}
                  max={maxDate}
                  onChange={(e) => {
                    setDate(e.target.value);
                    fetchAvailability(e.target.value);
                  }}
                />
              </label>
              <label>
                Time:
                <input
                  type="time"
                  value={time}
                  min="09:00"
                  max="23:30"
                  onChange={(e) => setTime(e.target.value)}
                />
              </label>

              <h3>Payment</h3>
              <label>
                Card Number:
                <input
                  type="text"
                  placeholder="1234 1234 1234 1234"
                  maxLength="19"
                  value={cardNumber}
                  onChange={handleCardChange}
                />
              </label>
              <label>
                Expiry (MM/DD):
                <input
                  type="text"
                  placeholder="MM/DD"
                  maxLength="5"
                  value={expiry}
                  onChange={handleExpiryChange}
                />
              </label>
              <label>
                CVV:
                <input
                  type="text"
                  placeholder="123"
                  maxLength="3"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                />
              </label>

              {paymentWarning && (
                <p className="payment-warning">{paymentWarning}</p>
              )}

              <button
                className="reservation-submit-btn"
                onClick={handleReservation}
              >
                Pay Now
              </button>
            </>
          )}
        </div>

        <h2>Your Reservations</h2>
        <ul className="reservation-list">
          {reservations.map((reservation) => (
            <li key={reservation._id}>
              <div>
                {reservation.packageType} | {reservation.date} {reservation.time} | Guests: {reservation.guests}
              </div>
              <div className="reservation-actions">
                <button onClick={() => handleDeleteClick(reservation._id)}>
                  Cancel
                </button>
                <button onClick={() => downloadReceipt(reservation)}>
                  Get Receipt
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Popup for success/error */}
      {showPopup && (
        <div className="reservation-popup-container">
          <div className="reservation-popup-content">
            <p>{popupMessage}</p>
            <button
              className="popup-ok-btn"
              onClick={() => setShowPopup(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Popup */}
      {showDeletePopup && (
        <div className="delete-popup-container">
          <div className="delete-popup-content">
            <p>Are you sure you want to cancel this reservation?</p>
            <button
              className="delete-popup-btn confirm"
              onClick={confirmDelete}
            >
              Yes
            </button>
            <button className="delete-popup-btn cancel" onClick={cancelDelete}>
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Reservation;
