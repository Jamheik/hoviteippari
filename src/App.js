import React from "react";
import Navbar from "./components/navbar";
import StartSection from "./components/startSection";
import Intro from "./components/Intro";
import Services from "./components/Services";
import Why from "./components/Why";
import About from "./components/About";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import Area from "./components/Area";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import CallBar from "./components/CallBar";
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
        <Intro />
        <Services />
        <Why />
        <About />
        <Process />
        <Gallery />
        <Area />
        <ContactForm />
      </main>
      <Footer />
      <ScrollTop />
      <CallBar />
    </div>
  );
}

export default App;
