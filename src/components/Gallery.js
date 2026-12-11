import React, { useEffect, useRef, useState } from "react";
import "../stylesheets/gallery.css";
import mersu from "../photos/f1mercedes.jpg";
import truck from "../photos/kuorma-auto.jpg";
import car from "../photos/car.jpg";
import car2 from "../photos/car2.jpg";
import house from "../photos/house.jpg";
import kauto from "../photos/kauto.jpg";
import { INSTAGRAM } from "../site";
import { CloseIcon, ChevronIcon } from "./Icons";

// Lisää uusi työ: tuo kuva yllä ja lisää rivi tähän listaan.
const photos = [
  { src: mersu, caption: "Ajoneuvoteippaus", w: 1440, h: 1080 },
  { src: truck, caption: "Kuorma-auton raidat ja yritysteippaus", w: 1440, h: 1440 },
  { src: car, caption: "Mainosteippaus henkilöautoon", w: 1440, h: 1080 },
  { src: kauto, caption: "Liiketilan ikkunateippaus", w: 1440, h: 1080 },
  { src: car2, caption: "Raidat konepeltiin ja kattoon", w: 1440, h: 1631 },
  { src: house, caption: "Ikkunateippaus omakotitaloon", w: 1440, h: 862 },
];

const Gallery = () => {
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const step = (d) =>
    setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  // Pyyhkäisy sivusuunnassa vaihtaa kuvaa. Nipistyszoomaus ja zoomatun kuvan
  // siirtely eivät vaihda kuvaa.
  const onTouchStart = (e) => {
    const zoomed = window.visualViewport && window.visualViewport.scale > 1.05;
    touchStart.current =
      e.touches.length === 1 && !zoomed
        ? { x: e.touches[0].clientX, y: e.touches[0].clientY }
        : null;
  };

  const onTouchEnd = (e) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      step(dx < 0 ? 1 : -1);
    }
  };

  const current = isOpen ? photos[index] : null;

  return (
    <section className="gallery wrap" id="galleria" aria-labelledby="galleria-title">
      <h2 id="galleria-title" className="section-title">
        Tehtyjä töitä
      </h2>
      <p className="gallery-lead">
        Teippauksia muun muassa yritysautoihin, kuorma-autoihin, ralliautoihin
        ja liikekiinteistöihin. Katso lisää töitä Instagramista:{" "}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          @hoviteippari
        </a>
      </p>
      <ul className="gallery-grid">
        {photos.map((p, i) => (
          <li className="gallery-item" key={p.src}>
            <button
              type="button"
              className="gallery-button"
              onClick={() => setIndex(i)}
              aria-label={`Suurenna kuva: ${p.caption}`}
            >
              <img src={p.src} alt={p.caption} width={p.w} height={p.h} loading="lazy" />
              <span className="gallery-caption">{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Kuvan suurennos"
        onClose={() => setIndex(null)}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onClick={(e) => e.target === dialogRef.current && setIndex(null)}
      >
        {current && (
          <figure className="lightbox-figure">
            <img src={current.src} alt={current.caption} />
            <figcaption>
              {current.caption}
              <span className="lightbox-count">
                {index + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>
        )}
        <button
          type="button"
          className="lightbox-btn lightbox-prev"
          aria-label="Edellinen kuva"
          onClick={() => step(-1)}
        >
          <ChevronIcon dir="left" size={28} />
        </button>
        <button
          type="button"
          className="lightbox-btn lightbox-next"
          aria-label="Seuraava kuva"
          onClick={() => step(1)}
        >
          <ChevronIcon size={28} />
        </button>
        <button
          type="button"
          className="lightbox-btn lightbox-close"
          aria-label="Sulje"
          onClick={() => setIndex(null)}
        >
          <CloseIcon size={24} />
        </button>
      </dialog>
    </section>
  );
};

export default Gallery;
