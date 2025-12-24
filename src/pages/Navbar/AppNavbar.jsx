import React, { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "./appNavbar.css";

export default function AppNavbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // Show Signup/Login only on Home
  const showAuthButtons = useMemo(
    () => location.pathname === "/",
    [location.pathname]
  );

  const closeMenu = () => setOpen(false);

  return (
    <header className="ca-nav shadow-sm">
      <div className="container-fluid ca-nav-container">
        {/* LEFT: Brand (TEXT ONLY now) */}
        <div className="ca-brand">
          <div className="ca-brand-title">
            Code<span className="ca-brand-red">Arena</span>
          </div>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="navbar-toggler ca-toggler d-lg-none"
          type="button"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        {/* CENTER: Nav links */}
        <nav className={`ca-links ${open ? "open" : ""}`}>
          <NavLink to="/" className={({ isActive }) => `ca-link ${isActive ? "active" : ""}`} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) => `ca-link ${isActive ? "active" : ""}`} onClick={closeMenu}>
            About Us
          </NavLink>

          <NavLink to="/coding" className={({ isActive }) => `ca-link ${isActive ? "active" : ""}`} onClick={closeMenu}>
            Coding
          </NavLink>

          <NavLink to="/mcqs" className={({ isActive }) => `ca-link ${isActive ? "active" : ""}`} onClick={closeMenu}>
            MCQ&apos;S
          </NavLink>
        </nav>

        {/* RIGHT: Auth buttons (Home only) */}
        <div className={`ca-auth ${open ? "open" : ""}`}>
          {showAuthButtons && (
            <>
              <button className="ca-btn ca-btn-outline">Signup</button>
              <button className="ca-btn ca-btn-solid">Login</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
