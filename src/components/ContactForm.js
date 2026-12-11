import React, { useState } from "react";
import "../stylesheets/contact.css";
import {
  EMAIL,
  BUSINESS_ID,
  PHONE_DISPLAY,
  PHONE_HREF,
  INSTAGRAM,
  FACEBOOK,
  SERVICES,
} from "../site";
import { PhoneIcon, MailIcon, InstagramIcon, FacebookIcon } from "./Icons";

const OTHER = "Jokin muu";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    topic: SERVICES[0].title,
    message: "",
  });
  const [opened, setOpened] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Sivulla ei ole palvelinta, joten viesti avataan kävijän omaan
  // sähköpostiohjelmaan valmiiksi täytettynä.
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = `Tarjouspyyntö: ${form.topic}`;
    const lines = [form.message.trim(), "", form.name.trim()];
    if (form.phone.trim()) lines.push(`Puh. ${form.phone.trim()}`);
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join("\n"))}`;
    setOpened(true);
  };

  return (
    <section id="yhteys" className="contact" aria-labelledby="contact-title">
      <div className="contact-inner wrap">
        <div className="contact-info">
          <h2 id="contact-title" className="section-title">
            Pyydä tarjous
          </h2>
          <p className="contact-lead">
            Kerro kohteestasi, niin palaamme asiaan nopeasti.
          </p>
          <p className="contact-name">Hoviteippari – Ville Heikkinen</p>
          <p>Y-tunnus {BUSINESS_ID}</p>
          <ul className="contact-list">
            <li>
              <a href={PHONE_HREF}>
                <PhoneIcon /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>
                <MailIcon /> {EMAIL}
              </a>
            </li>
            <li>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram: @hoviteippari">
                <InstagramIcon /> @hoviteippari
              </a>
            </li>
            <li>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook: Hoviteippari">
                <FacebookIcon /> Hoviteippari
              </a>
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name">Nimi</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={onChange}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="phone">
              Puhelinnumero <span className="field-optional">(vapaaehtoinen)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={onChange}
            />
          </div>

          <div className="field field-wide">
            <label htmlFor="topic">Mitä palvelua tarvitset?</label>
            <select id="topic" name="topic" value={form.topic} onChange={onChange}>
              {SERVICES.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
              <option>{OTHER}</option>
            </select>
          </div>

          <div className="field field-wide">
            <label htmlFor="message">Viesti</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={form.message}
              onChange={onChange}
              required
            />
          </div>

          <div className="field-wide contact-submit-row">
            <button type="submit" className="btn btn-on-paper">
              Avaa viesti sähköpostissa
            </button>
            <p className="contact-note" role="status">
              {opened
                ? `Viesti avattiin sähköpostiohjelmaasi – lähetä se sieltä. Jos mitään ei auennut, kirjoita suoraan osoitteeseen ${EMAIL}.`
                : "Viesti aukeaa omaan sähköpostiohjelmaasi valmiiksi täytettynä."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
