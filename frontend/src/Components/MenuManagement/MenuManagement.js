import { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./MenuManagement.css";

function MenuManagement() {
  const [menuItems, setMenuItems] = useState([]);
  const [newItem, setNewItem] = useState({ name: "", price: "", category: "", imageFile: null, preview: null });
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const API_URL = "http://localhost:5000/api/menu";

  // Helper to show popup messages
  const showMessage = (msg) => {
    setPopupMessage(msg);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  // Fetch menu
  const fetchMenu = async () => {
    try {
      const res = await axios.get(API_URL);
      setMenuItems(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  // Delete
  const confirmDelete = (item) => {
    setItemToDelete(item);
    setShowDeleteConfirm(true);
  };

  const handleDelete = async () => {
    if (!itemToDelete) return;
    try {
      await axios.delete(`${API_URL}/${itemToDelete._id}`);
      setMenuItems(menuItems.filter(item => item._id !== itemToDelete._id));
      setShowDeleteConfirm(false);
      setItemToDelete(null);
      showMessage("Item deleted successfully!");
    } catch (err) {
      console.error(err);
      showMessage("Failed to delete item.");
    }
  };

  // Add or Update
  const handleSubmit = async () => {
    try {
      const item = editingItem || newItem;
      if (!item.name || !item.price || !item.category) {
        showMessage("Please fill all fields");
        return;
      }

      const formData = new FormData();
      formData.append("name", item.name);
      formData.append("price", Number(item.price));
      formData.append("category", item.category);
      if (item.imageFile) formData.append("image", item.imageFile);

      if (editingItem) {
        await axios.put(`${API_URL}/${editingItem._id}`, formData);
        setEditingItem(null);
        showMessage("Item updated successfully!");
      } else {
        await axios.post(API_URL, formData);
        setNewItem({ name: "", price: "", category: "", imageFile: null, preview: null });
        showMessage("Item added successfully!");
      }

      fetchMenu();
    } catch (err) {
      console.error(err);
      showMessage("Failed to save item.");
    }
  };

  // Generate PDF
  const generatePDF = () => {
    const doc = new jsPDF("p", "pt", "a4");
    
    // Header
    doc.setFillColor(0, 150, 136); // teal background
    doc.rect(0, 0, 595, 70, "F");
    doc.setFontSize(24);
    doc.setTextColor("#fff");
    doc.setFont("helvetica", "bold");
    doc.text("Mirma Cafe", 40, 40);

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("Delicious Food & Beverages", 40, 55);

    // Table Data
    const tableColumn = ["Name", "Price (Rs)", "Category"];
    const tableRows = [];

    menuItems.forEach(item => {
      const row = [item.name, item.price.toString(), item.category];
      tableRows.push(row);
    });

    autoTable(doc, {
      startY: 90,
      head: [tableColumn],
      body: tableRows,
      theme: "grid",
      headStyles: { fillColor: [0, 150, 136], textColor: 255, fontStyle: "bold" },
      bodyStyles: { fillColor: [240, 248, 255] },
      alternateRowStyles: { fillColor: [224, 255, 255] },
    });

    // Footer
    const pageHeight = doc.internal.pageSize.height;
    doc.setFillColor(0, 150, 136);
    doc.rect(0, pageHeight - 60, 595, 60, "F");

    doc.setFontSize(12);
    doc.setTextColor("#fff");
    doc.text("Contact: 0755269992", 40, pageHeight - 40);
    doc.text("Email: mirmacafe@gmail.com", 200, pageHeight - 40);
    doc.text("Open Time: 9.00am - 11.30pm", 400, pageHeight - 40);

    doc.save("MirmaCafe_Menu_Report.pdf");
  };

  // Categories & Filtering
  const categories = ["All", ...new Set(menuItems.map(item => item.category))];
  const filteredItems = menuItems.filter(item => {
    const matchCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="mm-container">
      <div className="mm-sidebar">
        <h3>Categories</h3>
        <ul>
          {categories.map(cat => (
            <li key={cat} className={selectedCategory === cat ? "mm-category-active" : ""} onClick={() => setSelectedCategory(cat)}>
              {cat}
            </li>
          ))}
        </ul>
      </div>

      <div className="mm-content">
        <div className="mm-header">
          <h1>Menu Management</h1>
          <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <button className="mm-btn-pdf" onClick={generatePDF}>Generate PDF</button>
        </div>

        {/* Add/Edit */}
        <div className="mm-add-edit">
          <input type="text" placeholder="Name" value={editingItem ? editingItem.name : newItem.name} 
            onChange={e => editingItem ? setEditingItem({ ...editingItem, name: e.target.value }) : setNewItem({ ...newItem, name: e.target.value })} />
          <input type="number" placeholder="Price" value={editingItem ? editingItem.price : newItem.price} 
            onChange={e => editingItem ? setEditingItem({ ...editingItem, price: e.target.value }) : setNewItem({ ...newItem, price: e.target.value })} />
          <input type="text" placeholder="Category" value={editingItem ? editingItem.category : newItem.category} 
            onChange={e => editingItem ? setEditingItem({ ...editingItem, category: e.target.value }) : setNewItem({ ...newItem, category: e.target.value })} />
          <input type="file" accept="image/*" onChange={e => {
            const file = e.target.files[0];
            if (editingItem) setEditingItem({ ...editingItem, imageFile: file, preview: file ? URL.createObjectURL(file) : null });
            else setNewItem({ ...newItem, imageFile: file, preview: file ? URL.createObjectURL(file) : null });
          }} />
          {editingItem?.preview && <img src={editingItem.preview} alt="preview" className="mm-image-preview" />}
          {newItem.preview && <img src={newItem.preview} alt="preview" className="mm-image-preview" />}
          <button className="mm-btn-add" onClick={handleSubmit}>{editingItem ? "Update" : "Add"}</button>
        </div>

        {/* Menu List */}
        <div className="mm-list">
          {filteredItems.length === 0 ? <p>No items found</p> : filteredItems.map(item => (
            <div key={item._id} className="mm-card">
              {item.image && <img src={`http://localhost:5000${item.image}`} alt={item.name} />}
              <div>{item.name} - Rs.{item.price} ({item.category})</div>
              <div className="mm-card-actions">
                <button className="mm-btn-edit" onClick={() => setEditingItem({ ...item, preview: item.image ? `http://localhost:5000${item.image}` : null })}>Edit</button>
                <button className="mm-btn-delete" onClick={() => confirmDelete(item)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="mm-delete-popup">
          <div className="mm-delete-popup-content">
            <p>🗑️ Are you sure you want to delete "<strong>{itemToDelete.name}</strong>"?</p>
            <div>
              <button className="mm-btn-yes" onClick={handleDelete}>Yes</button>
              <button className="mm-btn-no" onClick={() => setShowDeleteConfirm(false)}>No</button>
            </div>
          </div>
        </div>
      )}

      {/* Success/Error Popup */}
      {showPopup && (
        <div className="mm-popup-message">
          {popupMessage}
        </div>
      )}
    </div>
  );
}

export default MenuManagement;
