import React from "react";
import "../stylesheets/startSection.css";
import heroPhoto from "../photos/ralliauto.jpg";
import { PHONE_DISPLAY, PHONE_HREF } from "../site";
import { PhoneIcon } from "./Icons";

const StartSection = () => {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-inner wrap">
        <div className="hero-text">
          <h1 id="hero-title" className="hero-title">
            Näkyvyyden ammattilainen Oulusta
          </h1>
          <p className="hero-lead">
            Ajoneuvoteippaukset, yritysilmeet, autonlasien tummennukset ja
            ikkunakalvotukset Oulussa ja Pohjois-Pohjanmaalla – 16 vuoden
            kokemuksella.
          </p>
          <div className="hero-actions">
            <a href="#yhteys" className="btn">
              Pyydä tarjous
            </a>
            <a href={PHONE_HREF} className="hero-phone">
              <PhoneIcon size={18} />
              Soita {PHONE_DISPLAY}
            </a>
          </div>
        </div>
        <img
          className="hero-photo"
          src={heroPhoto}
          alt="Hoviteipparin teippaama punakeltavalkoinen ralliauto"
          width="1440"
          height="1080"
          fetchPriority="high"
        />
      </div>
      <div className="hero-stripes" aria-hidden="true">
        <span />
        <span />
      </div>
    </section>
  );
};

export default StartSection;
