import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-indigo-600 text-indigo-200 py-6">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm">© 2025 TaskBoard — Built with React, Redux & React Router</p>
        <div className="flex gap-5 text-sm">
          <Link to="/" className="hover:text-white transition">Home</Link>
          <Link to="/tasks" className="hover:text-white transition">Tasks</Link>
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
