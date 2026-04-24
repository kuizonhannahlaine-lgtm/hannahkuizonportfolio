import React, { useState } from "react";
import "../style/Home.css";



function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectList = [
    {
      title: "ESP32 Smart Pet Feeding System",
      description: "Automatic feeding system using ESP32, servo motor, load cell sensor and LCD display.",
      detail: "This system ensures your pets are fed on time, every time. It uses an ESP32 microcontroller to manage scheduled feedings, with a load cell to accurately measure food weight and a servo motor to control the dispenser.",
      tech: ["ESP32", "Arduino IDE", "Load Cell", "Servo Motor", "LCD"],
      icon: "🐾",
    },
    {
      title: "Truth Table Generator",
      description: "GUI application using PyQt6 that generates Boolean logic truth tables.",
      detail: "A desktop tool designed for logic circuit design. Users input boolean expressions, and the app generates a complete truth table. Built with Python and PyQt6.",
      tech: ["Python", "PyQt6", "Boolean Algebra"],
      icon: "🔢",
    },
    {
      title: "Voice Detection System",
      description: "Human voice detection using signal processing and Z-transform filtering.",
      detail: "Identifies human speech patterns amidst background noise using Z-transform filters and frequency analysis.",
      tech: ["MATLAB", "Python", "Signal Processing"],
      icon: "🎙️",
    },
    {
      title: "Thesis Inventory Management System",
      description: "Comprehensive system for managing and organizing the completed engineering theses of alumni in FAITH Colleges",
      detail: "A library management tool designed to search, manage, and update records of engineering theses in the library. Includes real-time tracking, QR code scanning, audit logs, and detailed reporting.",
      tech: ["Python", "PyQt6", "SQL", "OOP Concepts"],
      icon: "📦",
    },
    {
      title: "Fraudulent Transaction Detector",
      description: "Machine learning based system to detect suspicious credit card activities.",
      detail: "Analyzes transaction patterns to identify potential fraud. Uses advanced classification algorithms to flag high-risk transactions in real-time.",
      tech: ["Python", "Scikit-Learn", "Data Analysis", "tkinter"],
      icon: "🛡️",
    },
    {
      title: "Fire Alarm System with 3-Zone Monitoring",
      description: "Design and verification of a fire alarm system using Directed Simulation-based techniques.",
      detail: "A rigorous engineering project focusing on the design and formal verification of a multi-zone fire safety system. Utilizes directed simulation to ensure reliability and fault tolerance.",
      tech: ["Verilog / VHDL", "Simulation Tools", "Digital Design"],
      icon: "🔥",
    },
    {
      title: "Hangman Game",
      description: "A classic word-guessing game with a modern UI and engaging gameplay.",
      detail: "A fun implementation of the Hangman game about General Chemistry topics and concepts, featuring multiple difficulty levels, category selection, and smooth animations.",
      tech: ["C Programming", "Dev-C++"],
      icon: "🎮",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-header">
          <h2>Key Projects</h2>
          <p>Click on any project to see detailed information and screenshots.</p>
        </div>

        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div 
              className="project-card clickable" 
              key={index}
              onClick={() => setSelectedProject(project)}
            >
              <div className="project-info">
                <div className="project-icon-large">{project.icon}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="view-more">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProject(null)}>&times;</button>
            
            <div className="project-modal-info">
                <div className="modal-header">
                  <span className="modal-icon">{selectedProject.icon}</span>
                  <h2>{selectedProject.title}</h2>
                </div>
                
                <div className="modal-body">
                  <h3>Overview</h3>
                  <p>{selectedProject.detail}</p>
                  
                  <h3>Technologies Used</h3>
                  <div className="tech-tags">
                    {selectedProject.tech.map((t, i) => (
                      <span key={i} className="tech-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Projects;