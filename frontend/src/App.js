import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import components
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProjectSection from "./components/ProjectSection";
import FloorPlanSection from "./components/FloorPlanSection";
import VirtualTourSection from "./components/VirtualTourSection";
import PaymentSection from "./components/PaymentSection";
import ContactSection from "./components/ContactSection";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <ProjectSection />
      <FloorPlanSection />
      <VirtualTourSection />
      <PaymentSection />
      <ContactSection />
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
