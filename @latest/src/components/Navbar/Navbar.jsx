import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaBars } from "react-icons/fa";
import style from "./Navbar.module.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={style.navbar}>
      <div className="container d-flex justify-content-between align-items-center">

        {/* Logo */}
         <NavLink to="/" className={style.logo}>
          Luxury
        </NavLink>

     
        <button className={style.menuBtn} onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars />
        </button>

       
        <ul className={`${style.navLinks} ${menuOpen ? style.showMenu : ""}`}>
          <li>
            <NavLink to="/" className={({ isActive }) => (isActive ? style.active : "")}>
              Hoodies
            </NavLink>
          </li>
          <li>
            <NavLink to="/parent" className={({ isActive }) => (isActive ? style.active : "")}>
              SweetPants
            </NavLink>
          </li>
        </ul>

        
        <div className={style.socialIcons}>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>
      </div>
    </nav>
  );
}
