
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo" onClick={closeMenu}>
        aarya.
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
      >
        <span>{menuOpen ? "✕" : "☰"}</span>
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#dsa" onClick={closeMenu}>DSA</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </div>

      <a href="#contact" className="nav-cta">
        Let's talk ↗
      </a>
    </nav>
  );
}

export default Navbar;
