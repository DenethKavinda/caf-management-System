import React, { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./OrderManagement.css";

function OrderManagement() {
  const [payments, setPayments] = useState([]);
  const [search, setSearch] = useState("");
  const [showDeletePopup, setShowDeletePopup] = useState(false);
  const [selectedPaymentId, setSelectedPaymentId] = useState(null);

  // Fetch payments
  const fetchPayments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/payments");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  // Delete payment
  const confirmDelete = (id) => {
    setSelectedPaymentId(id);
    setShowDeletePopup(true);
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/payments/${selectedPaymentId}`);
      setPayments(payments.filter((p) => p._id !== selectedPaymentId));
      setShowDeletePopup(false);
    } catch (err) {
      console.error(err);
      setShowDeletePopup(false);
    }
  };

  // Generate PDF
  const generatePDF = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(255, 99, 71);
    doc.text("Mirma Cafe", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text("Online Payments Report", 105, 30, { align: "center" });

    // Table
    const tableColumn = ["Order #", "Items", "Total", "Payment Method", "Date"];
    const tableRows = payments.map((payment) => {
      const items = payment.items.map((i) => `${i.name} x${i.count}`).join(", ");
      return [
        payment.orderNumber,
        items,
        `Rs. ${payment.totalAmount}`,
        payment.paymentMethod,
        new Date(payment.createdAt).toLocaleString(),
      ];
    });

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      headStyles: { fillColor: [23, 162, 184], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [240, 248, 255] },
      styles: { fontSize: 10, cellPadding: 3 },
    });

    // Footer
    const pageHeight = doc.internal.pageSize.height;
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.line(14, pageHeight - 25, 196, pageHeight - 25);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.setFont("helvetica", "italic");
    doc.text(
      "Contact: 0755269992 | Email: mirmacafe@gmail.com | Open Time: 9.00am - 11.30pm",
      105,
      pageHeight - 15,
      { align: "center" }
    );

    doc.save("online_payments_report.pdf");
  };

  const filteredPayments = payments.filter(
    (p) =>
      p.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      p.paymentMethod.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="order-management-container">
      <h1>🛒 Order Management</h1>

      <div className="order-controls">
        <input
          type="text"
          placeholder="Search by Order # or Payment Method..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="pdf-btn" onClick={generatePDF}>📄 Generate PDF</button>
      </div>

      <table className="payments-table">
        <thead>
          <tr>
            <th>Order #</th>
            <th>Items</th>
            <th>Total</th>
            <th>Payment Method</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredPayments.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: "center" }}>No payments found</td>
            </tr>
          ) : (
            filteredPayments.map((p) => (
              <tr key={p._id}>
                <td>{p.orderNumber}</td>
                <td>
                  {p.items.map((i, idx) => (
                    <div key={idx}>{i.name} x {i.count} = Rs. {i.subtotal}</div>
                  ))}
                </td>
                <td>Rs. {p.totalAmount}</td>
                <td>{p.paymentMethod}</td>
                <td>{new Date(p.createdAt).toLocaleString()}</td>
                <td>
                  <button className="delete-btn" onClick={() => confirmDelete(p._id)}>❌ Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* Delete Confirmation Popup */}
      {showDeletePopup && (
        <div className="delete-popup-container">
          <div className="delete-popup-content">
            <p>Are you sure you want to delete this payment?</p>
            <button className="popup-btn yes" onClick={handleDelete}>Yes</button>
            <button className="popup-btn no" onClick={() => setShowDeletePopup(false)}>No</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderManagement;
