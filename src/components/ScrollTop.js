import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";
import "../stylesheets/scrolltop.css";

const ScrollTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!visible) return null;

  return (
    <button
      className="scrolltop"
      aria-label="Takaisin ylös"
      onClick={scrollToTop}
    >
      <FaArrowUp />
    </button>
  );
};

export default ScrollTop;
