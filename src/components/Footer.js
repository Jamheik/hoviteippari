import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import "../stylesheets/footer.css";

const Footer = () => {
  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-inner">
        <div className="footer-contact">
          <a className="footer-link" href="tel:+358404840804">
            <FaPhoneAlt className="footer-icon" aria-hidden />
            <span>040 4840804</span>
          </a>
          <a className="footer-link" href="mailto:hoviteippari@gmail.com">
            <MdEmail className="footer-icon" aria-hidden />
            <span>hoviteippari@gmail.com</span>
          </a>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Hoviteippari</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
