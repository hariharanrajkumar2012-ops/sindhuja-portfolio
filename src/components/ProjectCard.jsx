
import React from "react";

function ProjectCard({ title, description, technologies }) {
  return (
    <div className="project-card">
      <h2>{title}</h2>
      <p>{description}</p>
      <h4>Technologies Used</h4>
      <p className="tech">{technologies}</p>
    </div>
  );
}

export default ProjectCard;


