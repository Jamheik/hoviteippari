import React from "react";
import "../stylesheets/about.css";

const About = () => {
  return (
    <section id="tietoa" className="about" aria-labelledby="about-title">
      <h2 id="about-title" className="about-title">
        Tietoa
      </h2>
      <div className="about-content">
        <p>
          Hoviteippari on yhden miehen mainostalo, jossa käsityö, tarkkuus ja
          hyvä fiilis kohtaavat. Teen ajoneuvo- ja ikkunateippauksia,
          yritysilmeitä, sekä pienempiä ja isompia projekteja joustavasti.
        </p>
        <p>
          Liirum laarum lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Integer non justo id mi fringilla vehicula. Pellentesque habitant
          morbi tristique senectus et netus et malesuada fames ac turpis
          egestas. Curabitur quis nunc vitae magna interdum posuere. Suspendisse
          potenti. Quisque vulputate euismod nisl, a aliquam velit venenatis
          eget.
        </p>
        <p>
          Vivamus in sem at mauris bibendum porttitor. Nam dignissim, leo in
          tincidunt maximus, massa nisl gravida magna, id ultrices dui lorem sed
          nunc. Aenean consequat, purus at laoreet congue, sem orci fermentum
          lorem, sit amet congue ipsum justo nec leo.
        </p>
      </div>
    </section>
  );
};

export default About;
