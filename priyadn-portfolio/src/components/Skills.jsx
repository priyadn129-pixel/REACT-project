import "../styles/skills.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

const skills = [
  {
    icon: <FaHtml5 />,
    name: "HTML5",
    percentage: "95%",
  },
  {
    icon: <FaCss3Alt />,
    name: "CSS3",
    percentage: "90%",
  },
  {
    icon: <FaJsSquare />,
    name: "JavaScript",
    percentage: "85%",
  },
  {
    icon: <FaReact />,
    name: "React",
    percentage: "80%",
  },
  {
    icon: <FaGitAlt />,
    name: "Git",
    percentage: "75%",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    percentage: "85%",
  },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <h4>What I Know</h4>
        <h2>My Skills</h2>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

              <div className="progress-bar">
                <div
                  className="progress"
                  style={{ width: skill.percentage }}
                >
                  {skill.percentage}
                </div>
              </div>

            </div>
          ))}

        </div>


      </div>
    </section>
  );
}

export default Skills;