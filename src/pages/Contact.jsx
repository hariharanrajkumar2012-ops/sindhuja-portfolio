
import React from "react";

function Contact() {
  return (
    <section id="contact" className="section">
      <p className="welcome">LET'S CONNECT</p>
      <h1 className="section-title">Contact Me</h1>

      <div className="contact-card">
        <h2>SINDHUJA R</h2>

        <p>Department: Information Technology</p>
        <p>College: PGP College of Engineering and Technology</p>
        <p>Location: Mettupalayam, Trichy, Tamil Nadu</p>
        <p>Languages: Tamil and English</p>
        <p>
          Email:{" "}
          <a href="mailto:hariharanrajkumar2012@gmail.com">
            hariharanrajkumar2012@gmail.com
          </a>
        </p>

        <p>
          I am interested in internships,
          Full Stack Development and IT opportunities.
        </p>

        <div className="contact-links">
          <a
            href="mailto:hariharanrajkumar2012@gmail.com"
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
            href="https://www.linkedin.com/in/sindhu-sindhuja-0969533aa?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
