import React from "react";
import "../style/Home.css";

const orgs = [
  {
    role: "Member",
    org: "School's Comelec | Wawa National High School",
    period: "2017–2018",
    description: "Participated in the school's election commission, helping organize and oversee student government elections.",
  },
  {
    role: "Member",
    org: "Youth for Environment in School's Organization (YES-O) | Wawa National High School",
    period: "2018–2019",
    description: "Active member in environmental advocacy and community clean-up programs within the school campus.",
  },
  {
    role: "Treasurer",
    org: "Supreme Student Council | Wawa National High School",
    period: "2019–2021",
    description: "Managed financial records, budgeting, and fund allocation for school-wide student council activities.",
  },
  {
    role: "2nd Year Representative",
    org: "FAICpES | FAITH Colleges",
    period: "2024–2025",
    description: "Represented the 2nd Year Computer Engineering students in the organization, bridging between students and the council.",
  },
  {
    role: "Arts and Design Officer",
    org: "ICpEP.SE – FAITH Chapter | FAITH Colleges",
    period: "2025–2026",
    description: "Assisted in organizational manpower operations during events and activities. Participated as well in music-related performances and creative productions for the Institute of Computer Engineers of the Philippines – FAITH Chapter.",
  },
];

function Organization() {
  return (
    <section id="organization" className="section-page">
      <div className="section-container">

        <div className="section-header">
          <h2>Organization Involvement</h2>
          <p>Student organizations and leadership roles throughout my academic journey.</p>
        </div>

        <div className="org-list">
          {orgs.map((item, i) => (
            <div className="org-card" key={i}>
              <div className="org-info">
                <div className="org-period-badge">{item.period}</div>
                <h3 className="org-role">{item.role}</h3>
                <h4 className="org-name">{item.org}</h4>
              <p className="org-desc">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Organization;