import React from "react";
import "../stylesheets/footer.css";
import crown from "../photos/crown.png";
import { EMAIL, BUSINESS_ID, PHONE_DISPLAY, PHONE_HREF, INSTAGRAM, FACEBOOK } from "../site";
import { InstagramIcon, FacebookIcon } from "./Icons";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner wrap">
        <div className="footer-brand">
          <img src={crown} alt="" width="32" height="32" />
          <span>© {new Date().getFullYear()} Hoviteippari · Y-tunnus {BUSINESS_ID}</span>
        </div>
        <div className="footer-links">
          <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <InstagramIcon size={22} />
          </a>
          <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FacebookIcon size={22} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
