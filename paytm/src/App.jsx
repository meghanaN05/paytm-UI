import { useState } from 'react'

import './App.css'
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Pay from "./pages/Pay";
import Recharge from "./pages/Recharge";
import Bills from "./pages/Bills";
import Tickets from "./pages/Tickets";
import Wallet from "./pages/Wallet";
import Invest from "./pages/Invest";
import Success from "./pages/Success";
import Transactions from "./pages/Transactions";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const token = localStorage.getItem("token");

  const navLinks = [
    { name: "Pay", path: "/pay" },
    { name: "Recharge", path: "/recharge" },
    { name: "Bills", path: "/bills" },
    { name: "Tickets", path: "/tickets" },
    { name: "Wallet", path: "/wallet" },
    { name: "Invest", path: "/invest" },
    { name: "Transactions", path: "/transactions" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <Router>
      <div className="font-sans bg-gray-50 text-gray-800 min-h-screen flex flex-col">
        {/* ✅ Show Navbar only if logged in */}
        {token && (
          <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              Paytm
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex gap-6 text-gray-700 font-medium">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="hover:text-blue-600">
                  {link.name}
                </Link>
              ))}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </nav>
        )}

        {/* Mobile Dropdown */}
        {menuOpen && token && (
          <div className="md:hidden flex flex-col gap-4 p-4 bg-white shadow-md">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="hover:text-blue-600"
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />

            {/* Protected Routes */}
            <Route path="/" element={token ? <Home /> : <Navigate to="/login" />} />
            <Route path="/pay" element={token ? <Pay /> : <Navigate to="/login" />} />
            <Route path="/recharge" element={token ? <Recharge /> : <Navigate to="/login" />} />
            <Route path="/bills" element={token ? <Bills /> : <Navigate to="/login" />} />
            <Route path="/tickets" element={token ? <Tickets /> : <Navigate to="/login" />} />
            <Route path="/wallet" element={token ? <Wallet /> : <Navigate to="/login" />} />
            <Route path="/invest" element={token ? <Invest /> : <Navigate to="/login" />} />
            <Route path="/success" element={token ? <Success /> : <Navigate to="/login" />} />
            <Route path="/transactions" element={token ? <Transactions /> : <Navigate to="/login" />} />
          </Routes>
        </div>

        {/* Footer */}
        {token && (
          <footer className="bg-gray-900 text-gray-300 py-6 text-center">
            <p>© 2025 Paytm Clone. Built with React & Tailwind CSS.</p>
          </footer>
        )}
      </div>
    </Router>
  );
}
