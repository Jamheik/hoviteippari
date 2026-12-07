import React, { useEffect, useState } from "react";
import "../stylesheets/navbar.css";
import crown from "../photos/crown.png";
import { MenuIcon, CloseIcon } from "./Icons";

const links = [
  { href: "#palvelut", label: "Palvelut" },
  { href: "#galleria", label: "Galleria" },
  { href: "#tietoa", label: "Tietoa" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="navbar">
      <div className="navbar-inner wrap">
        <a className="navbar-brand" href="#top" onClick={close}>
          <img src={crown} alt="" width="40" height="40" />
          <span>Hoviteippari</span>
        </a>

        <button
          className="navbar-toggle"
          aria-label={open ? "Sulje valikko" : "Avaa valikko"}
          aria-expanded={open}
          aria-controls="paavalikko"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
        </button>

        <nav
          id="paavalikko"
          className={`navbar-links ${open ? "is-open" : ""}`}
          aria-label="Päävalikko"
        >
          {links.map((l) => (
            <a key={l.href} className="navbar-link" href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-small" href="#yhteys" onClick={close}>
            Pyydä tarjous
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
