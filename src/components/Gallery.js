import React, { useEffect, useRef, useState } from "react";
import "../stylesheets/gallery.css";
import car from "../photos/car.jpg";
import car2 from "../photos/car2.jpg";
import house from "../photos/house.jpg";
import kauto from "../photos/kauto.jpg";
import { CloseIcon, ChevronIcon } from "./Icons";

// Lisää uusi työ: tuo kuva yllä ja lisää rivi tähän listaan.
const photos = [
  { src: car, caption: "Mainosteippaus henkilöautoon", w: 1440, h: 1080 },
  { src: kauto, caption: "Liiketilan ikkunateippaus", w: 1440, h: 1080 },
  { src: car2, caption: "Raidat konepeltiin ja kattoon", w: 1440, h: 1631 },
  { src: house, caption: "Ikkunateippaus omakotitaloon", w: 1440, h: 862 },
];

const Gallery = () => {
  const [index, setIndex] = useState(null);
  const dialogRef = useRef(null);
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

  const current = isOpen ? photos[index] : null;

  return (
    <section className="gallery wrap" id="galleria" aria-labelledby="galleria-title">
      <h2 id="galleria-title" className="section-title">
        Galleria
      </h2>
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
