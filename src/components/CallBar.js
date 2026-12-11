import React, { useEffect, useState } from "react";
import "../stylesheets/callbar.css";
import { PHONE_HREF } from "../site";
import { PhoneIcon } from "./Icons";

// Puhelimella ruudun alareunassa pysyvä palkki. Piilotetaan yhteystietojen
// kohdalla, jotta se ei peitä lomaketta.
const CallBar = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("yhteys");
    if (!contact || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) =>
      setHidden(entry.isIntersecting)
    );
    observer.observe(contact);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`callbar ${hidden ? "is-hidden" : ""}`}>
      <a className="btn" href={PHONE_HREF}>
        <PhoneIcon size={18} /> Soita
      </a>
      <a className="btn callbar-secondary" href="#yhteys">
        Pyydä tarjous
      </a>
    </div>
  );
};

export default CallBar;
