function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="nav-logo">aarya.</a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#dsa">DSA</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-cta">Let's talk ↗</a>
    </nav>
  );
}

export default Navbar;