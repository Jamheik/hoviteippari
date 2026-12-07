import React from "react";
import Navbar from "./components/navbar";
import StartSection from "./components/startSection";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import About from "./components/About";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

function App() {
  return (
    <div className="app">
      <a className="skip-link" href="#sisalto">
        Siirry sisältöön
      </a>
      <Navbar />
      <main id="sisalto">
        <StartSection />
        <Services />
        <Gallery />
        <About />
        <ContactForm />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default App;
