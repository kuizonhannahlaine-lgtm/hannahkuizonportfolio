import React from 'react';
import ParticleBackground from './features/ParticleBackground';
import Navbar from './features/Navbar';
import Home from './features/Home';
import About from './features/About';
import Education from './features/Education';
import Skills from './features/Skills';
import Projects from './features/Projects';
import Achievements from './features/Achievements';
import Competitions from './features/Competitions';
import Organization from './features/Organization';
import Certificates from './features/Certificates';
import Resume from './features/Resume';
import Contact from './features/Contact';
import './style/Home.css';

function App() {
  return (
    <div className="App">
      <ParticleBackground />
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Achievements />
        <Competitions />
        <Organization />
        <Certificates />
        <Resume />
        <Contact />
      </main>
    </div>
  );
}

export default App;