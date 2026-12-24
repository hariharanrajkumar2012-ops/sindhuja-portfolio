
import React from "react";
import heroImage from "../assets/hero.png";

function Home() {
  return (
    <section id="home" className="home section">
      <div className="home-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>Hello, I'm <span>SINDHUJA R</span></h1>

        <h2>Full Stack Web Developer | B.Tech - Information Technology</h2>

        <p>
          Aspiring Full Stack Developer and Python Developer.
          I am passionate about programming, web development
          and creating innovative applications.
        </p>

        <a href="#contact" className="primary-btn">
          Contact Me
        </a>

        <a href="#projects" className="outline-btn">
          View My Projects
        </a>
      </div>

      <div className="home-image">
        <img src={heroImage} alt="Sindhuja Profile" />
      </div>
    </section>
  );
}

export default Home;

