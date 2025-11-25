import { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import "./UserManagement.css";

function UserManagement() {
  const [activeTab, setActiveTab] = useState("Customers");
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ username: "", password: "", mobile: "" });
  const [newUserData, setNewUserData] = useState({ username: "", password: "", email: "", mobile: "" });
  const [popup, setPopup] = useState({ message: "", type: "" });

  const managerCollections = useMemo(() => ({
    "Customers": "users",
    "Table Manager": "TableReservation",
    "Order Manager": "OrderManagement",
    "Menu Manager": "MenuManagement",
    "Inventory Manager": "InventoryManagement",
    "Inquiry Manager": "InquiryManagement",
    "Feedback Manager": "FeedbackManagement",
    "Delivery Manager": "DeliveryManagement",
  }), []);

  useEffect(() => {
    const fetchData = async () => {
      const collectionName = managerCollections[activeTab];
      if (!collectionName) return setUsers([]);
      try {
        const res = await axios.get(`http://localhost:5000/api/admin-users/${collectionName}`);
        setUsers(res.data.users);
      } catch (err) {
        console.error(err);
        showPopup("Failed to fetch data", "error");
      }
    };
    fetchData();
  }, [activeTab, managerCollections]);

  const showPopup = (message, type) => {
    setPopup({ message, type });
    setTimeout(() => setPopup({ message: "", type: "" }), 3000);
  };

  const handleEdit = (user) => {
    setEditingUser(user._id);
    setFormData({
      username: user.username || user.email,
      password: user.password,
      mobile: user.mobile || "",
    });
  };

  const handleUpdate = async (id) => {
    const collectionName = managerCollections[activeTab];
    try {
      const payload = { username: formData.username };
      if (collectionName === "users") payload.mobile = formData.mobile;
      else payload.password = formData.password;

      await axios.put(`http://localhost:5000/api/admin-users/${collectionName}/${id}`, payload);
      showPopup("Updated successfully", "success");
      setEditingUser(null);
      setUsers(prev => prev.map(u => (u._id === id ? { ...u, ...payload } : u)));
    } catch (err) {
      console.error(err);
      showPopup("Update failed", "error");
    }
  };

  const handleDelete = async (id) => {
    const collectionName = managerCollections[activeTab];
    try {
      await axios.delete(`http://localhost:5000/api/admin-users/${collectionName}/${id}`);
      showPopup("Deleted successfully", "success");
      setUsers(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      console.error(err);
      showPopup("Delete failed", "error");
    }
  };

  const handleAddUser = async () => {
    const collectionName = managerCollections[activeTab];
    try {
      let payload = {};
      if (collectionName === "users") {
        payload = { email: newUserData.email, mobile: newUserData.mobile, password: newUserData.password };
      } else {
        payload = { username: newUserData.username, password: newUserData.password };
      }

      const res = await axios.post(`http://localhost:5000/api/admin-users/${collectionName}`, payload);
      showPopup("Added successfully", "success");
      setUsers(prev => [...prev, res.data.user]);
      setNewUserData({ username: "", password: "", email: "", mobile: "" });
    } catch (err) {
      console.error(err);
      showPopup("Add failed", "error");
    }
  };

  // ---------- PDF Generation ----------
  const generatePDF = () => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(23, 162, 184);
    doc.text("SmartCafe", 105, 20, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(0, 0, 0);
    doc.text(`${activeTab} Report`, 105, 30, { align: "center" });

    // Table
    const tableColumn = activeTab === "Customers" ? ["Email", "Mobile", "Password"] : ["Username", "Password"];
    const tableRows = users.map(user => activeTab === "Customers" ? [
      user.email,
      user.mobile,
      "********",
    ] : [
      user.username,
      user.password,
    ]);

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
      "Generated by SmartCafe Admin Panel",
      105,
      pageHeight - 15,
      { align: "center" }
    );

    doc.save(`${activeTab}_report.pdf`);
  };

  return (
    <div className="um-container">
      <aside className="um-sidebar">
        <h2 className="um-logo">SmartCafe Users</h2>
        {Object.keys(managerCollections).map(tab => (
          <div
            key={tab}
            className={`um-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </aside>

      <main className="um-main">
        <div className="um-header-actions">
          <h1 className="um-heading">{activeTab} List</h1>
          <button className="um-btn um-btn-add" onClick={generatePDF}>📄 Generate PDF</button>
        </div>

        <div className="um-table-container">
          <table className="um-table">
            <thead>
              <tr>
                <th>{activeTab === "Customers" ? "Email" : "Username"}</th>
                {activeTab === "Customers" && <th>Mobile</th>}
                <th>Password</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user._id}>
                  <td>
                    {editingUser === user._id ? (
                      <input
                        type="text"
                        value={formData.username}
                        onChange={e => setFormData({ ...formData, username: e.target.value })}
                        className="um-input"
                      />
                    ) : (
                      user.username || user.email
                    )}
                  </td>
                  {activeTab === "Customers" && (
                    <td>
                      {editingUser === user._id ? (
                        <input
                          type="text"
                          value={formData.mobile}
                          onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                          className="um-input"
                        />
                      ) : (
                        user.mobile
                      )}
                    </td>
                  )}
                  <td>
                    {activeTab === "Customers" ? "********" : editingUser === user._id ? (
                      <input
                        type="text"
                        value={formData.password}
                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                        className="um-input"
                      />
                    ) : (
                      user.password
                    )}
                  </td>
                  <td>
                    {editingUser === user._id ? (
                      <>
                        <button className="um-btn um-btn-save" onClick={() => handleUpdate(user._id)}>Save</button>
                        <button className="um-btn um-btn-cancel" onClick={() => setEditingUser(null)}>Cancel</button>
                      </>
                    ) : (
                      <>
                        <button className="um-btn um-btn-edit" onClick={() => handleEdit(user)}>Edit</button>
                        <button className="um-btn um-btn-delete" onClick={() => handleDelete(user._id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="um-add-user">
          <h2>Add {activeTab === "Customers" ? "Customer" : "Manager"}</h2>
          <div className="um-add-inputs">
            {activeTab === "Customers" ? (
              <>
                <input
                  type="email"
                  placeholder="Email"
                  value={newUserData.email}
                  onChange={e => setNewUserData({ ...newUserData, email: e.target.value })}
                  className="um-input"
                />
                <input
                  type="text"
                  placeholder="Mobile"
                  value={newUserData.mobile}
                  onChange={e => setNewUserData({ ...newUserData, mobile: e.target.value })}
                  className="um-input"
                />
              </>
            ) : (
              <input
                type="text"
                placeholder="Username"
                value={newUserData.username}
                onChange={e => setNewUserData({ ...newUserData, username: e.target.value })}
                className="um-input"
              />
            )}
            <input
              type="text"
              placeholder="Password"
              value={newUserData.password}
              onChange={e => setNewUserData({ ...newUserData, password: e.target.value })}
              className="um-input"
            />
            <button className="um-btn um-btn-add" onClick={handleAddUser}>Add</button>
          </div>
        </div>
      </main>

      {popup.message && (
        <div className={`um-popup ${popup.type === "success" ? "success" : "error"}`}>
          {popup.message}
        </div>
      )}
    </div>
  );
}

export default UserManagement;
