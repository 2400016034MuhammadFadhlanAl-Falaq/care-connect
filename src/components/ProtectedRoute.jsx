import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const location = useLocation();

  const loginType =
    location.state?.loginType || sessionStorage.getItem("loginType");

  if (!loginType) {
    return <Navigate to="/" replace />;
  }

  return children;
}
