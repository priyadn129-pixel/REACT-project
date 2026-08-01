import "../styles/about.css";
import { FaUserGraduate, FaLaptopCode, FaAward } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        {/* Left Side - Profile Image */}
        <div className="about-image">
          <img src={profile} alt="Priya DN" />
        </div>

        {/* Right Side - About Content */}
        <div className="about-content">

          <h4>Get To Know</h4>

          <h2>About Me</h2>

          <p>
            Hello! I'm <strong>Priya DN</strong>, a B.Tech student specializing
            in Artificial Intelligence and Machine Learning. I enjoy creating
            responsive websites and modern web applications using HTML, CSS,
            JavaScript, and React.
          </p>

          <p>
            I love learning new technologies, solving real-world problems, and
            building projects that improve my development skills.
          </p>

          {/* Cards */}
          <div className="about-cards">

            <div className="about-card">
              <FaUserGraduate className="card-icon" />
              <h3>Education</h3>
              <p>B.Tech - AI & ML</p>
            </div>

            <div className="about-card">
              <FaLaptopCode className="card-icon" />
              <h3>Skills</h3>
              <p>React, JavaScript, HTML, CSS</p>
            </div>

            <div className="about-card">
              <FaAward className="card-icon" />
              <h3>Projects</h3>
              <p>5+ Academic Projects</p>
            </div>

          </div>

          <a href="#contact" className="about-btn">
            Contact Me
          </a>

        </div>

      </div>
    </section>
  );
}

export default About;