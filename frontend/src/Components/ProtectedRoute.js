import React from "react";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRoute = ({ system, children }) => {
  const location = useLocation();
  const adminToken = sessionStorage.getItem("adminToken");       // Admin dashboard login
  const systemToken = sessionStorage.getItem(`${system}Token`); // OtherLogin per-system

  // Access via Admin Dashboard
  if (location.state?.viaAdmin) {
    if (!adminToken) return <Navigate to="/Admin-Login" />;
    return children;
  }

  // Access via OtherLogin page
  if (!systemToken) return <Navigate to="/other-login" />;
  return children;
};

export default ProtectedRoute;
