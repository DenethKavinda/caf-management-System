import React, { useEffect, useState } from "react";
import axios from "axios";
import Navigation from "../Navigation/Navigation";
import HomeBG from "../../assets/Home.jpg";
import "./Delivery.css";

function DeliveryPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchDeliveries();
  }, []);

  const fetchDeliveries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/deliveries/all");
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div
      className="delivery-container"
      style={{ backgroundImage: `url(${HomeBG})` }}
    >
      <div className="delivery-overlay-container">
        <Navigation />
        <h1 className="delivery-header">📦 My Orders</h1>

        <div className="delivery-orders-table-wrapper">
          <table className="delivery-orders-table">
            <thead>
              <tr>
                <th>Order #</th>
                <th>Delivery #</th>
                <th>Province</th>
                <th>City</th>
                <th>Village</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="no-delivery-orders">
                    No orders found.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderNumber}</td>
                    <td>{order.deliveryNumber || "-"}</td>
                    <td>{order.address?.province || "-"}</td>
                    <td>{order.address?.city || "-"}</td>
                    <td>{order.address?.village || "-"}</td>
                    <td>Rs. {order.totalAmount}</td>
                    <td
                      className={`delivery-status ${
                        order.status?.toLowerCase() || "pending"
                      }`}
                    >
                      {order.status === "Rejected" ? (
                        <>
                          ❌ Rejected
                          <br />
                          <span>Order cannot be delivered</span>
                        </>
                      ) : order.status === "Accepted" ? (
                        <>
                          ✅ Accepted
                          <br />
                          <span>Delivery #: {order.deliveryNumber}</span>
                        </>
                      ) : (
                        <>
                          ⏳ Pending
                          <br />
                          <span>Awaiting confirmation</span>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DeliveryPage;
