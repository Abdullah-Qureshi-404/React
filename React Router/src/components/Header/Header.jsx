import React from "react";
import { NavLink, Link } from "react-router-dom";

export default function Header() {
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/tasks", label: "Tasks" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <header className="bg-indigo-600 shadow sticky top-0 z-50">
      <nav className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-white text-xl font-bold tracking-wide">
          ?? TaskBoard
        </Link>

        {/* Nav Links - NavLink highlights the active page */}
        <ul className="flex gap-6">
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white border-b-2 border-white pb-0.5"
                      : "text-indigo-200 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
