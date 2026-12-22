
import React from "react";

function Skills() {
  const skills = [
    "C Programming",
    "Python",
    "Java",
    "HTML",
    "CSS",
    "JavaScript",
    "React JS",
    "Node JS",
    "SQL",
    "MySQL",
    "Git",
    "GitHub",
    "MS Office"
  ];

  return (
    <section id="skills" className="section">
      <p className="welcome">WHAT I KNOW</p>
      <h1 className="section-title">My Technical Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span>✦</span> {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

