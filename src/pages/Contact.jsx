
import React from "react";

function Contact() {
  return (
    <section id="contact" className="section">
      <p className="welcome">LET'S CONNECT</p>
      <h1 className="section-title">Contact Me</h1>

      <div className="contact-card">
        <h2>R. Sindhuja</h2>

        <p>Department: Information Technology</p>
        <p>College: PGP College of Engineering and Technology</p>
        <p>Location: Namakkal, Tamil Nadu</p>

        <p>
          I am interested in internships,
          Full Stack Development and IT opportunities.
        </p>

        <div className="contact-links">
          <a
            href="mailto:sindhuja6393@gmail.com"
            className="primary-btn"
          >
            Email Me
          </a>

          <a
            href="https://github.com/hariharanrajkumar2012-ops"
            className="outline-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sindhu-sindhuja-0969533aa"
            className="outline-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
