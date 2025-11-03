import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdNightlightRound, MdWbSunny, MdMenu, MdClose } from 'react-icons/md';
import './Navbar.css';

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className={`navbar ${darkMode ? 'dark' : 'light'}`}>
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          👁️ Color Vision Pro
        </Link>

        <div className="nav-controls">
          <button 
            className="menu-toggle"
            onClick={toggleMenu}
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </button>

          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <MdWbSunny /> : <MdNightlightRound />}
          </button>
        </div>

        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/protanopia" className="nav-link" onClick={() => setMenuOpen(false)}>
              Protanopia
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/deuteranopia" className="nav-link" onClick={() => setMenuOpen(false)}>
              Deuteranopia
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/tritanopia" className="nav-link" onClick={() => setMenuOpen(false)}>
              Tritanopia
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/test" className="nav-link" onClick={() => setMenuOpen(false)}>
              Vision Test
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
