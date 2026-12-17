import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <a className="navbar-logo" href="#home" onClick={() => setOpen(false)}>Uju Njoku</a>
      <div className={`nav-links ${open ? 'open' : ''}`}>
        {['Home', 'About', 'Portfolio', 'Contact'].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a>
        ))}
      </div>
      <button className="menu-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="bar" /><span className="bar" /><span className="bar" />
      </button>
    </nav>
  );
};

export default Navbar;
