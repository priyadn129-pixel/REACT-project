
import "../styles/projects.css";

const projects = [
  {
    title: "Weather App",
    image: "/images/weather.png",
    description:
      "A React weather application that fetches real-time weather data using an API.",
    technologies: ["React", "API", "CSS"],
    github: "https://github.com/",
    live: "https://your-live-demo.com",
  },
  {
    title: "Portfolio Website",
    image: "/images/portfolio.png",
    description:
      "A modern responsive portfolio website developed using React.",
    technologies: ["React", "CSS", "JavaScript"],
    github: "https://github.com/",
    live: "https://your-live-demo.com",
  },
  {
    title: "Task Manager",
    image: "/images/taskmanager.jpg",
    description:
      "A task management application to organize daily activities efficiently.",
    technologies: ["React", "Firebase"],
    github: "https://github.com/",
    live: "https://your-live-demo.com",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
            />
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              
              <div className="technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;