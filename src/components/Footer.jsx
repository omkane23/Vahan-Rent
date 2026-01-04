// ============================================
// Footer.jsx - Site Footer
// ============================================

import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900/70 backdrop-blur-md border-t border-white/10 text-gray-300 py-6 mt-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        <p className="text-sm">
          © {new Date().getFullYear()} <span className="gradient-text font-semibold">VahanRent</span>. All rights reserved.
        </p>

        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link to="/" className="hover:text-primary-cyan transition">Home</Link>
          <Link to="/cars" className="hover:text-primary-cyan transition">Cars</Link>
          <Link to="/profile" className="hover:text-primary-cyan transition">Profile</Link>
          <a href="mailto:support@vahanrent.com" className="hover:text-primary-cyan transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
