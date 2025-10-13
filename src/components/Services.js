import React from "react";
import "../stylesheets/services.css";

const services = [
  {
    title: "Ajoneuvoteippaukset",
    img: require("../photos/car.jpg"),
    alt: "Ajoneuvo teippauksella",
  },
  {
    title: "Julkisivu- ja ikkunateippaukset",
    img: require("../photos/house.jpg"),
    alt: "Julkisivu ja ikkunat",
  },
  {
    title: "Liiketilat ja mainosteipit",
    img: require("../photos/kauto.jpg"),
    alt: "Liiketilan teippaukset",
  },
  {
    title: "Koriste- ja raidat",
    img: require("../photos/car2.jpg"),
    alt: "Auton koristeteipit ja raidat",
  },
];

const Services = () => {
  return (
    <section
      className="services"
      id="palvelut"
      aria-labelledby="palvelut-title"
    >
      <h2 id="palvelut-title" className="services-title">
        Palvelut
      </h2>
      <div className="services-grid">
        {services.map((s, i) => (
          <figure className="service-card" key={i}>
            <img src={s.img} alt={s.alt} />
            <figcaption className="service-caption">{s.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Services;
