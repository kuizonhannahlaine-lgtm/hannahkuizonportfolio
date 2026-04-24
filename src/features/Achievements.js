import React, { useState } from "react";
import "../style/Home.css";
import lister11 from "../assets/Lister - 1.1.jpg";
import lister12 from "../assets/Lister - 1.2.jpg";
import lister22 from "../assets/Lister - 2.2.jpg";
import lister31 from "../assets/Lister - 3.1.jpg";
import qualifying from "../assets/QualifyingExam.jpg";

const earlyAchievements = [
  { year: "2017–2021", title: "Junior Highschool Completion", detail: "With Honors" },
  { year: "May 27, 2023", title: "Senior Highschool Graduation", detail: "With Honors" },
];

const collegeAchievements = [
  {
    title: "President's Lister — 1st Year, 1st Semester",
    detail: "FAITH Colleges",
    date: "Feb 7, 2024",
    image: lister11,
  },
  {
    title: "President's Lister — 1st Year, 2nd Semester",
    detail: "FAITH Colleges",
    date: "August 28, 2024",
    image: lister12,
  },
  {
    title: "President's Lister — 2nd Year, 2nd Semester",
    detail: "FAITH Colleges",
    date: "Aug. 6, 2025",
    image: lister22,
  },
  {
    title: "Dean's Lister — 3rd Year, 1st Semester",
    detail: "FAITH Colleges",
    date: "Jan. 14, 2026",
    image: lister31,
  },
  {
    title: "FAITH College of Engineering Qualifying Exam",
    detail: "Top 1",
    date: "August 15, 2024",
    image: qualifying,
  },
];

const noImageAchievements = [
  {
    date: "December 6, 2024",
    title: "Exemplary Proficient Student in The Contemporary World",
    detail: "FAITH Colleges",
  },
  {
    date: "Feb. 19, 2025",
    title: "President's Lister — 2nd Year, 1st Semester",
    detail: "FAITH Colleges",
  },
];

function Achievements() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="achievements" className="section-page">
      <div className="section-container">

        <div className="section-header">
          <h2>Notable Achievements</h2>
          <p>Academic milestones and recognitions throughout my educational journey.</p>
        </div>

        {/* Early milestones — no image */}
        <div className="achieve-early">
          {earlyAchievements.map((a, i) => (
            <div className="achieve-early-card" key={i}>
              <span className="achieve-year">{a.year}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </div>
          ))}
          {noImageAchievements.map((a, i) => (
            <div className="achieve-early-card" key={`no-img-${i}`}>
              <span className="achieve-year">{a.date}</span>
              <div>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* College achievements with photos */}
        <div className="achieve-grid">
          {collegeAchievements.map((a, i) => (
            <div className="achieve-card" key={i} onClick={() => setSelectedImage(a.image)}>
              <img src={a.image} alt={a.title} className="achieve-photo" />
              <div className="achieve-info">
                <span className="achieve-date">{a.date}</span>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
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
            <img src={selectedImage} alt="Achievement Full View" className="modal-image" />
          </div>
        </div>
      )}
    </section>
  );
}

export default Achievements;