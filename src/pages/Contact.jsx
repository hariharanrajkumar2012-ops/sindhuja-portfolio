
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

        <a
          href="mailto:sindhuja6393@gmail.com"
          className="primary-btn"
        >
          Email Me
        </a>
      </div>
    </section>
  );
}

export default Contact;
