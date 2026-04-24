import React, { useState } from "react";
import "../style/Home.css";

// Certificate images
import certHIV from "../assets/Certificate of Participation - HIV Awareness Seminar.jpg";
import certCareer from "../assets/Certificate of Participation - Career Stories and Industry Insights.png";
import certArduino1 from "../assets/Certificate of Participation - Arduino Workshop Part 1.PNG";
import certArduino2 from "../assets/Certificate of Participation - Arduino Workshop Part 2.png";
import certCIDR from "../assets/Certificate of Attendance - CIDRCON.png";
import certBackend from "../assets/Certificate of Completion - Backend Workshop.png";
import certMaESEP from "../assets/Certificate of Completion - MaESEP - Accelerated Program.jpg";
import certSmartPaw from "../assets/Certificate of Participation - SmartPaw Project.PNG";

const certCategories = {
  participation: {
    label: "📜 Participation",
    items: [
      {
        title: "Building Sustainable Future: Empowering Communities through HIV Awareness and Education",
        date: "December 6, 2024",
        image: certHIV,
      },
      {
        title: "Engineering the Future: Career Stories and Industry Insights",
        date: "March 29, 2025",
        image: certCareer,
      },
      {
        title: "Arduino Workshop Part 1: Arduino Coding Skills Preparation for Hardware",
        date: "September 6, 2025",
        image: certArduino1,
      },
      {
        title: "Arduino Workshop Part 2: Integration of Hardware",
        date: "September 24, 2025",
        image: certArduino2,
      },
    ],
  },
  attendance: {
    label: "🎫 Attendance",
    items: [
      {
        title: "3rd Annual Conference of the Center for Integrated Circuit and Device Research (CIDR)",
        date: "August 12, 2025",
        image: certCIDR,
      },
    ],
  },
  completion: {
    label: "✅ Completion",
    items: [
      {
        title: "Backend Development Foundations: From Concepts to Practice",
        date: "March 24, 2026",
        image: certBackend,
      },
      {
        title: "Mathematics and Engineering Science Enhancement Program (MaESEP) — Accelerated Program",
        date: "January – April 11, 2026",
        image: certMaESEP,
      },
    ],
  },
  presentation: {
    label: "🎤 Presentation",
    items: [
      {
        title: "2026 Collaborative Project Presentation and Prototype Exhibition",
        date: "April 15, 2026",
        image: certSmartPaw,
      },
    ],
  },
};

function Certificates() {
  const [activeTab, setActiveTab] = useState("participation");
  const [selectedImage, setSelectedImage] = useState(null);
  
  const current = certCategories[activeTab];

  return (
    <section id="certificates" className="section-page">
      <div className="section-container">

        <div className="section-header">
          <h2>Certificates &amp; Seminars</h2>
          <p>Recognitions, trainings, and seminars I have completed.</p>
        </div>

        {/* Category tabs */}
        <div className="cert-tabs">
          {Object.entries(certCategories).map(([key, val]) => (
            <button
              key={key}
              className={`cert-tab-btn ${activeTab === key ? "active" : ""}`}
              onClick={() => setActiveTab(key)}
            >
              {val.label}
            </button>
          ))}
        </div>

        {/* Certificate cards with real photos */}
        <div className="cert-grid">
          {current.items.map((cert, i) => (
            <div className="cert-card" key={i} onClick={() => setSelectedImage(cert.image)}>
              <img src={cert.image} alt={cert.title} className="cert-photo" />
              <div className="cert-info">
                <span className="cert-date">{cert.date}</span>
                <h3>{cert.title}</h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedImage(null)}>&times;</button>
            <img src={selectedImage} alt="Certificate Full View" className="modal-image" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;