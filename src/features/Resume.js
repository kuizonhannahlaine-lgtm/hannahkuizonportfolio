import React from "react";
import "../style/Home.css";
import resumePDF from "../assets/Hannah Laine Kuizon Resume.pdf";

function Resume() {
  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <div className="resume-header">
          <h2>Resume</h2>
          <p>Preview or download my resume below.</p>
        </div>

        <div className="resume-content">
          <div className="resume-preview">
            <iframe 
              src={resumePDF}
              title="Resume Preview" 
              className="resume-iframe"
            ></iframe>
          </div>
          
          <div className="resume-actions">
            <a href={resumePDF} download="Hannah Laine Kuizon Resume.pdf" className="btn download-btn">
              📄 Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;