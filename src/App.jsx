import React from "react";
import "./index.css";
import { Route, Routes } from "react-router-dom";
import Home from "./assets/components/Home.jsx";
import Hero from "./assets/components/Hero.jsx";
import Navbar from "./assets/components/Navbar.jsx";
import About from "./assets/components/About.jsx";
import Skills from "./assets/components/Skills.jsx";
import Projects from "./assets/components/Projects.jsx";
import Education from "./assets/components/Education.jsx";
import Footer from "./assets/components/Footer.jsx";

const App = () => {
  return (
    <div>
      <ParticlesBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Footer />
    </div>
  );
};

export default App;
