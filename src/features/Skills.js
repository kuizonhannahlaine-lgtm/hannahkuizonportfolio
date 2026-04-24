import React, { useState } from "react";
import "../style/Home.css";

function Skills() {
  const [activeTab, setActiveTab] = useState("languages");

  const tabData = {
    languages: {
      title: "💻 Programming Languages",
      content: (
        <div className="edu-tags">
          <span className="edu-tag">Java</span>
          <span className="edu-tag">Python</span>
          <span className="edu-tag">C/C++</span>
          <span className="edu-tag">JavaScript</span>
        </div>
      ),
    },
    webdev: {
      title: "🌐 Web Development",
      content: (
        <div className="edu-tags">
          <span className="edu-tag">ReactJS</span>
          <span className="edu-tag">HTML & CSS</span>
        </div>
      ),
    },
    hardware: {
      title: "🔧 Hardware & Embedded",
      content: (
        <div className="edu-tags">
          <span className="edu-tag">Arduino</span>
          <span className="edu-tag">ESP32-S3</span>
        </div>
      ),
    },
    tools: {
      title: "🛠️ Tools & Software",
      content: (
        <div className="edu-tags">
          <span className="edu-tag">Octave Online</span>
          <span className="edu-tag">GitHub</span>
        </div>
      ),
    },
  };

  return (
    <section id="skills" className="education">
      <div className="education-container">

        <div className="education-header">
          <h2>Skills & Expertise</h2>
          <p>
            A comprehensive overview of my technical skills, programming languages, and tools.
          </p>
        </div>

        <div className="education-grid">

          <div className="education-cards">
            <div className="education-card">
              <h3>🎯 Core Strengths</h3>
              <p>Problem Solving, System Design, and Hardware-Software Integration.</p>
            </div>

            <div className="education-card">
              <h3>🤝 Soft Skills</h3>
              <p>Teamwork, Effective Communication, Adaptability, and Continuous Learning.</p>
            </div>
          </div>

          <div className="education-panel">
            <div className="edu-tabs">
              <button
                onClick={() => setActiveTab("languages")}
                className={`edu-tab ${activeTab === "languages" ? "active" : ""}`}
              >
                Languages
              </button>
              <button
                onClick={() => setActiveTab("webdev")}
                className={`edu-tab ${activeTab === "webdev" ? "active" : ""}`}
              >
                Web Dev
              </button>
              <button
                onClick={() => setActiveTab("hardware")}
                className={`edu-tab ${activeTab === "hardware" ? "active" : ""}`}
              >
                Hardware
              </button>
              <button
                onClick={() => setActiveTab("tools")}
                className={`edu-tab ${activeTab === "tools" ? "active" : ""}`}
              >
                Tools
              </button>
            </div>

            <div className="edu-content">
              <h3>{tabData[activeTab].title}</h3>
              {tabData[activeTab].content}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Skills;