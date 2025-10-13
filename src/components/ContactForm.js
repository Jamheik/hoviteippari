import React, { useState } from "react";
import "../stylesheets/contact.css";

const ContactForm = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("submitted");
  };

  return (
    <section
      id="yhteys"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="contact-card">
        <h2 id="contact-title" className="contact-title">
          Ota yhteyttä
        </h2>
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <label className="contact-label" htmlFor="name">
            Nimi
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="contact-input"
            placeholder="Etu- ja sukunimi"
            value={form.name}
            onChange={onChange}
            required
          />

          <label className="contact-label" htmlFor="email">
            Sähköposti
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="contact-input"
            placeholder="nimi@yritys.fi"
            value={form.email}
            onChange={onChange}
            required
          />

          <label className="contact-label" htmlFor="message">
            Viesti
          </label>
          <textarea
            id="message"
            name="message"
            className="contact-textarea"
            rows={8}
            placeholder="Kirjoita viesti..."
            value={form.message}
            onChange={onChange}
            required
          />

          <button type="submit" className="contact-submit">
            Lähetä
          </button>

          {status === "submitted" && (
            <p className="contact-success" role="status">
              Kiitos viestistä! Otamme yhteyttä pian.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
