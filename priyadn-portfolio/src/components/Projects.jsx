import "../styles/projects.css";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "Portfolio Website",
    image: "/car.webp",
    description:
      "A modern responsive portfolio website built using HTML, CSS, JavaScript and React.",
    tech: ["HTML", "CSS", "JavaScript", "React"],
    github: "https://github.com/priyadn129-pixel",
    live: "#",
  },
  {
    id: 2,
    title: "Weather App",
    image: "/car.webp",
    description:
      "A weather forecasting application using JavaScript and Weather API.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/priyadn129-pixel",
    live: "#",
  },
  {
    id: 3,
    title: "Calculator",
    image: "/car.webp",
    description:
      "A simple calculator application with responsive design.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/priyadn129-pixel",
    live: "#",
  },
  {
    id: 4,
    title: "To-Do List",
    image: "/car.webp",
    description:
      "A task management application with Local Storage support.",
    tech: ["React", "CSS"],
    github: "https://github.com/priyadn129-pixel",
    live: "#",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <h4>My Recent Work</h4>
        <h2>Projects</h2>

        <div className="projects-grid">

          {projects.map((project) => (
            <div className="project-card" key={project.id}>

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((tech, index) => (
                    <span key={index}>{tech}</span>
                  ))}
                </div>

                <div className="project-buttons">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="github-btn"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="live-btn"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;