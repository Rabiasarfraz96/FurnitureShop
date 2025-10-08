import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/Herosection";

function App() {
  return (
    <Router>
      <Navbar />
      <HeroSection />
    </Router>
  );
}

export default App;
