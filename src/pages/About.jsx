
import React from "react";

function About() {
  return (
    <section id="about" className="section">
      <p className="welcome">GET TO KNOW ME</p>
      <h1 className="section-title">About Me</h1>

      <div className="about-card">
        <h2>Who Am I?</h2>

        <p>
          I am SINDHUJA R, a third-year B.Tech
          Information Technology student at
          PGP College of Engineering and Technology.
          I focus on Full Stack Web Development and enjoy
          building responsive, practical web applications.
        </p>

        <p>
          Location: Mettupalayam, Trichy, Tamil Nadu
        </p>

        <p>
          Languages: Tamil and English
        </p>

        <p>
          I have an interest in Full Stack Web Development,
          Python Programming, Web Technologies and
          Software Development.
        </p>

        <p>
          My goal is to improve my technical knowledge,
          gain practical experience and build useful
          real-world applications.
        </p>

        <h2>Education</h2>

        <div className="education-card">
          <h3>Bachelor of Technology (B.Tech) – Information Technology</h3>
          <p>PGP College of Engineering and Technology</p>
          <p>Third Year | Fifth Semester</p>
          <p>Location: Mettupalayam, Trichy, Tamil Nadu</p>
        </div>
      </div>
    </section>
  );
}

export default About;

