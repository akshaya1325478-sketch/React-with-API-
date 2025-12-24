// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useCart } from '../context/CartContext';
// import '../styles/main.css';

// function Navbar() {
//   const { cartCount } = useCart();
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="navbar">
//       <h1 className="logo">EcoFriendly</h1>

//       {/* Hamburger Icon */}
//       <div
//         className="hamburger"
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         ☰
//       </div>

//       <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
//         <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
//         <li><Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>
//         <li><Link to="/campaigns" onClick={() => setMenuOpen(false)}>Campaigns</Link></li>
//         <li><Link to="/calculator" onClick={() => setMenuOpen(false)}>Carbon Calculator</Link></li>
//         <li><Link to="/tips" onClick={() => setMenuOpen(false)}>Tips</Link></li>
//         <li><Link to="/blog" onClick={() => setMenuOpen(false)}>Blog</Link></li>
//         <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "../styles/main.css";

function Navbar() {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <h1 className="logo">
        <Link
          to="/"
          onClick={closeMenu}
          style={{ color: "white", textDecoration: "none" }}
        >
          EcoFriendly
        </Link>
      </h1>

      {/* HAMBURGER */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
      >
        ☰
      </div>

      {/* NAV LINKS */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={closeMenu}>Home</Link>
        </li>

        <li>
          <Link to="/products" onClick={closeMenu}>
            Products
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </Link>
        </li>

        <li>
          <Link to="/campaigns" onClick={closeMenu}>Campaigns</Link>
        </li>

        <li>
          <Link to="/calculator" onClick={closeMenu}>
            Carbon Calculator
          </Link>
        </li>

        <li>
          <Link to="/tips" onClick={closeMenu}>Tips</Link>
        </li>

        <li>
          <Link to="/blog" onClick={closeMenu}>Blog</Link>
        </li>

        <li>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
