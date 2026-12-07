import React from "react";
import "../stylesheets/about.css";
import logo from "../photos/logo_full.png";

const About = () => {
  return (
    <section id="tietoa" className="about wrap" aria-labelledby="about-title">
      <div className="about-text">
        <h2 id="about-title" className="section-title">
          Tietoa
        </h2>
        <p>
          Hoviteippari on yhden miehen mainostalo, jossa käsityö, tarkkuus ja
          hyvä fiilis kohtaavat. Teen ajoneuvo- ja ikkunateippauksia,
          yritysilmeitä sekä pienempiä ja isompia projekteja joustavasti.
        </p>
        <p>
          Asioit alusta loppuun saman tekijän kanssa: se, jonka kanssa sovit
          työstä, myös tekee sen. Kokemusta teippauksista on kertynyt yli 10
          vuotta.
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
