import React from "react";
import "../stylesheets/intro.css";

const Intro = () => {
  return (
    <section className="intro wrap" aria-label="Esittely">
      <p className="intro-text">
        Hoviteippari tekee yrityksestäsi näkyvän siellä, missä asiakkaasi
        liikkuvat: kaduilla, teillä ja kiinteistöjen julkisivuilla. Hoidamme
        työn kokonaisuutena ensimmäisestä yhteydenotosta valmiiseen
        asennukseen. Lopputulos on viimeistelty ja tehty kestämään.
      </p>
    </section>
  );
};

export default Intro;
