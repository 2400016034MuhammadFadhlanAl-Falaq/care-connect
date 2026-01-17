import React from "react";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import DoctorChat from "./pages/DoctorChat";
import Login from "./pages/Login"; // pastikan ada halaman Login
import ChatBot from "./pages/ChatBot";

import { Routes, Route } from "react-router-dom";

export default function App() {
  return (
  
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/chat-bot" element={<ChatBot />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/chat"
          element={
            <ProtectedRoute>
              <DoctorChat />
            </ProtectedRoute>
          }
        />
      </Routes>
   
  );
}
