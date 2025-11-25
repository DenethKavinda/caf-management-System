import React, { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./InventoryManagement.css";

function InventoryManagement() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [editId, setEditId] = useState(null);
  const [alertMessage, setAlertMessage] = useState("");
  const [categoriesList, setCategoriesList] = useState([]);
  const [filterCategory, setFilterCategory] = useState("");

  // Low stock alert
  const checkLowStock = (data) => {
    const lowStockItems = data.filter(item => item.quantity < 8);
    if (lowStockItems.length > 0) {
      setAlertMessage(
        `⚠️ Low stock alert: ${lowStockItems.map(item => item.name).join(", ")}`
      );
    } else {
      setAlertMessage("");
    }
  };

  // Extract unique categories
  const extractCategories = (data) => {
    const uniqueCategories = [...new Set(data.map(item => item.category))];
    setCategoriesList(uniqueCategories);
  };

  // Fetch inventory on mount
  useEffect(() => {
    const fetchInventory = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/inventory");
        setItems(res.data);
        checkLowStock(res.data);
        extractCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchInventory();
  }, []);

  // Auto hide alert
  useEffect(() => {
    if (alertMessage) {
      const timer = setTimeout(() => setAlertMessage(""), 5000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);

  // Add / Update Item
  const handleSubmit = async () => {
    if (!name || !quantity || !price || !category) return alert("Fill all fields");

    const newItem = { name, quantity: Number(quantity), price: Number(price), category };

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/inventory/${editId}`, newItem);
        setItems(prev =>
          prev.map(item => item._id === editId ? { ...item, ...newItem } : item)
        );
        setEditId(null);
      } else {
        const res = await axios.post("http://localhost:5000/api/inventory", newItem);
        setItems(prev => [...prev, res.data]);
      }

      setName(""); setQuantity(""); setPrice(""); setCategory("");
      checkLowStock(items);
      extractCategories(items);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Item
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this item?")) {
      try {
        await axios.delete(`http://localhost:5000/api/inventory/${id}`);
        const updatedItems = items.filter(i => i._id !== id);
        setItems(updatedItems);
        checkLowStock(updatedItems);
        extractCategories(updatedItems);
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Edit Item
  const handleEdit = (item) => {
    setName(item.name);
    setQuantity(item.quantity);
    setPrice(item.price);
    setCategory(item.category);
    setEditId(item._id);
  };

  // Filtered items by category
  const displayedItems = filterCategory
    ? items.filter(item => item.category === filterCategory)
    : items;

  // Totals
  const totalQuantity = displayedItems.reduce((sum, item) => sum + Number(item.quantity), 0);
  const subtotalAmount = displayedItems.reduce((sum, item) => sum + (Number(item.quantity) * Number(item.price)), 0);
  const totalSoldAmount = subtotalAmount;

  // Generate PDF
  const generatePDF = () => {
    const doc = new jsPDF();

    // HEADER
    doc.setFontSize(22);
    doc.setTextColor(255, 99, 71); // tomato red
    doc.setFont("helvetica", "bold");
    doc.text("Mirma Cafe", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    doc.text("Inventory Report", 105, 30, { align: "center" });

    // Table
    const tableColumn = ["Name", "Quantity", "Price", "Category", "Total"];
    const tableRows = displayedItems.map(item => [
      item.name,
      item.quantity,
      `Rs. ${item.price}`,
      item.category,
      `Rs. ${Number(item.quantity) * Number(item.price)}`
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      headStyles: { fillColor: [23, 162, 184], textColor: 255, fontStyle: "bold" },
      alternateRowStyles: { fillColor: [240, 248, 255] },
      styles: { fontSize: 10, cellPadding: 3 }
    });

    const finalY = doc.lastAutoTable.finalY || 40;

    // Totals section
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Quantity: ${totalQuantity}`, 14, finalY + 10);
    doc.text(`Subtotal Amount: Rs. ${subtotalAmount}`, 14, finalY + 16);
    doc.text(`Total Sold Amount: Rs. ${totalSoldAmount}`, 14, finalY + 22);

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

    doc.save("inventory_report.pdf");
  };

  return (
    <div className="inventory-container">
      <h1>Inventory Management</h1>

      {alertMessage && <div className="low-stock-alert">{alertMessage}</div>}

      <div className="inventory-form">
        <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="Quantity" value={quantity} onChange={e => setQuantity(e.target.value)} />
        <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} />
        <input type="text" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <button onClick={handleSubmit}>{editId ? "Update" : "Add"}</button>
        <button className="pdf-btn" onClick={generatePDF}>Generate PDF</button>
      </div>

      {/* Categories */}
      {categoriesList.length > 0 && (
        <div className="categories-container">
          <h3>Categories:</h3>
          <ul>
            <li
              className={!filterCategory ? "active" : ""}
              onClick={() => setFilterCategory("")}
            >
              All
            </li>
            {categoriesList.map((cat, idx) => (
              <li
                key={idx}
                className={filterCategory === cat ? "active" : ""}
                onClick={() => setFilterCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Inventory Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Quantity</th><th>Price</th><th>Category</th><th>Total</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {displayedItems.map(item => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>Rs. {item.price}</td>
              <td>{item.category}</td>
              <td>Rs. {Number(item.quantity) * Number(item.price)}</td>
              <td>
                <button onClick={() => handleEdit(item)} className="edit-btn">Edit</button>
                <button onClick={() => handleDelete(item._id)} className="delete-btn">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Totals */}
      <div className="totals-container">
        <h3>Inventory Summary</h3>
        <p><strong>Total Items Quantity:</strong> {totalQuantity}</p>
        <p><strong>Subtotal Amount:</strong> Rs. {subtotalAmount}</p>
      </div>

      {/* Sold Items */}
      <div className="sold-items-container">
        <h3>Sold Items Summary</h3>
        {displayedItems.map(item => (
          <div key={item._id} className="sold-item">
            <p><strong>Item:</strong> {item.name}</p>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p><strong>Subtotal:</strong> Rs. {Number(item.quantity) * Number(item.price)}</p>
            <hr />
          </div>
        ))}
        <p style={{ fontWeight: "bold", marginTop: "10px" }}>
          Total Sold Amount: Rs. {totalSoldAmount}
        </p>
      </div>
    </div>
  );
}

export default InventoryManagement;
