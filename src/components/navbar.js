import React, { useEffect, useState } from "react";
import "../stylesheets/navbar.css";
import crown from "../photos/crown.png";
import { MenuIcon, CloseIcon } from "./Icons";

const links = [
  { href: "#palvelut", label: "Palvelut" },
  { href: "#tekija", label: "Tekijä" },
  { href: "#tyon-eteneminen", label: "Näin työ etenee" },
  { href: "#galleria", label: "Referenssit" },
];

// Kaikki sivun osiot järjestyksessä, jotta korostus poistuu myös niiden
// osioiden kohdalla, joilla ei ole omaa linkkiä.
const SECTIONS = [
  "palvelut",
  "miksi",
  "tekija",
  "tyon-eteneminen",
  "galleria",
  "toiminta-alue",
  "yhteys",
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let found = "";
      SECTIONS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      });
      setActive(found);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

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
            <a
              key={l.href}
              className="navbar-link"
              href={l.href}
              aria-current={l.href === `#${active}` ? "location" : undefined}
              onClick={close}
            >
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
