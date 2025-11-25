import { Route, Routes } from "react-router-dom";
import React from "react";

// Public Pages
import Home from "./Components/Home/Home";
import Menu from "./Components/Menu/Menu";
import Reservations from "./Components/Reservations/Reservations";
import Delivery from "./Components/Delivery/Delivery";
import ContactUs from "./Components/ContactUs/ContactUs";
import SignUp from "./Components/SignUp/SignUp";
import AdminLogin from "./Components/Admin_Login/Admin_Login";
import Login from "./Components/LogIn/Login";
import ForgotPassword from "./Components/Fogot_Password/Fogot_Password";
import AdminDashBoard from "./Components/AdminDashBoard/AdminDashBoard";
import MenuItems from "./Components/MenuItems/MenuItems";
import Inquiry from "./Components/Inquiry/Inquiry";
import Feedback from "./Components/Feedback/Feedback";
import OnlineReceipt from "./Components/OnlineReceipt/OnlineReceipt";

// Management System Pages
import MenuManagement from "./Components/MenuManagement/MenuManagement";
import InventoryManagement from "./Components/InventoryManagement/InventoryManagement";
import InquiryManagement from "./Components/InquiryManagement/InquiryManagement";
import FeedbackManagement from "./Components/FeedbackManagement/FeedbackManagement";
import OrderManagement from "./Components/OrderManagement/OrderManagement";
import AdminTableReservation from "./Components/AdminTableReservation/AdminTableReservation";
import DeliveryManagement from "./Components/DeliveryManagement/DeliveryManagement";
import UserManagement from "./Components/UserManagement/UserManagement";

// Other Login
import OtherLogin from "./Components/OtherLogin/OtherLogin";

// ProtectedRoute
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<SignUp />} />
      <Route path="/Sign_Up" element={<SignUp />} />
      <Route path="/Admin-Login" element={<AdminLogin />} />
      <Route path="/Login" element={<Login />} />
      <Route path="/Forgot-Password" element={<ForgotPassword />} />
      <Route path="/other-login" element={<OtherLogin />} />


      <Route path="/Home" element={<Home />} />
      <Route path="/Menu" element={<Menu />} />
      <Route path="/menu-items" element={<MenuItems />} />
      <Route path="/Reservations" element={<Reservations />} />
      <Route path="/Delivery" element={<Delivery />} />
      <Route path="/Contact_Us" element={<ContactUs />} />
      <Route path="/Online-Receipt" element={<OnlineReceipt />} />
      <Route path="/Feedback" element={<Feedback />} />
      <Route path="/inquiry" element={<Inquiry />} />
      

      {/* Admin Dashboard */}
      <Route path="/Admin-Dashboard" element={<AdminDashBoard />} />
      <Route path="/feedback-management" element={<ProtectedRoute system="feedback"><FeedbackManagement /></ProtectedRoute>} />
      <Route path="/menu-management" element={<ProtectedRoute system="menu"><MenuManagement /></ProtectedRoute>} />
      <Route path="/inventory-management" element={<ProtectedRoute system="inventory"><InventoryManagement /></ProtectedRoute>} />
      <Route path="/table-management" element={<ProtectedRoute system="table"><AdminTableReservation /></ProtectedRoute>} />
      <Route path="/delivery-management" element={<ProtectedRoute system="delivery"><DeliveryManagement /></ProtectedRoute>} />
      <Route path="/inquiry-management" element={<ProtectedRoute system="inquiry"><InquiryManagement /></ProtectedRoute>} />
      <Route path="/order-management" element={<ProtectedRoute system="payment"><OrderManagement /></ProtectedRoute>} />
      <Route path="/user-management" element={<ProtectedRoute system="user"><UserManagement /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;
