import React from "react";
import "../stylesheets/services.css";
import { SERVICES } from "../site";

const Services = () => {
  return (
    <section className="services wrap" id="palvelut" aria-labelledby="palvelut-title">
      <h2 id="palvelut-title" className="section-title">
        Palvelut
      </h2>
      <ul className="services-list">
        {SERVICES.map((s) => (
          <li className="service" key={s.title}>
            <h3 className="service-title">{s.title}</h3>
            <p className="service-text">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Services;
