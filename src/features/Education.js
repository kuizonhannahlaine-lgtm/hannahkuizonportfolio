import React, { useState } from "react";
import "../style/Home.css";

function Education() {
  const [activeTab, setActiveTab] = useState("focus");

  const tabData = {
    focus: {
      title: "📘 Academic Focus",
      content: (
        <p>
          I focus on embedded systems, networking, electronics, and software
          development to build real-world engineering solutions while
          strengthening my technical foundation.
        </p>
      ),
    },
    course: {
      title: "📚 Relevant Coursework",
      content: (
        <div className="edu-tags">
          <span className="edu-tag">Embedded System</span>
          <span className="edu-tag">Digital Logic Design</span>
          <span className="edu-tag">Microprocessors</span>
          <span className="edu-tag">Computer Networks</span>
          <span className="edu-tag">Control System</span>
        </div>
      ),
    },
    interest: {
      title: "🚀 Specialization Interests",
      content: (
        <div>
          <p>
            I am interested in developing innovative systems where hardware and
            software work together efficiently.
          </p>

          <div className="edu-tags" style={{ marginTop: "10px" }}>
            <span className="edu-tag">IoT</span>
            <span className="edu-tag">Automation</span>
            <span className="edu-tag">Embedded Systems</span>
            <span className="edu-tag">System Design</span>
          </div>
        </div>
      ),
    },
  };

  return (
    <section id="education" className="education">
      <div className="education-container">

        <div className="education-header">
          <h2>Educational Background</h2>
          <p>
            A summary of my academic journey, focus areas, and technical
            interests as a Computer Engineering student.
          </p>
        </div>

        <div className="education-grid">

          <div className="education-cards">

            <div className="education-card">
              <h3>🏫 Current School</h3>
              <p>First Asia Institute of Technology and Humanities</p>
            </div>

            <div className="education-card">
              <h3>💻 Program / Course</h3>
              <p>Bachelor of Science in Computer Engineering</p>
            </div>

            <div className="education-card">
              <h3>🎓 Year Level</h3>
              <p>3rd Year College Student</p>
            </div>

            <div className="education-card">
              <h3>📍 Previous Schools</h3>
              <p>
                FAITH Fidelis Senior High <br />
                Wawa National Highschool <br />
                Balele Elementary School
              </p>
            </div>

          </div>

          <div className="education-panel">

            <div className="edu-tabs">
              <button
                onClick={() => setActiveTab("focus")}
                className={`edu-tab ${activeTab === "focus" ? "active" : ""}`}
              >
                Focus
              </button>

              <button
                onClick={() => setActiveTab("course")}
                className={`edu-tab ${activeTab === "course" ? "active" : ""}`}
              >
                Coursework
              </button>

              <button
                onClick={() => setActiveTab("interest")}
                className={`edu-tab ${activeTab === "interest" ? "active" : ""}`}
              >
                Interests
              </button>
            </div>

            <div className="edu-content">
              <h3>{tabData[activeTab].title}</h3>
              {tabData[activeTab].content}
            </div>

          </div>

        </div>

        <div className="education-footer">
          <h3>📊 Relevant Academic Details</h3>
          <p>
            I continuously improve my technical and analytical skills through
            coursework, projects, and hands-on learning in both hardware and
            software development.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Education;