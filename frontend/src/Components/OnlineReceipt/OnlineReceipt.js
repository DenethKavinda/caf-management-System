import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./OnlineReceipt.css";

function OnlineReceipt() {
  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Get order data from router state
  const { orderNumber, cartItems = [], totalAmount = 0 } = location.state || {};

  // Redirect if no order data
  if (!orderNumber) {
    navigate("/menu"); // or wherever
    return null;
  }

  // Generate PDF
  const generatePDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Online Cafe Receipt", 14, 22);
    doc.setFontSize(12);
    doc.text(`Order Number: ${orderNumber}`, 14, 32);

    const tableData = cartItems.map((item, idx) => [
      idx + 1,
      item.name,
      item.count,
      `Rs. ${item.price}`,
      `Rs. ${item.price * item.count}`
    ]);

    autoTable(doc, {
      startY: 40,
      head: [["#", "Item", "Qty", "Price", "Subtotal"]],
      body: tableData,
    });

    doc.text(`Total Amount: Rs. ${totalAmount}`, 14, doc.lastAutoTable.finalY + 10);

    doc.save(`Receipt_${orderNumber}.pdf`);
  };

  return (
    <div className="receipt-page-container">
      <Navigation />
      <div className="receipt-content-container">
        <h1>🧾 Your Receipt</h1>
        <p>Order Number: <strong>{orderNumber}</strong></p>

        <table className="receipt-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Item</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item, idx) => (
              <tr key={idx}>
                <td>{idx + 1}</td>
                <td>{item.name}</td>
                <td>{item.count}</td>
                <td>Rs. {item.price}</td>
                <td>Rs. {item.price * item.count}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Total: Rs. {totalAmount}</h2>
        <button className="receipt-pdf-btn" onClick={generatePDF}>
          📄 Download PDF
        </button>
      </div>
    </div>
  );
}

export default OnlineReceipt;
