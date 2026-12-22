
import React from "react";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const projects = [
    {
      title: "HealthBridge",
      description:
        "An Online Healthcare Service Platform for hospital information, doctor details and appointment services.",
      technologies: "React JS, API, JavaScript"
    },
    {
      title: "Skill Mapping System",
      description:
        "A platform that identifies students' technical skills and suggests suitable learning and career opportunities.",
      technologies: "React JS, JavaScript, CSS"
    },
    {
      title: "To-Do List Application",
      description:
        "A task management application to add, manage and track daily activities.",
      technologies: "React JS, Node.js"
    }
  ];

  return (
    <section id="projects" className="section">
      <p className="welcome">MY WORK</p>
      <h1 className="section-title">My Projects</h1>

      <div className="projects-container">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;
