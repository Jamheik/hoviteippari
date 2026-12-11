import React from "react";
import "../stylesheets/why.css";

const REASONS = [
  {
    title: "16 vuoden kokemus",
    text: "Teippauksia laidasta laitaan – henkilöautoista kuorma-autoihin ja liiketilojen ikkunoihin.",
  },
  {
    title: "Sama tekijä alusta loppuun",
    text: "Tiedät aina, kenen kanssa asioit ja kuka työn tekee.",
  },
  {
    title: "Huolellinen viimeistely",
    text: "Hyvä teippaus näkyy yksityiskohdissa: reunoissa, saumoissa ja kestävyydessä.",
  },
  {
    title: "Paikallinen palvelu",
    text: "Toimimme Oulussa ja koko Pohjois-Pohjanmaalla.",
  },
];

const Why = () => {
  return (
    <section className="why" id="miksi" aria-labelledby="miksi-title">
      <div className="wrap">
        <h2 id="miksi-title" className="section-title">
          Miksi Hoviteippari
        </h2>
        <ul className="why-list">
          {REASONS.map((r) => (
            <li key={r.title}>
              <h3 className="why-title">{r.title}</h3>
              <p className="why-text">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Why;
