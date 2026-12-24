
import React from "react";

function About() {
  return (
    <section id="about" className="section">
      <p className="welcome">GET TO KNOW ME</p>
      <h1 className="section-title">About Me</h1>

      <div className="about-card">
        <h2>Who Am I?</h2>

        <p>
          I am R. Sindhuja, a third-year B.Tech
          Information Technology student at
          PGP College of Engineering and Technology.
        </p>

        <p>
          Location: Mettupalayam, Tamil Nadu
        </p>

        <p>
          Languages: Tamil and English
        </p>

        <p>
          I have an interest in Full Stack Development,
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
          <h3>B.Tech – Information Technology</h3>
          <p>PGP College of Engineering and Technology</p>
          <p>Third Year | Fifth Semester</p>
        </div>
      </div>
    </section>
  );
}

export default About;

