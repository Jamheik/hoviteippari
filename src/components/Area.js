import React from "react";
import "../stylesheets/area.css";

const Area = () => {
  return (
    <section className="area wrap" id="toiminta-alue" aria-labelledby="area-title">
      <h2 id="area-title" className="section-title">
        Toiminta-alue
      </h2>
      <p className="area-text">
        Palvelemme Oulussa ja Oulun ympäristökunnissa, kuten Kempeleessä,
        Limingassa, Tyrnävällä, Muhoksella, Lumijoella ja Iissä, sekä koko
        Pohjois-Pohjanmaalla. Kysy myös kauempana sijaitsevista kohteista.
      </p>
    </section>
  );
};

export default Area;
