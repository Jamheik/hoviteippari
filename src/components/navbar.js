import React, { useState } from "react";
import "../stylesheets/navbar.css";
import { FaInstagram, FaFacebook, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={require("../photos/logo_no_bg.png")} alt="Logo" height="80" />
      </div>
      <div className="navbar-buttons">
        <a className="navbar-btn" href="#palvelut">
          Palvelut
        </a>
        <a className="navbar-btn" href="#tietoa">
          Tietoa
        </a>
        <a className="navbar-btn" href="#">
          Galleria
        </a>
        <a className="navbar-btn" href="#yhteys">
          Ota yhteyttä
        </a>
      </div>
      <div className="navbar-social">
        <a
          href="https://instagram.com/hoviteippari"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
        >
          <FaInstagram size={32} />
        </a>
        <a
          href="https://facebook.com/hoviteippari"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <FaFacebook size={32} />
        </a>
      </div>

      {/* Mobile toggle button */}
      <button
        className="navbar-menu-toggle"
        aria-label={open ? "Sulje valikko" : "Avaa valikko"}
        onClick={toggle}
      >
        {open ? <FaTimes size={24} /> : <FaBars size={24} />}
      </button>

      {/* Mobile dropdown menu */}
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <a className="navbar-btn" href="#palvelut" onClick={close}>
          Palvelut
        </a>
        <a className="navbar-btn" href="#tietoa" onClick={close}>
          Tietoa
        </a>
        <a className="navbar-btn" href="#" onClick={close}>
          Galleria
        </a>
        <a className="navbar-btn" href="#yhteys" onClick={close}>
          Ota yhteyttä
        </a>
        <div className="mobile-menu-social">
          <a
            href="https://instagram.com/hoviteippari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            onClick={close}
          >
            <FaInstagram size={28} />
          </a>
          <a
            href="https://facebook.com/hoviteippari"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            onClick={close}
          >
            <FaFacebook size={28} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
