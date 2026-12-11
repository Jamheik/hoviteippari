import React from "react";
import "../stylesheets/about.css";
import logo from "../photos/logo_full.png";

const About = () => {
  return (
    <section id="tekija" className="about wrap" aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title" className="section-title">
          Ville Heikkinen – teippaaja ja yrittäjä
        </h2>
        <p>
          Hoviteipparin takana on Ville Heikkinen, jolla on teippausalalta
          kokemusta 16 vuotta ja yrittäjänä 8 vuotta. Vuosien varrella Ville on
          tehnyt teippauksia laidasta laitaan: yritysautoja, kuorma-autoja,
          ralliautoja, auton värinvaihtoja sekä liiketilojen ikkuna- ja
          julkisivupintoja.
        </p>
        <p>
          Kokemus näkyy lopputuloksessa. Ville tuntee materiaalit ja tietää,
          miten ne käyttäytyvät eri pinnoilla ja olosuhteissa. Jokainen työ
          tehdään ammattitaidolla ja viimeistellään huolella.
        </p>
        <p>
          Hoviteippari on yhden miehen mainostalo. Asiakkaalle se tarkoittaa
          sujuvaa yhteistyötä: sama ammattilainen on mukana ensimmäisestä
          puhelusta valmiiseen työhön asti.
        </p>
      </div>
      <img
        className="about-logo"
        src={logo}
        alt="Hoviteippari – näkyvyyden ammattilainen"
        width="455"
        height="400"
        loading="lazy"
      />
    </section>
  );
};

export default About;
