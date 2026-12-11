import React from "react";
import "../stylesheets/process.css";

const STEPS = [
  {
    title: "Yhteydenotto",
    text: "Kerro, mitä tarvitset: ajoneuvo, kohde, toiveet ja aikataulu. Kuvat kohteesta nopeuttavat tarjousta.",
  },
  {
    title: "Tarjous",
    text: "Saat selkeän tarjouksen, josta näet mitä työ sisältää.",
  },
  {
    title: "Toteutuksen suunnittelu",
    text: "Käymme yhdessä läpi ulkoasun, materiaalit ja yksityiskohdat.",
  },
  {
    title: "Asennus",
    text: "Teemme asennuksen sovitusti ja viimeistelemme työn huolella.",
  },
];

const Process = () => {
  return (
    <section className="process wrap" id="tyon-eteneminen" aria-labelledby="process-title">
      <h2 id="process-title" className="section-title">
        Näin työ etenee
      </h2>
      <ol className="process-list">
        {STEPS.map((s, i) => (
          <li className="process-step" key={s.title}>
            <span className="process-number" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="process-title">{s.title}</h3>
            <p className="process-text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;
