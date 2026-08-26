import React from "react";
import { ArrowRight, Menu, X } from "lucide-react";

function Navbar({ isOpen, onToggle, onNavigate, onWhatsapp }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        {/* Logo */}
        <button className="brand" onClick={() => onNavigate("home")}>
          <img
            src="https://res.cloudinary.com/hudha/image/upload/v1787727700/logo-jajanan-busum.png"
            alt="Logo Jajanan Bu Sum"
            className="brand-logo"
          />

          <span>
            <strong>Jajanan Bu Sum</strong>
            <small>Jajanan pasar rumahan</small>
          </span>
        </button>

        {/* Navigation */}
        <nav className={`nav-links ${isOpen ? "show" : ""}`}>
          <button onClick={() => onNavigate("tentang")}>Tentang</button>

          <button onClick={() => onNavigate("produk")}>Produk</button>

          <button onClick={() => onNavigate("proses")}>Proses</button>

          <button onClick={() => onNavigate("lokasi")}>Lokasi</button>

          <button className="nav-order" onClick={onWhatsapp}>
            Pesan
            <ArrowRight size={16} />
          </button>
        </nav>

        {/* Mobile menu */}
        <button className="menu-btn" onClick={onToggle} aria-label="Menu">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;
