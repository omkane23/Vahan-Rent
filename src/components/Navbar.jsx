// ============================================
// Navbar.jsx - Top Navigation Bar
// ============================================

import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ isAuthenticated, setIsAuthenticated }) {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Cars", path: "/cars" },
    { name: "Tracking", path: "/tracking" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900/60 backdrop-blur-md border-b border-white/10 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <Link
          to="/"
          className="text-2xl font-extrabold gradient-text tracking-wide"
        >
          🚗 VahanRent
        </Link>

        <div className="flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-primary-cyan transition-all ${
                location.pathname === link.path
                  ? "text-primary-cyan font-semibold"
                  : "text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {isAuthenticated ? (
            <button
              onClick={() => setIsAuthenticated(false)}
              className="btn-secondary px-4 py-2"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setIsAuthenticated(true)}
              className="btn-primary px-4 py-2"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
