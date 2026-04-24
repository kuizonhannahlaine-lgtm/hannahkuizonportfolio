import React, { useEffect, useState } from "react";
import profile from "../assets/mypic.png";
import "../style/Home.css";

const roles = [
  "Computer Engineering Major",
  "Junior Developer (Software & Hardware Integration)",
  "Engineering Innovation Enthusiast"
];

function Home() {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  
  useEffect(() => {
    let i = 0;
    const current = roles[index];

    const interval = setInterval(() => {
      setText(current.slice(0, i));
      i++;

      if (i > current.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % roles.length);
        }, 1500);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [index, roles]);

  return (
    <section id="home" className="home">

      <div className="home-container">

        <div className="home-text">
          <h1 className="fade-in">Hannah Laine V. Kuizon</h1>

          <h3>
            {text}
            <span className="cursor">|</span>
          </h3>

          <p className="fade-in delay">
            I'm a Computer Engineering student with a strong interest in
            embedded systems, electronics, networking, and software
            development. I aim to build innovative solutions to real
            engineering problems while continuously improving my
            technical skills.
          </p>

          <div className="home-buttons fade-in delay2">
            <a href="#resume" className="btn">Go to Resume</a>
          </div>
        </div>

        <div className="home-image floating">
          <img src={profile} alt="Hannah Kuizon"/>
          <br></br><a href="#contact" className="info-box email">📧 Email Me</a>
          <br></br><a href="#contact" className="info-box linkedin">🔗 LinkedIn</a>
          <br></br><a href="#contact" className="info-box facebook">📘 Facebook</a>
        </div>
        <footer> "Don't be too hard on yourself if you keep making mistakes. <br></br>
        Just keep going, pause if necessary, and keep making progress."
        </footer>
      </div>

    </section>
  );
}

export default Home;