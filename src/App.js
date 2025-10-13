import React from "react";
import Navbar from "./components/navbar";
import StartSection from "./components/startSection";
import About from "./components/About";
import Services from "./components/Services";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ScrollTop from "./components/ScrollTop";

function App() {
  return (
    <div className="app">
      <Navbar />
      <StartSection />
      <Services />
      <About />
      <ContactForm />
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default App;
