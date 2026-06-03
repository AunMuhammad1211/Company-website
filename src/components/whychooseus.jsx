import React from "react";

function Projects() {
  const projects = [
    {
      title: "AI Avatar",
      image: "/ai avatar.png",
    },
    {
      title: "Multi LLM with STT and TTS",
      image: "/multi llm assistent.png",
    },
    {
      title: "Physcology Today Scraper",
      image: "/scraper.png",
    },
    {
      title: "Automated Cv Short Listing",
      image: "/acvsl.png",
    },
    {
      title: "Employee Performance Dashboard",
      image: "/employee performance dashboard.png",
    },
  ];

  return (
    <section className="projects">
      <div className="projects-header">
        <h2>Featured Projects</h2>

        <p>
          Explore some of our innovative solutions
          designed to automate, optimize, and scale
          businesses worldwide.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
            />

            <div className="project-overlay">
              <h3>{project.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;