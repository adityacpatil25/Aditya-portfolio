import SectionHeading from "./SectionHeading";
import "../styles/Projects.css";
import projects from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="projects">
      <SectionHeading
  eyebrow="Portfolio"
  title="Featured Projects"
  subtitle="Full-stack applications with secure authentication, REST APIs and AI-powered features."
/>

      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p className="project-desc">{project.description}</p>

            <div className="project-tags">
              {project.tech.map((t) => (
                <span key={t} className="project-tag">{t}</span>
              ))}
            </div>

            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;