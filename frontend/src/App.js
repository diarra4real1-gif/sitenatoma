import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProjectPresentation from "./components/ProjectPresentation";
import ApartmentFeatures from "./components/ApartmentFeatures";
import VefaAdvantages from "./components/VefaAdvantages";
import Gallery from "./components/Gallery";
import ContactForm from "./components/ContactForm";
import CompanyInfo from "./components/CompanyInfo";
import Footer from "./components/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProjectPresentation />
      <ApartmentFeatures />
      <VefaAdvantages />
      <Gallery />
      <ContactForm />
      <CompanyInfo />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
