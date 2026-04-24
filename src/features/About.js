import React from "react";
import "../style/AboutMe.css";
import pic1 from "../assets/computer.jpg";
import pic2 from "../assets/hobby.jpg";
import pic3 from "../assets/embedded.png";
import pic4 from "../assets/goal.png";
import pic5 from "../assets/strengths.jpg";
import pic6 from "../assets/inspiration.jpg";

function About() {
  return (
    <section id="about" className="section about">
      <div className="about-container">

        <h2>About Me</h2>

        <div className="about-grid">

          {/* Card 1 */}
          <div className="flip-card">
            <div className="flip-card-inner">

              {/* Front */}
              <div className="flip-card-front">
                <h3>👩‍💻 Who I Am</h3>
                <p>
                  I am a Computer Engineering student passionate about building
                  systems that combine hardware and software.
                </p>
              </div>

              {/* Back */}
              <div className="flip-card-back">
                <img src={pic1} alt="Who I Am" />
              </div>

            </div>
          </div>

          {/* Card 2 */}
          <div className="flip-card">
            <div className="flip-card-inner">

              {/* Front */}
              <div className="flip-card-front">
                <h3>🎼 What I Enjoy</h3>
                <p>
                  Besides being a computer engineering student,
                  I also enjoy music and instruments.
                </p>
              </div>

              {/* Back */}
              <div className="flip-card-back">
                <img src={pic2} alt="What I Enjoy" />
              </div>

            </div>
          </div>

          {/* Card 3 */}
          <div className="flip-card">
            <div className="flip-card-inner">

              <div className="flip-card-front">
                <h3>⚙️ What I'm Curious At</h3>
                <p>
                  I'm mostly drawn in figuring out embedded systems, electronics, networking, and knowing
                  what engineering solution to apply in real problems.
                </p>
              </div>

              <div className="flip-card-back">
                <img src={pic3} alt="What I Love" />
              </div>

            </div>
          </div>

          {/* Card 4 */}
          <div className="flip-card">
            <div className="flip-card-inner">

              <div className="flip-card-front">
                <h3>🎯 My Goal</h3>
                <p>
                  To become a professional computer engineer, two years after graduation.
                </p>
              </div>

              <div className="flip-card-back">
                <img src={pic4} alt="Goal" />
              </div>

            </div>
          </div>

          {/* Card 5 - Personal Strengths & Core Values */}
          <div className="flip-card">
            <div className="flip-card-inner">

              <div className="flip-card-front">
                <h3>💪 Strengths & Values</h3>
                <p>
                  I am capable, adaptable, slightly competitive and cooperative.
                  I enjoy solving puzzle problems, trying everything until I solve it.
                </p>
              </div>

              <div className="flip-card-back">
                <img src={pic5} alt="Strengths & Values" />
              </div>

            </div>
          </div>

          {/* Card 6 - Inspirations */}
          <div className="flip-card">
            <div className="flip-card-inner">

              <div className="flip-card-front">
                <h3>🌠 Inspirations</h3>
                <p>
                  “I am inspired by my professors and parents, who embody qualities I deeply admire.
                  They are skilled in their own way, and so they motivate me to grow as a future computer engineer.”
                </p>
              </div>

              <div className="flip-card-back">
                <img src={pic6} alt="Inspirations" />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;