import React from "react";
import "../stylesheets/startSection.css";

const StartSection = () => {
  return (
    <section className="startSection" aria-label="Esittely">
      <h1 className="startSectionLogo-kicker">
        Yhden miehen mainostalo yli 10 vuoden kokemuksella
      </h1>

      <img
        className="startSectionLogo"
        src={require("../photos/logo_no_bg.png")}
        alt="Hoviteippari logo"
      />

      <a href="#yhteys" className="startSectionLogo-cta" role="button">
        Ota yhteyttä
      </a>
    </section>
  );
};

export default StartSection;
